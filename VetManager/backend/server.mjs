import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import {authRoutes,requireUser,authorize,csrfGuard} from './middlewares/auth.mjs';
import swaggerUi from 'swagger-ui-express';
import {readFileSync,existsSync} from 'node:fs';
import {createServer as httpServer} from 'node:http';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRepository} from './repositories/index.mjs';
import {createService} from './services/resourceService.mjs';
import {animalRoutes} from './routes/animalRoutes.mjs';
import {notFound,errorHandler} from './middlewares/errors.mjs';
const root=fileURLToPath(new URL('../frontend/react/dist/',import.meta.url));
import {createPool} from './config/database.mjs';
const spec=JSON.parse(readFileSync(new URL('../docs/openapi.json',import.meta.url),'utf8'));
export function createApp(pool){const app=express();app.disable('x-powered-by');if(process.env.TRUST_PROXY==='1')app.set('trust proxy',1);app.use(helmet({contentSecurityPolicy:{directives:{scriptSrc:["'self'"],styleSrc:["'self'","'unsafe-inline'"]}}}));app.use('/api',(req,res,next)=>{res.set('Cache-Control','no-store');next();});app.use('/api',csrfGuard);app.use(express.json({limit:'64kb'}));app.get('/api/health',(req,res)=>res.json({status:'ok'}));app.use('/api/auth',authRoutes(pool));app.use('/api/animais',requireUser(pool),authorize('animais'),animalRoutes(createService(createRepository(pool,'animal'),'animal')));app.use('/api/tutores',requireUser(pool),authorize('tutores'),animalRoutes(createService(createRepository(pool,'tutor'),'tutor'),'tutores'));app.get('/api/openapi.json',(req,res)=>res.json(spec));app.use('/api/docs',(req,res,next)=>{res.removeHeader('Content-Security-Policy');next();},swaggerUi.serve,swaggerUi.setup(spec));app.use('/api',notFound);app.use('/vendor/bootstrap',express.static(fileURLToPath(new URL('../node_modules/bootstrap/dist/',import.meta.url))));if(existsSync(resolve(root,'index.html'))){app.use(express.static(root));app.get(['/', '/animais', '/tutores'],(req,res)=>res.sendFile(resolve(root,'index.html')));}else{app.get('/',(req,res)=>res.type('text').send('Use npm run dev:react ou npm run build:react.'));}app.use(notFound);app.use(errorHandler);return app;}
export function createServer(pool){return httpServer(createApp(pool));}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){const port=Number(process.env.PORT||3000);const pool=createPool();await pool.query('SELECT 1');const server=createServer(pool);for(const sig of ['SIGINT','SIGTERM'])process.once(sig,()=>server.close(()=>pool.end()));server.listen(port,process.env.HOST||'127.0.0.1',()=>console.log(`VetManager: http://127.0.0.1:${port}`));}
