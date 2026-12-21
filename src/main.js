import './style.css'
import {content} from './content.js'
const $=s=>document.querySelector(s)
const audio=$('audio'),dialog=$('dialog'),view=$('#view'),music=$('#music')
let started=false,play=false,openScene,items=[],index=0
audio.volume=.38
function sound(on){
 play=on
 if(!on){audio.pause();music.textContent='♫　Bật nhạc';return}
 music.textContent='♫　Đang tải…'
 audio.play().then(()=>music.textContent='♫　Tắt nhạc').catch(()=>{
  if(play){play=false;music.textContent='♫　Thử lại'}
 })
}
music.onclick=()=>sound(!play)
const portraits=[]
let loading=true,failed=false
const gallery=fetch('/api/gallery',{cache:'no-store'}).then(r=>{
 if(!r.ok)throw Error()
 return r.json()
}).then(data=>{
 items=data.filter(x=>!x.video)
 const videos=data.filter(x=>x.video)
 videos.forEach((m,i)=>items.splice(Math.min(2+i*4,items.length),0,m))
 const strip=document.createElement('div')
 strip.id='strip'
 items.map((m,i)=>({...m,i})).filter(m=>!m.video).slice(0,3).forEach(m=>{
  const b=document.createElement('button'),img=new Image()
  b.setAttribute('aria-label','Ảnh '+(m.i+1))
  img.loading='lazy';img.src=m.url;b.append(img);portraits.push({img,i:m.i})
  b.onclick=()=>{index=m.i;album()}
  strip.append(b)
 })
 if(strip.children.length)$('#actions').prepend(strip)
 if(started)openScene?.(portraits)
}).catch(()=>{failed=true}).finally(()=>loading=false)
function start(pos){
 if(Number.isInteger(pos))index=pos
 if(started)return album()
 started=true
 if(!play)sound(true)
 $('#hello').hidden=true
 $('#actions').hidden=false
 openScene?.(portraits)
}
$('#start').onclick=start
$('#album').onclick=album
$('#letter').onclick=letter
function clear(){
 const video=$('video')
 if(video){video.pause();video.removeAttribute('src');video.load()}
 view.replaceChildren()
 if(!dialog.open)dialog.showModal()
}
function close(){
 if(dialog.classList.contains('zoom')){
  dialog.classList.remove('zoom')
  if(dialog.dataset.returnTo==="letter")read();else album()
 }else dialog.close()
}
$('#close').onclick=close
dialog.onclose=()=>{$('video')?.pause();view.replaceChildren();dialog.classList.remove('zoom')}
function zoom(img){
 img.onclick=()=>{
  if(dialog.classList.contains('zoom'))return close()
  dialog.classList.add('zoom')
  const article=view.querySelector('article')
  dialog.dataset.returnTo=article?"letter":"album"
  view.replaceChildren(img)
  img.onclick=()=>{dialog.classList.remove('zoom');article?read():album()}
 }
}
async function album(){
 if(loading){
  clear()
  view.textContent='Đang mở album…'
  await gallery
  if(!dialog.open||view.textContent!=='Đang mở album…')return
 }
 clear()
 view.innerHTML='<small>ALBUM CỦA HAI ĐỨA</small><figure></figure><nav><button id="prev">←</button><span></span><button id="next">→</button></nav><input type="file" accept="image/*,video/*" multiple hidden><button id="choose">Chọn ảnh và video</button> <button id="mail">Thư ♡</button>'
 $('#choose').hidden=items.length>0
 const frame=$('figure'),m=items[index],list=items.length?items:content.media
 if(m){
  const el=document.createElement(m.video?'video':'img')
  if(m.video){
   el.controls=true;el.playsInline=true;el.preload='metadata'
   el.onplay=()=>audio.pause()
   el.onpause=()=>{if(play)sound(true)}
  }else zoom(el)
  el.src=m.url
  el.onerror=()=>{frame.textContent='Tệp này chưa mở được.'}
  frame.append(el)
  if(content.media[index]?.caption)frame.append(content.media[index].caption)
 }else{
  frame.style.padding='42px 20px'
  frame.textContent=(list[index].type==='video'?'▷  Video ':'♡  Ảnh ')+String(index+1).padStart(2,'0')
  frame.insertAdjacentHTML('afterend',failed?'<p>Chưa kết nối được album. Hãy tải lại trang.</p>':'<p>Kho chưa có ảnh hoặc video phù hợp.</p>')
 }
 $('nav span').textContent=(index+1)+' / '+list.length
 function move(d){index=(index+d+list.length)%list.length;album()}
 $('#prev').onclick=()=>move(-1)
 $('#next').onclick=()=>move(1)
 let startX,startY
 frame.ontouchstart=e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY}
 frame.ontouchend=e=>{
  const t=e.changedTouches[0],dx=t.clientX-startX
  if(m?.video&&startY>frame.getBoundingClientRect().bottom-80)return
  if(Math.abs(dx)>Math.max(48,Math.abs(t.clientY-startY)))move(dx<0?1:-1)
 }
 $('#mail').onclick=letter
 $('#choose').onclick=()=>$('input').click()
 $('input').onchange=e=>{
  const files=[...e.target.files].filter(f=>/^(image|video)\//.test(f.type))
  if(!files.length)return
  items.forEach(m=>URL.revokeObjectURL(m.url))
  items=files.map(f=>({url:URL.createObjectURL(f),video:f.type.startsWith('video')}))
  index=0;album()
 }
}
function letter(){
 clear()
 view.innerHTML='<button id="seal" aria-label="Mở thư"><b>♥</b></button><p>Chạm dấu sáp để mở thư</p>'
 $('#seal').onclick=read
}
async function read(){
 await gallery
 if(!dialog.open)return
 clear()
 view.innerHTML='<article><p></p><address></address></article><br><button id="back">Về album</button>'
 $('article p').textContent=content.letter.replace('[biệt danh]',content.nickname)
 $('address').textContent=content.sender
 const photo=[...items].reverse().find(m=>!m.video)
 if(photo){const img=new Image();img.src=photo.url;$('article').prepend(img);zoom(img)}
 $('#back').onclick=album
}
window.goal=34
import('./journey.js').then(mod=>{openScene=mod.room($('#room'),start);if(started)openScene(portraits)}).catch(()=>{
 $('#room').innerHTML='<div style="text-align:center;margin-top:12vh;font-size:52px;color:#ffdc89">✦<br>⁂<br>⁂⁂<br>⁂⁂⁂</div>'
}).finally(()=>requestAnimationFrame(()=>window.goal=100))
