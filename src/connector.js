// The same 108 m curved gallery is modelled in both local coordinate systems.
// At the midpoint the camera can see neither portal. The bicycle stays live.
const passage=792;
function linkT(s){return s>320?s-720:s+72}
function inLink(s){return abs(linkT(s))<=54}
function linkMix(s){return unit(s>320?92:72,54,abs(linkT(s)))}
function road(s){
 const d=linkT(s),w=linkMix(s);
 return mix(localRoad(s),abs(d)>54?0:13.7*(1+cos(d*pi/54)),w)
}
function width(s){return mix(localWidth(s),3.46,linkMix(s))}
let ahead=null,transitionLights,headlamp;
function gallery(){
 let p=group(scene);let foliage=cropArt("groves",[0,0,1,.476],night?"#596584":"#fff9ee");
 for(let centre of [-72,720]){
 let target=centre<0?map:nextCity();
 let accent=['#c47739','#298677','#c36445','#b3693c','#3e936c','#985d44','#ae4b33','#c37a40','#29837b','#85688c','#2c8c93','#bd6649','#8967af','#2d8260','#af7450'][target];
 let vertices=[],colors=[],indices=[],uv=[],count=0;
 let profile=[[-4.25,-.25],[-4.25,.22],[-4.25,1.08],[-4.25,1.21],[-4.25,2.78]];
 for(let j=1;j<=22;j++)profile.push([-4.25*cos(pi*j/22),2.78+3.02*sin(j*pi/22)]);
 profile.push([4.25,1.21],[4.25,1.08],[4.25,.22],[4.25,-.25]);
 for(let t=-54;t<=54;t++){
 let s=centre+t,r=road(s);
 for(let j=0;j<profile.length;j++){
 let [dx,h]=profile[j],shade=.54+.27*cos(t*pi/4)+.09*cos(t*pi/2);
 let c=new T.Color(h===1.21||h===1.08?accent:h<.3?'#342d34':h<3?'#ba9272':'#746564');
 c.multiplyScalar(shade*(h>4?.55:1));vertices.push(r+dx,h,-s);colors.push(c.r,c.g,c.b);uv.push(t*.19,j*.35);
 if(t>-54&&j){let a=count-profile.length;indices.push(a-1,a,count,count,count-1,a-1)}count++
 }
 if(t%4===0){
 for(let a of [-1,1]){
 box(p,'!#342f32',r+a*3.94,1.65,-s,.19,3.3,.22);
 box(p,'!#ffdb8c',r+a*3.81,2.39,-s,.09,.65,.23);
 box(p,'!#ffe4ae',r+a*3.57,.21,-s,.09,.16,.49)
 }
 box(p,'!#584039',r,5.58,-s,2.48,.17,.56);
 box(p,'!#ffedb0',r,5.47,-s,2.21,.074,.42)
 }
 }
 let texture=paint(256,256,a=>{a.fillStyle='#fbf6ed';a.fillRect(0,0,256,256);a.strokeStyle='#bba998';a.lineWidth=2;for(let j=0;j<8;j++)for(let i=-1;i<4;i++)a.strokeRect(i*85.333+(j%2)*42.67,j*32,85.33,32)});
 texture.wrapS=texture.wrapT=T.RepeatWrapping;
 let mat=unique(new T.MeshBasicMaterial({map:texture,vertexColors:true,side:T.DoubleSide,fog:false}));
 let g=meshData(scene,vertices,colors,indices,mat).geometry;g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 let floorV=[],ix=[],cc=[];
 for(let t=-54;t<=54;t++){
 let s=centre+t,r=road(s);
 for(let [j,d] of [-4.25,-3.7,-3.56,-3.46,-3.42,-.067,0,.067,3.42,3.46,3.56,3.7,4.25].entries()){
 let n=floorV.length/3,c=new T.Color(abs(d)>=3.7?'#534749':abs(d)===3.46||d===0&&t%5<2&&t%5>=0?'#ffda86':'#59545a');
 c.multiplyScalar(.72+.23*cos(t*pi/4));floorV.push(r+d,abs(d)>=3.7?.13:.014,-s);cc.push(c.r,c.g,c.b);
 if(j&&t>-54)ix.push(n-14,n-13,n,n,n-1,n-14)
 }}
 meshData(scene,floorV,cc,ix,unique(new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false})));
 for(let a of [-1,1]){
 let s=centre+a*54;
 for(let k of [-1,1]){
 for(let j=0;j<3;j++){
 let o=plane(p,foliage,k*(15.5+j*4),2.74+j*.4,-s+a*(1+j*4),21,7.4+j);o.rotation.y=k*a*.14;o.castShadow=false
 }
 for(let j=0;j<8;j++){
 let h=j*.195+1.53;oval(p,j%2?'#47763c':'#54813b',k*(6.8+j*1.19),.18,-s+a*(1+sin(j)*.7),1.52,h,1.25)
 }
 box(p,stone,k*7.1,3.1,-s,5.71,6.8,1.41);
 box(p,cream,k*4.45,3.11,-s,.41,6.84,1.68);
 for(let j=0;j<5;j++)box(p,sand,k*7.26,j*1.22+.5,-s,5.14,.12,1.56);
 }
 for(let j=0;j<=22;j++){let ang=pi*j/22;let block=box(p,j%2?cream:stone,4.52*cos(ang),2.78+3.29*sin(ang),-s,.51,.48,1.71);block.rotation.z=ang}
 box(p,sand,0,6.73,-s,20.16,1.91,1.56);box(p,cream,0,7.82,-s,20.63,.33,1.97);
 panel(p,'↑   '+cities[target][0],0,6.74,-s+.86,6.78,1.39,'#125449',ivory)
 }
 }
 batch(p,200);
 transitionLights=scene.children.filter(o=>o.isHemisphereLight||o===sun).map(o=>[o,o.color.clone(),o.intensity]);
}
function linkLighting(){
 let f=unit(55,36,abs(linkT(-z)));
 for(let [o,c,v] of transitionLights){
 o.color.copy(c).lerp(new T.Color(o===sun?'#ffe8ce':'#ffddbb'),f);
 o.intensity=mix(v,o===sun?.49:1.31,f)
 }
 if(headlamp)headlamp.intensity=mix(night?95:0,58,f);
 if(beam)beam.intensity=19*(1-f);
 leafCloud.visible=f<.5;particles.visible=f<.5
}
function routeState(){
 let values=[map,seed,regions,scene,world,sky,sun,waterfront,coast,rwidth,bank,particles,rotors,ducks,canopy,metro,wallAtlas,ruts,rebound,people,traffic,routeLights,locals,pawShadow,wildlife,horizonGroup,night,fall,quiet,leafCloud,beam,roadBirds,reflection,wet,lastDistrict,mirrorPass,rites,aartiLight,stars,nextChime,beat,stops,animals,boats,solid,flags,flocks,transitionLights,reserve,prizes,biscuit];
 return ()=>{[map,seed,regions,scene,world,sky,sun,waterfront,coast,rwidth,bank,particles,rotors,ducks,canopy,metro,wallAtlas,ruts,rebound,people,traffic,routeLights,locals,pawShadow,wildlife,horizonGroup,night,fall,quiet,leafCloud,beam,roadBirds,reflection,wet,lastDistrict,mirrorPass,rites,aartiLight,stars,nextChime,beat,stops,animals,boats,solid,flags,flocks,transitionLights,reserve,prizes,biscuit]=values}
}
function discardAhead(){
 if(!ahead)return;
 let restore=routeState();
 if(ahead.restore){ahead.restore();clearScene();reflection?.dispose()}
 restore();ahead=null
}
function buildNext(){
 if(!ahead)ahead={city:nextCity(),task:createStages(),ready:false};
 if(ahead.ready)return;
 let restore=routeState(),oldW=waves.value,oldR=rugosity.value;
 try{
 if(ahead.restore)ahead.restore();
 else{map=ahead.city;reflection=null;scene=null}
 ahead.ready=ahead.task.next().done;
 ahead.restore=routeState();ahead.w=waves.value;ahead.r=rugosity.value
 }finally{restore();waves.value=oldW;rugosity.value=oldR}
}
function crossBorder(){
 do{buildNext()}while(!ahead.ready);
 const previousScene=scene,oldReflection=reflection,oldSun=sun;
 const carryBike=bike,carryShadow=shadow;
 previousScene.remove(carryBike,carryShadow);
 ahead.restore();waves.value=ahead.w;rugosity.value=ahead.r;ahead=null;
 scene.add(carryBike,carryShadow);
 z+=passage;bike.position.z+=passage;shadow.position.z+=passage;cam.position.z+=passage;
 if(map===0)save.homecomings=(save.homecomings||0)+1;
 save.city=map;if(!save.visits.includes(map))save.visits.push(map);
 resetDay();beginJourneyLeg(true);since=time-12;lastDistrict='';quiet=time+4;stopped=false;
 $('stamp').hidden=true;hud();writeSave();
 disposeWorld(previousScene,oldSun);oldReflection?.dispose()
}

function attachLamp(){let lamp=headlamp=new T.SpotLight(0xffedbf,95,26,.55,.54,1.32);bike.add(lamp);lamp.position.set(0,1,-.59);bike.add(lamp.target);lamp.target.position.set(0,0,-7);}
function createRoute(){for(const step of createStages()){}roadster();attachLamp()}
