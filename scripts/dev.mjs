import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import docs from '../api/docs.mjs';
import health from '../api/v1/health.mjs';
import github from '../api/v1/github.mjs';
import leetcode from '../api/v1/leetcode.mjs';
const routes={'/api':docs,'/api/docs':docs,'/api/v1/health':health,'/api/v1/github':github,'/api/v1/leetcode':leetcode};
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.ttf':'font/ttf','.pdf':'application/pdf','.png':'image/png'};
const root=resolve('public'),port=Number(process.env.PORT||3000);
createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost:'+port),path=url.pathname.replace(/\/$/,'')||'/';
  if(routes[path]){const result=await routes[path].fetch(new Request(url,{method:req.method,headers:req.headers}));res.writeHead(result.status,Object.fromEntries(result.headers));res.end(Buffer.from(await result.arrayBuffer()));return}
  if(path.startsWith('/api/')){res.writeHead(404,{'content-type':'application/json'});res.end(JSON.stringify({error:'Endpoint not found'}));return}
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return}
  const file=resolve(root,'.'+decodeURIComponent(path==='/'?'/index.html':path));
  if(!file.startsWith(root+sep)){res.writeHead(404);res.end();return}
  const data=await readFile(file);res.writeHead(200,{'content-type':types[extname(file)]||'application/octet-stream'});res.end(req.method==='HEAD'?undefined:data);
 }catch(e){res.writeHead(e?.code==='ENOENT'?404:500);res.end('Request unavailable')}
}).listen(port,()=>console.log('Portfolio running at http://localhost:'+port));
