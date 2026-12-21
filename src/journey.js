import {presents} from './content.js'
import {candles,magic} from './magic.js'
import {fire} from './hearth.js'
import {lounge} from './lounge.js'
import * as T from 'three'
export function room(host,select){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(44,1,.1,60)
 const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
 renderer.setPixelRatio(Math.min(1.75,devicePixelRatio))
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.15
 host.append(renderer.domElement)
 scene.background=new T.Color(0x0c1918)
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
 const burst=new T.Sprite(halo.clone());scene.add(burst)
 const hearth=lamp(3.5,1.1,-1.9,0xff7417,31,7)
 const warm=lamp(1,3,3,0xffbc69,19,9)
 lamp(-3,4,-2,0x9fcafe,16,8)
 // Walnut planks, raised wall mouldings and an inset winter window
 for(let i=-19;i<20;i++)box(i*.63,-.09,6,.623,.16,36,i%2?0x72452e:0x67412e)
 box(0,5,-6,32,18,.2,0x17403b)
 for(let i=-10;i<=10;i++)box(i*1.35,5,-5.8,.055,16,.12,oak)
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
 const first=scene.children.length
 box(4.5,1.46,-4.1,4.2,2.95,1.65,0xbd9064)
 box(4.5,1.2,-3.24,2.95,2.32,.15,0x1b1011)
 box(4.5,3,-4.05,4.65,.25,2,oak)
 // Mantel, cast iron grate, split logs, moving tongues of fire
 for(let y of [.12,.29,2.66,2.86])box(4.5,y,-3.13,4.46,.145,.53,oak)
 for(let x of [2.72,6.28]){
  box(x,1.48,-3.13,.36,2.34,.25,0x995837)
  for(let y of [.49,2.43])box(x,y,-3.08,.54,.13,.32,gold)
 }
 for(let i=0;i<4;i++){
  const log=put(scene,new T.CylinderGeometry(.13,.16,1.95,12),mat(0x3d2017),4.46,.31+i*.09,-2.9+i*.065)
  log.rotation.set(0,i%2?.28:-.28,pi*.5+(i%2?.11:-.11))
 }
 const burn=fire(scene,hearth)
 burn(0)
 glow(scene,4.5,.69,-2.48,2.34)
 for(let x=3.4;x<5.72;x+=.27)box(x,.48,-2.32,.038,.81,.04,0x201617)
 box(4.5,.77,-2.31,2.53,.052,.05,0x201617)
 const spots=[]
 for(let x of [2.8,3.15,5.7,6.05]){
  const h=.35+rnd()*.52
  put(scene,new T.CylinderGeometry(.108,.114,h,18),mat(0xffe1ab),x,3.1+h/2,-3.6)
  spots.push([x-.87,3.1+h,-3.6])
  glow(scene,x,3.19+h,-3.6,.84)
 }
 const wreath=new T.Group()
 wreath.position.set(4.5,5.32,-5);scene.add(wreath)
 put(wreath,new T.TorusGeometry(1.14,.21,12,60),mat(0x125436),0,0,0)
 const leaves=new T.InstancedMesh(new T.ConeGeometry(.098,.56,6),mat(0xffffff),480)
 const leaf=new T.Object3D()
 for(let i=0;i<leaves.count;i++){
  const a=i*2.4,r=.97+rnd()*.35
  leaf.position.set(r*Math.cos(a),r*Math.sin(a),.14+rnd()*.14)
  leaf.rotation.set(.34*rnd(),0,a+.92*(rnd()-.5))
  leaf.updateMatrix();leaves.setMatrixAt(i,leaf.matrix)
  leaves.setColorAt(i,new T.Color().setHSL(.39,.62,.1+.14*rnd()))
 }
 wreath.add(leaves)
 for(let i=0;i<36;i++){
  const a=i*pi/18,x=1.14*Math.cos(a),y=1.14*Math.sin(a)
  if(i%2){put(wreath,ball,lit(0xffe399),x,y,.39).scale.setScalar(.039);glow(wreath,x,y,.4,.55)}
  else if(i%4===0)put(wreath,ball,gold,x,y,.37).scale.setScalar(.114)
  else for(let j=0;j<3;j++)put(wreath,ball,wine,x+.083*Math.cos(j*2.1),y+.083*Math.sin(j*2.1),.39).scale.setScalar(.09)
 }
 for(const d of [-1,1]){
  const loop=put(wreath,new T.TorusGeometry(.205,.082,10,26),wine,d*.285,1.21,.48)
  loop.scale.set(1.52,.88,1);loop.rotation.z=d*.35
  box(d*.16,.87,.46,.17,.68,.06,wine,wreath).rotation.z=d*.44
  box(d*.43,-1.43,.35,.02,.48,.02,gold,wreath)
  put(wreath,new T.CylinderGeometry(.07,.19,.26,20),gold,d*.43,-1.7,.35)
  put(wreath,ball,gold,d*.43,-1.85,.35).scale.setScalar(.052)
 }
 put(wreath,ball,gold,0,1.16,.55).scale.setScalar(.155)
 const mantel=scene.children.slice(first)
 for(const obj of mantel)obj.position.x-=.87
 // Pine garland and brass light strings
 for(let i=0;i<35;i++){
  const x=1.45+i*.13,y=3.16-.24*Math.abs(Math.sin(i*pi/17))
  put(scene,ball,i%6===2?wine:mat(0x164734),x,y,-2.98).scale.setScalar(.135)
  if(i%3===0)glow(scene,x,y,-2.8,.53)
 }
 for(let i=0;i<32;i++){
  const x=-6.4+i*.41,y=7.65-.65*Math.abs(Math.sin(i*pi/10))
  put(scene,ball,lit(0xffd698),x,y,-4.05).scale.setScalar(.048)
  glow(scene,x,y,-4,.67)
 }
 for(let i=0;i<3;i++){
  const rug=put(scene,new T.CircleGeometry(3.4-i*.09,96),i===1?gold:wine,0,.012+i*.006,0)
  rug.rotation.x=-pi/2
 }
 const {train,bear,paw}=lounge(scene,lamp,glow)
 const flicker=candles(scene,[...spots,[3.27,.17+1.27*.44,4.36],[4.18,.17+.87*.44,4.61],[-4.69,.17+1.45*.44,3.28]])
 flicker(0)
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
 const topper=new T.Group();scene.add(topper)
 put(topper,new T.ExtrudeGeometry(star,{depth:.08,bevelThickness:.045,bevelSize:.027}),lit(0xffdf80),0,6.35,0)
 glow(topper,0,6.36,.19,2.3)
 // Pearl swags, velvet bows and small hanging gold stars.
 const beads=new T.InstancedMesh(new T.SphereGeometry(.038,8,6),pearl,450)
 for(let j=0;j<450;j++){
  const row=Math.floor(j/150),a=j%150*pi/75
  const y=1.62+row*1.31+.22*Math.cos(6*a+row),r=2.48-.35*y
  dummy.position.set(r*Math.sin(a),y,r*Math.cos(a))
  dummy.scale.setScalar(j%5===0?1.38:1);dummy.updateMatrix();beads.setMatrixAt(j,dummy.matrix)
 }
 group.add(beads)
 const bowLoop=new T.TorusGeometry(.135,.043,7,18)
 const littleStar=new T.ExtrudeGeometry(star,{depth:.07,bevelEnabled:false})
 for(let j=0;j<18;j++){
  const row=Math.floor(j/6),a=j*pi/3+row*.49
  const y=1.95+row*1.35+.19*Math.cos(3*a),r=2.51-.353*y
  const charm=new T.Group();group.add(charm)
  charm.position.set(Math.sin(a)*r,y,Math.cos(a)*r)
  charm.rotation.y=a
  if(j%2){
   put(charm,littleStar,gold,0,0,0).scale.setScalar(.47)
   box(0,.24,0,.012,.21,.012,gold,charm)
  }else{
   for(const d of [-1,1]){
    const loop=put(charm,bowLoop,cherry,.14*d,.045,0)
    loop.scale.set(1.18,.68,1);loop.rotation.z=d*.33
    box(.08*d,-.119,0,.092,.27,.025,wine,charm).rotation.z=d*.41
   }
   put(charm,ball,gold,0,0,.05).scale.setScalar(.072)
  }
 }
 // Apply a quadratic deflection to each branch and decoration in tree-local space.
 const dynamic=[needles,lights,beads].map(mesh=>{
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  return {mesh,rest:mesh.instanceMatrix.array.slice()}
 })
 const ornaments=group.children.filter(obj=>!obj.isInstancedMesh).map(obj=>({obj,rest:obj.position.clone(),orientation:obj.quaternion.clone()}))
 // Arc-length preserving spine, adapted from christmas-2026-/ChristmasScene.
 const L=6.35
 let sway=0,lean=0,vx=0,vz=0,still=true,turning=0
 const tip=new T.Vector3(0,L,0),point=new T.Vector3(),q=new T.Quaternion()
 const pivot=new T.Vector3(0,L,0)
 function bend(dt){
  const tx=drag?.dx||0,tz=drag?.dz||0
  if(still&&!tx&&!tz&&!vx&&!vz)return
  if(reduce){sway=tx;lean=tz;vx=vz=0}
  else for(let left=dt;left>0;){
   const step=Math.min(left,1/120);left-=step
   vx+=((tx-sway)*55-vx*5.8)*step
   vz+=((tz-lean)*55-vz*5.8)*step
   sway+=vx*step;lean+=vz*step
  }
  still=!tx&&!tz&&Math.abs(sway)+Math.abs(lean)+Math.abs(vx)+Math.abs(vz)<.003
  if(still)sway=lean=vx=vz=0
  const arc=Math.min(1.65,Math.hypot(sway,lean)*.53)
  const len=Math.hypot(sway,lean*.95)||1
  const wx=sway/len,wz=lean*.95/len
  // Rotate the bend direction back into the spinning tree's local frame.
  const c=Math.cos(angle),s=Math.sin(angle)
  const dx=c*wx-s*wz,dz=s*wx+c*wz
  let sin,cos,radial,vertical
  function section(y){
   const h=Math.min(1,Math.max(0,y/L)),a=arc*h
   sin=Math.sin(a);cos=Math.cos(a)
   radial=arc?L*(1-cos)/arc:0
   vertical=arc?L*sin/arc:y
  }
  function transform(x,y,z,position){
   const delta=(cos-1)*(dx*x+dz*z)+sin*y+(position?radial:0)
   return point.set(x+dx*delta,cos*y-sin*(dx*x+dz*z)+(position?vertical:0),z+dz*delta)
  }
  for(const {mesh,rest} of dynamic){
   const m=mesh.instanceMatrix.array
   for(let i=0;i<m.length;i+=16){
    section(rest[i+13])
    for(let j=i;j<i+12;j+=4)transform(rest[j],rest[j+1],rest[j+2],false).toArray(m,j)
    transform(rest[i+12],0,rest[i+14],true).toArray(m,i+12)
   }
   mesh.instanceMatrix.needsUpdate=true
  }
  for(const {obj,rest,orientation} of ornaments){
   section(rest.y)
   obj.position.copy(transform(rest.x,0,rest.z,true))
   if(!obj.isSprite){
    const half=.5*arc*Math.min(1,rest.y/L),k=Math.sin(half)
    obj.quaternion.set(dz*k,0,-dx*k,Math.cos(half)).multiply(orientation)
   }
  }
  section(L)
  tip.set(wx*radial,vertical,wz*radial)
  const k=Math.sin(arc/2)
  q.set(wz*k,0,-wx*k,Math.cos(arc/2))
  topper.quaternion.copy(q)
  topper.position.copy(tip).sub(point.copy(pivot).applyQuaternion(q))
 }
 function treeHit(e){
  const x=e.clientX/innerWidth*2-1,y=1-e.clientY/innerHeight*2
  const p=point.copy(tip).project(cam)
  const nearTip=Math.abs(x-p.x)<.28&&Math.abs(y-p.y)<.25
  const depth=cam.position.distanceTo(tip)
  const units=2*depth*Math.tan(cam.fov*pi/360)/innerHeight
  for(let i=0;i<=16;i++){
   const h=i/16,w=h*h
   p.set(tip.x*w,L*h+(tip.y-L)*w,tip.z*w).project(cam)
   const radius=(2.1*Math.pow(1-h,1.12)+.24)*2/(units*innerWidth)
   if(Math.abs(x-p.x)<radius&&Math.abs(y-p.y)<.14)return {nearTip,units}
  }
  return null
 }
 const giftPalette={wine,gold,cream:pearl,pine:mat(0x185244),blue:mat(0x244167)}
 for(const [x,z,w,h,paper,tie,yaw] of presents){
  const color=giftPalette[paper],ribbon=giftPalette[tie]
  const p=new T.Group();parcels.add(p);p.position.set(x,z>3?0:.04,z);p.rotation.y=yaw
  box(0,h/2,0,w,h,w,color,p);const lid=new T.Group()
  lid.position.y=h;lid.userData.base=h;p.userData.lid=lid;p.add(lid)
  box(0,0,0,w+.06,.145,w+.06,color,lid)
  box(0,0,0,.135,.15,w+.07,ribbon,lid)
  box(0,0,0,w+.07,.15,.135,ribbon,lid)
  box(0,h+.002,0,w*.86,.01,w*.86,lit(0xffdc83),p)
  box(0,h/2,0,.13,h,w+.07,ribbon,p);box(0,h/2,0,w+.07,h,.13,ribbon,p)
  for(let k of [-1,1]){let bow=put(lid,new T.TorusGeometry(.132,.031,8,24),ribbon,k*.14,.19,0);bow.scale.set(1.3,.65,1);bow.rotation.z=k*.5}
 }
 window.goal=78
 let wide,zoom=0,open=false,drag,angle=0,prev=0
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 const effects=magic({scene,cam,bear,paw,train,wreath,reduce})
 let far=false,spread=0
 const hint=document.querySelector('#hint')
 function switchView(){
  if(open||document.querySelector('dialog[open]'))return
  far=!far
  hint.textContent=far?'Chạm đúp để về gần cây':'Chạm đúp để xem toàn cảnh'
 }
 function resize(){
  cam.aspect=innerWidth/innerHeight;wide=cam.aspect>=1.2
  cam.fov=Math.max(40,2*Math.atan(.287/cam.aspect)*180/pi)
  cam.setViewOffset(innerWidth,innerHeight,0,innerHeight*(wide?.042:.112),innerWidth,innerHeight)
  cam.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)
 }
 resize();addEventListener('resize',resize)
 let pending=null
 const cancelTap=()=>{if(pending)clearTimeout(pending.timer);pending=null}
 function giftAt(e){
  const ray=new T.Raycaster()
  ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam)
  const hit=ray.intersectObject(parcels,true)[0]
  if(!hit)return -1
  let p=hit.object
  while(p.parent!==parcels)p=p.parent
  return parcels.children.indexOf(p)
 }
 host.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||open){drag=null;cancelTap();return}
  host.setPointerCapture(e.pointerId)
  const gift=giftAt(e),tree=gift<0?treeHit(e):null
  drag={id:e.pointerId,x:e.clientX,last:e.clientX,y:e.clientY,time:e.timeStamp,moved:false,tree,gift,mode:tree?.nearTip?'bend':null,dx:0,dz:0}
  if(tree&&!reduce)vx+=(e.clientX<innerWidth/2?1:-1)*2.2
 }
 host.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(Math.hypot(dx,dy)>8){drag.moved=true;cancelTap()}
  if(!drag.moved||drag.gift>=0)return
  if(!drag.mode)drag.mode=!drag.tree||Math.abs(dx)>Math.abs(dy)*1.25?'rotate':'bend'
  if(drag.mode==='rotate')turning+=(e.clientX-drag.last)*(drag.tree ? .012 : .009)
  else{
   drag.dx=T.MathUtils.clamp(dx*drag.tree.units,-2.2,2.2)
   drag.dz=T.MathUtils.clamp(dy*drag.tree.units,-.8,2.8)
  }
  drag.last=e.clientX
 }
 host.onpointercancel=()=>{drag=null;cancelTap()}
 host.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null}
 host.onpointerup=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const down=drag;drag=null
  const {clientX:x,clientY:y,timeStamp:time}=e
  if(down.moved||Math.hypot(x-down.x,y-down.y)>10||time-down.time>450){cancelTap();return}
  if(pending&&time-pending.time<=330&&Math.hypot(x-pending.x,y-pending.y)<42){
   cancelTap();switchView();return
  }
  cancelTap()
  const index=down.gift===giftAt(e)?down.gift:-1
  pending={x,y,time,timer:setTimeout(()=>{
   pending=null
   if(index>=0&&!open)select(index)
   else if(!open)effects.tap(x,y,down.tree)
  },340)}
 }
 let chosen=null,elapsed=0
 function lift(index){
  cancelTap()
  if(chosen){chosen.rotation.set(0,0,0);chosen.position.y=chosen.userData.base}
  chosen=parcels.children[index]?.userData.lid||null
  elapsed=0;open=!!chosen
 }
 function frame(t){
  if(document.hidden||document.querySelector('dialog[open]'))return
  const dt=Math.min(.05,(t-prev)/1000);prev=t
  zoom+=((open?1:0)-zoom)*(reduce?1:dt*3)
  spread+=((far&&!open?1:0)-spread)*(reduce?1:dt*3)
  cam.position.set(0,7.55+spread*.56+zoom*.42,16.25+spread*(wide?4:9)-zoom*2.95)
  cam.lookAt(0,3.32-zoom*.72,0)
  if(chosen){
   elapsed+=dt
   const u=reduce?1:Math.min(1,elapsed/1.05),k=1-(1-u)**3
   chosen.position.y=chosen.userData.base+1.24*k+.17*Math.sin(u*pi)
   chosen.rotation.set(-.68*k,0,.24*k)
   burst.position.copy(chosen.parent.position);burst.position.y+=chosen.userData.base+.15
   burst.scale.setScalar(2.6*k);burst.material.opacity=.85*k
  }else burst.material.opacity=0
  if(!reduce){
   if(!drag||(drag.tree&&drag.mode!=='rotate'))turning+=dt*.115
   burn(t)
   halo.opacity=.84+.14*Math.sin(t*.003)
   for(let i=1;i<900;i+=3){flakes[i]-=dt*(.35+i%5*.12);if(flakes[i]<1.3)flakes[i]=6.78}
   snow.attributes.position.needsUpdate=true
  }
  effects.update(t,dt)
  if(!reduce)flicker(t)
  angle=reduce?turning:angle+(turning-angle)*(1-Math.pow(.88,dt*60))
  bend(dt)
  group.rotation.y=angle;warm.intensity=19+zoom*12;renderer.render(scene,cam)
 }
 frame(0);renderer.setAnimationLoop(frame)
 return lift
}
