let walkState=null,prizes=[],pet=null,biscuit,friendDog=null,feedCandidate=null,walkSpeed=0;
save.treats??=3;save.suns??=[];save.friends??=0;
function positionWalker(u,v,yaw){
 let pos=new V(u,H(u,-v)+.016,v);
 rider.position.copy(bike.worldToLocal(pos));
 rider.quaternion.copy(bike.getWorldQuaternion(new T.Quaternion()).invert()).multiply(new T.Quaternion().setFromAxisAngle(up,yaw))
}
function dismount(){
 if(shot||tea||fall>0||mode!=='ride'||inLink(-z))return;
 if(walkState){if(walkState.t>=1.15&&!walkState.back){if(pet)say("R15");else if(Math.hypot(walkState.u-x,walkState.v-z)>6)say("R14");walkState.back=true;walkState.returning=false}return}
 let side=x>road(-z)?-1:1;
 dismissDogs();walkState={feet:{},lastX:x,turn:0,speed:0,pace:0,run:0,hipY:.94,path:[],u:x,v:z,face:-heading,t:0,phase:0,side,brake:speed,initialSpeed:speed,start:x,from:z};
 save.auto=false;radioUpdate();clearInput();pedal=false;stopSpeech();
 if(windVol)windVol.gain.setTargetAtTime(.002,context.currentTime,.16)
}
// Locomotion uses the displacement after collision resolution, in metres.
function angleDelta(a,b){return atan2(sin(b-a),cos(b-a))}
function stepBlocked(w,u,v){
 let s=-v,side=u-road(s),limit=width(s);
 if(inLink(s)||Math.hypot(u-x,v-z)>22||abs(side)>limit+2.1||Math.hypot(u-x,v-z)<.51)return true;
 if(!map&&pool(u,s)<1.36&&abs(side)>limit)return true;
 if(waterfront&&side>shore(s)-.62)return true;
 if(map===10&&s>161&&s<557&&side< -limit-1.28)return true;
 return w.barriers.some(([a,b,r,h])=>abs(u-a)<r&&abs(v-b)<h)
}
function walkMove(w,dt,dx,dz){
 let angle=camYaw+orbit,u=dx*cos(angle)-dz*sin(angle),v=dz*cos(angle)+dx*sin(angle);
 let sprint=!!(keys.ShiftLeft||keys.ShiftRight),remaining=Infinity;
 if(w.back){
 while(w.path.length&&Math.hypot(w.path.at(-1).u-w.u,w.path.at(-1).v-w.v)<.105)w.path.pop();
 let goal=w.path.at(-1)||w.anchor;
 u=goal.u-w.u;v=goal.v-w.v;
 remaining=Math.hypot(u,v);
 sprint=Math.hypot(w.anchor.u-w.u,w.anchor.v-w.v)>2;
 if(!w.path.length&&remaining<.09){w.returning=true;w.exitFace=w.face;walkSpeed=0;return}
 }
 if(shot){u=v=0}
 let length=Math.hypot(u,v),dir=length>.001?atan2(-u,-v):w.face;
 let diff=angleDelta(w.face,dir),turn=clamp(diff,-dt*6.1,dt*6.1);
 w.face+=turn;w.turn=mix(w.turn,turn/max(dt,.001),1-Math.exp(-11*dt));
 let target=length>.001?(sprint?4.03:1.49)*unit(1.52,.28,abs(diff)):0;
 w.speed+=clamp(target-w.speed,-11*dt,(sprint?6.2:5.4)*dt);
 if(dt<=0)return;
 let ou=w.u,ov=w.v,dist=min(remaining,w.speed*dt);
 let mx=-sin(w.face)*dist,mz=-cos(w.face)*dist;
 if(w.back&&remaining<.5){mx=u*dist/max(.001,length);mz=v*dist/max(.001,length)}
 let n=max(1,Math.ceil(dist/.067));
 for(let i=0;i<n;i++){
 let a=w.u+mx/n,b=w.v+mz/n;
 if(!stepBlocked(w,a,b)){w.u=a;w.v=b}
 else if(!stepBlocked(w,a,w.v))w.u=a;
 else if(!stepBlocked(w,w.u,b))w.v=b
 }
 let moved=Math.hypot(w.u-ou,w.v-ov);if(moved<dist*.06&&!w.back){w.u=ou;w.v=ov;moved=0}
 if(moved<.0001&&dist>.00001){w.speed=0;if(w.back){if(w.path.length)w.path.pop();else if(!w.returning){w.back=false;msg("Walk closer to the bicycle")}}}
 if(!w.back&&moved>.0001){
 let last=w.path.at(-1)||w.anchor;
 if(Math.hypot(last.u-w.u,last.v-w.v)>.21){
 let j=w.path.findIndex(p=>Math.hypot(w.u-p.u,w.v-p.v)<.16);
 if(j>=0)w.path.length=j+1;else w.path.push({u:w.u,v:w.v})
 }}
 walkSpeed=moved/dt;
 w.pace=mix(w.pace,walkSpeed,1-Math.exp(-dt*13));
 w.run=unit(1.6,3.6,w.pace);
 let cycle=mix(1.28,2.59,w.run),before=w.phase;
 w.phase+=(moved+.082*abs(turn))/cycle;
 if(floor(w.phase*2)>floor(before*2)&&w.pace>.35)tone(w.run>.45?111:146,.086,.023+.014*w.run,0,50,'triangle')
}
// A planted ankle stays in world space. The trailing leg folds during swing.
function ankleTarget(w,s,amount,dt){
 let state=w.feet[s]??={},run=w.run,t=mod(w.phase+(s<0?.5:0),1),stance=.60-.265*run;
 let cx=cos(w.face),sx=sin(w.face),x0=s*(.113-.029*run),z0=.09,lead=.373+.043*run;
 let q=unit(stance,1,t),swing=sin(pi*clamp((t-stance)/(1-stance),0,1));
 let localZ=t<stance?mix(-lead,lead,t/stance):mix(lead,-lead,q);
 let lx=x0,lz=z0+localZ*amount;
 if(t<stance&&state.planted&&amount>.2){
 let a=state.u-w.u,b=state.v-w.v;
 lx=clamp(cx*a-sx*b,x0-.073,x0+.073);lz=clamp(sx*a+cx*b,z0-.45,z0+.45);
 }
 let fac=1-Math.exp(-dt*24);
 if(state.x!==undefined&&(t>=stance||amount<.99||abs(w.turn)>1.5)){
 lx=mix(state.x,lx,fac);
 if(amount<.96)lz=mix(state.z,lz,fac)
 }
 let u=w.u+cx*lx+sx*lz,v=w.v-sx*lx+cx*lz;
 state.u=u;state.v=v;state.x=lx;state.z=lz;state.planted=t<stance&&amount>.2;
 let rise=H(u,-v)-H(w.u,-w.v),heel=unit(stance*.67,stance,t)*unit(1,stance,t);
 let pitch=amount*(.13*unit(.105,0,t)-.365*heel-.54*run*swing*(1-q));
 let height=.056+rise+amount*(swing*(.088+.135*run)*(1.27-.54*q))+.105*abs(sin(pitch));
 return {ankle:new V(lx,height,lz),pitch}
}
function walkPose(w,f,dt){
 let run=w.run,phase=w.phase*TAU,amount=unit(.015,1.15,w.pace+.052*abs(w.turn))*f;
 let lift=sin(pi*f),wave=cos(phase),sway=sin(phase)*amount;
 pose(dt,true);
 let feet=legs.map(({s})=>ankleTarget(w,s,amount,dt));
 let y=.94+.005*sin(time*2.6)+amount*(-.018-.012*run-.024*cos(phase*2)+run*.037*sin(phase*2));
 for(let {ankle:p} of feet){
 y=min(y,p.y+.04+sqrt(max(.23,.849**2-(p.z-.09)**2)))
 }
 w.hipY=mix(w.hipY,y,1-Math.exp(-dt*22));
 upper.position.y=mix(upper.position.y,w.hipY,f)+.068*lift;
 upper.position.x=.028*sway;
 upper.rotation.x=mix(upper.rotation.x,-.044-run*.151-.013*amount*cos(phase*2),f);
 upper.rotation.y=.128*wave*amount;upper.rotation.z=mix(upper.rotation.z,-.044*sway-w.turn*.017*amount,f);
 head.rotation.x=mix(head.rotation.x,.026+.178*run+.009*cos(phase*2)*amount,f);
 head.rotation.y+=clamp(w.turn*.042,-.28,.28)-upper.rotation.y*.81;
 for(let [i,{s,thigh,calf,shoe,sleeve,fore}] of legs.entries()){
 let {ankle:foot,pitch}=feet[i],weight=unit(0,.65,f);
 let hip=new V(.09*s+upper.position.x,upper.position.y-.04,.09-.043*s*wave*amount);
 if(s===-w.side){foot.y+=1.03*lift;foot.z+=.71*lift;foot.x+=s*.19*lift}
 let axis=foot.clone().sub(hip),len=max(.001,axis.length());axis.divideScalar(len);
 let bend=new V(.07*s,0,-1);bend.addScaledVector(axis,-axis.dot(bend)).normalize();
 let along=(.416**2-.439**2+len*len)/(2*len);
 let knee=hip.clone().addScaledVector(axis,along).addScaledVector(bend,sqrt(max(.0001,.416**2-along**2)));
 blendJoint(thigh,hip,knee,.407,weight);blendJoint(calf,knee,foot,.438,weight);
 shoe.position.lerp(foot.clone().add(new V(0,- .045,0)),weight);shoe.rotation.x=mix(shoe.rotation.x,pitch,weight);
 let shoulder=new V(s*.208,.435,0).applyEuler(upper.rotation).add(upper.position);
 let swing=amount*s*cos(phase-.17)*(.39+.36*run);
 let elbow=shoulder.clone().add(new V(.042*s,-.286*cos(swing+.18),.286*sin(swing+.18)));
 let hand=elbow.clone().add(new V(-.018*s,-.297*cos(swing-.35-run*.81),.297*sin(swing-.35-run*.81)));
 blendJoint(sleeve,shoulder,elbow,.29,f);blendJoint(fore,elbow,hand,.308,f)
 }
 updateCloth(dt)
}
function onFoot(dt){
 let w=walkState,k=keys;
 if(w.brake>0){
 let old=z;w.brake=max(0,w.brake-12*dt);speed=w.brake;
 z=max(-656,z-speed*dt*max(0,cos(heading)));if(old< -656)z=old;
 let dx=w.start-road(-w.from);x=road(-z)+mix(dx,clamp(dx,-width(-z)+.55,width(-z)-.55),unit(w.initialSpeed,0,speed));
 w.u=x;w.v=z;bike.position.set(x,H(x,-z)+.019,z);shadow.position.set(x,H(x,-z)+.043,z);
 let d=Math.hypot(x-w.lastX,z-old);w.lastX=x;trip+=d;save.distance+=d;wheelAngle-=d/.353;pose(dt);return
 }
 if(!w.anchor){
 w.barriers=solid.filter(([a,b,r,h])=>abs(a-x)<23+r&&abs(b-z)<23+h);
 for(let side of [w.side,-w.side]){
 let u=x+.74*side*cos(heading),v=z+.74*side*sin(heading);
 if(!stepBlocked(w,u,v)){w.anchor={u,v};w.side=side;break}
 }
 if(!w.anchor){walkState=shot=null;railUI(false);msg('Move a little farther to park');return}
 }
 w.t=clamp(w.t+(w.returning?-dt:dt),0,1.15);
 let f=unit(0,1.15,w.t);
 if(w.returning&&w.t===0){
 walkState=null;walkSpeed=0;teaProps.stand.visible=teaProps.shade.visible=false;
 rider.position.set(0,0,0);rider.rotation.set(0,0,0);bike.rotation.z=0;clearInput();autoAssist=true;pose(dt);return
 }
 if(w.t<1.15){
 w.u=mix(x,w.anchor.u,f);w.v=mix(z,w.anchor.v,f);
 if(w.returning)w.face=w.exitFace+angleDelta(w.exitFace,-heading)*unit(1.15,.61,w.t);
 walkSpeed=0;w.pace*=Math.exp(-dt*15);w.turn=0;w.run=0
 }else{
 let dx=+!!(k.KeyD||k.ArrowRight)- +!!(k.KeyA||k.ArrowLeft),dz=+!!(k.KeyS||k.ArrowDown)- +!!(k.KeyW||k.ArrowUp);
 let steps=max(1,Math.ceil(dt*90));
 for(let i=0;i<steps&&!w.returning;i++)walkMove(w,dt/steps,dx,dz)
 }
 teaProps.stand.visible=teaProps.shade.visible=f>.25;
 bike.rotation.z=f*.09;positionWalker(w.u,w.v,w.face);walkPose(w,f,dt)
}
function footCamera(dt=.016){
 let w=walkState,f=unit(0,1.15,w.t),yaw=camYaw+orbit;
 let at=cam.getWorldDirection(new V()).multiplyScalar(5).add(cam.position);
 let h=H(w.u,-w.v),r=range*.79;
 // Keep the view on the near side of solid scenery.
 for(let [u,v,rx,rz] of w.barriers||[]){
 let dx=-sin(yaw),dz=cos(yaw),sx=dx||1e-7,sz=dz||1e-7;
 let a=(u-rx-w.u)/sx,b=(u+rx-w.u)/sx,c=(v-rz-w.v)/sz,d=(v+rz-w.v)/sz;
 let near=max(min(a,b),min(c,d)),far=min(max(a,b),max(c,d));
 if(near>0&&near<far)r=min(r,max(1.1,near-.11))
 }
 w.boom=w.boom===undefined?r:min(r,w.boom+(r-w.boom)*(1-Math.exp(-dt*6)));r=w.boom;
 cam.position.lerp(new V(w.u-sin(yaw)*r,h+1.62+r*sin(angle)+.26*unit(2,1.1,r),w.v+cos(yaw)*r),f);
 cam.lookAt(at.lerp(new V(w.u,h+1.14,w.v),f));
}
function resetDay(){
 shot=null;chat=personNear=null;walkState=tea=pet=friendDog=feedCandidate=null;walkSpeed=0;railUI(false);refreshBag()
}
function adventure(){
 prizes=[];
 for(let [i,s] of [92,253,459].entries()){
 let p=group(scene),g=group(p);
 for(let j=0;j<12;j++){let a=j*TAU/12;oval(g,'#ffb515',.182*sin(a),.182*cos(a),0,.046,.104,.031).rotation.z=-a}
 cyl(g,brass,0,0,0,.14,.068,1,22).rotation.x=pi/2;
 ring(g,'#ffeb86',0,0,.038,.129,.012);
 oval(g,'#87422d',0,0,.027,.109,.109,.044);
 for(let j=0;j<9;j++)oval(g,'#ffe792',.068*sin(j*2.4),.068*cos(j*2.4),.066,.014);
 joinPart(g);
 ring(p,'!#ffedab',0,0,0,.32,.009);
 let id=map*3+i,u=road(s)+[.89,-1.27,1.52][i]*(map%2?-1:1);
 p.position.set(u,H(u,s)+1.14,-s);
 prizes.push({p,id,s,u,y:p.position.y})
 }
 biscuit=group(scene);oval(biscuit,'#bf762d',0,0,0,.114,.035,.091);for(let i=-1;i<=1;i++)oval(biscuit,wood,i*.051,.032,0,.009);
 biscuit.visible=false
}
function refreshBag(){
 $('bag').innerHTML='<span style="color:#ffce55;font-size:19px">☀</span> '+save.suns.length+'/45 &nbsp; · &nbsp; '+save.treats+' treats';
 $('bag').title='Sunflower pins · '+save.friends+' dogs befriended'
}
function collectAndFeed(dt){
 let u=walkState?.u??x,v=walkState?.v??z;
 for(let a of prizes){
 let {p,id,s,y}=a;
 p.visible=abs(s+v)<68&&(!save.suns.includes(id)||a.pop>time);if(!p.visible)continue;
 p.rotation.y=.55*sin(time*2.41+s);p.position.y=y+.082*sin(time*2.87);
 if(a.pop){let h=unit(a.pop-.59,a.pop,time);p.position.y+=h;p.scale.setScalar(1-h);continue}
 if(!tea&&Math.hypot(u-a.u,s+v)<.76){
 save.suns.push(id);a.pop=time+.59;save.treats=min(5,save.treats+1);
 refreshBag();writeSave();for(let j=0;j<3;j++)tone([660,880,1320][j],.33,.066,j*.084);
 if(save.suns.length===45)msg('All 45 sunflowers collected!')
 }}
 feedCandidate=locals.find(a=>!a.cow&&!a.leaving&&!a.resting&&a.p.visible&&!a.gift&&Math.hypot(a.p.position.x-u,a.p.position.z-v)<10);
 $('feed').hidden=!!(tea||pet||!feedCandidate||!save.treats||fall>0||inLink(-z));
 if(!pet)return;
 let a=pet.a,t=time-pet.start,p=a.p;
 if(t<1.14&&!tea&&!shot){
 let side=pet.side,arm=legs[side>0?1:0],q=unit(0,.32,t)*unit(1.14,.58,t),shoulder=new V(.21*side,.433,0).applyEuler(upper.rotation).add(upper.position);
 let elbow=shoulder.clone().add(new V(side*.204,-.204,-.061)),hand=elbow.clone().add(new V(.212*side,-.16+.21*unit(.17,.47,t),-.172));
 blendJoint(arm.sleeve,shoulder,elbow,.29,q);blendJoint(arm.fore,elbow,hand,.308,q);head.rotation.y-=side*.39*q;
 if(t<.33)pet.origin.copy(rider.localToWorld(hand))
 }
 let end=map===10&&-z>122&&-z<583||inLink(-z)||trip-pet.trip>73||t>=12||tea||shot||fall>0||bellTime>time;
 if(end){leaveDog(a);returnDog(a);return}
 p.visible=true;
 let side=pet.side,n=unit(.33,.98,t);
 if(t<1.76){
 let target=pet.dest;biscuit.visible=t>.24&&t<1.54;
 biscuit.position.copy(pet.origin).lerp(target,n);biscuit.position.y+=.93*sin(pi*n);biscuit.rotation.y=t*5;
 p.position.copy(pet.old).lerp(target,unit(0,1.08,t));p.position.z+=.487*unit(0,1.08,t);
 p.position.y=H(p.position.x,-p.position.z);p.rotation.y=pi;a.neck.rotation.x=unit(.81,1.2,t)*unit(1.76,1.54,t)*.97
 }else{
 biscuit.visible=false;
 let nx=u+side*1.22,nz=v+1.49+.09*sin(time*1.7)*min(1,speed);
 nx=clamp(nx,road(-nz)-width(-nz)+.19,road(-nz)+width(-nz)-.19);
 let ax=nx-p.position.x,az=nz-p.position.z,d=Math.hypot(ax,az);
 let step=min(1,dt*(d>2?5:3),dt*max(8,speed+3)/(d+.0001));p.position.x+=ax*step;p.position.z+=az*step;
 pet.stride=(pet.stride||0)+min(.75,d*step)*5;let gait=sin(pet.stride),f=unit(.08,.62,d);
 p.position.y=H(p.position.x,-p.position.z)+ .055*f*abs(gait);
 let turn=atan2(d<.35?u-p.position.x:ax,d<.35?v-p.position.z:az);p.rotation.y+=atan2(sin(turn-p.rotation.y),cos(turn-p.rotation.y))*(1-Math.exp(-dt*9));a.neck.rotation.x=-.18;
 for(let [leg,k] of a.legs)leg.rotation.x=k*.72*gait*f
 }
 a.tail.rotation.z=sin(time*15)*.92
}
function feedDog(){
 let a=feedCandidate;if(shot||tea||mode!=='ride'||!a||$('feed').hidden||pet||!save.treats)return;
 let u=walkState?.u??x,v=walkState?.v??z,side=a.p.position.x<u?-1:1;
 say("R9",...(personNear?[personNear.dhoti?"L9":"G9"]:[]));a.gift=true;delete a.until;save.treats--;save.friends++;refreshBag();writeSave();
 let dest=a.p.position.clone();dest.x=mix(dest.x,u,.22);dest.z-=.47;dest.y=H(dest.x,-dest.z)+.047;
 pet={a,start:time,side,trip,origin:new V(u+side*.23,H(u,-v)+1.14,v),old:a.p.position.clone(),dest};
 sample('bark',.103,side*.21,1.24,.42);tone(784,.39,.063,.85);tone(988,.33,.049,1.06);$('feed').hidden=true
}
let personNear=null;
function social(){
 personNear=null;
 if(!walkState||walkState.t<1.15||walkState.back||tea||shot)return;
 let w=walkState;
 personNear=people.find(a=>a.p.visible&&Math.hypot(w.u-a.p.position.x,w.v-a.p.position.z)<3.6);
 if(personNear){
 let o=personNear.p;
 o.rotation.y=atan2(w.u-o.position.x,w.v-o.position.z)
 }
}
function interact(){
 if(mode!=='ride'||tea||shot)return;
 if(closestChai()){stopped=true;chai();return}
 if(!personNear||!walkState)return;
 if(!save.sound||save.dialogue===false){msg('Turn on ride sounds and voices to talk');return}
 talkTo(personNear);
}

