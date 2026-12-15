const T=THREE,V=T.Vector3,$=x=>document.getElementById(x),canvas=$('game'),TAU=Math.PI*2,pi=Math.PI,{sin,cos,abs,sqrt,max,min,atan2,floor}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ease=(t)=>t*t*(3-2*t),unit=(a,b,x)=>ease(clamp((x-a)/(b-a),0,1)),mod=(a,b)=>((a%b)+b)%b, mobile=navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches;
let seed=133,rnd=()=>((seed=seed*16807%2147483647)/2147483647),pick=a=>a[floor(rnd()*a.length)];
const cities=[
['Sunflower Hills','Prakhyat’s village','सुनहरी राह','Back home among sunflowers, ducks and slow windmills.'],
['Delhi','India Gate','नई दिल्ली','Sandstone arches and the long shadows of Lutyens’ avenues.'],
['Mumbai','Marine Drive','मुंबई','Ride the curve of the Queen’s Necklace along the Arabian Sea.'],
['Bengaluru','Cubbon Park','ಬೆಂಗಳೂರು','Pink tabebuia blossoms, banyan shade and the glasshouse.'],
['Hyderabad','Charminar','హైదరాబాద్','From the bazaars of the old city to Hussain Sagar.'],
['Chennai','Marina Beach','சென்னை','Temple towers, fishing boats and the breeze off the Bay of Bengal.'],
['Kolkata','Howrah Bridge','কলকাতা','Yellow cabs and a steel skyline over the Hooghly.'],
['Pune','Peth lanes','पुणे','Timber balconies and stone walls give way to the Western Ghats.'],
['Ahmedabad','Sabarmati','અમદાવાદ','Textiles, carved courtyards and a riverfront ride.'],
['Varanasi','Ganga ghats','वाराणसी','Follow twisting lanes down to the lamps on the Ganga.'],
['Bhopal','Bhojtal','भोपाल','A ride from the lakeshore into the forests of Van Vihar.'],
['Jaipur','Hawa Mahal','जयपुर','A pink palace of little windows beneath the Aravalli forts.'],
['Lucknow','Rumi Darwaza','लखनऊ','Awadhi gateways and green gardens along the Gomti.'],
['Kochi','Fort Kochi','കൊച്ചി','Cantilevered fishing nets and palms over the backwaters.'],
['Chandigarh','Sukhna Lake','ਚੰਡੀਗੜ੍ਹ','A geometric city softened by the Shivalik foothills.']];
let regions=[],renderer,scene,cam,world,sky,sun,bike,overlay=$('overlay'),mode='home',map=0,time=0,waterfront=false,flat=false,coast=false,modeBefore='home',busy=false;
let save={distance:0,visits:[],stamps:[],sound:true,auto:false,low:mobile,city:0};
try{Object.assign(save,JSON.parse(localStorage.pavan1||'{}'))}catch{}
function writeSave(){try{localStorage.pavan1=JSON.stringify(save)}catch{}}
const data=()=>cities[map],is=(...ids)=>ids.includes(map);
const black='#16262c',iron='#37464a',copper='#bc7545',gold='#f7b540',ivory='#fff0cc',wood='#874b33',red='#bf4630',leaf='#4a843f',dark='#235454',skyblue='#549dba',pink='#f7828b';
const G={},M={},geo=(key,cb)=>G[key]??=cb(),material=c=>typeof c==='string'?(M[c]??=(c[0]==='!'?new T.MeshBasicMaterial({color:c.slice(1)}):new T.MeshLambertMaterial({color:c}))):c;
function group(p,x=0,y=0,z=0){let o=new T.Group();p.add(o);o.position.set(x,y,z);return o}
function shape(p,g,c,x,y,z,w=1,h=1,d=1){let o=new T.Mesh(g,material(c));p.add(o);o.position.set(x,y,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;return o}
const box=(p,c,x,y,z,w,h,d)=>shape(p,geo('box',()=>new T.BoxGeometry),c,x,y,z,w,h,d),
oval=(p,c,x,y,z,w,h=w,d=w,n=12)=>shape(p,geo('s'+n,()=>new T.SphereGeometry(1,n,max(5,n>>1))),c,x,y,z,w,h,d),
rock=(p,c,x,y,z,w,h=w,d=w)=>shape(p,geo('r',()=>new T.DodecahedronGeometry(1,0)),c,x,y,z,w,h,d),
cyl=(p,c,x,y,z,r,h,ratio=1,n=12)=>shape(p,geo('c'+n+'_'+ratio,()=>new T.CylinderGeometry(ratio,1,1,n)),c,x,y,z,r,h,r),
ring=(p,c,x,y,z,r,t,angle=TAU,n=32)=>shape(p,geo('ring'+[r,t,angle,n],()=>new T.TorusGeometry(r,t,7,n,angle)),c,x,y,z),
up=new V(0,1,0);
function rod(p,c,a,b,r,ratio=1,n=7){let d=new V(...b).sub(new V(...a)),m=cyl(p,c,(b[0]+a[0])*.5,(b[1]+a[1])*.5,(b[2]+a[2])*.5,r,d.length(),ratio,n);m.quaternion.setFromUnitVectors(up,d.normalize());return m}
function pipe(p,c,points,r){let curve=new T.CatmullRomCurve3(points.map(a=>new V(...a)));return shape(p,new T.TubeGeometry(curve,points.length*4,r,7,false),c,0,0,0)}
const fill=new T.MeshLambertMaterial({side:T.FrontSide}),lit=new T.MeshBasicMaterial(),tick={value:0};
function windy(amount){let mat=new T.MeshLambertMaterial({side:T.FrontSide});mat.onBeforeCompile=sh=>{sh.uniforms.moment=tick;sh.vertexShader='uniform float moment;\n'+sh.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
#ifdef USE_INSTANCING
vec3 wp=(instanceMatrix*vec4(transformed,1.)).xyz;
float lean=sin(wp.z*.7+wp.x*.34+moment*2.)*.08+sin(wp.z*.24+moment)*.09;
mvPosition.x+=lean*${amount.toFixed(3)};
gl_Position=projectionMatrix*mvPosition;
#endif`)};mat.customProgramCacheKey=()=>String(amount);return mat}
const wind=windy(1),softWind=windy(.42);
// Batch repeated geometry by region. Geometry stays in the cache between destinations.
function batch(p,chunk=52){
 p.updateWorldMatrix(true,true);let inv=p.matrixWorld.clone().invert(),list=new Map(),others=[];
 p.traverse(o=>{if(!o.isMesh)return;let mat=o.userData.wind|| (o.material.isMeshBasicMaterial?lit:fill);
 let transform=inv.clone().multiply(o.matrixWorld),v=transform.elements;
 if(o.material.map||o.material.userData.unique){others.push([o,transform]);return}
 let k=o.geometry.id+':'+mat.id+':'+Math.round(v[14]/chunk)+':'+Math.round(v[12]/(chunk*2));
 if(!list.has(k))list.set(k,[o.geometry,mat,[]]);list.get(k)[2].push([transform,o.material.color])});
 p.clear();
 for(let [o,t] of others){t.decompose(o.position,o.quaternion,o.scale);p.add(o)}
 for(let [g,mat,l] of list.values()){
 let o=new T.InstancedMesh(g,mat,l.length);o.castShadow=mat===fill;o.receiveShadow=true;
 l.forEach(([m,c],i)=>{o.setMatrixAt(i,m);o.setColorAt(i,c)});p.add(o);if(chunk>=46&&chunk<100&&p.parent===scene){o.computeBoundingSphere();regions.push(o)}
 }}
function clearScene(){disposeWorld(scene,sun)}
function disposeWorld(scene,sun){if(!scene)return;let shared=new Set(Object.values(G)),released=new Set();scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry&&!shared.has(o.geometry))o.geometry.dispose();if(o.material?.userData.unique&&!released.has(o.material)){released.add(o.material);if(o.material.map&&o.material.map!==cloudMap&&!released.has(o.material.map)){released.add(o.material.map);o.material.map.dispose()}o.material.dispose()}});sun?.shadow.dispose()}
function unique(mat){mat.userData.unique=true;return mat}
function paint(w,h,draw){let cv=document.createElement('canvas');cv.width=w;cv.height=h;draw(cv.getContext('2d'),w,h);let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function plane(p,m,x,y,z,w,h){return shape(p,geo('p',()=>new T.PlaneGeometry()),m,x,y,z,w,h,1)}
const cloudMap=new T.Texture($('cloudart'));cloudMap.colorSpace=T.SRGBColorSpace;cloudMap.wrapS=T.MirroredRepeatWrapping;cloudMap.needsUpdate=true;
function setup(){
 if(renderer)return;
 setupRipples();renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:false});
 renderer.shadowMap.type=T.PCFSoftShadowMap;cam=new T.PerspectiveCamera(51,innerWidth/innerHeight,.045,850);
 $('cloudart').decode().then(()=>cloudMap.needsUpdate=true);resize()
}
function resize(){if(!renderer)return;renderer.setPixelRatio(min(devicePixelRatio,save.low?1:1.6,Math.sqrt((save.low?1150000:2700000)/(innerWidth*innerHeight))));renderer.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
addEventListener('resize',resize);
function lightWorld(){
 regions=[];scene=new T.Scene();scene.background=new T.Color('#ffe0a9');scene.fog=new T.FogExp2('#ffe5b6',map?(save.low?.011:.009):(save.low?.0094:.0076));
 world=group(scene);renderer.shadowMap.enabled=!save.low;
 scene.add(new T.HemisphereLight(0xfff5ed,0xd9c4c0,1.63));
 sun=new T.DirectionalLight(0xffe2a5,2.22);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);
 Object.assign(sun.shadow.camera,{near:.5,far:136,left:-23,right:23,top:23,bottom:-23});sun.shadow.normalBias=.035;sun.shadow.bias=-.00045;sun.shadow.radius=3;
 scene.add(sun,sun.target);
 sky=group(scene);
 let dome=new T.SphereGeometry(550,80,56),uv=dome.attributes.uv;
 for(let i=0;i<uv.count;i++){let h=(uv.getY(i)-.5)*pi;uv.setXY(i,uv.getX(i)*4+.03,clamp((h+.055)/.63,0,1))}
 shape(sky,dome,unique(new T.MeshBasicMaterial({map:cloudMap,side:T.BackSide,fog:false,depthWrite:false})),0,0,0).renderOrder=-10;
 let glow=paint(256,256,a=>{let g=a.createRadialGradient(128,128,0,128,128,128);for(let [s,col] of [[0,'#fffde6'],[.07,'#fffbd5'],[.09,'#ffed9ccc'],[.32,'#ffd87959'],[1,'#ffa95400']])g.addColorStop(s,col);a.fillStyle=g;a.fillRect(0,0,256,256)});
 let sunDisc=new T.Sprite(unique(new T.SpriteMaterial({map:glow,transparent:true,depthWrite:false,fog:false,blending:T.AdditiveBlending})));sky.add(sunDisc);sunDisc.position.set(-82,48,-190);sunDisc.scale.setScalar(139);
 if(!night)cumulus();else routeLights=[]
}
