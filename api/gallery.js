import {Readable} from 'node:stream'
import {createHash} from 'node:crypto'
let snapshot,until=0
const types={jpeg:'image/jpeg',jpg:'image/jpeg',png:'image/png',webp:'image/webp',mp4:'video/mp4',mov:'video/quicktime',m4v:'video/mp4',webm:'video/webm',avif:'image/avif'}
async function scan(headers){
 if(snapshot&&Date.now()<until)return snapshot
 const items=[]
 let cursor
 do{
  const u=new URL('https://blob.vercel-storage.com')
  u.searchParams.set('limit','500')
  if(cursor)u.searchParams.set('cursor',cursor)
  const r=await fetch(u,{headers,redirect:'error'})
  if(!r.ok)throw Error()
  const page=await r.json()
  for(const b of page.blobs){
   const url=new URL(b.url),ext=b.pathname.split('.').pop().toLowerCase()
   if(url.protocol!=='https:'||url.hostname!=='9ynmd0s6vkixg5xj.private.blob.vercel-storage.com'||!Object.hasOwn(types,ext))continue
   const id=createHash('sha256').update(b.pathname).digest('hex').slice(0,24)
   items.push({id,url:url.href,type:types[ext],size:b.size})
  }
  cursor=page.hasMore?page.cursor:null
 }while(cursor)
 items.sort((a,b)=>a.url.localeCompare(b.url,'vi',{numeric:true}))
 snapshot=items;until=Date.now()+30000
 return items
}
export default async function gallery(req,res){
 res.setHeader('Cache-Control','private, no-store')
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Cross-Origin-Resource-Policy','same-origin')
 if(!['GET','HEAD'].includes(req.method))return res.status(405).end()
 const token=process.env.BLOB_READ_WRITE_TOKEN
 if(process.env.VERCEL_ENV!=='preview'||process.env.BLOB_STORE_ID!=='store_9YNmD0S6vkIxG5xj'||!token)return res.status(403).end()
 try{
  const headers={Authorization:'Bearer '+token,'x-api-version':'7'}
  const items=await scan(headers)
  if(req.query.check==='videos'){
   const videos=items.filter(i=>i.type.startsWith('video/'))
   const sizes=videos.map(i=>i.size)
   return res.json({count:sizes.length,distinctSizes:new Set(sizes).size})
  }
  if(!req.query.id)return res.json(items.map(({id,type})=>({url:'/api/gallery?id='+id,video:type.startsWith('video/')})))
  const item=items.find(i=>i.id===req.query.id)
  if(!item)return res.status(404).end()
  if(req.headers.range)headers.Range=req.headers.range
  if(req.query.check==='1')headers.Range='bytes=0-511'
  const r=await fetch(item.url,{headers,method:req.method,redirect:'error'})
  if(req.query.check==='1'){
   const reader=r.body?.getReader(), chunk=await reader?.read();await reader?.cancel()
   return res.json({status:r.status,type:item.type,bytes:chunk?.value?.length||0})
  }
  if(![200,206,416].includes(r.status))return res.status(502).end()
  res.status(r.status)
  for(const k of ['content-length','accept-ranges','content-range'])if(r.headers.get(k))res.setHeader(k,r.headers.get(k))
  res.setHeader('Content-Type',item.type)
  if(!r.body)return res.end()
  Readable.fromWeb(r.body).on('error',()=>res.end()).pipe(res)
 }catch{return res.status(503).end()}
}
