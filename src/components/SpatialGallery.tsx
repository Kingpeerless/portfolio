import {useEffect, useRef, useState} from 'react';
import * as THREE from 'three';
import type {ProjectItem} from '../data/portfolio';

type Props={projects:ProjectItem[];active:number;onSelect:(i:number)=>void;onOpen:(id:string)=>void};
const wrap=(n:number,len:number)=>(n%len+len)%len;
const SIZE=5.25, HEIGHT=3.1;

export default function SpatialGallery({projects,active,onSelect,onOpen}:Props){
 const root=useRef<HTMLDivElement>(null);
 const activeRef=useRef(active);activeRef.current=active;
 const callbacks=useRef({onSelect,onOpen});callbacks.current={onSelect,onOpen};
 const [ready,setReady]=useState(false);
 const [unavailable,setUnavailable]=useState(false);
 const [dragging,setDragging]=useState(false);
 const fallbackStart=useRef<number|null>(null);
 useEffect(()=>{
  if(!root.current)return;
  const el=root.current;
  let renderer:THREE.WebGLRenderer;
  try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})}catch{setUnavailable(true);return}
  let disposed=false, visible=true, frame=0, last=performance.now(), rendered=false;
  let pointer:{id:number,x:number,y:number,angle:number,time:number}|null=null;
  let dragAngle=0, rotation=0, targetRotation=0, oldActive=-1;
  let mx=0,my=0;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.15;
  renderer.domElement.className='gallery-canvas';
  renderer.domElement.setAttribute('aria-hidden','true');
  el.appendChild(renderer.domElement);
  const scene=new THREE.Scene();
  scene.background=null;
  scene.fog=new THREE.FogExp2(0x07121e,.033);
  const camera=new THREE.PerspectiveCamera(42,1,.1,100);
  const target=new THREE.Vector3(0,.65,0);
  const cameraRig=new THREE.Vector3(0,1.7,13.2);
  const ambient=new THREE.HemisphereLight(0xb5dbff,0x0b090b,2.3);
  scene.add(ambient);
  const key=new THREE.DirectionalLight(0x92d3ff,3.0);key.position.set(1,7,5);scene.add(key);
  const warm=new THREE.PointLight(0xffa45c,35,24,2);warm.position.set(-5,1.2,2);scene.add(warm);
  const blue=new THREE.PointLight(0x4b9bff,55,25,2);blue.position.set(6,1,-3);scene.add(blue);
  const stage=new THREE.Group();scene.add(stage);
  const floor=new THREE.Mesh(new THREE.CircleGeometry(13,64),new THREE.MeshStandardMaterial({color:0x07121c,metalness:.55,roughness:.38,transparent:true,opacity:.6}));
  floor.rotation.x=-Math.PI/2;floor.position.y=-2.25;scene.add(floor);
  const floorBorder=new THREE.Mesh(new THREE.TorusGeometry(7.1,.025,8,128),new THREE.MeshBasicMaterial({color:0x68bedc,transparent:true,opacity:.58}));
  floorBorder.rotation.x=Math.PI/2;floorBorder.position.y=-2.20;scene.add(floorBorder);
  for(const [r,opacity] of [[8,.2],[5.4,.35],[4.8,.4]]){
   const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.012,5,100),new THREE.MeshBasicMaterial({color:0x7acfff,transparent:true,opacity}));
   ring.rotation.x=Math.PI/2;ring.position.y=-2.19;scene.add(ring);
  }
  const track=new THREE.Group();track.position.y=-2.18;scene.add(track);
  const lineMaterial=new THREE.LineBasicMaterial({color:0x3b6277,transparent:true,opacity:.38});
  for(let i=0;i<36;i++){
   const a=i*Math.PI/18;
   const pts=[new THREE.Vector3(Math.cos(a)*7.15,0,Math.sin(a)*7.15),new THREE.Vector3(Math.cos(a)*7.42,0,Math.sin(a)*7.42)];
   track.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),lineMaterial));
  }
  const particleCount=100;const positions=new Float32Array(particleCount*3);
  for(let i=0;i<particleCount;i++){const angle=(i*2.39996323)%(Math.PI*2),radius=5+((i*17)%83)/12;positions[i*3]=Math.cos(angle)*radius;positions[i*3+1]=-1+((i*51)%103)/17;positions[i*3+2]=Math.sin(angle)*radius}
  const particleGeo=new THREE.BufferGeometry();particleGeo.setAttribute('position',new THREE.BufferAttribute(positions,3));
  const particles=new THREE.Points(particleGeo,new THREE.PointsMaterial({color:0xbbeaff,size:.035,transparent:true,opacity:.55,depthWrite:false}));scene.add(particles);
  const metal=new THREE.MeshStandardMaterial({color:0x14222b,metalness:.82,roughness:.35});
  const dark=new THREE.MeshStandardMaterial({color:0x060c12,metalness:.42,roughness:.5});
  const loader=new THREE.TextureLoader();
  let loaded=0;
  const textures:THREE.Texture[]=[];
  const boxes:THREE.Mesh[]=[];
  const cards:{group:THREE.Group;edge:THREE.LineSegments;project:ProjectItem;glow:THREE.MeshBasicMaterial}[]=[];
  const orbit=new THREE.Group();stage.add(orbit);const step=2*Math.PI/projects.length;const radius=4.4;
  projects.forEach((p,i)=>{
   const angle=i*step;const g=new THREE.Group();g.position.set(Math.sin(angle)*radius,.92,Math.cos(angle)*radius);g.rotation.y=angle;orbit.add(g);
   const borderGeom=new THREE.BoxGeometry(SIZE+.22,HEIGHT+.22,.18);
   const frameMesh=new THREE.Mesh(borderGeom,metal);g.add(frameMesh);
   const edgeMat=new THREE.LineBasicMaterial({color:new THREE.Color(p.accentHue),transparent:true,opacity:.72});
   const edge=new THREE.LineSegments(new THREE.EdgesGeometry(borderGeom),edgeMat);g.add(edge);
   const backing=new THREE.Mesh(new THREE.BoxGeometry(SIZE,HEIGHT,.08),dark);backing.position.z=.07;g.add(backing);
   const mat=new THREE.MeshBasicMaterial({color:0x25313b,toneMapped:false});
   const imagePlane=new THREE.Mesh(new THREE.PlaneGeometry(SIZE,HEIGHT),mat);imagePlane.position.z=.125;imagePlane.userData.index=i;g.add(imagePlane);boxes.push(imagePlane);
   loader.load(p.image,tex=>{
    if(disposed){tex.dispose();return}
    textures.push(tex);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),4);
    const im=tex.image as HTMLImageElement;const ratio=im.width/im.height;const panel=SIZE/HEIGHT;
    if(ratio>panel){tex.repeat.set(panel/ratio,1);tex.offset.x=(1-panel/ratio)/2}else{tex.repeat.set(1,ratio/panel);tex.offset.y=(1-ratio/panel)/2}
    mat.map=tex;mat.color.set(0xffffff);mat.needsUpdate=true;loaded++;if(loaded>=1&&rendered)setReady(true);
   },undefined,()=>{loaded++;if(loaded>=projects.length&&rendered&&textures.length)setReady(true)});
   const glow=new THREE.MeshBasicMaterial({color:new THREE.Color(p.accentHue),transparent:true,opacity:.8});
   const under=new THREE.Mesh(new THREE.BoxGeometry(SIZE+.10,.035,.06),glow);under.position.set(0,-HEIGHT/2-.08,.13);g.add(under);
   const top=new THREE.Mesh(new THREE.BoxGeometry(.55,.025,.04),glow);top.position.set(-SIZE/2+.34,HEIGHT/2+.08,.13);g.add(top);
   const base=new THREE.Mesh(new THREE.BoxGeometry(1.65,.08,.75),metal);base.position.set(0,-3.04,0);g.add(base);
   const baseGlow=new THREE.Mesh(new THREE.BoxGeometry(1.25,.018,.1),glow);baseGlow.position.set(0,-2.98,.31);g.add(baseGlow);
   cards.push({group:g,edge,project:p,glow});
  });
  // Minimal ceiling tracks keep the installation spatial without competing with the work.
  const ceiling=new THREE.Group();scene.add(ceiling);ceiling.position.y=4.4;
  for(const [r,o] of [[6.8,.19],[7.5,.09]]){
   let ring=new THREE.Mesh(new THREE.TorusGeometry(r,.018,6,120),new THREE.MeshBasicMaterial({color:0x6a9db5,transparent:true,opacity:o}));ring.rotation.x=Math.PI/2;ceiling.add(ring);
  }
  const ray=new THREE.Raycaster();const mouse=new THREE.Vector2();
  const currentTarget=()=>-activeRef.current*step;
  const normalize=(delta:number)=>Math.atan2(Math.sin(delta),Math.cos(delta));
  let width=0,height=0;
  function resize(){width=el.clientWidth||1;height=el.clientHeight||1;renderer.setSize(width,height,false);camera.aspect=width/height;camera.fov=width<540?46:42;cameraRig.z=width<540?14.5:width<800?13.4:12.9;target.y=width<540?-1.05:.55;camera.updateProjectionMatrix();}
  resize();const ro=new ResizeObserver(resize);ro.observe(el);
  const io=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true},{rootMargin:'120px'});io.observe(el);
  function render(time:number){
   if(disposed)return;
   frame=requestAnimationFrame(render);if(!visible||document.hidden||time-last<24)return;
   const dt=Math.min((time-last)/1000,.05);last=time;
   if(oldActive!==activeRef.current&&!pointer){oldActive=activeRef.current;targetRotation=rotation+normalize(currentTarget()-rotation)}
   if(pointer)targetRotation=pointer.angle+dragAngle;
   rotation+=normalize(targetRotation-rotation)*(reduced?1:Math.min(dt*7.6,1));
   orbit.rotation.y=rotation;
   cards.forEach((card,i)=>{const delta=normalize(i*step+rotation);const front=Math.max(0,Math.cos(delta));card.group.position.y=.92+(reduced?0:Math.sin(time*.0008+i)*.05);card.group.rotation.y=i*step-delta*.48;card.glow.opacity=.18+front*.7;(card.edge.material as THREE.LineBasicMaterial).opacity=.22+front*.65;card.group.scale.setScalar(.98+.02*front)});
   if(!reduced){particles.rotation.y+=dt*.015;camera.position.x=THREE.MathUtils.lerp(camera.position.x,mx*.22,.07);camera.position.y=THREE.MathUtils.lerp(camera.position.y,cameraRig.y+my*.15,.07)}else{camera.position.x=0;camera.position.y=cameraRig.y}
   camera.position.z=cameraRig.z;camera.lookAt(target);
   renderer.render(scene,camera);
   if(!rendered){rendered=true;if(loaded&&textures.length)setReady(true)}
  }
  frame=requestAnimationFrame(render);
  function down(e:PointerEvent){if(e.button!==0)return;pointer={id:e.pointerId,x:e.clientX,y:e.clientY,angle:rotation,time:performance.now()};dragAngle=0;el.setPointerCapture(e.pointerId);setDragging(true)}
  function move(e:PointerEvent){const r=el.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5;if(pointer&&pointer.id===e.pointerId)dragAngle=(e.clientX-pointer.x)*.006}
  function cancel(){pointer=null;dragAngle=0;oldActive=-1;setDragging(false)}
  function up(e:PointerEvent){if(!pointer)return;const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;const start=pointer;pointer=null;dragAngle=0;setDragging(false);oldActive=-1;
   if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){const by=Math.max(1,Math.round(Math.abs(dx)/180));callbacks.current.onSelect(wrap(activeRef.current+(dx<0?by:-by),projects.length));return}
   if(Math.abs(dx)<8&&Math.abs(dy)<8&&performance.now()-start.time<600){const r=el.getBoundingClientRect();mouse.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mouse,camera);const hit=ray.intersectObjects(boxes,false)[0];if(hit){const idx=Number(hit.object.userData.index);if(idx===activeRef.current)callbacks.current.onOpen(projects[idx].id);else callbacks.current.onSelect(idx)}}
  }
  const lost=(e:Event)=>{e.preventDefault();setReady(false);setUnavailable(true);cancelAnimationFrame(frame)};
  renderer.domElement.addEventListener('webglcontextlost',lost);
  el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',cancel);el.addEventListener('pointerleave',()=>{mx=0;my=0});
  return()=>{disposed=true;cancelAnimationFrame(frame);ro.disconnect();io.disconnect();el.removeEventListener('pointerdown',down);el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',cancel);renderer.domElement.removeEventListener('webglcontextlost',lost);const materials=new Set<THREE.Material>();scene.traverse(obj=>{if(obj instanceof THREE.Mesh||obj instanceof THREE.LineSegments||obj instanceof THREE.Line||obj instanceof THREE.Points){obj.geometry.dispose();for(const m of Array.isArray(obj.material)?obj.material:[obj.material])materials.add(m)}});materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());renderer.dispose();renderer.domElement.remove()};
 },[projects]);
 const fallback=(<div className="spatial-fallback" aria-hidden="true">{projects.map((p,i)=>{let delta=i-active;if(delta>projects.length/2)delta-=projects.length;if(delta<-projects.length/2)delta+=projects.length;return <div className="fallback-card" key={p.id} style={{'--offset':delta,'--distance':Math.abs(delta),'--accent':p.accentHue} as React.CSSProperties}><img src={p.image} alt=""/></div>})}</div>);
 return <div className={'spatial-gallery '+(ready?'webgl-ready ':'')+(dragging?'is-dragging ':'')+(unavailable?'no-webgl':'')}><div className="spatial-viewport" ref={root} aria-hidden="true" onPointerDown={e=>{if(unavailable)fallbackStart.current=e.clientX}} onPointerUp={e=>{if(unavailable&&fallbackStart.current!==null){const d=e.clientX-fallbackStart.current;fallbackStart.current=null;if(Math.abs(d)>40)onSelect(wrap(active+(d<0?1:-1),projects.length));else if(Math.abs(d)<7)onOpen(projects[active].id)}}}/>{!ready&&fallback}{unavailable&&<span className="fallback-note">Lightweight gallery mode</span>}</div>;
}
