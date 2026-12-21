import './style.css'
import {content,createDraw,presents} from './content.js'
const $=s=>document.querySelector(s)
const audio=$('audio'),dialog=$('dialog'),view=$('#view')
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const draw=createDraw(content.wishes)
const boxCount=presents.length
let chosen,lift,opening=false,epoch=0,typing,loaded,paused=false
audio.volume=.38
// Avoid the TikTok outro even on Safari, where timeupdate can be infrequent.
let loopTimer
function checkOutro(){
 clearTimeout(loopTimer)
 if(audio.paused||!Number.isFinite(audio.duration)||audio.duration<=5)return
 const remaining=audio.duration-5-audio.currentTime
 if(remaining<=.04){
  audio.currentTime=0
  loopTimer=setTimeout(checkOutro,500)
 }else{
  loopTimer=setTimeout(checkOutro,Math.max(20,remaining*1000/audio.playbackRate-20))
 }
}
for(const event of ['playing','durationchange','timeupdate','seeked','ratechange'])
 audio.addEventListener(event,checkOutro)
audio.addEventListener('pause',()=>clearTimeout(loopTimer))
function ensureMusic(){
 if(document.hidden||!audio.paused)return
 if(audio.error)audio.load()
 audio.play().catch(()=>{})
}
for(const event of ['pointerup','touchend','click','keydown','pageshow'])
 window.addEventListener(event,ensureMusic,{capture:true,passive:true})
document.addEventListener('visibilitychange',ensureMusic)
ensureMusic()
function gallery(){
 return fetch('/api/gallery',{cache:'no-store'}).then(r=>{
  if(!r.ok)throw Error()
  return r.json()
 }).then(data=>{
  const list=data.filter(m=>!m.video)
  data.filter(m=>m.video).forEach((m,i)=>list.splice(2+4*i,0,m))
  return list
 }).catch(()=>[])
}
function start(index){
 if(!Number.isInteger(index)||index<0||index>=boxCount)return
 if(opening||dialog.open)return
 chosen=null
 opening=true
 ensureMusic()
 $('#hello').hidden=true
 lift?.(index)
 loaded=gallery()
 setTimeout(()=>{
  view.innerHTML='<div id="envelope"><button id="seal" aria-label="Mở thư"><b>✦</b></button><p>Chạm dấu sáp để mở thư</p></div>'
  dialog.showModal()
  $('#seal').onclick=read
  opening=false
 },reduced?0:1150)
}
function cleanup(){
 epoch++;clearInterval(typing)
 view.querySelectorAll('video').forEach(v=>{v.pause();v.removeAttribute('src');v.load()})
 view.replaceChildren()
 dialog.className=''
 lift?.(-1)
 $('#hello').hidden=false
}
$('#close').onclick=()=>dialog.close()
dialog.onclose=cleanup
function playFilm(el){
 el.muted=el.defaultMuted=el.playsInline=el.loop=true
 el.controls=false;el.disablePictureInPicture=true
 el.play().catch(()=>{})
}
function freeze(value){
 paused=value
 $('#rain').classList.toggle('paused',paused)
 $('#stop').textContent=value?'Tiếp tục rơi':'Dừng ảnh rơi'
 for(const el of view.querySelectorAll('video'))value?el.pause():playFilm(el)
}
function scatter(items,run){
 const rain=$('#rain')
 if(!items.length){$('#stop').textContent='Tải lại kỷ niệm';$('#stop').onclick=()=>{loaded=gallery();read()};return}
 let seq=0
 function drop(){
  if(!dialog.open||epoch!==run)return
  const i=seq++,item=items[i%items.length]
  const side=i%2,card=document.createElement('div')
  card.className='print'
  const media=document.createElement(item.video?'video':'img')
  const turn=(side?1:-1)*(7+Math.random()*13)
  card.style.setProperty('--tilt',turn+'deg')
  card.style.setProperty('--lane',(side?89:11)+(Math.random()-.5)*8+'%')
  card.style.setProperty('--drift',(side?-1:1)*(6+Math.random()*16)+'vw')
  card.style.setProperty('--tape',['#8c293c','#34715c','#c5a05e'][i%3])
  card.style.animationDuration=(9+Math.random()*1.6)+'s'
  let visible=false
  function release(){
   if(visible||epoch!==run)return
   visible=true
   if(!card.isConnected)rain.append(card)
   if(item.video&&!paused)playFilm(media)
  }
  if(item.video){
   media.defaultMuted=media.muted=media.playsInline=media.loop=true
   media.preload='metadata'
   media.onloadedmetadata=()=>{card.style.visibility='';release()}
  }else{media.alt='';media.onload=release}
  media.onerror=()=>{if(media.hasAttribute('src'))card.remove()}
  card.append(media)
  media.src=item.url+(item.video?'#t=0.05':'')
  if(item.video){rain.append(card);card.style.visibility='hidden';if(!paused)playFilm(media)}
  card.onanimationend=()=>{card.remove();if(item.video){media.pause();media.removeAttribute('src');media.load()}}
 }
 let last=0
 function animate(t){
  if(!dialog.open||epoch!==run)return
  if(!paused&&!document.hidden&&(!last||t-last>1810)){last=t;drop()}
  requestAnimationFrame(animate)
 }
 if(!reduced)requestAnimationFrame(animate)
 else{
  rain.classList.add('still')
  for(let i=0;i<Math.min(4,items.length);i++)drop()
  $('#stop').hidden=true
 }
}
async function read(){
 const run=++epoch
 clearInterval(typing);paused=false
 dialog.className='reading'
 view.innerHTML='<div id="rain" aria-hidden="true"></div><article><small>✦　 MERRY CHRISTMAS　 ✦</small><h2></h2><p></p><address></address><div class="heart">✦</div></article><button id="stop">Dừng ảnh rơi</button>'
 const wish=(chosen ??= draw())
 $('article h2').textContent=wish.title
 const body=$('article p'),words=wish.text.split(' ')
 const finish=()=>{clearInterval(typing);body.textContent=words.join(' ');$('address').textContent=content.sender}
 let count=0
 $('article').onclick=finish
 if(reduced)finish()
 else typing=setInterval(()=>{body.textContent=words.slice(0,++count).join(' ');if(count>=words.length)finish()},85)
 $('#stop').onclick=()=>freeze(!paused)
 const items=await loaded
 if(epoch===run&&dialog.open)scatter(items,run)
}
window.goal=34
import('./journey.js').then(mod=>{lift=mod.room($('#room'),start)}).catch(()=>{
 $('#hint').hidden=true
 $('#room').innerHTML='<div class="fallback">✦<br>⁂<br>⁂⁂<br>⁂⁂⁂</div><div class="boxes"></div>'
 Array.from({length:boxCount}).forEach((_,i)=>{
  const box=document.createElement('button')
  box.setAttribute('aria-label','Hộp quà '+(i+1))
  box.onclick=()=>start(i)
  $('.boxes').append(box)
 })
}).finally(()=>requestAnimationFrame(()=>window.goal=100))
