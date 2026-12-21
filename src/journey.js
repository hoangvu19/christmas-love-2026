import * as T from 'three'
export function room(host,select){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(44,1,.1,60)
 const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
 renderer.setPixelRatio(Math.min(1.75,devicePixelRatio))
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.15
 host.append(renderer.domElement)
 scene.background=new T.Color(0x092038)
 const rnd=Math.random,pi=Math.PI,group=new T.Group(),parcels=new T.Group()
 scene.add(group,parcels)
 const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(1,22,16)
 const mat=(color,roughness=.66,metalness=.06)=>new T.MeshStandardMaterial({color,roughness,metalness})
 const lit=color=>new T.MeshBasicMaterial({color,toneMapped:false})
 function put(parent,geometry,material,x,y,z){
  let m=new T.Mesh(geometry,material)
  m.position.set(x,y,z);parent.add(m);return m
 }
 function box(x,y,z,w,h,d,m,p=scene){
  const obj=put(p,cube,typeof m==='number'?mat(m):m,x,y,z)
  obj.scale.set(w,h,d);return obj
 }
 function lamp(x,y,z,color,power,range){
  const l=new T.PointLight(color,power,range);scene.add(l);l.position.set(x,y,z);return l
 }
 const gold=mat(0xf5b954,.26,.47),wine=mat(0x9d1832,.4),oak=mat(0x49231a),ice=lit(0x244769)
 const c=document.createElement('canvas');c.width=c.height=128
 const ctx=c.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64)
 ;['#fff','#ffb94077','#ffa42121','#ffba3400'].forEach((v,i)=>grad.addColorStop([0,.12,.4,1][i],v))
 ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
 const halo=new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 function glow(parent,x,y,z,r){
  let m=new T.Sprite(halo);parent.add(m);m.position.set(x,y,z);m.scale.setScalar(r)
 }
 scene.add(new T.HemisphereLight(0xffecd4,0x784042,1.25))
 const moon=new T.DirectionalLight(0xb7dbff,1.4)
 moon.position.set(-4,7,3);scene.add(moon)
 const hearth=lamp(4.35,1,-2,0xff751d,31,7)
 const warm=lamp(1,3,3,0xffbc69,19,9)
 lamp(-3,4,-2,0x9fcafe,16,8)
 // Walnut planks, raised wall mouldings and an inset winter window
 for(let i=-19;i<20;i++)box(i*.63,-.09,0,.623,.16,23,i%2?0x72452e:0x67412e)
 box(0,5,-6,32,12,.2,0x17403b)
 for(let i=-10;i<=10;i++)box(i*1.35,4,-5.8,.055,8,.12,oak)
 for(let y of [.16,1.5,7.55])box(0,y,-5.7,30,.15,.24,oak)
 box(-3,4,-5.45,5.2,5.65,.15,ice)
 put(scene,ball,lit(0xffedcc),-4.1,5.85,-5.28).scale.set(.48,.48,.03)
 glow(scene,-4.1,5.85,-5.1,2.2)
 for(let i=0;i<14;i++){
  let h=.8+rnd()*1.7
  put(scene,new T.ConeGeometry(.48,h,7),lit(0x102a36),-5.35+i*.36,1.25+h/2,-5.15)
 }
 const flakes=new Float32Array(900)
 for(let i=0;i<900;i+=3)flakes.set([-5.55+rnd()*5.05,1.3+rnd()*5.45,-4.67+rnd()*.25],i)
 const snow=new T.BufferGeometry();snow.setAttribute('position',new T.BufferAttribute(flakes,3))
 scene.add(new T.Points(snow,new T.PointsMaterial({color:0xdaf5ff,size:.043})))
 for(let x of [-5.6,-4.3,-3,-1.7,-.4])box(x,4,-4.35,.12,5.8,.18,oak)
 for(let y of [1.2,3.7,5.4,6.8])box(-3,y,-4.3,5.5,.13,.2,oak)
 box(-3,1.1,-4.3,5.8,.18,.74,0xae7341)
 for(let i=0;i<18;i++)box(-6.8+i*.105,3.8,-4+.12*Math.sin(i*2),.115,7.6,.2,wine)
 box(4.5,1.46,-4.1,4.2,2.95,1.65,0xbd9064)
 box(4.5,1.2,-3.24,2.95,2.32,.15,0x1b1011)
 box(4.5,3,-4.05,4.65,.25,2,oak)
 for(let i=0;i<10;i++){
  let x=3.36+i*.25
  put(scene,new T.ConeGeometry(.19,.56+rnd()*.9,9),lit(i%2?0xffac32:0xff7122),x,.62,-3).rotation.z=.23*Math.sin(i)
  glow(scene,x,.76,-2.74,1.7)
 }
 for(let x of [2.8,3.15,5.7,6.05]){
  const h=.35+rnd()*.52
  box(x,3.1+h/2,-3.6,.18,h,.18,0xffe1ab)
  glow(scene,x,3.19+h,-3.6,.84)
 }
 put(scene,new T.TorusGeometry(1.14,.25,12,60),mat(0x125436),4.5,5.32,-5)
 for(let i=0;i<24;i++)put(scene,ball,i%3?gold:wine,4.5+1.14*Math.cos(i*pi/12),5.32+1.14*Math.sin(i*pi/12),-4.74).scale.setScalar(.1)
 for(let i=0;i<3;i++){
  const rug=put(scene,new T.CircleGeometry(3.4-i*.09,96),i===1?gold:wine,0,.012+i*.006,0)
  rug.rotation.x=-pi/2
 }
 window.goal=48
 // Dense evergreen branches batched into one draw call
 const needles=new T.InstancedMesh(new T.ConeGeometry(1,1,6),mat(0xffffff),3100)
 const dummy=new T.Object3D(),up=new T.Vector3(0,1,0)
 for(let i=0;i<3100;i++){
  const h=rnd(),a=i*2.4,r=(1-h)*1.93*(.47+.51*rnd()),s=.13+.26*(1-h)
  dummy.position.set(r*Math.cos(a),.74+5.34*h,r*Math.sin(a))
  dummy.quaternion.setFromUnitVectors(up,new T.Vector3(Math.cos(a),rnd()*.8-.49+h*.76,Math.sin(a)).normalize())
  dummy.scale.set(s*.38,s*2.4,s*.38);dummy.updateMatrix()
  needles.setMatrixAt(i,dummy.matrix)
  needles.setColorAt(i,new T.Color().setHSL(.385+rnd()*.055,.48+rnd()*.31,.08+rnd()*.15))
 }
 group.add(needles)
 const lights=new T.InstancedMesh(new T.SphereGeometry(.032,8,6),lit(0xffefbd),270)
 group.add(lights)
 for(let i=0;i<270;i++){
  let h=i/280,a=h*54,r=2.11*(1-h)+.085
  dummy.position.set(Math.cos(a)*r,.7+h*5.45,Math.sin(a)*r)
  dummy.scale.setScalar(1);dummy.updateMatrix();lights.setMatrixAt(i,dummy.matrix)
  if(i%2===0)glow(group,...dummy.position.toArray(),.48+rnd()*.46)
 }
 const cherry=mat(0xdc1639,.19,.28),pearl=mat(0xffedd2,.2,.3)
 for(let i=0;i<84;i++){
  let h=(i+.4)/92,a=i*2.4,r=2.13*(1-h)+.1
  let x=r*Math.cos(a),z=r*Math.sin(a),y=.73+h*5.43
  const size=.09+rnd()*.105
  put(group,ball,[cherry,gold,cherry,pearl][i%4],x,y,z).scale.setScalar(size)
  box(x,y+size,z,.064,.071,.064,gold,group)
 }
 const star=new T.Shape()
 for(let i=0;i<10;i++){let a=i*pi/5+pi/2,r=i%2?.18:.44;star[i?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a))}
 star.closePath()
 put(scene,new T.ExtrudeGeometry(star,{depth:.08,bevelThickness:.045,bevelSize:.027}),lit(0xffdf80),0,6.35,0)
 glow(scene,0,6.36,.19,2.3)
 for(let [x,z,w,h,color] of [[-1.65,1.05,.87,.98,wine],[-.75,1.94,1,.59,pearl],[.38,2,1.02,.86,wine],[1.54,1.27,.92,.67,mat(0x185244)]]){
  const p=new T.Group();parcels.add(p);p.position.set(x,.04,z);p.rotation.y=x*.23
  box(0,h/2,0,w,h,w,color,p);box(0,h,0,w+.05,.12,w+.05,color,p)
  box(0,h/2,0,.13,h+.16,w+.07,gold,p);box(0,h/2,0,w+.07,h+.16,.13,gold,p)
  for(let k of [-1,1]){let bow=put(p,new T.TorusGeometry(.132,.031,8,24),gold,k*.14,h+.19,0);bow.scale.set(1.3,.65,1);bow.rotation.z=k*.5}
 }
 const frames=[]
 function hang(images){
  if(frames.length)return
  images.forEach(({img,i},j)=>{
   const f=new T.Group(),a=[-.74,.38,-.22][j],y=[2.38,3.18,4.28][j],r=2.58-(y-.7)*.375
   f.position.set(r*Math.sin(a),y,r*Math.cos(a))
   f.rotation.set(0,a,[.12,-.1,.08][j])
   group.add(f);frames.push(f);f.userData.index=i
   box(0,0,0,.69,.85,.05,gold,f)
   box(0,0,.036,.64,.8,.025,lit(0xfff3d9),f)
   box(0,.57,0,.014,.31,.014,gold,f)
   const paint=()=>{
    const w=img.naturalWidth,h=img.naturalHeight
    if(!w||!h)return
    const c=document.createElement('canvas'),ratio=Math.min(480/w,600/h)
    c.width=w*ratio;c.height=h*ratio
    c.getContext('2d').drawImage(img,0,0,c.width,c.height)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    const size=Math.min(.586/w,.71/h)
    put(f,new T.PlaneGeometry(w*size,h*size),new T.MeshBasicMaterial({map,toneMapped:false}),0,.014,.055)
   }
   if(img.complete)paint();else img.addEventListener('load',paint,{once:true})
  })
 }
 window.goal=78
 let wide,zoom=0,open=false,drag,angle=0,prev=0
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 function resize(){
  cam.aspect=innerWidth/innerHeight;wide=cam.aspect>=1.2
  cam.fov=wide?44:Math.max(46,2*Math.atan(.235/cam.aspect)*180/pi)
  cam.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)
 }
 resize();addEventListener('resize',resize)
 host.onpointerdown=e=>{host.setPointerCapture(e.pointerId);drag={x:e.clientX,start:angle}}
 host.onpointermove=e=>{if(drag)angle=drag.start+(e.clientX-drag.x)*.011}
 host.onpointercancel=()=>drag=null
 host.onpointerup=e=>{
  if(!drag)return
  const tap=Math.abs(e.clientX-drag.x)<9;drag=null
  if(!tap)return
  const ray=new T.Raycaster()
  ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam)
  for(const f of frames){
   if(f.getWorldPosition(new T.Vector3()).z>0&&ray.intersectObject(f,true).length){select(f.userData.index);return}
  }
  if(ray.intersectObject(parcels,true).length)select()
 }
 function frame(t){
  if(document.hidden||document.querySelector('dialog[open]'))return
  const dt=Math.min(.05,(t-prev)/1000);prev=t
  zoom+=((open?1:0)-zoom)*(reduce?1:dt*3)
  cam.position.set(0,3.5-zoom*.9,(wide?10.7:11.8)-zoom*.95)
  cam.lookAt(wide?-cam.aspect*1.82:0,wide?3.1-zoom*.5:1.79+zoom*.53,0)
  if(!reduce){
   if(!drag)angle+=dt*.075
   hearth.intensity=33+Math.sin(t*.008)*4
   halo.opacity=.84+.14*Math.sin(t*.003)
   for(let i=1;i<900;i+=3){flakes[i]-=dt*(.35+i%5*.12);if(flakes[i]<1.3)flakes[i]=6.78}
   snow.attributes.position.needsUpdate=true
  }
  group.rotation.y=angle;warm.intensity=19+zoom*12;renderer.render(scene,cam)
 }
 frame(0);renderer.setAnimationLoop(frame)
 return images=>{open=true;hang(images)}
}
