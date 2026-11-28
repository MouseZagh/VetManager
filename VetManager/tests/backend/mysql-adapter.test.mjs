import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mysqlAdapter} from '../../backend/config/mysqlAdapter.mjs';
import {createRepository} from '../../backend/repositories/mysqlRepository.mjs';
test('Adapter mantém ordem e repetição de parâmetros',async()=>{
 const pool=mysqlAdapter({execute:async(sql,args)=>{assert.equal(sql,'SELECT ?, ?, ?');assert.deepEqual(args,['b','a','b']);return [[{id:1}]];}});
 assert.deepEqual(await pool.query('SELECT $2, $1, $2',['a','b']),{rows:[{id:1}],rowCount:1});
});
test('Adapter preserva valores parametrizados e insertId',async()=>{
 const pool=mysqlAdapter({execute:async(sql,args)=>{assert.equal(sql,'INSERT INTO tutor(nome) VALUES(?)');assert.deepEqual(args,["O'Neil"]);return [{insertId:7,affectedRows:1}];}});
 assert.equal((await pool.query('INSERT INTO tutor(nome) VALUES(?)',["O'Neil"])).insertId,7);
});
test('Repository MySQL consulta o registro criado',async()=>{
 const calls=[];const pool={query:async(sql,args)=>{calls.push([sql,args]);return calls.length===1?{insertId:4}:{rows:[{id:4,nome:'Ana'}]};}};
 assert.equal((await createRepository(pool,'tutor').create({nome:'Ana',cpf:'00000000001',telefone:null,endereco:null})).id,4);
 assert.deepEqual(calls[1][1],[4]);
});
