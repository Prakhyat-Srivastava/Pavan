const icons={play:'M8 5L19 12 8 19Z',map:'M3 5L9 3 15 6 21 4V19L15 21 9 18 3 20ZM9 3V18M15 6V21',sound:'M3 9H7L12 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19',mute:'M3 9H7L12 4V20L7 15H3ZM16 9L22 15M16 15L22 9',pause:'M8 5V19M16 5V19',close:'M5 5L19 19M19 5L5 19',reset:'M3 10A9 9 0 1 1 5 18M3 4V10H9',bell:'M4 17H20L18 14V10A6 6 0 0 0 6 10V14ZM10 20Q12 23 14 20M12 4V2',left:'M15 5L8 12 15 19',right:'M9 5L16 12 9 19',up:'M5 15L12 8 19 15',down:'M5 9L12 16 19 9',help:'M9 9A3 3 0 1 1 13 12Q12 12 12 15M12 18V18.2 M22 12A10 10 0 1 0 2 12A10 10 0 1 0 22 12',photo:'M3 7H7L9 4H15L17 7H21V20H3ZM16 13A4 4 0 1 0 8 13A4 4 0 1 0 16 13',pin:'M12 22Q4 14 4 9A8 8 0 1 1 20 9Q20 14 12 22M15 9A3 3 0 1 0 9 9A3 3 0 1 0 15 9'};
const icon=(i,w=21)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="'+(i==='pause'?3.6:1.9)+'" stroke-linecap="round" stroke-linejoin="round" fill="'+(i==='play'?'currentColor':'none')+'"><path d="'+icons[i]+'"/></svg>',btn=(act,desc,c='')=>'<button data-action="'+act+'" class="'+c+'">'+desc+'</button>',circ=(i,desc=i,action=i)=>'<button aria-label="'+desc+'" title="'+desc+'" class="circle" data-action="'+action+'">'+icon(i)+'</button>';
let x=0,z=0,heading=0,speed=0,steer=0,crank=0,wheelAngle=0,orbit=0,angle=.152,range=5.19,trip=0,pedal=false,bellTime=0,lean=0,camYaw=0,keys={},drag,context,windVol,chain,birdAt=0,notice=0,prev=0,since=0,stopped=false,saveTimer=0,viewOnly=false,dc=0,avg=0,autoAssist=true,showPrompt=false;
$('snap').innerHTML=icon('photo',20);function getAudio(){
 if(!save.sound)return;
 try{if(!context){context=new AudioContext();decodeWild();prepareSpeech();let n=context.createBuffer(1,context.sampleRate*2,context.sampleRate),a=n.getChannelData(0);for(let j=0;j<a.length;j++)a[j]=Math.random()-.5;
 let src=context.createBufferSource(),l=context.createBiquadFilter();src.buffer=n;src.loop=true;windVol=context.createGain();windVol.gain.value=0;l.type='lowpass';l.frequency.value=780;src.connect(l).connect(windVol).connect(context.destination);src.start()}
 if(context.state==='suspended')context.resume()}catch{}
}
function tone(f,t,vol,offset=0,end=f,type='sine'){
 if(!save.sound||!context)return;
 let s=context.currentTime+offset,a=context.createOscillator(),v=context.createGain();a.type=type;a.frequency.setValueAtTime(f,s);a.frequency.exponentialRampToValueAtTime(end,s+t);v.gain.setValueAtTime(.00001,s);v.gain.linearRampToValueAtTime(vol,s+.007);v.gain.exponentialRampToValueAtTime(.00001,s+t);a.connect(v).connect(context.destination);a.start(s);a.stop(s+t+.1)
}
function bell(){dismissDogs();getAudio();bellTime=time+.5;
 for(let j of [0,.205])for(let [f,d,v] of [[1298,1.95,.098],[1302,1.72,.061],[2042,1.16,.044],[3231,.81,.027],[4520,.47,.011],[621,.053,.024]])tone(f*(j?.963:1),d,v*(j?.8:1),j);
 tone(334,.042,.036,0,173,'triangle');
 if(navigator.vibrate&&mobile)navigator.vibrate(18)
}
function hud(){radioUpdate();lastDistrict="";
 $('buttons').innerHTML=circ(save.sound?'sound':'mute','Ride sounds','sound')+(mode==='ride'?circ('pause','Pause & controls'):circ('help','How to ride'));
 $('city').innerHTML=icon('map',26)+'<span><strong>'+data()[0]+'</strong><small>'+data()[1]+'</small></span>';
 $('quick').innerHTML=circ('photo','Photo mode · P')+circ('reset','Return to road · R')+circ('bell','Ring the bell · Space');
 $('foot').innerHTML=icon('pin',16)+'15 routes &nbsp; · &nbsp; '+save.stamps.length+' postcards &nbsp; · &nbsp; '+(save.distance/1000).toFixed(1)+' km ridden';
 $('touch').hidden=!mobile||mode!=='ride'||viewOnly;
 $('hud').hidden=mode!=='ride'||viewOnly;$('buttons').hidden=viewOnly;
 $('start').innerHTML=icon('play')+(save.visits.length?'Continue ride':'Start riding');
 $('choose').innerHTML=icon('map')+'Explore routes'
}
function clearInput(){brakeTime=reverseSpeed=0;keys={};drag=null;document.querySelectorAll('.down').forEach(o=>o.classList.remove('down'))}
function msg(text,seconds=3){$('note').textContent=text;$('note').style.opacity=1;notice=time+seconds}
function pausePanel(help=false){
 let options=btn('auto', 'Autopilot · '+(save.auto?'On':'Off'))+btn('low','Graphics · '+(save.low?'Light':'High'))+btn('dialogue','Voices · '+(save.dialogue===false?'Off':'On'));
 let keysList=mobile?[['Arrows','Ride or walk'],['Hold down','Brake then reverse'],['Sprint','Run or pedal faster'],['Dismount','Park or return'],['Chai','Stop for a cup'],['Treat','Feed a dog'],['Camera','Take a selfie'],['Drag','Orbit camera'],['City name','Travel']]:[['WASD','Ride or walk'],['Hold S / ↓','Brake then reverse'],['Shift','Run or sprint'],['Q','Park or return'],['E','Chai or talk'],['F','Feed a dog'],['C','Take a selfie'],['Space','Ring bell'],['M','Travel'],['T','Autopilot'],['B','Radio  ·  + / − volume'],['P','Hide controls'],['R','Return to road']];
 showPanel('<div class="eyebrow">पवन &nbsp; / &nbsp; '+(help?'Field guide':data()[0])+'</div><h2>'+(help?'How to ride':'A little breather')+'</h2><div class="options">'+options+'</div><div class="bindings">'+keysList.map(([key,desc])=>'<div><kbd>'+key+'</kbd>'+desc+'</div>').join('')+'</div><p>Find three brass sunflowers on each route. Each one adds a dog treat to your bag. Stop for chai to earn a postcard. Ring the bell to send a dog back to the roadside.</p><div class="row">'+btn('back',help?'Got it':'Resume','hot')+(help?'':btn('atlas','Routes')+btn('home','Title'))+'</div>',help?'help':'pause')
}
function showPanel(html,type){stopSpeech();
 if(mode==='ride'||mode==='home')modeBefore=mode;
 clearInput();mode=type;overlay.hidden=false;overlay.innerHTML='<section class="panel" id="'+type+'">'+circ('close','Close','back').replace('circle','circle close')+html+'</section>';hushRoad();if(windVol)windVol.gain.value=0;writeSave()
}
function atlas(){
 showPanel('<div class="eyebrow">Prakhyat’s travel journal</div><h2>Where to next?</h2><div id="count">'+save.visits.length+' of 15 explored &nbsp; / &nbsp; '+save.stamps.length+' postcards · '+save.suns.length+'/45 suns</div><div class="grid">'+cities.map(([name,route],i)=>btn('ride'+i,'<span>'+name+'<small>'+route+'</small></span>'+('<i>'+(save.stamps.includes(i)?'✓ ':'')+'☀ '+save.suns.filter(id=>floor(id/3)===i).length+'/3</i>'),'card').replace('class="card"','class="card" style="--xy:'+(i%5*25)+'% '+floor(i/5)*50+'%"')).join('')+'</div>','atlas')
}
function home(){titleActive(true);stopSpeech();if(playingRequested)radioToggle();
 viewOnly=false;mode='home';clearInput();overlay.hidden=true;$('home').hidden=false;hud();writeSave();hushRoad();if(windVol)windVol.gain.value=0
}
function back(){let tea=mode==="postcard";lastDistrict="";mode=modeBefore;overlay.hidden=true;hud();writeSave();if(tea&&save.sound&&save.dialogue!==false){conversation=["R4"];voiceGap=time+.25}}
// Decode only textures used by the destination. Share in-flight requests with fast travel.
const decodedRoutes=new Set(), loadingRoutes=new Map(), texturesLoading=new Map();
function prepareRoute(n){
 if(decodedRoutes.has(n))return Promise.resolve();
 if(loadingRoutes.has(n))return loadingRoutes.get(n);
 const ids=['cloudart','groves','chaiShelf'];
 if(n)ids.push('horizon');
 if(![1,3,10,12].includes(n))ids.push('shops');
 if([9,11,12].includes(n))ids.push('facades');
 if(![2,4,5,9,11,13].includes(n))ids.push('neem');
 if([0,3,7,10,14].includes(n))ids.push('blooms','tufts');
 if([0,1,3,7,10,11,12,14].includes(n))ids.push('langur');
 if(n===10)ids.push('safari','salforest');
 if(n===9)ids.push('garland','ghatNight');
 if([1,2,4,6].includes(n))ids.push('monuments');
 if([1,3,5,10].includes(n))ids.push('heritage');
 const task=Promise.all(ids.map(id=>{
   if(!texturesLoading.has(id)){
     const img=$(id);
     img.src=img.dataset.src;
     texturesLoading.set(id,img.decode().catch(err=>{texturesLoading.delete(id);throw err}));
   }
   return texturesLoading.get(id)
 })).then(()=>decodedRoutes.add(n)).finally(()=>loadingRoutes.delete(n));
 loadingRoutes.set(n,task);
 return task
}
let retryAt=0,brakeTime=0,reverseSpeed=0;
function loadRoute(n){
 brakeTime=reverseSpeed=0;
 titleActive(false);resetDay();beginJourneyLeg();setup();discardAhead();clearScene();map=n;createRoute();mode='ride';viewOnly=false;$('home').hidden=overlay.hidden=true;
 z=0;speed=orbit=steer=lean=crank=wheelAngle=trip=0;range=5.19;angle=.152;since=time;autoAssist=true;stopped=false;
 save.city=n;if(!save.visits.includes(n))save.visits.push(n);writeSave();resetRide();physics(.001);hud();$('note').style.opacity=0;$('stamp').hidden=true;
 $('splash').innerHTML='<div class="eyebrow">'+data()[2]+'</div><strong>'+data()[0]+'</strong>';$('splash').style.opacity=1
}
function go(n){
 if(busy)return;titleActive(false);busy=true;clearInput();mode='loading';overlay.hidden=true;
 $('load').innerHTML='<div><div class="eyebrow">Travelling to</div><h2>'+cities[n][0]+'</h2></div>';$('load').style.opacity=1;
 setTimeout(async()=>{try{await prepareRoute(n);loadRoute(n);for(let k=0;k<32;k++)pose(.016);physics(.001);render(.016);$('load').style.opacity=0}catch(e){if(!decodedRoutes.has(n)){busy=false;home();$('load').style.opacity=0;alert('Could not download the scenery. Check your connection and try again.');return}console.error(e);$('load').textContent='This ride needs WebGL. Open it in Chrome or Edge with graphics acceleration enabled.'}finally{busy=false}},260)
}
function resetRide(){brakeTime=reverseSpeed=0;if(tea||walkState)return;if(speed||pet||locals.some(a=>a.until))dismissDogs();fall=0;x=road(-z);heading=atan2(road(3-z)-road(-z),3);speed=0;orbit=0;camYaw=heading;steer=0;lean=0;autoAssist=true;updateCamera(1)}
function act(a){
 if(!a||busy)return;getAudio();
 if(a.startsWith('talk')){answer(a.slice(4));return}if(a.startsWith('ride')){go(+a.slice(4));return}
 switch(a){
 case 'post':family(true);break;case 'retry':back();selfie();break;case 'sound':save.sound=!save.sound;if(opening){if(save.sound)startTheme();else stopTheme()}if(save.sound){getAudio();tone(580,.36,.09)}else {stopSpeech();context?.suspend()}hud();writeSave();break;
 case 'pause':pausePanel();break;case 'help':pausePanel(true);break;case 'atlas':atlas();break;case 'home':home();break;case 'back':back();break;case 'low':save.low=!save.low;if(renderer){resize();renderer.shadowMap.enabled=!save.low}pausePanel(mode==='help');break;
 case 'dialogue':toggleDialogue();pausePanel(mode==='help');break;case 'auto':setPilot(!save.auto);pausePanel(mode==='help');break;
 case 'photo':viewOnly=!viewOnly;hud();break;case 'reset':resetRide();break;case 'bell':bell();break;case 'stamp':chai();break
 }}
$('start').onclick=()=>{getAudio();go(save.city)};$('choose').onclick=atlas;$('city').onclick=atlas;$('stamp').onclick=interact;
document.addEventListener('click',e=>act(e.target.closest('[data-action]')?.dataset.action));
if(mobile)document.body.classList.add('mobile');
let hold=(key,text,cls='')=>'<button class="'+cls+'" data-key="'+key+'">'+text+'</button>';
$('touch').innerHTML='<div class="stack"><div class="row">'+hold('KeyA',icon('left',28))+hold('KeyD',icon('right',28))+'</div>'+circ('reset','Reset')+'</div><div class="stack"><div class="row">'+hold('KeyS',icon('down',25))+hold('KeyW',icon('up',27),'hot')+'</div><div class="row">'+circ('bell','Bell')+hold('ShiftLeft','Sprint','mini')+'</div></div>';
document.querySelectorAll('[data-key]').forEach(o=>{let k=o.dataset.key;o.onpointerdown=e=>{o.setPointerCapture(e.pointerId);keys[k]=true;o.classList.add('down')};o.onlostpointercapture=()=>{delete keys[k];o.classList.remove('down')}})
addEventListener('keydown',e=>{
 if(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();if(e.repeat||busy)return;
 let k=e.code;keys[k]=true;
 if(k==='Escape'){if(viewOnly)act('photo');else if(mode==='ride')pausePanel();else if(mode!=='home')back();return}
 if(shot&&mode==='ride')return;if(k==='KeyM'){if(mode==='atlas')back();else atlas();return}
 if(mode==='home'&&k==='Enter'){$('start').click();return}
 if(mode!=='ride')return;
 if(k==="KeyC")selfie();if(k==='KeyQ')dismount();if(k==='KeyF')feedDog();if(k==='Space'&&!tea)bell();if(k==='KeyE')interact();if(k==='KeyP')act('photo');if(k==='KeyR')resetRide()
});
addEventListener('keyup',e=>delete keys[e.code]);addEventListener('blur',clearInput);
document.addEventListener('visibilitychange',()=>{if(document.hidden){fadeTape(1);clearInput();context?.suspend()}else if(save.sound)context?.resume()});
canvas.onpointerdown=e=>{if(viewOnly&&mobile){act('photo');return}drag=[e.clientX,e.clientY,orbit,angle,e.pointerId];canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(drag&&drag[4]===e.pointerId){orbit=drag[2]+(e.clientX-drag[0])*.006;angle=clamp(drag[3]-(e.clientY-drag[1])*.004,-.11,.69)}};
canvas.onlostpointercapture=()=>drag=null;canvas.ondblclick=()=>{angle=.152;orbit=0;range=5.12};
canvas.onwheel=e=>{range=clamp(range+e.deltaY*.003,2.48,7.6)};
function physics(dt){if(pet&&time-pet.start<1.85&&!tea&&!walkState)speed*=Math.exp(-dt*2.7);if(tea){teaMotion(dt);return}if(walkState){onFoot(dt);return}
 if(fall>0){fall-=dt;bike.rotation.z=-1.34*sin(pi*clamp(fall/1.18,0,1));if(fall<=0)resetRide();return}
 let left=keys.KeyA||keys.ArrowLeft,right=keys.KeyD||keys.ArrowRight,brake=keys.KeyS||keys.ArrowDown,sprint=keys.ShiftLeft||keys.ShiftRight;
 if(save.auto&&(brake||left||right))setPilot(false);
 pedal=!brake&&(keys.KeyW||keys.ArrowUp||sprint||save.auto);
 let side=+!!right- +!!left,s=-z,off=abs(x-road(s)),trail=off>width(s);
 let slope=H(x+sin(heading),s+cos(heading))-H(x,s);
 let force=(pedal?(sprint?5.45:3.06):0)-(brake?7.2:0)-.32-.019*speed*speed-slope*4.7-(trail?speed*.25:0);
 if(save.auto&&map===10&&s>155&&s<551)force-=max(0,speed-5.2)*1.65;
 if(save.auto&&map===9&&-z>142&&-z<200)force-=max(0,speed-2.35)*1.62;speed=clamp(speed+force*dt,0,16.6);
 if(brake && speed===0 && !keys.KeyW && !keys.ArrowUp){
   brakeTime+=dt;
   if(brakeTime>.38)reverseSpeed=min(2.25,reverseSpeed+dt*4.5)
 }else brakeTime=reverseSpeed=0;
 let factor=1-Math.exp(-dt*6.7);
 steer=mix(steer,side,factor);
 let delta=steer*(1.31-.035*speed)*min(1,speed*.54);
 if(reverseSpeed)delta=-steer*min(1,reverseSpeed*.7);
 if(side)autoAssist=false;else if(!autoAssist&&off<width(s)*.8&&cos(heading)>.72&&abs(steer)<.04)autoAssist=true;
 if(!side&&speed>.1&&(autoAssist||save.auto)&&off<width(s)+1.5){
 let aim=atan2(road(s+6)-x,6);if(cos(heading)>.32)delta+=clamp(atan2(sin(aim-heading),cos(aim-heading))*(map?2.1:4.1),-1.48,1.48)}
 heading+=dt*delta;
 lean=mix(lean,-clamp(delta*speed*.041,-.49,.49),1-Math.exp(-dt*5));
 let d=(speed-reverseSpeed)*dt,xx=x+sin(heading)*d,zz=z-cos(heading)*d;
 if(inLink(-zz))xx=clamp(xx,road(-zz)-3.33,road(-zz)+3.33);if(!inLink(-zz)&&!map&&pool(xx,-zz)<1.38&&abs(xx-road(-zz))>width(-zz)+.56){impact(true);xx=x;zz=z;speed*=.92}if(abs(xx)>153||waterfront&&xx>road(-zz)+shore(-zz)-.47){impact(true);xx=x;zz=z;speed*=.93}
 if(!inLink(-zz))for(let [a,b,w,h] of solid)if(abs(zz-b)<h&&abs(xx-a)<w){
 if(abs(x-a)>=w)xx=x;else if(abs(z-b)>=h)zz=z;else continue;impact();speed*=.964
 }
 zz=min(72,zz);
 let actual=Math.hypot(xx-x,zz-z);
 if(actual<.001&&d>.007){heading+=dt*(side||1)*.71}
 x=xx;z=zz;
 if(z<-110&&!decodedRoutes.has(nextCity())&&!loadingRoutes.has(nextCity())&&time>=retryAt)prepareRoute(nextCity()).catch(()=>{retryAt=time+2});
 if(z<-425&&decodedRoutes.has(nextCity())&&(!ahead||!ahead.ready&&time>=ahead.next)){buildNext();ahead.next=time+.33}if(z<=-loop){
   if(decodedRoutes.has(nextCity()))crossBorder();
   else{z=-loop+.01;speed=0;if(time>notice)msg('Loading the next city…',2)}
 }if(z>=72){z=72;heading=0;speed=reverseSpeed=0}
 wheelAngle-=(reverseSpeed?-actual:actual)/.353;crank-=pedal?(speed*.59+1.24)*dt:0;
 save.distance+=actual;trip+=actual;
 let rough=map===0||trail||is(7,9,10),bob=rideWear(dt)+(rough?.012:.005)*sin(trip*5)*min(speed/3,1);
 bike.position.set(x,H(x,-z)+.028+bob,z);bike.rotation.order='YXZ';bike.rotation.set(Math.atan(slope),-heading,lean+.013*sin(crank)*min(speed,1),'YXZ');
 shadow.position.set(x,H(x,-z)+.052,z);shadow.rotation.order='YXZ';shadow.rotation.set(-pi/2+Math.atan(slope),-heading,0,'YXZ');
 pose(dt);
 if(windVol)windVol.gain.setTargetAtTime(save.sound?.016+speed*.009:0,context.currentTime,.2);
 if(speed>2&&time>dc){tone(385,.031,.007,0,205,'triangle');dc=time+.55/speed}
 if(!night&&time>birdAt){sample("birds",.17,0,1,5);birdAt=time+5+Math.random()*7;for(let i=0;i<3;i++)tone(1570+i*120,.18,.018,i*.18,2520-i*66)}
}
function updateCamera(dt){
 let a=1-Math.exp(-dt*6.8);camYaw+=atan2(sin(heading-camYaw),cos(heading-camYaw))*a;
 let glance=map===9?unit(143,172,-z)*unit(209,182,-z)*(1-unit(0,.29,abs(orbit))):0;if(map===10)glance=-.5*unit(155,180,-z)*unit(553,530,-z)*(1-unit(0,.3,abs(orbit)));let yaw=camYaw+orbit+glance*.79,dd=range*(cam.aspect<1?1.23:1),h=H(x,-z),elev=angle+.044*sin(time*1.5)*speed*.012;
 let cx=x-sin(yaw)*dd*cos(elev)+cos(yaw)*.31,cz=z+cos(yaw)*dd*cos(elev)+sin(yaw)*.31,cy=max(H(cx,-cz)+.64,h+1.64+dd*sin(elev));
 if(inLink(-cz)){cx=clamp(cx,road(-cz)-3.57,road(-cz)+3.57);cy=min(cy,3.74)}cam.position.set(cx,cy,cz);
 cam.lookAt(x+sin(yaw)*.9,h+1.76+glance*.38+.03*sin(trip*2)*min(speed/9,1),z-cos(yaw)*.9);
 cam.fov=mix(cam.fov,(cam.aspect<1?64:54)+speed*.79,a);cam.updateProjectionMatrix();
}
function render(dt){
 updateCamera(dt);if(tea)teaView();else if(walkState)footCamera(dt);lensTick(dt);sceneryTick();festival();districtHUD();drawRoute();lifeTick();friendsTick(dt);collectAndFeed(dt);streetTick(dt);linkLighting();parkTick();cityAudio();if(metro)metro.position.x=mod(time*14+92,278)-111;for(let o of regions){let b=o.boundingSphere;o.visible=abs(b.center.z-z)<b.radius+(save.low?158:216)&&abs(b.center.x-x)<b.radius+(save.low?124:191)}
 sky.position.copy(cam.position);
 for(let wheel of rotors)wheel.rotation.z=time*.56;
 ducks.forEach(([d,a,b],i)=>{d.position.set(a+1.56*sin(time*.37+i*.13),-.12+.022*sin(time*3+i),-b+1.21*cos(time*.37+i*.13));d.rotation.y=time*.37+i*.13-pi/2});
 sun.position.set(x-36,night?24:map===11?58:map===10?48:41,z-23);sun.target.position.set(x,0,z);sun.target.updateMatrixWorld();
 particles.position.set(x+sin(time)*2,1,z);particles.rotation.z=sin(time*.31)*.19;
 boats.forEach((o,i)=>{o.position.y=-.69+.073*sin(i+time*1.7);o.rotation.z=.037*sin(time+i)});
 animals.forEach((o,i)=>o.rotation.y=sin(time*.53+i));
 flocks.forEach(([g,w],i)=>{g.position.set(x+sin(time*.18+i*.12)*17-10,9+sin(time*.66+i*.57)*1.2+i*.32+max(0,bellTime-time)*2,z-22-i*1.84);w.forEach((o,j)=>o.rotation.z=(j?1:-1)*(.38+.36*sin(time*6+i)))});
 reflectWater();renderer.render(scene,cam);takePicture()
}
function hudText(id,value){let el=$(id);if(el.textContent!==String(value))el.textContent=value}
function animate(ms){
 let dt=min(.095,(ms-(prev||ms))/1000);prev=ms;requestAnimationFrame(animate);
 if(mode!=='ride'||document.hidden)return;
 time+=dt;tick.value=time;
 physics(dt);render(dt);speechTick(dt);
 hudText('km',Math.round((speed+walkSpeed+reverseSpeed)*3.6));let arc=((speed+walkSpeed+reverseSpeed)*16.76).toFixed(1)+' 400';if($('arc').getAttribute('stroke-dasharray')!==arc)$('arc').setAttribute('stroke-dasharray',arc);hudText('trip',trip<1000?Math.round(trip)+' m':(trip/1000).toFixed(2)+' km');
 if(!walkState&&!tea&&reverseSpeed&&time>notice)msg(mobile?'Reversing · Steer with the arrows':'Reversing · A / D to steer',.35);
 $('rideHelp').style.opacity=time-since<9?1:0;
 $('splash').style.opacity=time-since<1.2?1:0;
 if(time>notice)$('note').style.opacity=0;
 stopped=!tea&&!!closestChai()&&fall<=0;social();$('stamp').hidden=!stopped&&!personNear;hudText('stamp',stopped?(mobile?'Stop for chai':'Stop for chai · E'):(mobile?'Talk':'Talk · E'));hudText('walk',walkState?(walkState.back?'Returning…':mobile?'Bike':'Bike · Q'):mobile?'Dismount':'Dismount · Q');$('walk').disabled=inLink(-z);
 
 if(time>saveTimer){writeSave();saveTimer=time+5}
}
addEventListener('pagehide',writeSave);home();requestAnimationFrame(animate)



