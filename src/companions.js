// One draw per articulated part, with baked vertex colours.
let locals=[],pawShadow;
const fur=new T.MeshLambertMaterial({vertexColors:true});
function joinPart(p){
 let points=[],colors=[],normal=[],v=new V();
 p.updateWorldMatrix(true,true);
 let inv=p.matrixWorld.clone().invert();
 p.traverse(o=>{
 if(!o.isMesh)return;
 let m=inv.clone().multiply(o.matrixWorld),n=new T.Matrix3().getNormalMatrix(m),g=o.geometry,c=o.material.color;
 let count=g.index?g.index.count:g.attributes.position.count;
 for(let i=0;i<count;i++){
 let j=g.index?g.index.getX(i):i;
 v.fromBufferAttribute(g.attributes.position,j).applyMatrix4(m);points.push(v.x,v.y,v.z);
 v.fromBufferAttribute(g.attributes.normal,j).applyNormalMatrix(n);normal.push(v.x,v.y,v.z);colors.push(c.r,c.g,c.b)
 }});
 p.clear();let g=new T.BufferGeometry();
 for(let [k,a] of [['position',points],['normal',normal],['color',colors]])g.setAttribute(k,new T.Float32BufferAttribute(a,3));
 shape(p,g,fur,0,0,0)
}
function localFriend(s,side,cow,index){
 let p=group(scene),body=group(p),neck=group(p,0,1.09,.47),tail=group(p,0,1.18,-.65),legs=[],ears=[];
 let coat=(cow?['#e5d3b8','#b7764a','#f2e8da']:['#c57733','#78402c','#df984e','#403735'])[index%(cow?3:4)],milk='#fff0d6',ink='#251e24',nose=cow?'#604747':ink;
 let size=cow?1:.48;
 p.scale.setScalar(size);
 oval(body,coat,0,.99,0,cow?.349:.258,cow?.43:.311,.76,18);
 oval(body,coat,0,1.025,-.475,.296,.335,.347);
 oval(body,cow?coat:milk,0,.985,.445,.283,.358,.306);
 if(cow){oval(body,coat,0,1.343,.419,.29,.29,.316);
 oval(body,milk,0,.866,.613,.112,.29,.206);
 oval(body,'#ddab88',0,.663,-.367,.172,.132,.183)}
 else oval(body,coat,0,1.15,.359,.27,.313,.33);
 joinPart(body);
 let face=group(neck,0,cow?.13:.39,cow?.53:.384);
 rod(neck,coat,[0,0,0],[0,face.position.y,face.position.z],.277,.59,14);
 oval(neck,cow?milk:coat,0,cow?-.081:.094,.278,.178,.211,.237);
 oval(face,coat,0,.002,0,.207,.243,.213,16);
 oval(face,milk,0,-.057,.172,.068,.168,.068);
 let muzzle=group(face,0,-.08,.078);muzzle.rotation.x=cow?.78:.36;
 rod(muzzle,cow?coat:milk,[0,0,0],[0,0,.282],.162,.72,14);
 oval(muzzle,nose,0,0,.273,cow?.152:.103,cow?.117:.069,.084);
 oval(muzzle,ink,0,-.103,.172,.091,.032,.116);
 if(!cow)oval(muzzle,'#e77974',0,-.143,.224,.068,.069,.046);
 for(let a of [-1,1]){
 oval(muzzle,ink,a*.064,.012,.339,.026,.026,.016);
 oval(face,ink,a*.142,.038,.149,.046,.045,.029);
 oval(face,'#fff7ca',a*.144,.05,.172,.012);
 oval(face,cow?coat:milk,a*.122,.107,.153,.049,.022,.023);
 if(cow){rod(face,'#816448',[a*.13,.158,-.036],[a*.269,.303,-.08],.074,.66,12);
 rod(face,ink,[a*.269,.303,-.08],[a*.291,.488,-.043],.052,.026,12)}
 }
 if(cow){let collar=ring(neck,red,0,.04,.306,.217,.025);collar.rotation.x=.28;
 cyl(neck,brass,0,-.227,.344,.069,.118,.57);oval(neck,wood,0,-.291,.344,.031);
 oval(face,red,0,.112,.192,.02,.056,.013)}
 joinPart(neck);
 for(let a of [-1,1]){
 let ear=group(neck,a*.139,face.position.y+.134,face.position.z-.046);ears.push(ear);
 if(cow){oval(ear,coat,a*.13,0,0,.18,.08,.056);oval(ear,'#c78272',a*.14,0,.037,.127,.05,.028)}
 else{rod(ear,coat,[0,0,0],[a*.111,.263,-.024],.113,.064,12);rod(ear,'#a75a4f',[0,.035,.052],[a*.094,.238,-.001],.064,.025,10)}
 joinPart(ear);
 for(let b of [-1,1]){
 let leg=group(p,a*(cow?.18:.161),.985,b*.474);legs.push([leg,a*b]);
 let knee=b===1?.012:-.135,ankle=b===1?.018:-.084;
 oval(leg,coat,0,-.111,0,.13,.26,.176);
 rod(leg,coat,[0,0,0],[0,-.54,knee],.126,.46,10);
 oval(leg,coat,0,-.533,knee,.07,.091,.078);
 rod(leg,coat,[0,-.52,knee],[0,-.804,ankle],.059,.91,10);
 rod(leg,milk,[0,-.784,ankle],[0,-.93,0],.055,1.21,10);
 oval(leg,cow?ink:milk,0,-.929,.023,.077,.064,.114);
 joinPart(leg)
 }}
 if(cow){pipe(tail,coat,[[0,0,0],[0,-.102,-.168],[0,-.45,-.196],[0,-.836,-.141]],.031);
 oval(tail,ink,0,-.866,-.145,.062,.144,.062)}
 else{pipe(tail,coat,[[0,0,0],[0,.115,-.241],[0,.41,-.35],[0,.537,-.21],[0,.481,-.078]],.066);oval(tail,milk,0,.437,-.066,.066,.094,.065)}
 joinPart(tail);
 let shade=plane(p,pawShadow,0,.041,0,1.47,2.45);shade.rotation.x=-pi/2;shade.castShadow=false;
 locals.push({p,neck,legs,ears,tail,s,side,cow,index,look:0})
}
function streetLife(){
 locals=[];
 let tex=paint(64,64,a=>{let g=a.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#28150aa9');g.addColorStop(1,'#27110800');a.fillStyle=g;a.fillRect(0,0,64,64)});
 pawShadow=unique(new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));
 let n=0;for(let t of (map===10?[39,96,620,679]:map?[52,194,342,486,639]:[4,48,184,307,421,544,682])){
 let cow=n%3===1;
 localFriend(t,cow||n%2?-1:1,cow,n+(cow?floor(n/3):0));n++
 }}
function friendsTick(dt){
 for(let a of locals){if(a.gift)continue;
 if(a.leaving||a.resting){a.p.visible=abs(a.s+z)<54&&!inLink(-z)&&!(map===10&&-z>=146&&-z<=563);if(a.leaving)returnDog(a);else if(a.p.visible){a.neck.rotation.x=.12+.09*sin(time*1.7);a.tail.rotation.z=.24*sin(time*2)}continue}
 let {p,neck,ears,legs,tail,s,side,cow,index}=a;
 let phase=time*.53+index*1.74,t=s+Math.round((-z-s)/720)*720+(cow?0:sin(phase)*1.84),gap=abs(t+z);
 p.visible=t>=0&&t<650&&!inLink(-z)&&(gap<54||!!a.until)&&!(map===10&&-z>=150&&-z<=563);if(!p.visible)continue;
 let u=road(t)+side*(width(t)+(map?.48:cow?-.4:-.54)),d=Math.hypot(x-u,z+t);
 let alert=d<6.5||d<21&&bellTime+.98>time;
 a.look=mix(a.look,alert?1:0,1-Math.exp(-8*dt));
 let gait=sin(phase*14)*abs(cos(phase)),turn=atan2(road(t+1)-road(t-1),2);
 p.position.set(u,H(u,t)+.009+(cow?0:.015*abs(gait)),-t);
 p.rotation.y=cow?-side*1.12-turn:(1+Math.tanh(cos(phase)*4))*pi*.5*side-turn;
 neck.rotation.x=cow?.67+.48*sin(phase)-.71*a.look:.066*sin(phase*6)-.12*a.look;
 neck.rotation.y=clamp(atan2(sin(atan2(x-u,z+t)-p.rotation.y),cos(atan2(x-u,z+t)-p.rotation.y)),-.87,.87)*a.look+.097*sin(phase*3);
 for(let [leg,k] of legs)leg.rotation.x=cow?0:gait*k*.49;
 ears.forEach((ear,j)=>ear.rotation.z=(j?1:-1)*((cow?-.42:.14)+sin(time*5+j)*.092+a.look*.24));
 tail.rotation.z=(cow?.28:.53+a.look*.35)*sin(time*(cow?2:8)+index);animateDog(a,dt);
 }
}

