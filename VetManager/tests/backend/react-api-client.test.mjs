import {test} from 'node:test';
import assert from 'node:assert/strict';
import {request} from '../../frontend/react/src/services/api.mjs';
test('POST serializa JSON',async t=>{t.mock.method(globalThis,'fetch',async(url,opts)=>{assert.equal(url,'/api/animais');assert.equal(opts.method,'POST');assert.equal(opts.headers['Content-Type'],'application/json');assert.deepEqual(JSON.parse(opts.body),{nome:'Rex'});return new Response('{"id":1}',{status:201});});assert.deepEqual(await request('/animais',{method:'POST',data:{nome:'Rex'}}),{id:1});});
test('DELETE 204 não tenta interpretar JSON',async t=>{t.mock.method(globalThis,'fetch',async()=>new Response(null,{status:204}));assert.equal(await request('/animais/1',{method:'DELETE'}),null);});
test('HTTP 409 preserva mensagem',async t=>{t.mock.method(globalThis,'fetch',async()=>new Response('{"erro":"Registro duplicado"}',{status:409}));await assert.rejects(request('/tutores'),{message:'Registro duplicado',status:409});});
