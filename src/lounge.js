import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export function lounge(scene,lamp,glow){
 const wood=0x643722,cream=0xe6c392,moss=0x2c5a4c,brass=0xc18d45,red=0x882634
 let batches=new Map()
 function add(geo,color,x,y,z,ry=0,rx=0,rz=0){
  geo.rotateZ(rz);geo.rotateX(rx);geo.rotateY(ry);geo.translate(x,y,z)
  if(!batches.has(color))batches.set(color,[])
  batches.get(color).push(geo.index?geo.toNonIndexed():geo)
 }
 const block=(w,h,d,r=0)=>r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d)
 const cylinder=(r,h)=>new T.CylinderGeometry(r,r,h,28)
 const texture=document.createElement('canvas');texture.width=texture.height=128
 const g=texture.getContext('2d'),shade=g.createRadialGradient(64,64,0,64,64,64)
 shade.addColorStop(0,'#000b');shade.addColorStop(.58,'#0007');shade.addColorStop(1,'#0000')
 g.fillStyle=shade;g.fillRect(0,0,128,128)
 const shadow=new T.MeshBasicMaterial({map:new T.CanvasTexture(texture),transparent:true,depthWrite:false})
 function ground(x,z,w,d){
  const m=new T.Mesh(new T.PlaneGeometry(w,d),shadow)
  m.rotation.x=-Math.PI/2;m.position.set(x,.035,z);scene.add(m)
 }
 ground(0,0,5.3,4.8);ground(3.7,-3,6,3)
 for(const side of [-1,1]){
  add(block(.22,11,17),0x153934,side*10.5,5.4,2)
  for(let z=-5;z<11;z+=2)add(block(.2,10,.17),wood,side*10.32,5,z)
 }
 for(const h of [7.9,8.25])add(block(23,.21,.5),wood,0,h,-5.6)
 add(block(23,.2,30),0x503023,0,10.9,6)
 for(let x=-10;x<=10;x+=3)add(block(.25,.26,17),wood,x,10.67,2)
 // Upholstered reading corner with turned wood legs and loose cushions.
 function seat(x,z,angle,n,fabric){
  const width=n*1.14+.44
  function part(shape,color,u,y,v,rx=0,rz=0){
   add(shape,color,x+Math.cos(angle)*u+Math.sin(angle)*v,y,z-Math.sin(angle)*u+Math.cos(angle)*v,angle,rx,rz)
  }
  ground(x,z,width+1.55,2.6)
  for(const sign of [-1,1]){
   for(const end of [-.52,.52])part(cylinder(.075,.4),wood,sign*(width/2-.21),.2,end)
   part(block(.29,.72,1.51,.13),fabric,sign*(width/2-.11),.87,0)
  }
  part(block(width,.42,1.48,.14),fabric,0,.46,0)
  for(let i=0;i<n;i++){
   const u=(i-(n-1)/2)*1.14
   part(block(1.14,.35,1.18,.14),fabric,u,.76,.14)
   part(block(1.17,1.19,.41,.17),fabric,u,1.24,-.58,-.17)
   if(!i||i===n-1)part(block(.67,.64,.26,.125),i?red:cream,u,1.22,-.16,-.32,i?-.28:.26)
  }
 }
 seat(-4.2,-.5,.67,2,0x9e5535)
 seat(4.68,1.03,-.88,1,moss)
 // Low table, tea and books
 ground(-3.19,1.59,2.35,2)
 add(cylinder(.73,.12),wood,-3.19,.77,1.59)
 add(cylinder(.085,.74),brass,-3.19,.37,1.59)
 add(cylinder(.4,.08),wood,-3.19,.075,1.59)
 for(let i=0;i<2;i++)add(block(.58,.085,.39,.015),i?red:moss,-3.39,.88+i*.09,1.62,.28*i)
 add(cylinder(.17,.04),cream,-2.92,.85,1.54)
 add(cylinder(.105,.19),cream,-2.92,.955,1.54)
 add(cylinder(.09,.01),0x452113,-2.92,1.052,1.54)
 add(new T.TorusGeometry(.068,.017,8,20),cream,-2.81,.96,1.54)
 // Floor lamp and shaded light
 add(cylinder(.38,.09),brass,-5.25,.06,-2.3)
 add(cylinder(.04,3.2),brass,-5.25,1.62,-2.3)
 add(new T.CylinderGeometry(.42,.69,.86,36),0xffcc80,-5.25,3.22,-2.3)
 lamp(-5.25,2.86,-2.1,0xffb456,14,6)
 glow(scene,-5.25,3.15,-1.7,2.4)
 for(const x of [-8.25,7.68]){
  add(block(3.1,6.45,.36),wood,x,3.22,-5.43)
  for(const i of [-1,1])add(block(.14,6.6,1),wood,x+i*1.48,3.3,-5.12)
  for(let j=0;j<6;j++){
   add(block(3.15,.12,1.05),wood,x,.32+j*1.2,-5.06)
   if(j===5)break
   for(let k=0;k<12;k++){
    const h=.48+Math.random()*.53,u=x-1.27+k*.226
    add(block(.2,h,.51),[moss,red,cream,0x263749,0x89532c][(j+k)%5],u,.39+1.2*j+h/2,-4.91)
    add(block(.2,.027,.02),brass,u,.48+1.2*j,-4.65)
   }
  }
 }
 // A cedar sled and a scarf-wearing bear, just beyond the edge of the rug.
 const oval=(a,b,c)=>new T.SphereGeometry(1,20,14).scale(a,b,c)
 const fur=0xb2693f,black=0x201511
 ground(-3.54,4.12,2.7,2.3)
 for(const d of [-1,1]){
  add(block(.105,.11,2.04,.045),brass,-3.54+d*.57,.12,4.12)
  for(const z of [3.6,4.62])add(block(.1,.32,.12),red,-3.54+d*.57,.27,z)
  add(new T.TorusGeometry(.22,.055,8,18,Math.PI),brass,-3.54+d*.57,.34,5.13,Math.PI/2,0,Math.PI/2)
 }
 for(let i=-2;i<=2;i++)add(block(.251,.11,1.9,.035),wood,-3.54+i*.27,.45,4.12)
 const roomParts=batches
 batches=new Map()
 add(oval(.49,.58,.37),fur,-3.54,1,4.06)
 add(oval(.31,.39,.18),cream,-3.54,.97,4.29)
 add(oval(.52,.46,.45),fur,-3.54,1.78,4.08)
 for(const d of [-1,1]){
  add(oval(.17,.18,.12),fur,-3.54+d*.38,2.12,4.08)
  add(oval(.11,.11,.06),cream,-3.54+d*.38,2.12,4.16)
  add(oval(.052,.056,.05),black,-3.54+d*.2,1.86,4.495)
  if(d<0)add(oval(.19,.37,.2),fur,-3.54+d*.47,1.09,4.15,0,-.36,d*.32)
  add(oval(.21,.23,.32),fur,-3.54+d*.29,.73,4.46)
  add(oval(.14,.14,.045),cream,-3.54+d*.29,.74,4.75)
 }
 add(oval(.24,.16,.12),cream,-3.54,1.66,4.49)
 add(oval(.087,.06,.045),black,-3.54,1.73,4.61)
 add(new T.TorusGeometry(.367,.105,10,32),red,-3.54,1.395,4.07,0,Math.PI/2)
 add(block(.19,.56,.075,.035),red,-3.3,1.17,4.48,0,-.14,.15)
 const bear=new T.Group(),paw=new T.Group()
 bear.position.set(-3.54,.52,4.06)
 scene.add(bear);bear.add(paw);paw.position.set(.38,.85,.13)
 const arm=new T.Mesh(oval(.19,.37,.2),new T.MeshStandardMaterial({color:fur}))
 arm.position.y=-.28;paw.add(arm);paw.rotation.z=.33
 for(const [color,shapes] of batches){
  const geo=mergeGeometries(shapes).translate(3.54,-.52,-4.06)
  bear.add(new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.94})))
  shapes.forEach(s=>s.dispose())
 }
 batches=roomParts
 // Brass lanterns, cushions and a checkered throw in the foreground.
 for(const [x,z,h] of [[3.27,4.36,1.27],[4.18,4.61,.87],[-4.69,3.28,1.45]]){
  ground(x,z,1.3,1.1)
  for(const y of [.11,h])add(block(.69,.12,.69,.04),brass,x,y,z)
  for(const i of [-1,1])for(const j of [-1,1])add(block(.048,h,.048),wood,x+i*.29,h/2,z+j*.29)
  add(new T.ConeGeometry(.49,.34,4),wood,x,h+.215,z,Math.PI/4)
  add(new T.TorusGeometry(.113,.024,8,20),brass,x,h+.45,z)
  add(cylinder(.164,h*.44),cream,x,.17+h*.22,z)

  glow(scene,x,.3+h*.44,z+.1,1.5)
 }
 lamp(3.67,1.06,4.41,0xff9c42,5,4)
 add(block(2.32,.035,1.64,.015),red,1.18,.035,5.41)
 for(let i=-3;i<=3;i++)add(block(.036,.008,1.63),cream,1.18+i*.32,.059,5.41)
 for(let j=-2;j<=2;j++)add(block(2.3,.009,.036),brass,1.18,.063,5.41+j*.31)
 add(block(.97,.28,.71,.135),cream,1.73,.21,5.34,.24)
 add(block(.84,.3,.67,.14),moss,1.17,.39,5.46,-.29,0,-.3)
 // A working miniature railway inside the carpet border.
 for(const radius of [2.83,3.13])add(new T.TorusGeometry(radius,.024,6,100),brass,0,.082,0,0,Math.PI/2)
 for(let i=0;i<82;i++){
  const a=i*Math.PI/41
  add(block(.085,.038,.52),wood,2.98*Math.sin(a),.051,2.98*Math.cos(a),a)
 }
 const train=new T.Group()
 scene.add(train)
 const material=new Map()
 for(let i=0;i<3;i++){
  const car=new T.Group(),a=-i*.303
  car.rotation.y=a;car.position.set(2.98*Math.sin(a),.1,2.98*Math.cos(a));train.add(car)
  function part(shape,color,x,y,z){
   if(!material.has(color))material.set(color,new T.MeshStandardMaterial({color}))
   const m=new T.Mesh(shape,material.get(color));car.add(m);m.position.set(x,y,z)
  }
  part(block(.84,.1,.42),wood,0,.19,0)
  for(const x of [-.26,.26])part(cylinder(.113,.46).rotateX(Math.PI/2),black,x,.115,0)
  if(!i){
   part(cylinder(.167,.51).rotateZ(Math.PI/2),red,.153,.38,0)
   part(cylinder(.077,.23),black,.29,.61,0)
   part(cylinder(.106,.055),brass,.29,.73,0)
   part(block(.32,.42,.38),moss,-.238,.44,0)
   part(block(.395,.06,.46),red,-.238,.69,0)
   part(block(.18,.17,.39),0xffcc80,-.24,.515,0)
   glow(car,.43,.415,0,.37)
  }else{
   part(block(.72,.22,.38),i===1?moss:red,0,.34,0)
   for(const d of [-1,1]){
    part(block(.28,.21,.31),d===1?cream:red,d*.16,.545,0)
    part(block(.05,.23,.32),brass,d*.16,.545,0)
   }
  }
 }
 for(const [color,shapes] of batches){
  const geo=mergeGeometries(shapes)
  scene.add(new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.74,emissive:color===0xffcc80?0xd68739:0})))
  shapes.forEach(s=>s.dispose())
 }
 return {train,bear,paw}
}
