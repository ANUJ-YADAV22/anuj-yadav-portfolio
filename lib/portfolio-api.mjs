const SNAPSHOT={
  "github": {
    "totalPublic": 15,
    "repositories": [
      {
        "name": "TradeSetu",
        "description": "AI-powered global buyer discovery, email validation, classification and export outreach. React, FastAPI, Gemini and Gmail API.",
        "language": "Python",
        "updated": "2026-12-26",
        "type": "original",
        "url": "https://github.com/ANUJ-YADAV22/TradeSetu"
      },
      {
        "name": "Niyuktra",
        "description": "AI-assisted C2C recruitment automation with FastAPI, LinkedIn OAuth, Gemini AI and email workflows.",
        "language": "Python",
        "updated": "2026-12-24",
        "type": "original",
        "url": "https://github.com/ANUJ-YADAV22/Niyuktra"
      },
      {
        "name": "Student-Management",
        "description": "Student management web project.",
        "language": "JavaScript",
        "updated": "2026-11-16",
        "type": "original",
        "url": "https://github.com/ANUJ-YADAV22/Student-Management"
      },
      {
        "name": "Maat",
        "description": "Feedback-driven agent improvement system.",
        "language": "Python",
        "updated": "2026-11-09",
        "type": "original",
        "url": "https://github.com/ANUJ-YADAV22/Maat"
      },
      {
        "name": "SakshyaSetu",
        "description": "AI-assisted document scrutiny workflow.",
        "language": "Python",
        "updated": "2026-11-02",
        "type": "original",
        "url": "https://github.com/ANUJ-YADAV22/SakshyaSetu"
      },
      {
        "name": "SIH26261",
        "description": "Hackathon team repository; forked from aquasimp/SIH26261.",
        "language": "TypeScript",
        "updated": "2026-10-20",
        "type": "fork",
        "url": "https://github.com/ANUJ-YADAV22/SIH26261"
      },
      {
        "name": "student",
        "description": "",
        "language": "JavaScript",
        "updated": "2026-10-14",
        "type": "original",
        "url": "https://github.com/ANUJ-YADAV22/student"
      },
      {
        "name": "Project-1",
        "description": "",
        "language": "JavaScript",
        "updated": "2026-10-14",
        "type": "original",
        "url": "https://github.com/ANUJ-YADAV22/Project-1"
      },
      {
        "name": "DHRUVASETU",
        "description": "Polar science knowledge repository, educational content, and AI-assisted outreach studio.",
        "language": "TypeScript",
        "updated": "2026-09-30",
        "type": "original",
        "url": "https://github.com/ANUJ-YADAV22/DHRUVASETU"
      },
      {
        "name": "astraa",
        "description": "README and license only; no implementation published.",
        "language": "",
        "updated": "2026-09-23",
        "type": "original",
        "url": "https://github.com/ANUJ-YADAV22/astraa"
      },
      {
        "name": "sih26",
        "description": "Hackathon team repository; forked from aquaregia3213/sih26.",
        "language": "TypeScript",
        "updated": "2026-09-04",
        "type": "fork",
        "url": "https://github.com/ANUJ-YADAV22/sih26"
      },
      {
        "name": "SuperBFSI-AI-Email-Marketing",
        "description": "Multi-agent LLM pipeline, ML-driven personalization, real-time tracking and LLM evaluation.",
        "language": "Python",
        "updated": "2026-08-08",
        "type": "original",
        "url": "https://github.com/ANUJ-YADAV22/SuperBFSI-AI-Email-Marketing"
      },
      {
        "name": "project",
        "description": "Earlier HTML project.",
        "language": "HTML",
        "updated": "2024-07-26",
        "type": "original",
        "url": "https://github.com/ANUJ-YADAV22/project"
      },
      {
        "name": "apniwebsite",
        "description": "Earlier business website project.",
        "language": "HTML",
        "updated": "2024-07-26",
        "type": "archived",
        "url": "https://github.com/ANUJ-YADAV22/apniwebsite"
      }
    ]
  },
  "leetcode": {
    "total": 235,
    "easy": 91,
    "medium": 129,
    "hard": 15
  },
  "verifiedAt": "2026-12-27"
};
/* Portfolio server: fixed upstream allowlist, normalized public data, caching, and fail-safe verified snapshots. */
const GITHUB='ANUJ-YADAV22', LC='bi8024EgBk';
const TTL=300, FALLBACK_TTL=60;
const excluded=r=>r.name.toLowerCase()===GITHUB.toLowerCase()||/hmpi|heavy.?metal.?pollution|jal.?astra|jal.?shakti/.test((r.name+' '+(r.description||'')).toLowerCase());
const security={'x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin','content-security-policy':"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'",'permissions-policy':'camera=(), microphone=(), geolocation=()'};
const json=(data,status=200,cache='no-store')=>new Response(JSON.stringify(data,null,2),{status,headers:{...security,'content-type':'application/json; charset=utf-8','cache-control':cache}});
const inMemory=new Map(),pending=new Map();
const clone=v=>JSON.parse(JSON.stringify(v));
async function fetchJSON(url,options={}){
  const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),6500);
  try{const response=await fetch(url,{...options,signal:controller.signal,redirect:'error'});if(!response.ok)throw new Error('Upstream unavailable');return await response.json()}finally{clearTimeout(timer)}
}
async function githubData(){
  const all=[];
  for(let page=1;page<=10;page++){
    const data=await fetchJSON('https://api.github.com/users/'+GITHUB+'/repos?per_page=100&page='+page+'&sort=updated&type=all',{headers:{Accept:'application/vnd.github+json','User-Agent':'Anuj-Portfolio-API'}});
    if(!Array.isArray(data))throw new Error('Invalid GitHub data');all.push(...data);if(data.length<100)break;
  }
  const owned=all.filter(r=>r.owner?.login?.toLowerCase()===GITHUB.toLowerCase()&&!r.private&&typeof r.name==='string');
  if(!owned.length)throw new Error('No repositories');
  return {totalPublic:owned.length,repositories:owned.map(r=>({name:r.name,description:r.description||SNAPSHOT.github.repositories.find(s=>s.name===r.name)?.description||'',language:r.language||'',updated:r.updated_at?.slice(0,10)||'',type:r.archived?'archived':r.fork?'fork':'original',url:'https://github.com/'+GITHUB+'/'+encodeURIComponent(r.name)})).filter(r=>!excluded(r))};
}
async function leetcodeData(){
  const query='query userProblemsSolved($username: String!) { matchedUser(username: $username) { username submitStats { acSubmissionNum { difficulty count } } } }';
  const d=await fetchJSON('https://leetcode.com/graphql/',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','Referer':'https://leetcode.com/u/'+LC+'/','User-Agent':'Anuj-Portfolio-API'},body:JSON.stringify({query,variables:{username:LC}})});
  const stats=d?.data?.matchedUser?.submitStats?.acSubmissionNum;
  if(!Array.isArray(stats))throw new Error('Invalid LeetCode data');
  const counts=Object.fromEntries(stats.map(s=>[String(s.difficulty).toLowerCase(),s.count]));
  const out={total:counts.all,easy:counts.easy,medium:counts.medium,hard:counts.hard};
  if(!Object.values(out).every(v=>Number.isInteger(v)&&v>=0)||out.total!==out.easy+out.medium+out.hard||out.total<SNAPSHOT.leetcode.total)throw new Error('Invalid solved counts');return out;
}
async function loadData(kind,request,ctx){
  const cached=inMemory.get(kind);if(cached&&cached.expires>Date.now())return cached.data;
  if(pending.has(kind))return pending.get(kind);
  const p=(async()=>{
    const key=new Request(new URL('/api/v1/'+kind,request.url).href);
    try{if(globalThis.caches?.default){const hit=await caches.default.match(key);if(hit){const body=await hit.json();inMemory.set(kind,{data:body,expires:Date.now()+30000});return body}}}catch{}
    let result;
    try{const value=await (kind==='github'?githubData():leetcodeData());result={source:'live',fetchedAt:new Date().toISOString(),data:value}}catch{const last=inMemory.get(kind)?.data;if(last?.source==='live'||last?.source==='cached'){result={...last,source:'cached'}}else{result={source:'snapshot',fetchedAt:SNAPSHOT.verifiedAt,data:clone(SNAPSHOT[kind])}}}
    const ttl=result.source==='live'?TTL:FALLBACK_TTL;inMemory.set(kind,{data:result,expires:Date.now()+ttl*1000});
    try{if(globalThis.caches?.default){const put=caches.default.put(key,json(result,200,'public, max-age=0, s-maxage='+ttl));if(ctx?.waitUntil)ctx.waitUntil(put.catch(()=>{}));else await put.catch(()=>{})}}catch{}
    return result;
  })();pending.set(kind,p);try{return await p}finally{pending.delete(kind)}
}
export default {async fetch(request,env,ctx){
  const url=new URL(request.url),path=url.pathname;
  if(!['GET','HEAD'].includes(request.method))return json({error:'Method not allowed'},405);
  let response;
  if(path==='/api'||path==='/api/')response=json({name:'Anuj Yadav Portfolio API',version:'1.0',description:'Read-only public profile data; responses identify live, cached, or verified snapshot sources.',endpoints:{health:'/api/v1/health',github:'/api/v1/github',leetcode:'/api/v1/leetcode'},cacheSeconds:TTL});
  else if(path==='/api/v1/health')response=json({status:'ok',service:'portfolio-api',version:'1.0'});
  else if(path==='/api/v1/github'||path==='/api/v1/leetcode'){const data=await loadData(path.split('/').pop(),request,ctx);response=json(data,200,'public, max-age=0, s-maxage='+(data.source==='live'?TTL:FALLBACK_TTL))}
  else if(path.startsWith('/api/'))response=json({error:'Endpoint not found'},404);
  else response=json({error:'Endpoint not found'},404);
  return request.method==='HEAD'?new Response(null,{status:response.status,headers:response.headers}):response;
}};
