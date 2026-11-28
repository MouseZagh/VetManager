import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createPool} from '../../backend/config/database.mjs';
import {createRepository} from '../../backend/repositories/index.mjs';
test('Restrições do banco selecionado',async t=>{
 const pool=createPool();t.after(()=>pool.end());
 assert.equal((await pool.query(pool.driver==='mysql'?'SELECT DATABASE() AS db':'SELECT current_database() AS db')).rows[0].db,'vetmanager_test');
 const tutors=createRepository(pool,'tutor'),animals=createRepository(pool,'animal');
 let tutor,animal;
 try{
 tutor=await tutors.create({nome:'Integridade',cpf:'99999999998',telefone:null,endereco:null});
 await assert.rejects(()=>tutors.create({nome:'Duplicado',cpf:tutor.cpf,telefone:null,endereco:null}));
 await assert.rejects(()=>animals.create({nome:'Orfao',especie:'Gato',raca:null,id_tutor:-1}));
 animal=await animals.create({nome:'Teste',especie:'Gato',raca:null,id_tutor:tutor.id});
 await assert.rejects(()=>pool.query('UPDATE animal SET peso=-1 WHERE id_animal=$1',[animal.id]));
 await assert.rejects(()=>tutors.remove(tutor.id));
 assert.equal(animal.tutor,'Integridade');
 }finally{if(animal)await animals.remove(animal.id);if(tutor)await tutors.remove(tutor.id);}
});
