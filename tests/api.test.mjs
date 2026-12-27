import {test} from 'node:test';
import assert from 'node:assert/strict';
import docs from '../api/docs.mjs';
import health from '../api/v1/health.mjs';
import github from '../api/v1/github.mjs';
import leetcode from '../api/v1/leetcode.mjs';
import {readFile} from 'node:fs/promises';
const req=path=>new Request('https://site.test'+path);
test('API documentation and health',async()=>{
 const d=await (await docs.fetch(req('/api'))).json();assert.equal(d.endpoints.github,'/api/v1/github');
 const h=await (await health.fetch(req('/api/v1/health'))).json();assert.equal(h.status,'ok');
 assert.equal((await health.fetch(new Request('https://site.test/api/v1/health',{method:'POST'}))).status,405);
});
test('Repository filtering, normalization, live status and in-memory cache',async()=>{
 const old=globalThis.fetch;let calls=0;
 try{
 globalThis.fetch=async()=>{calls++;return new Response(JSON.stringify([{name:'DHRUVASETU',owner:{login:'ANUJ-YADAV22'},language:'TypeScript'},{name:'HMPI',owner:{login:'ANUJ-YADAV22'}},{name:'Private',owner:{login:'ANUJ-YADAV22'},private:true}]))};
 const g=await (await github.fetch(req('/api/v1/github'))).json();assert.equal(g.source,'live');assert.deepEqual(g.data.repositories.map(r=>r.name),['DHRUVASETU']);
 await github.fetch(req('/api/v1/github'));assert.equal(calls,1)
 }finally{globalThis.fetch=old}
});
test('LeetCode falls back to verified data when upstream is unavailable',async()=>{
 const old=globalThis.fetch;
 try{globalThis.fetch=async()=>{throw Error('offline')};const l=await (await leetcode.fetch(req('/api/v1/leetcode'))).json();assert.equal(l.source,'snapshot');assert.equal(l.data.total,235);assert.equal(l.data.easy+l.data.medium+l.data.hard,l.data.total)}finally{globalThis.fetch=old}
});
test('Frontend and assets are present',async()=>{
 const html=await readFile('public/index.html','utf8');assert.match(html,/Anuj Yadav/);
 assert.match(await readFile('public/repositories.js','utf8'),/\/api\/v1\/github/);
 assert.match(await readFile('public/script.js','utf8'),/\/api\/v1\/leetcode/);
 assert.equal((await readFile('public/assets/Anuj_Yadav_Resume.pdf')).subarray(0,4).toString(),'%PDF');
});
