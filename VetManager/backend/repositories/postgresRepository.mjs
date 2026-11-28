// Identificadores SQL fixos; somente valores são parametrizados.
export function createRepository(pool, resource) {
 const animal=resource==='animal';
 if (!animal && resource!=='tutor') throw new Error('Recurso inválido');
 const table=animal?'animal':'tutor';
 const key=animal?'id_animal':'id_tutor';
 const fields=animal?['nome','especie','raca','id_tutor']:['nome','cpf','telefone','endereco'];
 const source=animal?'vw_animais_tutores':'tutor';
 const select=`SELECT ${key} AS id, * FROM ${source}`;
 async function get(id){return (await pool.query(`${select} WHERE ${key}=$1`,[id])).rows[0];}
 return {
  async list(q=''){return (await pool.query(`${select} WHERE ($1='' OR strpos(lower(nome),lower($1))>0 ${animal?'OR strpos(lower(tutor),lower($1))>0':''} ) ORDER BY ${key}`,[q])).rows;},
  get,
  async create(data){const r=await pool.query(`INSERT INTO ${table} (${fields.join(',')}) VALUES (${fields.map((_,i)=>'$'+(i+1)).join(',')}) RETURNING ${key} AS id`,fields.map(f=>data[f]));return get(r.rows[0].id);},
  async update(id,data){const r=await pool.query(`UPDATE ${table} SET ${fields.map((f,i)=>f+'=$'+(i+1)).join(',')} WHERE ${key}=$${fields.length+1} RETURNING ${key}`, [...fields.map(f=>data[f]),id]);return r.rowCount?get(id):undefined;},
  async remove(id){return (await pool.query(`DELETE FROM ${table} WHERE ${key}=$1`,[id])).rowCount>0;}
 };
}
