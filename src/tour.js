// The route runs clockwise from the family village near Bhopal.
const order=[0,10,11,1,14,12,9,6,5,4,3,13,7,2,8];
const legsOfIndia=[
 ['Prakhyat’s village','Sunflower farms','Windmill ridge'],
 ['Rajpath','India Gate lawns','Lutyens’ Delhi'],
 ['Marine Drive','Queen’s Necklace','Chowpatty'],
 ['Cubbon Park','Flower avenue','Lalbagh'],
 ['Charminar','Hussain Sagar','Old city'],
 ['Marina Beach','Mylapore','Coastal road'],
 ['Maidan','Hooghly river','Howrah'],
 ['Peth lanes','Western Ghats','Parvati foothills'],
 ['Pol houses','Sabarmati riverfront','Textile market'],
 ['Kashi Vishwanath','Ganga ghats','Banaras lanes'],
 ['Boat Club','Van Vihar','Upper Lake'],
 ['Hawa Mahal','Johari Bazaar','Aravalli forts'],
 ['Bara Imambara','Rumi Darwaza','Gomti riverfront'],
 ['Fort Kochi','Fishing nets','Backwaters'],
 ['Sector roads','Sukhna Lake','Shivalik hills']
];
let night=false,carry=0,fall=0,hitAt=-10,quiet=0,leafCloud,beam,glints,roadBirds=[],sounds={},reflection,wet=[],lastDistrict='',routeClock=0;
const recordings={bark:'assets/bark.ogg',moo:'assets/moo.mp3',birds:'assets/birds.mp3',impact:'assets/impact.mp3',splash:'assets/splash.mp3',temple:'assets/temple.mp3',duck:'assets/duck.mp3'};
function decodeWild(){
 recordings.cat='assets/cat.mp3';
 for(let [k,b64] of Object.entries(recordings)){
 fetch(b64).then(r=>r.arrayBuffer()).then(b=>context.decodeAudioData(b)).then(b=>sounds[k]=b).catch(()=>{})
 }}
function sample(k,v=.25,pan=0,rate=1,duration=5){
 if(!context||!save.sound||!sounds[k])return;
 let b=context.createBufferSource(),gain=context.createGain(),p=context.createStereoPanner();
 p.pan.value=clamp(pan,-1,1);b.buffer=sounds[k];b.playbackRate.value=rate;
 let start=context.currentTime,len=min(duration,b.buffer.duration/rate);
 gain.gain.setValueAtTime(v,start);gain.gain.setValueAtTime(v,start+len*.77);gain.gain.linearRampToValueAtTime(0,start+len);
 b.connect(gain).connect(p).connect(context.destination);b.start(start,0,len*rate)
}
function nextCity(){return order[(order.indexOf(map)+1)%order.length]}
function districtHUD(){
 let s=-z,i=s>560?2:s>(map===10?163:map===12?34:123)?1:0;
 let txt=map===9&&s>138&&s<218?'Dashashwamedh Ghat':s>603?'→ '+cities[nextCity()][0]+' · '+Math.ceil((720-s)/10)*10+' m':legsOfIndia[map][i];
 if(lastDistrict!==txt){$('city').querySelector('small').textContent=txt;lastDistrict=txt}
 $('travelLine').style.transform='scaleX('+((order.indexOf(map)+(s+72)/792)/15)+')';
}
function impact(waterHit=false){
 if(time-hitAt<1.5)return;
 hitAt=time;sample(waterHit?'splash':'impact',.54,0,.9+Math.random()*.21);
 if(speed>6){fall=1.18;speed=0;if(mobile)navigator.vibrate?.([32,34,54])}else speed*=.25
}
let nextPetSound=0;
function dismissDogs(){
 quiet=max(quiet,time+9);
 for(let a of locals)if(!a.cow&&(a.until>0||a===pet?.a))leaveDog(a)
}
function leaveDog(a){
 if(a.leaving)return;
 let p=a.p.position;
 if(a===pet?.a){pet=null;biscuit.visible=false}
 delete a.until;a.gift=false;a.tried=true;a.leaving=true;a.call=Infinity;
 // Settle near the closest verge instead of chasing the moving rider back to spawn.
 a.s=clamp(-p.z-2,1,648);a.side=p.x<road(-p.z)?-1:1;
 a.homeOffset=a.side*(map?.42:-.23);
 a.retreat={x:p.x,z:p.z,yaw:a.p.rotation.y,start:time};
 quiet=max(quiet,time+8)
}
function returnDog(a){
 let r=a.retreat,p=a.p,t=time-r.start,u=unit(0,2,t);
 let dx=road(a.s)+a.side*width(a.s)+a.homeOffset-r.x,dz=-a.s-r.z;
 p.position.set(r.x+u*dx,0,r.z+u*dz);
 p.position.y=H(p.position.x,-p.position.z)+.017*abs(sin(t*12))*sin(pi*u);
 p.rotation.y=r.yaw+angleDelta(r.yaw,atan2(dx,dz))*unit(0,.53,t);
 for(let [leg,k] of a.legs)leg.rotation.x=k*.55*sin(t*12)*sin(pi*u);
 a.tail.rotation.z=.57*sin(time*4);a.neck.rotation.x=.08*sin(t*3);
 if(t>=2){a.resting=true;a.leaving=false;a.restYaw=p.rotation.y}
}
function animateDog(a,dt){
 let {p,cow,side}=a,u=walkState?.u??x,v=walkState?.v??z,d=Math.hypot(p.position.x-u,p.position.z-v);
 if(d<9&&!a.call&&time>nextPetSound&&bellTime<time){nextPetSound=time+14;
 sample(cow?'moo':'bark',cow?.19:.16,(p.position.x-u)*.18,.87+Math.random()*.29);a.call=true
 }
 if(cow)return;
 if(d<7&&!a.tried&&speed>2.4&&!tea&&!walkState&&!pet&&time>quiet&&bellTime<time){
 a.tried=true;
 if(Math.random()<.19&&!(map===10&&-z>90&&-z<585)){
 remark("P68");a.until=time+2.6+Math.random()*1.35;quiet=time+15;a.follow=-p.position.z;a.offset=p.position.x-road(a.follow);a.yaw=p.rotation.y
 }}
 if(!a.until)return;
 if(time>=a.until||speed<1.1||bellTime>time||walkState||tea||fall>0||abs(a.follow+z)>11||inLink(-z)||map===10&&-z>119&&-z<584){
 p.position.set(road(a.follow)+a.offset,0,-a.follow);p.rotation.y=a.yaw;leaveDog(a);returnDog(a);return
 }
 let goal=-z-2.24,step=clamp(goal-a.follow,-dt*6,dt*8.3);
 a.follow+=step;
 let k=1-Math.exp(-dt*4),t=a.follow;
 a.offset=mix(a.offset,clamp(x-road(-z)+side*1.24,-width(t)+.14,width(t)-.14),k);
 let pos=road(t)+a.offset,turn=(step>0?pi:0)-atan2(road(t+1)-road(t-1),2);
 a.yaw+=angleDelta(a.yaw,turn)*k;
 p.position.set(pos,H(pos,t)+.028+.028*sin(time*22),-t);p.rotation.y=a.yaw;
 for(let [leg,b] of a.legs)leg.rotation.x=.7*b*sin(time*19);
 if(time>(a.yap||0)){a.yap=time+1.55+Math.random()*.48;sample('bark',.14,side*.48,.83+.35*Math.random())}
}
function busyRoad(){
 traffic=[];
 if(!map)return;
 for(let i=0;i<10;i++){
 let auto=i%3!==1||is(9,10,13),dir=i%2?1:-1;
 let vehicle=auto?autoRickshaw(0,0,true):taxi(0,0,true);
 joinPart(vehicle);
 traffic.push({vehicle,auto,dir,s:37+i*69,pace:dir===1?6.8:8.2,offset:-dir*1.82})
 }}
function driveTraffic(dt){
 for(let a of traffic){
 let {vehicle:p,auto,dir}=a;
 a.s=mod(a.s+dt*dir*a.pace,720);
 let s=a.s,gap=s+z,w=width(s);
 p.visible=s<650&&s>0&&abs(gap)<105&&!(map===10&&s>142&&s<585||map===9&&s<230||map===7&&s>150&&s<510);
 if(!p.visible)continue;
 let lane=-dir*min(w-.9,2.02),delta=x-road(-z);
 if(abs(gap)<18&&bellTime+.8>time)a.yield=time+2.7;
 if(time<a.yield)lane=-dir*(w-.86);
 if(abs(gap)<12&&dir>0&&delta<-.65&&abs(delta-a.offset)<1.12&&speed<7)lane=-w+.59;a.offset=mix(a.offset,lane,1-Math.exp(-dt*3));
 if(tea||walkState){let avoid=unit(19,6,abs(gap)),d=walkState?walkState.u-road(-walkState.v):delta;let side=d<0?1:-1;a.offset=mix(a.offset,side*min(w-.59,1.84),avoid)}let u=road(s)+a.offset;
 p.position.set(u,H(u,s)+.035,-s);p.rotation.y=(dir<0?pi:0)-atan2(road(s+1)-road(s-1),2);
 if(!(map===10&&-z>142&&-z<585)&&abs(gap)<9&&abs(delta-a.offset)<1.14&&time>(a.horn||0)){remark(auto&&dir>0&&gap<0?"M18":"P66");a.horn=time+5;tone(395,.28,.043,0,387,'triangle');tone(493,.29,.039,0,488,'triangle')}
 if(!tea&&!walkState&&abs(gap)<(auto?1.82:2.57)&&abs(delta-a.offset)<(auto?.91:1.06)&&!fall){
 if(dir<0&&speed>3||dir>0&&speed>10)impact();
 else speed=min(speed,dir>0?5.2:1.9);
 a.offset=-dir*min(w-.72,max(abs(delta)+1.12,abs(a.offset)))
 }
 }}
function atmosphere(){
 fall=0;lastDistrict='';quiet=time;roadBirds=[];beam=null;
 let m=unique(new T.MeshLambertMaterial({side:T.DoubleSide}));
 leafCloud=new T.InstancedMesh(new T.OctahedronGeometry(1,0),m,85);
 for(let i=0;i<85;i++)leafCloud.setColorAt(i,new T.Color(map===3?pick(['#ff7fa9','#ffa7ba']):pick(['#c3a044','#799939','#d37b26','#adc45a'])));
 scene.add(leafCloud);leafCloud.frustumCulled=false;
 for(let i=0;i<7;i++){
 let p=group(scene),w=[];
 oval(p,'#354454',0,0,0,.077,.088,.148);oval(p,'#264855',0,.081,-.098,.069);
 for(let a of [-1,1]){let q=group(p);oval(q,'#63737c',a*.139,0,0,.166,.022,.078);w.push(q)}
 roadBirds.push({p,w,s:26+i*94})
 }
 if(night){
 scene.fog.color.set('#17274a');
 scene.children.forEach(o=>{if(o.isHemisphereLight){o.intensity=.89;o.color.set('#b2caff')}});
 sun.intensity=.55;sun.color.set('#a2bbff');
 sky.children.forEach(o=>{if(o.isSprite)o.visible=false;else if(o.material.map===cloudMap)o.material.color.set('#25386f')});
 let moon=oval(sky,'!#fff8da',45,51,-210,8);moon.castShadow=false;
 
 beam=new T.PointLight(0xffc782,19,11,1.4);scene.add(beam);
 let lamps=paint(64,64,a=>{let g=a.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff8ca');g.addColorStop(.16,'#ffd47d9e');g.addColorStop(1,'#ff970000');a.fillStyle=g;a.fillRect(0,0,64,64)});
 let glow=unique(new T.SpriteMaterial({map:lamps,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
 for(let s=3;s<655;s+=18){let a=road(s)-width(s)-.68,l=new T.Sprite(glow);l.position.set(a,H(a,s)+5.58,-s);l.scale.setScalar(4.2);scene.add(l)}
 }
 busyRoad()
}
const leafDummy=new T.Object3D();
function streetTick(dt){
 driveTraffic(dt);
 if(beam)beam.position.set(x+1,3,z-2);
 for(let i=0;i<85;i++){
 let t=time+i*14.37,s=mod(i*17+z+time*.73+7,42)-7-z;
 let u=road(s)+mod(t*1.65+sin(t),16)-8;
 leafDummy.position.set(u,H(u,s)+mod(i*2.98-time*.75,6)+.18*sin(t*4),-s);
 leafDummy.rotation.set(t*2,t*4,t);leafDummy.scale.set(.041,.011,.088).multiplyScalar(unit(.95,2.8,leafDummy.position.distanceTo(cam.position)));leafDummy.updateMatrix();leafCloud.setMatrixAt(i,leafDummy.matrix)
 }leafCloud.instanceMatrix.needsUpdate=true;
 for(let a of roadBirds){
 let gap=a.s+z;a.p.visible=abs(gap)<44;if(!a.p.visible)continue;
 if(!a.fly&&(abs(gap)<8||bellTime>time&&abs(gap)<21)){a.fly=time;sample('birds',.17,0,1.11,1.65)}
 let t=a.fly?time-a.fly:0;
 a.p.position.set(road(a.s)+.89+sin(a.s)*t*2.6,H(road(a.s),a.s)+.12+2.75*t,-a.s-4*t);
 a.w.forEach((o,i)=>o.rotation.z=(i?1:-1)*(t?sin(t*24)*1.16:.64))
 }
 if(!map&&-z<21&&bellTime>time&&time>(streetTick.quack||0)){sample('duck',.22,-.6);streetTick.quack=time+4}
 if(map===9&&-z<55&&time>(streetTick.chime||0)){sample('temple',.31,-.51);streetTick.chime=time+22}
}

