import {content} from './content.js'
import {createJourney} from './journey.js'
import './style.css'
window.loadedStep(70)
const sources = []
const $ = selector => document.querySelector(selector)
const page = $('#page'), bar = $('footer'), scene = $('#journey-scene')
let journey, index=0, items=content.media.map(m=>({...m,src:sources[m.id]}))
try { journey=createJourney(scene) } catch { scene.replaceChildren() }
window.loadedStep(82)
for(let n=0;n<62;n++){
  const dot=document.createElement('i'), r=Math.random()*3+1
  dot.style.cssText='left:'+Math.random()*100+'%;width:'+r+'px;height:'+r+'px;animation-duration:'+(18/r+3)+'s;animation-delay:-'+Math.random()*22+'s'
  $('#snow').append(dot)
}
function action(title,fn,primary=false,parent=bar){
  const button=document.createElement('button')
  button.textContent=title
  button.onclick=fn
  if(primary)button.className='primary'
  parent.append(button)
}
function clear(){
  page.ontouchstart=page.ontouchend=null
  const video=$('video')
  if(video){video.pause();video.removeAttribute('src');video.load()}
  page.replaceChildren()
  bar.replaceChildren()
  $('main').scrollTop=0
}
function stage(n){
  clear()
  scene.hidden=n===3
  journey?.setStage(n)
  $('#snow').style.display=journey&&n!==3?'none':''
  if(n===3)return slide()
  if(n===4){
    page.innerHTML='<button id="seal" aria-label="Mở thư"><b>♥</b></button><p>Chạm dấu sáp để mở thư</p>'
    $('#seal').onclick=letter
    action('‹ Album',()=>stage(3))
    return
  }
  if(n===0)page.innerHTML='<h1>Only for You</h1><p>Giáng sinh này, anh có một món quà cho em</p>'
  else if(!journey&&n!==1)page.innerHTML='<div class="art">'+({1:'❄',2:'✧',5:'♥'})[n]+'</div>'
  if(n===5)page.insertAdjacentHTML('beforeend','<p>Giáng sinh vui vẻ nhé, em.</p>')
  if(n===1||n===2)action('‹ Quay lại',()=>stage(n-1))
  action(['Mở quà','Đến bên cây thông','Xem album','','','Xem lại từ đầu'][n],()=>{if(n===5)index=0;stage((n+1)%6)},true)
}
function slide(){
  clear()
  const item=items[index]
  page.innerHTML='<small></small><figure></figure><nav></nav>'
  $('small').textContent=item.type==='video'?'ĐOẠN PHIM':'KHOẢNH KHẮC'
  const frame=$('figure')
  if(item.src){
    const media=document.createElement(item.type==='video'?'video':'img')
    if(item.type==='video'){
      media.controls=true
      media.playsInline=true
      media.preload='metadata'
    }else{
      media.alt='Ảnh '+(index+1)
      media.onclick=()=>{ $('dialog img').src=item.src; $('dialog').showModal() }
    }
    media.onerror=()=>{frame.textContent='Không mở được tệp này'}
    media.src=item.src
    frame.append(media)
    const caption=document.createElement('figcaption')
    caption.textContent=[item.date,item.caption].filter(Boolean).join(' · ')
    frame.append(caption)
  }else{
    frame.style.padding='60px 24px'
    frame.textContent='♡　'+String(index+1).padStart(2,'0')
    action('Chọn ảnh và video trên máy',pick)
  }
  const move=d=>{index=(index+d+items.length)%items.length;slide()}
  const nav=$('nav')
  action('←',()=>move(-1),false,nav)
  nav.append((index+1)+' / '+items.length)
  action('→',()=>move(1),false,nav)
  let x,y
  page.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
  page.ontouchend=e=>{
    const t=e.changedTouches[0],dx=t.clientX-x
    if(e.target.tagName==='VIDEO'&&y>e.target.getBoundingClientRect().bottom-64)return
    if(Math.abs(dx)>Math.max(45,Math.abs(t.clientY-y)))move(dx<0?1:-1)
  }
  action('‹ Cây thông',()=>stage(1))
  action('Thư gửi em',()=>stage(4),true)
}
function pick(){
  const input=document.createElement('input')
  input.type='file'
  input.multiple=true
  input.accept='image/*,video/*'
  input.onchange=()=>{
    const files=[...input.files].filter(f=>/^(video|image)\//.test(f.type))
    if(!files.length)return
    items.forEach(m=>{if(m.src?.startsWith('blob:'))URL.revokeObjectURL(m.src)})
    items=files.map((f,i)=>({...content.media[i],type:f.type.split('/')[0],src:URL.createObjectURL(f)}))
    index=0
    slide()
  }
  input.click()
}
function letter(){
  clear()
  page.innerHTML='<article><p></p><address></address></article>'
  const last=[...items].reverse().find(m=>m.type==='image'&&m.src)
  if(last){const image=new Image();image.src=last.src;image.alt='Ảnh cuối album';$('article').prepend(image)}
  $('article p').textContent=content.letter.replace('[biệt danh]',content.nickname)
  $('address').textContent=content.sender
  action('‹ Album',()=>stage(3))
  action('Tiếp tục ♡',()=>stage(5),true)
}
$('dialog').onclick=()=>$('dialog').close()
stage(0)

function lightTree(){
  const canvas=document.createElement('canvas')
  canvas.width=1280
  canvas.height=1600
  canvas.style.cssText='width:min(94vw,60vh);position:absolute;top:45%;left:50%;transform:translate(-50%,-50%)'
  scene.append(canvas)
  const ctx=canvas.getContext('2d')
  ctx.scale(2,2)
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
  const dots=Array.from({length:4200},(_,i)=>{
    const h=Math.random(),r=(.65+.35*Math.random())*h*264
    return {h,r,a:i%11?Math.random()*6.28:h*40,lamp:i%11===0,red:i%47===0}
  })
  let spin=0,last=0
  $('main').addEventListener('pointermove',e=>{if(e.buttons)spin+=e.movementX*.012})
  function sprite(colors){
    const c=document.createElement('canvas')
    c.width=c.height=64
    const g=c.getContext('2d'), grad=g.createRadialGradient(25,21,0,32,32,32)
    colors.forEach((color,i)=>grad.addColorStop(i/(colors.length-1),color))
    g.fillStyle=grad
    g.beginPath();g.arc(32,32,32,0,7);g.fill()
    return c
  }
  const glow=sprite(['#fff9df','#ffbf5255','#ffae2e18','#ffc45b00'])
  const ornament=sprite(['#fff7d6','#ed4453','#962337','#440c21'])
  function paint(t){
    requestAnimationFrame(paint)
    if(scene.hidden||page.querySelector('article,#seal')||t-last<32)return
    last=t
    ctx.clearRect(0,0,640,800)
    for(const d of dots){
      const a=d.a+spin+(reduce?0:t*.00022)
      const depth=Math.sin(a)*d.r, scale=1100/(1100-depth)
      const x=320+Math.cos(a)*d.r*scale,y=385+(d.h*540-275)*scale+depth*.12
      ctx.globalAlpha=.6+.38*Math.sin(a)
      ctx.fillStyle=d.lamp?'#ffda88':d.red?'#de3349':'#49a286'
      if(d.red&&depth>0){ctx.drawImage(ornament,x-10,y-10,20,20);continue}
      if(d.lamp){ctx.globalAlpha*=reduce?1:.76+.24*Math.sin(t*.003+d.h*36);ctx.drawImage(glow,x-25,y-25,50,50)}
      ctx.beginPath();ctx.arc(x,y,d.lamp?3.6:2,0,7);ctx.fill()
    }
    ctx.globalAlpha=1
    ctx.fillStyle='#ffdc89'
    ctx.font='65px Georgia'
    ctx.drawImage(glow,230,-20,180,180);ctx.fillText('★',290,98)
  }
  requestAnimationFrame(paint)
}
if(!journey)lightTree()

async function ready(){
  const cover=items.find(m=>m.type==='image'&&m.src)
  if(cover){
    const img=new Image()
    img.src=cover.src
    await img.decode().catch(()=>{})
  }
  window.loadedStep(94)
  requestAnimationFrame(()=>requestAnimationFrame(()=>window.loadedStep(100)))
}
ready()
