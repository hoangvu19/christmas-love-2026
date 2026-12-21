import * as T from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
export function createJourney(host){
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const renderer=new T.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.4));renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;host.append(renderer.domElement);
const scene=new T.Scene();scene.background=new T.Color(0x071520);scene.fog=new T.FogExp2(0x071520,.035);
const camera=new T.PerspectiveCamera(48,1,.1,150);camera.position.set(0,3,12);
const composer=new EffectComposer(renderer);composer.addPass(new RenderPass(scene,camera));composer.addPass(new UnrealBloomPass(new T.Vector2(1,1),.85,.65,.72));composer.addPass(new OutputPass());
scene.add(new T.HemisphereLight(0xb6d8ff,0x4b2920,2));const key=new T.DirectionalLight(0xffd4a0,2.5);key.position.set(4,8,6);scene.add(key);
const groups=Array.from({length:6},()=>new T.Group());groups.forEach(g=>scene.add(g));
const mat=(color,emissive=0)=>new T.MeshStandardMaterial({color,emissive,emissiveIntensity:emissive?2:0,roughness:.65});
function mesh(g,geo,m,x,y,z){const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o}
function box(g,w,h,d,x,y,z,c,e=0){return mesh(g,new T.BoxGeometry(w,h,d),mat(c,e),x,y,z)}
function pine(g,x,z,s){for(let j=0;j<5;j++)mesh(g,new T.ConeGeometry(s*(1-j*.16),s*1.25,20),mat(0x184d3d),x,s*(.6+j*.47),z)}
const village=groups[0];box(village,100,.2,100,0,-.15,0,0xb8d3e5);
for(let i=0;i<16;i++){const x=(i%2?1:-1)*(3.8+(i%3)*1.8),z=-Math.floor(i/2)*5;box(village,3,2.7,3,x,1.35,z,0x785343);const roof=mesh(village,new T.ConeGeometry(2.6,1.7,4),mat(0xddeaf1),x,3.3,z);roof.rotation.y=Math.PI/4;for(const dx of [-.8,.8])box(village,.55,.8,.06,x+dx,1.6,z+1.52,0xffc66b,0xff9d35);pine(village,x*1.8,z-2,1.4)}
const room=groups[1];box(room,20,.2,20,0,-.15,0,0x69452c);box(room,20,10,.3,0,5,-5,0x263f36);box(room,.3,10,20,-8,5,0,0x263f36);box(room,.3,10,20,8,5,0,0x263f36);box(room,4,4,.1,-4,3,-4.8,0x416a8c,0x17394e);box(room,.12,4,.2,-4,3,-4.65,0x986c42);box(room,4,.12,.2,-4,3,-4.65,0x986c42);box(room,3,2.5,.8,4,1.25,-4,0x8a6046);box(room,2,1.5,.1,4,.8,-3.55,0x190b06);const fire=new T.PointLight(0xff6b21,35,12);fire.position.set(4,1,-3);room.add(fire);for(let i=0;i<8;i++)mesh(room,new T.ConeGeometry(.18,.6+Math.random()*.5,10),mat(0xff9c32,0xff6010),3.3+i*.2,.5,-3.4);const fir=new T.Group()
room.add(fir)
fir.position.z=-1
pine(fir,0,0,2)
let rotation=0
document.querySelector('main').addEventListener('pointermove',e=>{
  if(e.buttons&&stage===1)rotation+=e.movementX*.012
})
const baubles=new T.InstancedMesh(new T.SphereGeometry(.095,20,16),new T.MeshStandardMaterial({color:0xc21b38,roughness:.22,metalness:.36}),55)
for(let i=0;i<55;i++){
  const y=.5+i*.084,r=2.24*(1-y/6),a=i*2.4
  baubles.setMatrixAt(i,new T.Matrix4().makeTranslation(Math.cos(a)*r,y,Math.sin(a)*r))
}
fir.add(baubles)
const lamp=new T.PointLight(0xffbd59,12,6)
lamp.position.set(0,5.8,0)
fir.add(lamp)
const star=new T.Shape()
for(let i=0;i<10;i++){
  const a=Math.PI/2+i*Math.PI/5,r=i%2?.14:.33
  star[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)
}
star.closePath()
mesh(fir,new T.ExtrudeGeometry(star,{depth:.06,bevelSize:.018,bevelThickness:.025}),mat(0xffde84,0xffb649),0,6,0)
for(let i=0;i<130;i++){let y=.4+Math.random()*4.4,a=Math.random()*6.28,r=2.26*(1-y/6);mesh(fir,new T.SphereGeometry(.045,8,6),mat(0xffdb91,0xffad42),Math.cos(a)*r,y,Math.sin(a)*r)}
const gifts=groups[2];const gift=new T.Group();gifts.add(gift);box(gift,2.8,1.8,2.8,0,1,0,0x85283e);box(gift,.28,1.82,2.82,0,1,0,0xe8bc66);box(gift,2.82,1.82,.28,0,1,0,0xe8bc66);const lid=box(gift,2.95,.3,2.95,0,2.05,0,0x9e3850);const bow=mesh(gift,new T.TorusGeometry(.48,.09,10,32),mat(0xffd487),0,2.4,0);bow.rotation.x=.5;
const letter=groups[4];box(letter,3.6,2.4,.12,0,2,0,0xf0d8ad);mesh(letter,new T.SphereGeometry(.28,24,16),mat(0x9c213b),0,1.8,.1).scale.z=.25;
const n=3500,positions=new Float32Array(n*3),tree=new Float32Array(n*3),heart=new Float32Array(n*3);for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,y=Math.random()*5,r=(1-y/5)*2.4*Math.sqrt(Math.random());tree.set([Math.cos(a)*r,y,Math.sin(a)*r],i*3);const t=Math.random()*Math.PI*2,k=.12*Math.sqrt(Math.random());heart.set([16*Math.sin(t)**3*k,2.6+(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*k,(Math.random()-.5)*.7],i*3)}positions.set(tree);const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(positions,3));const points=new T.Points(geo,new T.PointsMaterial({color:0xffc76d,size:.065,transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false}));groups[5].add(points);
const snowGeo=new T.BufferGeometry(),snow=new Float32Array(1200);for(let i=0;i<snow.length;i+=3)snow.set([(Math.random()-.5)*35,Math.random()*14,(Math.random()-.5)*35],i);snowGeo.setAttribute('position',new T.BufferAttribute(snow,3));scene.add(new T.Points(snowGeo,new T.PointsMaterial({color:0xe8f4ff,size:.055,transparent:true,opacity:.8})));
let stage=0,entered=performance.now(),last=entered;function setStage(i){stage=i;entered=performance.now();groups.forEach((g,j)=>g.visible=i===j);camera.position.set(0,3,i===0?15:9);positions.set(tree);geo.attributes.position.needsUpdate=true}setStage(0);
function resize(){const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h);composer.setSize(w,h);camera.aspect=w/Math.max(1,h);camera.updateProjectionMatrix()}resize();addEventListener('resize',resize);
renderer.setAnimationLoop(now=>{if(stage===3||document.hidden||document.querySelector('dialog[open]'))return;const dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-entered)/1000;fir.rotation.y=rotation+(reduced?0:t*.12);if(!reduced){if(stage===0)camera.position.z=15-Math.min(t*1.1,12);if(stage===1)camera.position.x=Math.sin(t*.25)*.7;if(stage===2){lid.position.y=2.05+Math.min(t*.7,2);bow.position.y=lid.position.y+.35;gift.rotation.y=t*.3}if(stage===5){const mix=Math.min(1,t/4);for(let i=0;i<positions.length;i++)positions[i]=tree[i]+(heart[i]-tree[i])*mix;geo.attributes.position.needsUpdate=true;points.rotation.y=Math.sin(t*.4)*.35}for(let i=1;i<snow.length;i+=3){snow[i]-=dt*.6;if(snow[i]<0)snow[i]=14}snowGeo.attributes.position.needsUpdate=true;fire.intensity=32+Math.sin(t*8)*5}camera.lookAt(0,stage===1?3:stage===0?1.8:2,stage===3?camera.position.z-8:0);composer.render()});
return {setStage};
}

