import {test} from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import {createApp} from '../../backend/server.mjs';
import {hashPassword} from '../../backend/services/auth.mjs';
import {createPool} from '../../backend/config/database.mjs';
test('Banco: CRUD e integridade pela API',async t=>{
 const pool=createPool();t.after(()=>pool.end());
 assert.equal((await pool.query(pool.driver==='mysql'?'SELECT DATABASE() AS db':'SELECT current_database() AS db')).rows[0].db,'vetmanager_test','Use exclusivamente o banco de testes');
 const app=createApp(pool);const api=request.agent(app);const email='api-test@example.invalid';await pool.query('DELETE FROM app_user WHERE email=$1',[email]);await pool.query("INSERT INTO app_user(email,password_hash,role) VALUES($1,$2,'admin')",[email,await hashPassword('test-password-123')]);await request(app).get('/api/animais').expect(401);await api.post('/api/auth/login').set('X-VetManager','1').send({email,password:'test-password-123'}).expect(200);let tutor,animal;
 try{
 await api.get('/api/health').expect(200);
 await api.post('/api/tutores').send({nome:'Sem header'}).expect(403);
 const vetEmail='vet-test@example.invalid';await pool.query('DELETE FROM app_user WHERE email=$1',[vetEmail]);await pool.query("INSERT INTO app_user(email,password_hash,role) VALUES($1,$2,'vet')",[vetEmail,await hashPassword('test-password-123')]);
 try{const vet=request.agent(app);await vet.post('/api/auth/login').set('X-VetManager','1').send({email:vetEmail,password:'test-password-123'}).expect(200);await vet.delete('/api/animais/1').set('X-VetManager','1').expect(403);await vet.post('/api/auth/logout').set('X-VetManager','1').expect(204);await vet.get('/api/animais').expect(401);}finally{await pool.query('DELETE FROM app_user WHERE email=$1',[vetEmail]);}
 tutor=(await api.post('/api/tutores').set('X-VetManager','1').send({nome:'Teste',cpf:'98765432109'}).expect(201)).body;
 await api.post('/api/tutores').set('X-VetManager','1').send({nome:'Duplicado',cpf:tutor.cpf}).expect(409);
 animal=(await api.post('/api/animais').set('X-VetManager','1').send({nome:'Rex',especie:'Cachorro',id_tutor:tutor.id}).expect(201)).body;
 assert.equal(animal.tutor,'Teste');
 await api.get('/api/animais?q=Rex').expect(200);
 await api.put('/api/animais/'+animal.id).set('X-VetManager','1').send({nome:'Max',especie:'Cachorro',id_tutor:tutor.id}).expect(200);
 assert.equal((await pool.query('SELECT nome FROM animal WHERE id_animal=$1',[animal.id])).rows[0].nome,'Max');
 await api.delete('/api/tutores/'+tutor.id).set('X-VetManager','1').expect(409);
 await api.delete('/api/animais/'+animal.id).set('X-VetManager','1').expect(204);
 await api.get('/api/animais/'+animal.id).expect(404);
 await api.delete('/api/tutores/'+tutor.id).set('X-VetManager','1').expect(204);
 }finally{if(animal)await pool.query('DELETE FROM animal WHERE id_animal=$1',[animal.id]);if(tutor)await pool.query('DELETE FROM tutor WHERE id_tutor=$1',[tutor.id]);await pool.query('DELETE FROM app_user WHERE email=$1',[email]);}
});
