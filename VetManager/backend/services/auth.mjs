import {randomBytes,scrypt,timingSafeEqual,createHash} from 'node:crypto';
import {promisify} from 'node:util';
const derive=promisify(scrypt);
export async function hashPassword(password){const salt=randomBytes(16).toString('hex');return salt+':'+(await derive(password,salt,64)).toString('hex');}
export async function verifyPassword(password,stored){const [salt,hex]=stored.split(':');if(!/^[a-f0-9]{32}$/.test(salt)||!/^[a-f0-9]{128}$/.test(hex))return false;return timingSafeEqual(await derive(password,salt,64),Buffer.from(hex,'hex'));}
export const tokenHash=token=>createHash('sha256').update(token).digest('hex');
export const newToken=()=>randomBytes(32).toString('hex');
export function allowed(role,resource,method){if(!['admin','vet','recepcao'].includes(role))return false;if(['GET','HEAD'].includes(method))return true;if(method==='DELETE')return role==='admin';if(['POST','PUT'].includes(method))return role==='admin'||role==='recepcao'||(role==='vet'&&resource==='animais');return false;}
