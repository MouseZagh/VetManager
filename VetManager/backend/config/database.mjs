import pg from 'pg';
import mysql from 'mysql2/promise';
import {mysqlAdapter} from './mysqlAdapter.mjs';
export function createPool(env=process.env) {
 const driver=env.DB_DRIVER||'postgres';
 if(!['postgres','mysql'].includes(driver)) throw new Error('DB_DRIVER inválido');
 const config={host:env.DB_HOST||'127.0.0.1',port:Number(env.DB_PORT||(driver==='mysql'?3306:5432)),user:env.DB_USER||(driver==='mysql'?'root':'postgres'),password:env.DB_PASSWORD,database:env.DB_NAME||'vetmanager'};
 if(driver==='mysql') return mysqlAdapter(mysql.createPool({...config,connectionLimit:10,connectTimeout:5000,timezone:'Z'}));
 const pool=new pg.Pool({...config,max:10,connectionTimeoutMillis:5000});
 pool.driver='postgres';return pool;
}
