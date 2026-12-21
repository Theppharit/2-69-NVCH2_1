/* Real WebGL house viewer (Three.js). Procedural model; set house.glb to load a GLB from assets/models/ */
const House3D={
 mount(host,h){
  const loading=host.querySelector(".v3d-loading");
  if(!window.THREE){loading.innerHTML="โหลด Three.js ไม่สำเร็จ กรุณาเชื่อมต่ออินเทอร์เน็ต หรือดูวิธีใช้ไฟล์ในเครื่องใน README";return}
  const T=THREE,box0=host.querySelector(".v3d-canvas"),reduce=Motion.reduce;
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;box0.prepend(renderer.domElement);
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.1,200);scene.fog=new T.Fog(0xe9eddf,35,80);
  scene.add(new T.HemisphereLight(0xffffff,0xb9c4a8,.85));
  const sun=new T.DirectionalLight(0xfff3dc,.9);sun.position.set(10,16,12);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14});scene.add(sun);
  const M=c=>new T.MeshStandardMaterial({color:c,roughness:.85}),W=10,D=8,H=3,P0=PALETTES[h.pal];
  const wallM=M(P0.wall),roofM=M(P0.roof),doorM=M(0x6b5a44),wood=M(0xa68a64),glass=new T.MeshStandardMaterial({color:0xbfd6df,roughness:.15,metalness:.3,transparent:true,opacity:.8});
  const box=(w,hh,d,m,x,y,z,g=scene)=>{const b=new T.Mesh(new T.BoxGeometry(w,hh,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;g.add(b);return b};
  const shell=new T.Group(),upper=new T.Group(),roof=new T.Group();scene.add(shell,upper,roof);
  box(70,.2,70,M(0xcfd8c0),0,-.1,0);box(2,.03,6,M(0xd8d3c6),0,.02,7);
  /* ground floor shell with a door gap in the front wall */
  box(W,H,.3,wallM,0,H/2,-D/2,shell);box(.3,H,D,wallM,-W/2,H/2,0,shell);box(.3,H,D,wallM,W/2,H/2,0,shell);
  box(4.2,H,.3,wallM,-2.9,H/2,D/2,shell);box(4.2,H,.3,wallM,2.9,H/2,D/2,shell);box(1.6,H-2.4,.3,wallM,0,2.4+(H-2.4)/2,D/2,shell);
  box(1.4,2.3,.08,doorM,0,1.15,D/2+.02,shell);
  [-2.9,2.9].forEach(x=>box(1.6,1.2,.06,glass,x,1.6,D/2+.05,shell));[-1,1].forEach(s=>box(.06,1.2,2,glass,s*(W/2+.05),1.6,0,shell));
  /* interior floors + furniture */
  box(W-.3,.1,D-.3,M(0xe6dcc6),0,.05,0,shell);
  [[-2.5,1.5,4.6,4.6,0xe3d8bf],[-3.5,-2.6,2.6,2.6,0xdfe3da],[2.5,1.8,4.6,3.8,0xd6dccb],[2.5,-2.2,4.6,3.8,0xe9e2d6]].forEach(([x,z,w,d,c])=>box(w,.04,d,M(c),x,.12,z,shell));
  box(2.4,.7,.9,M(0x8a9a7b),-2.5,.45,2.8,shell);box(2.4,.8,.2,M(0x7b8c6d),-2.5,.9,3.3,shell);box(1.2,.35,.7,wood,-2.5,.3,1.6,shell);box(2,.6,.4,wood,-2.5,.4,-.9,shell);
  box(4,.9,.7,M(0xf2f0ea),2.5,.55,3.4,shell);box(1.8,.9,.9,M(0xd9dcd7),2.5,.55,2,shell);
  box(2,.5,2.2,M(0xf6f3ea),2.5,.35,-2.6,shell);box(2.2,1,.2,wood,2.5,.6,-3.8,shell);
  box(1.8,.6,.8,M(0xffffff),-4,.4,-3.4,shell);box(.5,.5,.6,M(0xffffff),-2.8,.35,-3.5,shell);
  /* upper floors (hidden in tour cutaway) */
  for(let f=1;f<h.floors;f++){box(W,H,D,wallM,0,f*H+H/2+.05,0,upper);[-2.9,2.9].forEach(x=>box(1.6,1.2,.06,glass,x,f*H+1.6,D/2+.05,upper))}
  const top=h.floors*H+.1;
  if(h.roof==="flat")box(W+.8,.35,D+.8,roofM,0,top+.17,0,roof);
  else{const r=(D/2+.7)/.866,g=new T.CylinderGeometry(r,r,W+1,3,1,false,Math.PI/2,Math.PI*2);g.rotateZ(Math.PI/2);const m=new T.Mesh(g,roofM);m.scale.y=.55;m.position.y=top+r/2*.55;m.castShadow=true;roof.add(m)}
  [[-8,6],[8,5],[-9,-4],[9,-5]].forEach(([x,z])=>{const t=new T.Mesh(new T.CylinderGeometry(.15,.2,1.2,8),doorM);t.position.set(x,.6,z);const c=new T.Mesh(new T.ConeGeometry(1.2,2.8,8),M(0x7f9468));c.position.set(x,2.4,z);c.castShadow=true;scene.add(t,c)});
  if(h.glb){const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js";s.onload=()=>new T.GLTFLoader().load(ROOT+"assets/models/"+h.glb,g=>{[shell,upper,roof].forEach(o=>o.visible=false);scene.add(g.scene)});document.head.append(s)}
  /* orbit camera with damping: drag, wheel, pinch */
  const DEF={th:.6,ph:1.15,r:19,tx:0,ty:1.6,tz:0},S={...DEF},G={...DEF};
  const VIEWS={front:{th:0,ph:1.3,r:19},side:{th:Math.PI/2,ph:1.3,r:19},back:{th:Math.PI,ph:1.3,r:19},top:{th:.6,ph:.25,r:24}};
  let auto=false,inTour=false;const ptr=new Map();let pinch=0;
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  const cv=renderer.domElement;
  cv.addEventListener("pointerdown",e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,e);pinch=0;box0.style.cursor="grabbing"});
  cv.addEventListener("pointermove",e=>{
   if(!ptr.has(e.pointerId))return;const prev=ptr.get(e.pointerId);ptr.set(e.pointerId,e);
   if(ptr.size===1){G.th-=(e.clientX-prev.clientX)*.008;G.ph=clamp(G.ph-(e.clientY-prev.clientY)*.006,.15,1.5)}
   else if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pinch)G.r=clamp(G.r*pinch/d,5,40);pinch=d}
  });
  const up=e=>{ptr.delete(e.pointerId);pinch=0;if(!ptr.size)box0.style.cursor="grab"};cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
  cv.addEventListener("wheel",e=>{e.preventDefault();G.r=clamp(G.r*(1+e.deltaY*.001),5,40)},{passive:false});
  const setTour=i=>{
   const stops=[[-2.5,1.5,.5],[2.5,1.8,-.5],[2.5,-2.2,-.4],[-3.5,-2.6,.6],[0,7,.3]];
   host.querySelectorAll("[data-tour]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.tour===i));
   if(i<0){inTour=false;roof.visible=upper.visible=true;Object.assign(G,DEF);return}
   inTour=true;const [x,z,th]=stops[i],garden=i===4;roof.visible=upper.visible=garden;Object.assign(G,{tx:x,tz:z,ty:garden?1.5:.6,r:garden?11:7.5,ph:garden?1.2:.85,th});
  };
  const setPal=i=>{wallM.color.set(PALETTES[i].wall);roofM.color.set(PALETTES[i].roof);host.querySelectorAll("[data-pal]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.pal===i))};
  host.addEventListener("click",e=>{
   const b=e.target.closest("button");if(!b)return;const d=b.dataset;
   if(d.act==="left")G.th+=Math.PI/4;if(d.act==="right")G.th-=Math.PI/4;if(d.act==="in")G.r=clamp(G.r*.8,5,40);if(d.act==="out")G.r=clamp(G.r*1.25,5,40);
   if(d.act==="reset"){setTour(-1);auto=false;host.querySelector("[data-act=auto]").setAttribute("aria-pressed",false)}
   if(d.act==="auto"){auto=!auto;b.setAttribute("aria-pressed",auto)}
   if(d.view){setTour(-1);Object.assign(G,DEF,VIEWS[d.view])}
   if(d.pal!==undefined)setPal(+d.pal);if(d.tour!==undefined)setTour(+d.tour);
  });
  const resize=()=>{const w=box0.clientWidth,hh=box0.clientHeight;renderer.setSize(w,hh);cam.aspect=w/hh;cam.updateProjectionMatrix()};
  new ResizeObserver(resize).observe(box0);resize();
  let first=true;
  (function loop(){
   requestAnimationFrame(loop);
   if(auto&&!ptr.size&&!reduce)G.th+=.005;
   const k=reduce?1:.1;for(const n in S)S[n]+=(G[n]-S[n])*k;
   cam.position.set(S.tx+S.r*Math.sin(S.ph)*Math.sin(S.th),S.ty+S.r*Math.cos(S.ph),S.tz+S.r*Math.sin(S.ph)*Math.cos(S.th));cam.lookAt(S.tx,S.ty,S.tz);
   renderer.render(scene,cam);
   if(first){first=false;setTimeout(()=>loading.classList.add("done"),reduce?0:600)}
  })();
 }
};
