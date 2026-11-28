import {randomUUID} from 'node:crypto';
import * as rules from '../../frontend/services/animalService.mjs';
const fail=(status,message)=>Object.assign(new Error(message),{status});
function normalize(input,id){if(!rules.validarAnimal(input))throw fail(400,'Dados inválidos');return {id,nome:input.nome.trim(),especie:input.especie,raca:typeof input.raca==='string'?input.raca.trim():'',tutor:input.tutor.trim()};}
function find(rows,id){const a=rules.buscarAnimal(rows,id);if(!a)throw fail(404,'Animal não encontrado');return a;}
export function createService(repo){return {
 async list(q=''){return rules.pesquisarAnimais(await repo.list(),q);},
 async get(id){return find(await repo.list(),id);},
 create(input){return repo.change(rows=>{const a=normalize(input,randomUUID());return {rows:rules.cadastrarAnimal(rows,a),result:a};});},
 update(id,input){return repo.change(rows=>{find(rows,id);const a=normalize(input,id);return {rows:rules.editarAnimal(rows,id,a),result:a};});},
 remove(id){return repo.change(rows=>{find(rows,id);return {rows:rules.excluirAnimal(rows,id)};});}
};}
