import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize} from '../../backend/services/resourceService.mjs';
test('normaliza animal e tutor numérico',()=>assert.deepEqual(normalize('animal',{nome:' Rex ',especie:'Cachorro',id_tutor:1}),{nome:'Rex',especie:'Cachorro',raca:null,id_tutor:1}));
test('rejeita tutor ausente',()=>assert.throws(()=>normalize('animal',{nome:'Rex',especie:'Cachorro'}),{status:400}));
test('rejeita CPF inválido',()=>assert.throws(()=>normalize('tutor',{nome:'Ana',cpf:'abc'}),{status:400}));
