export function createRepository(pool,resource){
 const animal=resource==='animal';
 if(!animal&&resource!=='tutor')throw new Error('Recurso inválido');
 const table=animal?'animal':'tutor',key=animal?'id_animal':'id_tutor';
 const fields=animal?['nome','especie','raca','id_tutor']:['nome','cpf','telefone','endereco'];
 const source=animal?'vw_animais_tutores':'tutor';
 const select=`SELECT ${key} AS id, ${source}.* FROM ${source}`;
 async function get(id){return (await pool.query(`${select} WHERE ${key}=?`,[id])).rows[0];}
 return {get,
 async list(q=''){return (await pool.query(`${select} WHERE (LOCATE(LOWER(?),LOWER(nome))>0 ${animal?'OR LOCATE(LOWER(?),LOWER(tutor))>0':''} OR ?='') ORDER BY ${key}`,animal?[q,q,q]:[q,q])).rows;},
 async create(data){const r=await pool.query(`INSERT INTO ${table} (${fields.join(',')}) VALUES (${fields.map(()=>'?').join(',')})`,fields.map(f=>data[f]));return get(r.insertId);},
 async update(id,data){await pool.query(`UPDATE ${table} SET ${fields.map(f=>f+'=?').join(',')} WHERE ${key}=?`,[...fields.map(f=>data[f]),id]);return get(id);},
 async remove(id){return (await pool.query(`DELETE FROM ${table} WHERE ${key}=?`,[id])).rowCount>0;}
 };
}
