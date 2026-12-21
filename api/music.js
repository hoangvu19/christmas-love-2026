import {Readable} from 'node:stream'
export default async function music(req,res){
 if(!['HEAD','GET'].includes(req.method))return res.status(405).end()
 const test=req.query.check==='1'
 const range=test?'bytes=0-1023':req.headers.range
 try{
  const r=await fetch('https://christmas-2026-nine.vercel.app/api/music',{method:req.method,headers:range?{Range:range}:{},redirect:'error'})
  const type=r.headers.get('content-type')||''
  if(test){
   const data=await r.body?.getReader()
   const chunk=await data?.read()
   await data?.cancel()
   return res.status(200).json({status:r.status,type,range:r.headers.get('content-range'),bytes:chunk?.value?.length||0})
  }
  if(!r.ok||!type.startsWith('audio/'))return res.status(r.status===416?416:502).end()
  res.status(r.status)
  for(const k of ['content-type','content-length','content-range','accept-ranges'])if(r.headers.has(k))res.setHeader(k,r.headers.get(k))
  res.setHeader('Cache-Control','private,max-age=3600')
  if(!r.body)return res.end()
  Readable.fromWeb(r.body).on('error',()=>res.end()).pipe(res)
 }catch{res.status(502).end('Music unavailable')}
}
