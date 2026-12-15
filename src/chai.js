let tea=null,teaProps,blinkEyes=[],mouth,irisMotion=0;
function teaShop(a,s,rot){
 let p=building(a,s,2.78,1.7);p.rotation.y=rot;stops.push([a,-s]);
 let [label,clothColor,paintColor]=[['मसाला चाय','#b43e26','#126661'],['दिल्ली चाय','#c13223','#215647'],['कटिंग चाय','#267589','#99382a'],['Filter Coffee','#478052','#87432b'],['Irani Chai','#872e61','#20574c'],['Degree Coffee','#cb562a','#235e71'],['ভাঁড়ের চা','#ad3320','#40534c'],['अमृततुल्य','#da5521','#822b26'],['મસાલા ચા','#ba3439','#1b746d'],['बनारसी चाय','#d85111','#892e25'],['चाय • पोहा','#187471','#9d3920'],['केसर चाय','#c64450','#7f3d43'],['लखनऊ चाय','#187952','#195441'],['ചായ','#13806e','#874022'],['पंजाबी चाय','#b83a29','#216269']][map];let teal=paintColor,plank='#673227',enamel='#ffe7a3';
 for(let side of [-1,1]){
 box(p,teal,side*1.31,1.26,-.18,.085,2.42,1.09);
 cyl(p,plank,side*1.3,1.29,.68,.045,2.5);
 for(let h of [.1,1.02,2.26])cyl(p,brass,side*1.3,h,.68,.054,.08)
 }
 box(p,plank,0,1.21,-.76,2.72,2.4,.11);
 let shelves=plane(p,unique(new T.MeshBasicMaterial({map:art('chaiShelf')})),0,1.682,-.686,2.62,1.43);shelves.castShadow=false;
 box(p,teal,0,.49,.34,2.73,.96,.82);box(p,plank,0,.975,.37,2.89,.1,1.03);
 box(p,enamel,0,1.029,.37,2.91,.018,1.04);
 for(let x=-1.3;x<1.36;x+=.14)box(p,'#145153',x,.49,.759,.014,.86,.014);
 for(let h of [.091,.89])box(p,brass,0,h,.775,2.72,.032,.035);
 panel(p,label,0,.51,.8,1.75,.56,'#992c23','#ffe294');
 for(let i=-5;i<=5;i++){
 let col=i%2?clothColor:'#fff1bf',x=i*.286;
 box(p,col,x,2.52,.1,.287,.095,2.28).rotation.x=.105;
 box(p,col,x,2.34,1.206,.287,.19,.048);
 oval(p,col,x,2.261,1.206,.143,.099,.024);
 }
 for(let j=-6;j<=6;j++){
 let h=2.07+.15*(j/6)**2,u=j*.194;
 rod(p,iron,[u,h+.1,.93],[u+.194,2.17+.15*((j+1)/6)**2,.93],.008);
 cyl(p,plank,u,h+.07,.93,.027,.055);
 oval(p,j%3?'!#ffdc6b':'!#fff1a6',u,h,.93,.046,.061,.046)
 }
 // Stovetop, brass kettle, strainer and stacks of clay cups.
 cyl(p,iron,.85,1.095,.42,.258,.118);ring(p,'!#ff9144',.85,1.164,.42,.154,.018).rotation.x=pi/2;
 oval(p,'#ae642b',.85,1.32,.42,.225,.175,.225,24);
 cyl(p,brass,.85,1.447,.42,.168,.059,.85);oval(p,wood,.85,1.504,.42,.044,.032,.044);
 pipe(p,black,[[.67,1.33,.42],[.66,1.621,.42],[.85,1.701,.42],[1.04,1.62,.42],[1.04,1.33,.42]],.022);
 pipe(p,brass,[[.69,1.297,.42],[.57,1.34,.42],[.49,1.49,.42],[.414,1.522,.42]],.044);
 for(let j=0;j<4;j++)for(let k=0;k<3-j%2;k++)cyl(p,'#b45933',-1.11+.155*j,1.114+k*.049,.52,.053,.148,1.39);
 for(let i=0;i<2;i++){
 cyl(p,'#bc8852',-.99+i*.318,1.24,.157,.131,.4,1,18);
 for(let j=0;j<7;j++)cyl(p,'#e7ad58',-.99+i*.318,1.082+j*.046,.157,.136,.034);
 cyl(p,chrome,-.99+i*.318,1.446,.157,.143,.033)
 }
 if(is(3,5,13)){for(let i=0;i<3;i++){oval(p,"#678345",-.74+i*.17,1.15,.726,.121,.142,.118);rod(p,ivory,[-.74+i*.17,1.23,.726],[-.7+i*.17,1.413,.726],.009)}}else{cyl(p,chrome,.088,1.069,.64,.207,.04);for(let k=0;k<7;k++)oval(p,is(8,11,10)?"#ef982c":"#c77531",.088+.127*sin(k*2.4),1.126+.012*k,.64+.127*cos(k*2.4),.073,.051,.068)}
 let v=group(p,-.23,0,-.065);
 profile(v,'#e5b767',[[.91,.22,.15],[1.33,.2,.14],[1.47,.237,.135],[1.54,.117,.1]]);
 cyl(v,skin,0,1.559,0,.077,.13);
 oval(v,skin,0,1.719,.012,.149,.186,.147);
 for(let k of [-1,1]){
 oval(v,skin,k*.14,1.69,.003,.031,.051,.027);
 oval(v,hair,k*.058,1.731,.151,.014,.018,.01);
 oval(v,hair,k*.061,1.764,.139,.044,.008,.013).rotation.z=k*.15;
 oval(v,hair,k*.034,1.663,.153,.046,.019,.018).rotation.z=-k*.25;
 rod(v,'#edb461',[k*.188,1.41,0],[k*.295,1.151,.16],.089,.84);
 rod(v,skin,[k*.295,1.151,.16],[k*.224,1.095,.477],.062,.72);
 oval(v,skin,k*.224,1.089,.506,.057,.045,.087)
 }
 oval(v,skin,0,1.694,.157,.021,.031,.028);
 oval(v,hair,0,1.827,-.023,.157,.123,.154);
 for(let i=0;i<3;i++)oval(v,i===1?'#bc3322':'#f26025',0,1.823+i*.034,.002,.18-i*.01,.06,.177).rotation.z=i%2?.21:-.16;
 pipe(v,red,[[-.128,1.211,.17],[-.138,1.467,.119],[-.077,1.537,.067],[.079,1.53,.092],[.138,1.413,.134],[.132,1.128,.153]],.04)
}
function teaKit(){
 let cup=group(rider),steam=[];
 for(let [h,r,col] of [[0,.041,'#9c4123'],[.027,.047,'#cb6935'],[.061,.051,'#d77744'],[.094,.055,'#ae4821']])cyl(cup,col,0,h,0,r,.036,1.09,22);
 for(let h of [.009,.069,.078,.11])ring(cup,'#f2a667',0,h,0,.045+.15*h,.0035).rotation.x=pi/2;
 cyl(cup,'#eeb472',0,.108,0,.054,.008,1,22);
 for(let i=0;i<4;i++){
 let m=unique(new T.MeshBasicMaterial({transparent:true,opacity:.23,color:0xfff6de,depthWrite:false}));
 steam.push(oval(cup,m,0,0,0,.01,.04,.012))
 }
 let stand=group(bike);rod(stand,chrome,[-.045,.309,.3],[-.237,-.012,.446],.012);oval(stand,black,-.237,0,.446,.042,.017,.031);
 let shade=plane(rider,shadow.material,0,.018,0,.87,.87);shade.rotation.x=-pi/2;
 stand.visible=cup.visible=shade.visible=false;teaProps={cup,stand,shade,steam}
}
function chai(){
 if(shot||!stopped||mode!=='ride'||tea||fall>0)return;
 let spot=closestChai();if(!spot)return;dismissDogs();
 let [a,b]=spot,dist=Math.hypot(x-a-2.65,z-b-1.52);
 tea={t:0,d:clamp(1.85*dist/max(6,speed),1.2,4.5),a,b,x,z,foot:walkState?{...walkState}:null,start:speed,yaw:heading,auto:save.auto};
 say(...(walkState?["R2","G2"]:map%2?["R1","G1"]:["R1","G1","G3"]));clearInput();stopped=false;pedal=false;railUI(true);
 if(windVol)windVol.gain.setTargetAtTime(.006,context.currentTime,.25)
}
function closestChai(){if(walkState)return walkState.t>=1.15&&!walkState.back&&stops.find(([a,b])=>Math.hypot(a-walkState.u,b-walkState.v)<3.6);return stops.find(([a,b])=>z-b>=-.45&&z-b<19&&abs(x-a)<width(-z)*2+2.2)}
function railUI(on){document.body.classList.toggle('takingTea',on);$('stamp').hidden=true;$('feed').hidden=true}
function blendJoint(o,A,B,len,f){if(f>=1)return limb(o,A,B,len);if(f<=0)return;
 let a=o.position.clone(),b=up.clone().applyQuaternion(o.quaternion).multiplyScalar(o.scale.y*len).add(a);
 limb(o,a.lerp(A,f),b.lerp(B,f),len)
}
function teaMotion(dt){
 let c=tea,{a,b,d}=c;c.t+=dt;
 let t=c.t-d,phase=unit(0,d,c.t),u=1-(1-c.t/d)**2;
 u=t>=0?1:u;
 let px=x,pz=z;if(c.foot){u=phase=0}
 z=mix(c.z,b+1.58,u);
 x=mix(c.x,a+2.65,phase);
 if(t<0)x+=sin(phase*pi)*(road(-z)-mix(road(-c.z),road(-b-1.58),u));
 let dist=Math.hypot(x-px,z-pz);trip+=dist;save.distance+=dist;
 speed=mix(c.start,0,phase);wheelAngle-=dist/.353;
 heading=mix(c.yaw,.09,phase);steer*=Math.exp(-dt*6);lean*=Math.exp(-dt*6);
 let step=unit(.12,1.36,t)*(1-unit(6.12,7.38,t)),walk=unit(.54,2.35,t)*(1-unit(5.18,7.08,t)),turn=unit(1.33,2.59,t)*(1-unit(5.13,6.54,t)),take=unit(2.13,2.64,t)*(1-unit(4.86,5.17,t)),sip=unit(2.99,3.81,t)*(1-unit(4.31,4.96,t));
 if(c.foot){step=walk=turn=1;walkSpeed=0}let off=unit(.15,2.37,t)*(1-unit(5.17,7.35,t)),gx=H(x,-z);
 bike.position.set(x,gx+.019,z);bike.rotation.set(0,-heading,.09*step+lean,'YXZ');
 shadow.position.set(x,gx+.052,z);shadow.rotation.set(-pi/2,-heading,0,'YXZ');
 let {stand,cup,shade,steam}=teaProps;stand.visible=step>.26;shade.visible=step>.13;
 let floorY=H(x-1.27*off,-z)-gx;
 rider.position.set(-.67*step-.58*walk+.09*step,floorY*off,.1*walk);
 rider.rotation.set(0,turn*2.07,-.09*step,'YXZ');if(c.foot){let w=c.foot,f=unit(-d,1.99,t)*(1-unit(5.32,7.45,t));positionWalker(mix(w.u,a+1.48,f),mix(w.v,b+1.58,f),mix(w.face,2.03,f))}
 pose(dt,true);
 let lift=sin(pi*step),breath=.008*sin(time*3.2);
 upper.position.y+=.084*lift+step*(-.146+breath+.035*sin(walk*4*pi));
 upper.rotation.x=mix(upper.rotation.x,-.035+.134*sip-.11*(take-sip),step);
 upper.rotation.z*=1-step;head.rotation.x=mix(head.rotation.x,.12*sip-.13*(take-sip),step);head.rotation.y=mix(head.rotation.y,-.59*(1-take)+.04*sin(time*2),turn);
 let lip=new V(0,-.005,-.146).applyEuler(head.rotation).add(head.position).applyEuler(upper.rotation).add(upper.position);
 let target=new V(.145,1.19,-.392).lerp(lip.clone().add(new V(.026,-.089,-.061)),sip);
 cup.visible=take>.04;cup.scale.setScalar(take);cup.rotation.x=.62*sip;cup.position.copy(target);
 steam.forEach((o,i)=>{let f=mod(time*.9+i*.25,1);o.position.set(.014*sin(5*f+i),.126+f*.173,.019*cos(i+f*5));o.material.opacity=(1-sip)*.29*sin(pi*f);o.scale.x=.009+.014*f});
 for(let {s,thigh,calf,shoe,sleeve,fore} of legs){
 let hip=new V(.093*s,upper.position.y-.04,.11);
 let foot=new V(.136*s+.13*lift,.069+.048*abs(sin(2*pi*walk)),.088+s*(.103+.159*sin(2*pi*walk)));
 if(s>0){foot.y+=1.12*lift;foot.z+=.72*lift;foot.x+=.17*lift}
 let knee=hip.clone().lerp(foot,.48);knee.z-=.058+.105*lift;knee.x+=s*.034;
 let plant=unit(0,.5,step);
 blendJoint(thigh,hip,knee,.407,plant);blendJoint(calf,knee,foot,.438,plant);shoe.position.lerp(foot.clone().add(new V(0,-.049,0)),plant);shoe.rotation.x*=1-plant;
 let shoulder=new V(s*.201,.437,0).applyEuler(upper.rotation).add(upper.position);
 let hand=new V(s*.247,.909,.024-s*.09*sin(walk*TAU));
 hand.lerp(target.clone().add(new V(.061*s,s===1?.048:.009,.017)),take*(s===1?1:1-sip));
 let middle=shoulder.clone().lerp(hand,.49),axis=hand.clone().sub(shoulder),normal=new V(s*.5,-1,.37);
 normal.addScaledVector(axis,-axis.dot(normal)/max(.001,axis.lengthSq())).normalize();
 middle.addScaledVector(normal,sqrt(max(.002,.305**2-axis.lengthSq()*.25)));
 blendJoint(sleeve,shoulder,middle,.29,step);blendJoint(fore,middle,hand,.308,step)
 }
 updateCloth(dt);
 if(t>=2.22&&!c.served){c.served=true;teaClink();if(save.sound&&save.dialogue!==false){if(!conversation.length&&!speaking){conversation=["G3"];voiceGap=time}}}
 if(t>=5.21&&!c.paid){c.paid=true;teaClink();save.treats=min(5,save.treats+2);if(!save.stamps.includes(map))save.stamps.push(map);writeSave();refreshBag()}
 if(t>=7.56){
 if(c.foot){bike.rotation.z=.09;teaProps.stand.visible=teaProps.shade.visible=true}if(!c.foot){rider.position.set(0,0,0);rider.rotation.set(0,0,0)}tea=null;railUI(false);autoAssist=true;quiet=time+3;clearInput();
 showPanel('<div class="eyebrow">Chai stop · '+save.stamps.length+' / 15</div><h2>'+data()[0]+'</h2><div id="print" style="background-size:509% 382%;background-position:'+(map%5*25)+'% '+floor(map/5)*50+'%;border-radius:16px"></div><p>'+data()[3]+'</p><div class="row">'+btn('back','Keep riding','hot')+btn('atlas','Next route')+'</div>','postcard')
 }
}
function teaClink(){tone(1490,.23,.039);tone(2350,.19,.019,.048)}
function teaView(){
 if(tea.foot)footCamera();let {t,d,a,b}=tea,q=t-d;
 let f=unit(-min(d,1.7),1.33,q)*(1-unit(5.35,7.49,q)),push=unit(1.03,3.72,q)*(1-unit(4.51,6.44,q));
 let y=H(a,-b),target=new V(a+1.32-.26*push,y+1.19+.13*push,b+.99);
 let at=cam.getWorldDirection(new V()).multiplyScalar(5).add(cam.position).lerp(target,f);
 cam.position.lerp(new V(a+1.05-.77*push,y+1.59+.24*push,b+5.13-1.26*push+max(0,1.5/cam.aspect-1)*1.5),f);
 cam.lookAt(at);cam.fov=mix(cam.fov,46,f);cam.updateProjectionMatrix()
}
