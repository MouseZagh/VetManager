import {createRepository as postgres} from './postgresRepository.mjs';
import {createRepository as mysql} from './mysqlRepository.mjs';
export const createRepository=(pool,resource)=>(pool.driver==='mysql'?mysql:postgres)(pool,resource);
