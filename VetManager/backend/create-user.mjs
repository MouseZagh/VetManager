import 'dotenv/config';
import {createPool} from './config/database.mjs';
import {hashPassword} from './services/auth.mjs';
const [email,role='admin']=process.argv.slice(2);const password=process.env.NEW_USER_PASSWORD;
if(!email?.includes('@')||!['admin','vet','recepcao'].includes(role)||!password||password.length<12||password.length>128)throw new Error('Informe email, função e NEW_USER_PASSWORD (12–128 caracteres).');
const pool=createPool();try{await pool.query('INSERT INTO app_user(email,password_hash,role) VALUES($1,$2,$3)',[email.trim().toLowerCase(),await hashPassword(password),role]);console.log('Usuário criado.');}finally{await pool.end();}
