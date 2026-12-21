import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export function lounge(scene,lamp,glow){
 const wood=0x643722,cream=0xe6c392,moss=0x2c5a4c,brass=0xc18d45,red=0x882634
 const batches=new Map()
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
 for(const [color,shapes] of batches){
  const geo=mergeGeometries(shapes)
  scene.add(new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.74,emissive:color===0xffcc80?0xd68739:0})))
  shapes.forEach(s=>s.dispose())
 }
}
