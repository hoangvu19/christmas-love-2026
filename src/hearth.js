import * as T from 'three'

// Advect two independent noise fields upward. The fuel bed stays fixed.
export function fire(scene,light){
 const width=192,height=144
 const canvas=document.createElement('canvas')
 canvas.width=width;canvas.height=height
 const ctx=canvas.getContext('2d'),image=ctx.createImageData(width,height)
 const texture=new T.CanvasTexture(canvas)
 texture.colorSpace=T.SRGBColorSpace
 texture.generateMipmaps=false;texture.minFilter=T.LinearFilter
 const plane=new T.Mesh(new T.PlaneGeometry(2.64,1.98),new T.MeshBasicMaterial({
  map:texture,transparent:true,depthWrite:false,toneMapped:false,blending:T.AdditiveBlending
 }))
 plane.position.set(4.5,1.285,-2.99);scene.add(plane)
 const field=Float32Array.from({length:65536},()=>Math.random()-.5)
 const smooth=a=>a*a*(3-2*a)
 function noise(x,y){
  const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j)
  const k=(j&255)*256,l=((j+1)&255)*256,a=i&255,b=(i+1)&255
  return (field[k+a]*(1-u)+field[k+b]*u)*(1-v)+(field[l+a]*(1-u)+field[l+b]*u)*v
 }
 const coal=new Float32Array(width)
 for(let i=0;i<width;i++)coal[i]=.72-.46*Math.pow(Math.abs(i/width*2-1),3)+.15*Math.sin(i*.18)+.08*Math.sin(i*.37)
 const sparks=Array.from({length:26},()=>({x:24+Math.random()*144,phase:Math.random(),speed:.35+Math.random()*.67}))
 let last=-100
 return ms=>{
  if(ms-last<41)return
  last=ms
  const t=ms*.001
  let energy=0
  for(let j=0;j<height;j++){
   const y=1-j/height,flow=y*4-t*2.8
   for(let i=0;i<width;i++){
    const u=i/width
    const bend=noise(u*4+t*.32,flow)*y*.32
    const x=u+bend
    const f=noise(x*9,flow)+.48*noise(x*19,flow*2.13)+.22*noise(x*39,flow*4.64)
    const base=coal[Math.max(0,Math.min(width-1,Math.floor(x*width)))]
    const mask=Math.max(0,1-Math.pow(Math.abs(u*2-1),6))
    const heat=Math.max(0,(base+f*.72-y*1.49)*mask)
    const k=(j*width+i)*4,d=image.data
    d[k]=heat*1800;d[k+1]=Math.max(0,heat-.075)*530;d[k+2]=Math.max(0,heat-.38)*470
    d[k+3]=Math.min(255,heat*1600)*Math.min(1,y*24)
    energy+=heat
   }
  }
  ctx.putImageData(image,0,0)
  for(const s of sparks){
   const a=(s.phase+t*s.speed)%1
   ctx.fillStyle='rgba(255,184,81,'+(1-a)+')'
   ctx.fillRect(s.x+Math.sin(t*4+s.x)*a*16,130-a*127,1.1,2.2)
  }
  texture.needsUpdate=true
  light.intensity=10+energy*.0048
 }
}
