import * as T from 'three'

export function candles(scene,spots){
 const flames=[]
 const profile=[[0,0],[.035,.02],[.05,.07],[.043,.12],[.02,.19],[0,.29]]
 const shape=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),16)
 const color=new T.Color()
 const colors=[]
 for(let i=0;i<shape.attributes.position.count;i++){
  const y=shape.attributes.position.getY(i)
  color.set(y<.03?0x9386fa:y<.11?0xfff7bf:y<.16?0xffc343:0xff7417)
  colors.push(...color.toArray())
 }
 shape.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 for(const [x,y,z] of spots){
  const wick=new T.Mesh(new T.CylinderGeometry(.012,.012,.08,6),new T.MeshBasicMaterial({color:0x3c1913}))
  wick.position.set(x,y+.03,z);scene.add(wick)
  const flame=new T.Mesh(shape.clone(),new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}))
  flame.position.set(x,y+.035,z);scene.add(flame)
  flames.push(flame)
 }
 return t=>flames.forEach((f,i)=>{
  const a=t*.009+i*7.9,b=.038*Math.sin(a)+.026*Math.sin(a*2.36)+.011*Math.cos(4.17*a)
  const p=f.geometry.attributes.position,rest=shape.attributes.position
  for(let j=0;j<p.count;j++)p.setX(j,rest.getX(j)+b*(rest.getY(j)/.29)**2)
  p.needsUpdate=true
  f.scale.y=.91+.12*Math.sin(a*1.7)+.06*Math.cos(a*3.6)
 })
}

// The window frame occludes the fireworks plane, just like the outdoor snow.
function sky(scene){
 const c=document.createElement('canvas');c.width=c.height=480
 const ctx=c.getContext('2d'),tex=new T.CanvasTexture(c)
 tex.colorSpace=T.SRGBColorSpace;tex.generateMipmaps=false;tex.minFilter=T.LinearFilter
 const mesh=new T.Mesh(new T.PlaneGeometry(5.1,5.47),new T.MeshBasicMaterial({map:tex,blending:T.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false}))
 mesh.position.set(-3,4,-5.31);scene.add(mesh)
 let bursts=[],next=1400,last=-100
 function launch(t,x=78+Math.random()*310){
  const y=65+Math.random()*138
  const hue=[38,353,195,285,158][Math.floor(Math.random()*5)]
  bursts.push({t,x,y,hue,stars:Array.from({length:64},(_,i)=>({a:i*2.4,s:45+Math.random()*105,life:1.05+Math.random()*.8}))})
  bursts=bursts.slice(-5)
 }
 function render(t){
  if(t-last<40)return
  last=t
  if(t>next){launch(t);next=t+3400+Math.random()*2200}
  if(!bursts.length)return
  ctx.clearRect(0,0,480,480)
  ctx.globalCompositeOperation='lighter'
  bursts=bursts.filter(b=>t-b.t<2700)
  for(const b of bursts){
   const a=(t-b.t)/1000-.68
   if(a<-.68)continue
   if(a<0){
    const y=b.y+345*(a/.68)**2
    const g=ctx.createLinearGradient(0,y,0,y+72)
    g.addColorStop(0,'#fffad1');g.addColorStop(1,'#ff981100')
    ctx.fillStyle=g;ctx.fillRect(b.x,y,2.5,72);continue
   }
   for(const p of b.stars){
    if(a>p.life)continue
    const at=u=>p.s*(1-Math.exp(-1.85*u))
    const tail=Math.max(0,a-.085)
    ctx.beginPath()
    for(const u of [tail,a])ctx.lineTo(b.x+Math.cos(p.a)*at(u),b.y+Math.sin(p.a)*at(u)+39*u*u)
    ctx.strokeStyle='hsla('+b.hue+',100%,'+(a<.15?93:69)+'%,'+(1-a/p.life)+')'
    ctx.lineWidth=2.3;ctx.stroke()
   }
  }
  tex.needsUpdate=true
 }
 return {launch,render}
}
export function magic({scene,cam,bear,paw,train,wreath,reduce}){
 const fireworks=sky(scene)
 let jump=-5000,rush=-5000,shine=-5000
 const home=bear.position.clone()
 function puff(x,y,symbols){
  const host=document.querySelector('#room')
  for(let i=0;i<(reduce?4:22)&&host.childElementCount<100;i++){
   const el=document.createElement('span')
   el.textContent=symbols[i%symbols.length]
   const r=Math.random(),dx=(Math.random()-.5)*215
   el.style.cssText='position:absolute;pointer-events:none;left:'+x+'px;top:'+y+'px;color:'+(symbols[0]==='♥'?'#ffadb7':'#fff5d9')+';font-size:'+(10+18*r)+'px;text-shadow:0 0 9px #ffeeb0'
   host.append(el)
   const anim=el.animate(reduce?[{opacity:1},{opacity:0}]:[
    {transform:'translate(-50%,-50%) scale(.1)',opacity:0},
    {transform:'translate('+dx*.6+'px,-'+(24+67*r)+'px) rotate(54deg)',opacity:1,offset:.26},
    {transform:'translate('+dx+'px,'+(symbols[0]==='♥'?-180:118+150*r)+'px) rotate(210deg)',opacity:0}
   ],{duration:reduce?450:1500+r*1300,easing:'ease-out',fill:'both'})
   anim.onfinish=()=>el.remove()
  }
 }
 function tap(x,y,onTree){
  const t=performance.now()
  const ray=new T.Raycaster()
  ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},cam)
  const hit=(x,y,z,w,h,d)=>ray.ray.intersectsBox(new T.Box3().setFromCenterAndSize(new T.Vector3(x,y,z),new T.Vector3(w,h,d)))
  if(hit(-3.54,1.4,4.15,1.59,2.43,1.48)){
   jump=t;puff(x,y,'♥✦');return
  }
  if(ray.intersectObject(train,true).length){rush=t;puff(x,y,'✧✦');return}
  if(onTree)return
  if(hit(-3,4,-4.75,5.2,5.65,1)){
   fireworks.launch(t,126);fireworks.launch(t+410,325)
  }else if(hit(3.65,4,-4,4.6,6,2.7)||hit(3.7,1,4.5,2,2,1)){
   shine=t;puff(x,y,'✦✧')
  }else puff(x,y,'❄❅·')
 }
 function update(t,dt){
  if(!reduce||t-jump<2200){
   const u=Math.min(1,(t-jump)/2000)
   bear.position.y=home.y+(reduce?0:.39*Math.abs(Math.sin(u*2*Math.PI))*(1-u))
   bear.rotation.z=reduce?0:.14*Math.sin(u*4*Math.PI)*Math.sin(Math.PI*u)
   paw.rotation.z=.33+(reduce?0:Math.min(1,u*6,(1-u)*6)*(1.82+.43*Math.sin(u*8*Math.PI)))
  }
  if(!reduce){
   train.rotation.y+=dt*(.24+.58*Math.max(0,1-(t-rush)/4000))
   wreath.rotation.z=.12*Math.sin((t-shine)*.009)*Math.max(0,1-(t-shine)/2400)
  }
  if(!reduce||t-lastTap<3500)fireworks.render(t)
 }
 let lastTap=-5000
 return {update,tap(x,y,tree){lastTap=performance.now();tap(x,y,tree)}}
}
