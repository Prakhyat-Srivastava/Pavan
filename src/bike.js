const skin='#ad5b38',hair='#241d29',shirt='#ffebc3',jeans='#25354f',tyre='#1c2227',chrome='#c4d0ce',frame='#0a1921',brass='#e7a733';
let wheels,cranks,legs,rider,bellLever,cape,front,upper,head,armL,armR,spoked,shadow,garment,cloth;
function profile(p,c,rows,n=20){
 let geo=new T.BufferGeometry(),verts=[],ix=[];
 rows.forEach(([y,w,d,z=0],j)=>{for(let i=0;i<n;i++){let a=i*TAU/n;verts.push(w*sin(a),y,z+d*cos(a));if(j){let u=(j-1)*n+i,v=(j-1)*n+(i+1)%n;ix.push(u,v,u+n,u+n,v,v+n)}}});
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(ix);geo.computeVertexNormals();return shape(p,geo,c,0,0,0)
}
function wheel(p,z){
 let g=group(p,0,.355,z),w=group(g);w.rotation.y=pi/2;
 for(let [r,t,col] of [[.333,.023,tyre],[.311,.011,chrome],[.322,.0038,'#cfaf89']])ring(w,col,0,0,0,r,t,TAU,56);
 for(let j=0;j<32;j++){let a=TAU*j/32;rod(w,j%2?chrome:'#7d888b',[0,0,j%2?.032:-.033],[.31*cos(a),.31*sin(a),0],.00235,1,4)}
 cyl(w,chrome,0,0,0,.026,.12).rotation.x=pi/2;
 let refl=box(w,'#ffb43e',.22,0,0,.06,.022,.015);
 batch(w);wheels.push(g);
}
function roadster(){
 bike=group(scene);wheels=[];legs=[];
 let body=group(bike);front=group(bike,0,0,-.579);let fork=group(front);
 wheel(body.parent,.553);wheel(front,0);
 for(let s of [-1,1]){
 let x=s*.053;
 rod(body,frame,[x,.355,.553],[x,.31,.012],.014);
 rod(body,frame,[x,.355,.553],[s*.013,.843,.13],.012);
 rod(fork,frame,[x,.355,0],[s*.024,.85,.109],.018,.81);
 rod(body,iron,[x,.355,.553],[x,.813,.78],.01);
 rod(body,chrome,[x,.355,.553],[x,.47,.909],.005);
 rod(fork,chrome,[x,.355,0],[x,.44,.355],.005);
 rod(body,iron,[s*.086,.821,.293],[s*.086,.821,.817],.012);
 rod(body,black,[x,.355,.553],[s*.086,.815,.478],.009);
 }
 for(let i=0;i<8;i++)rod(body,iron,[-.086,.821,.293+.075*i],[.086,.821,.293+.075*i],.009);
 for(let off of [0,.074])rod(body,frame,[0,.835-off,.136],[0,.84-off,-.465],.018);
 rod(body,frame,[0,.31,.012],[0,.72,-.496],.021);
 rod(body,frame,[0,.31,.012],[0,.913,.15],.022);
 rod(body,chrome,[0,.9,.15],[0,1.002,.168],.017);
 rod(body,frame,[0,.704,-.502],[0,.904,-.449],.03);
 for(let z of [.553,0]){
 let g=z?body:fork;ring(g,frame,0,.355,z,.379,.025,pi*1.12,42).rotation.y=-pi/2;
 for(let s of [-1,1])ring(g,chrome,.019*s,.355,z,.381,.004,pi*1.12,42).rotation.y=-pi/2
 }
 box(body,chrome,0,.315,.93,.072,.125,.026);oval(body,'!#ff361a',0,.337,.949,.031,.042,.014);
 oval(body,'#40252a',0,1.016,.172,.119,.042,.156);oval(body,'#57382c',0,1.009,.068,.054,.031,.12);
 for(let i of [-1,1])for(let j=0;j<4;j++)ring(body,iron,i*.061,.937+j*.014,.217,.027,.004,TAU,12).rotation.x=pi/2;
 let guard=oval(body,frame,.073,.326,.241,.018,.095,.345);guard.rotation.x=-.054;
 cyl(body,iron,.078,.31,0,.118,.029,1,32).rotation.z=pi/2;
 ring(body,brass,.094,.31,0,.094,.005).rotation.y=pi/2;rod(body,brass,[.092,.375,0],[.092,.37,.52],.004);
 cranks=group(bike,0,.31,0);for(let s of [-1,1]){rod(cranks,chrome,[.102*s,0,0],[.102*s,s*.161,0],.011);rod(cranks,iron,[.1*s,s*.161,0],[.178*s,s*.161,0],.009)}
 rod(fork,chrome,[0,.878,.131],[0,1.132,.154],.015);
 pipe(fork,chrome,[[-.303,1.15,.283],[-.272,1.16,.13],[-.17,1.105,.089],[0,1.105,.108],[.17,1.105,.089],[.272,1.16,.13],[.303,1.15,.283]],.015);
 for(let s of [-1,1]){rod(fork,'#47332a',[s*.292,1.15,.178],[s*.306,1.15,.297],.023);pipe(fork,black,[[s*.28,1.13,.184],[s*.148,.938,-.023],[0,.758,.06]],.004)}
 cyl(fork,brass,.218,1.184,.148,.044,.025);
 oval(fork,brass,.218,1.197,.148,.046,.034,.046);cyl(fork,chrome,.218,1.23,.148,.009,.012);bellLever=box(front,black,.246,1.194,.2,.014,.023,.055);
 cyl(fork,chrome,0,.939,.009,.069,.105,.9,24).rotation.x=pi/2;
 oval(fork,'!#ffeeb2',0,.939,-.049,.064,.064,.018);rod(fork,iron,[0,.94,.039],[0,.875,.106],.014);
 cyl(fork,iron,-.063,.592,.017,.023,.091);
 for(let k of [-1,1]){
 let a=k*.153;
 box(body,'#834024',a,.588,.65,.164,.31,.327);
 box(body,'#a4512d',a,.704,.655,.179,.128,.338);
 box(body,'#552d25',a,.615,.829,.046,.27,.013);
 box(body,brass,a,.617,.84,.056,.054,.012);
 box(body,wood,a,.614,.85,.036,.031,.009)
 }
 cyl(body,'#385169',0,.858,.637,.099,.442,1,22).rotation.z=pi/2;
 for(let k of [-1,1])cyl(body,wood,.14*k,.858,.637,.105,.038,1,22).rotation.z=pi/2;
 batch(body);batch(fork);
 cyclist();upper.name="Prakhyat";makeCape();blinkEyes=[];
 let tex=paint(128,128,a=>{let grad=a.createRadialGradient(64,64,0,64,64,64);grad.addColorStop(0,'#2c130fa1');grad.addColorStop(1,'#2c140a00');a.fillStyle=grad;a.fillRect(0,0,128,128)});
 shadow=plane(scene,unique(new T.MeshBasicMaterial({map:tex,depthWrite:false,transparent:true})),0,0,0,1.4,2.8);shadow.rotation.x=-pi/2;shadow.castShadow=false;teaKit();buildPhone()
}
function cyclist(){
 rider=group(bike);upper=group(rider,0,1.094,.135);
 profile(upper,shirt,[[-.137,.22,.177,.023],[-.088,.197,.164,.013],[.07,.159,.116,0],[.23,.176,.13,0],[.392,.215,.146,-.012],[.483,.206,.126,0],[.532,.112,.093,0],[.548,.074,.071,0]],24);
 for(let i=0;i<5;i++)oval(upper,wood,0,.256+i*.052,-.135-.016*sin(i*.65),.008,.009,.005,8);
 cyl(upper,skin,0,.563,-.008,.073,.18,.95);
 head=group(upper,0,.63,-.031);head.rotation.x=-.22;
 // Rounded cheeks, cropped beard, swept fringe and wire-rim spectacles.
 const toneSkin='#b9714e',beard='#2b2022',rim='#d9b688';
 profile(head,toneSkin,[[-.077,.045,.057,-.064],[-.062,.073,.082,-.045],[-.029,.103,.103,-.03],[.018,.122,.119,-.016],[.055,.129,.127,-.004],[.108,.127,.124,0],[.177,.12,.123,0],[.231,.099,.115,.012]],40);
 // Short stubble conforms to the jaw, fading at the cheek line.
 let points=[],colors=[],tri=[];
 for(let j=0;j<=13;j++)for(let i=0;i<=64;i++){
 let a=(i/64-.5)*3.78,b=abs(a),v=j/13,f=sin(a);
 let top=-.036+.062*unit(.42,1.27,b)+.078*unit(1.23,1.52,b)+.011*unit(.29,0,b);
 let y=mix(-.082+.045*unit(.23,1.6,b),top,v),u=unit(-.084,.001,y);
 let rad=y<-.03?mix(.046,.107,unit(-.085,-.022,y)):mix(.107,.131,unit(-.031,.06,y));
 let d=rad*.85+.029;
 let shade=new T.Color(beard).lerp(new T.Color('#865443'),.11*rnd()+.68*v**4);
 let section=[[-.082,.043,.05,-.065],[-.077,.045,.057,-.064],[-.062,.073,.082,-.045],[-.029,.103,.103,-.03],[.018,.122,.119,-.016],[.055,.129,.127,-.004],[.108,.127,.124,0]];let j0=max(1,section.findIndex(row=>row[0]>=y));let lo=section[j0-1],hi=section[j0],frac=clamp((y-lo[0])/(hi[0]-lo[0]),0,1);points.push(f*(mix(lo[1],hi[1],frac)+.0026),y,-cos(a)*(mix(lo[2],hi[2],frac)+.0028)+mix(lo[3],hi[3],frac));colors.push(shade.r,shade.g,shade.b);
 let n=j*65+i;if(i&&j)tri.push(n-66,n-1,n,n-66,n,n-65)
 }
 let stubble=meshData(head,points,colors,tri,unique(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})));
 oval(head,beard,0,-.065,-.091,.061,.021,.044,20);
 let glassMat=unique(new T.MeshBasicMaterial({color:'#6878c3',transparent:true,opacity:.135,depthWrite:false,side:T.DoubleSide}));
 for(let s of [-1,1]){
 oval(head,toneSkin,s*.128,.053,.002,.022,.043,.024);
 oval(head,'#93533d',s*.136,.054,-.017,.012,.026,.008);
 let eyes=group(head,0,.067,0);
 let eye=oval(eyes,'#f8e6ca',s*.055,0,-.122,.027,.0115,.007);eye.rotation.y=-s*.37;
 oval(eyes,'#3c241f',s*.054,.001,-.129,.011,.011,.004);
 oval(eyes,hair,s*.054,.001,-.131,.007,.008,.003);
 oval(eyes,'!#fff9dd',s*.054-.003,.004,-.134,.0026);
 pipe(head,hair,[[s*.027,.09,-.123],[s*.053,.097,-.117],[s*.079,.098,-.099],[s*.095,.094,-.082]],.006);
 pipe(head,beard,[[s*.0003,-.003,-.141],[s*.026,-.007,-.139],[s*.048,-.012,-.13],[s*.057,-.021,-.122]],.008);
 pipe(head,beard,[[s*.054,-.019,-.122],[s*.058,-.033,-.119],[s*.054,-.049,-.111]],.004);
 oval(head,hair,s*.117,.121,.012,.023,.079,.075);
 let outline=[];
 for(let i=0;i<=28;i++){
 let a=i*TAU/28,h=Math.sign(cos(a))*abs(cos(a))**.47,v=Math.sign(sin(a))*abs(sin(a))**.51;
 outline.push([s*(.061+.048*h*(1+.05*v)),.068+.033*v,-.145+h*.006])
 }
 pipe(head,rim,outline,.0018);
 let lens=new T.BufferGeometry(),pts=[s*.061,.068,-.145,...outline.flat()],ids=[];
 for(let i=1;i<outline.length;i++)ids.push(0,i,i+1);
 lens.setAttribute('position',new T.Float32BufferAttribute(pts,3));lens.setIndex(ids);shape(head,lens,glassMat,0,0,0).castShadow=false;
 pipe(head,rim,[[s*.107,.089,-.14],[s*.121,.089,-.131],[s*.135,.089,-.016],[s*.137,.067,.021]],.0025);
 }
 pipe(head,rim,[[-.014,.083,-.151],[0,.087,-.155],[.014,.083,-.151]],.002);
 rod(head,rim,[-.062,.101,-.145],[.062,.101,-.145],.0017);
 oval(head,toneSkin,0,.042,-.13,.019,.042,.022,20);
 oval(head,'#bc7350',0,.022,-.143,.023,.016,.016);
 for(let s of [-1,1])oval(head,'#99533b',s*.019,.018,-.139,.011,.008,.012);
 mouth=pipe(head,'#713834',[[-.039,-.017,-.131],[0,-.021,-.138],[.039,-.017,-.131]],.0038);
 oval(head,'#bb6854',0,-.024,-.134,.03,.0048,.005);
 oval(head,hair,0,.167,.026,.141,.098,.149,20);oval(head,hair,0,.113,.079,.139,.124,.098,18);
 for(let j=0;j<12;j++){
 let u=j/11;
 let tuft=oval(head,j%3===0?'#33252a':'#241d25',-.097+.194*u,.157+.021*sin(u*pi)+u*.012,-.072-.03*sin(u*pi),.046,.042,.055);
 tuft.rotation.z=-.42
 }

 cyl(head,'#cc8642',0,.218,.014,.278,.026,1,44);
 cyl(head,'#d18c44',0,.292,.014,.202,.153,.84,36);
 cyl(head,'#ac2e24',0,.25,.014,.205,.048,.94,36);
 cyl(head,gold,0,.224,.014,.205,.009,1,36);
 let eyes=head.children.filter(o=>o.isGroup);head.remove(...eyes,mouth);batch(head);head.add(...eyes,mouth);head.userData.eyes=eyes;
 for(let i=0;i<4;i++)oval(upper,['#a31321','#df1818','#f33822','#ba1522'][i],0,.492+i*.024,.006,.193-i*.019,.035,.149-i*.013,18);
 for(let s of [-1,1]){
 let leg={s},thigh=group(rider),calf=group(rider),shoe=group(rider);
 leg.thigh=thigh;leg.calf=calf;leg.shoe=shoe;
 profile(thigh,jeans,[[0,.088,.089],[.12,.098,.108],[.28,.079,.084],[.41,.067,.072]]);
 oval(thigh,jeans,0,.407,0,.069,.073,.072);
 profile(calf,jeans,[[0,.067,.073],[.136,.069,.071],[.313,.05,.056],[.366,.057,.063]]);
 cyl(calf,'#415268',0,.353,0,.066,.045);cyl(calf,skin,0,.406,0,.042,.095);
 oval(shoe,skin,0,.025,0,.052,.044,.115);oval(shoe,wood,0,-.002,0,.059,.019,.13);
 leg.pedalPad=box(bike,black,s*.141,.31,0,.105,.015,.074);
 for(let z of [-.054,.026])oval(shoe,'#58362c',0,.044,z,.057,.034,.024);
 let sleeve=group(rider),fore=group(rider);leg.sleeve=sleeve;leg.fore=fore;
 profile(sleeve,shirt,[[-.052,.053,.055],[.032,.082,.083],[.18,.074,.073],[.266,.066,.066]]);cyl(sleeve,'#f4dba2',0,.245,0,.075,.05);oval(sleeve,skin,0,.286,0,.052,.064,.047);
 profile(fore,skin,[[0,.049,.052],[.078,.051,.051],[.24,.031,.032],[.295,.033,.032]]);
 oval(fore,skin,0,.308,0,.042,.056,.046);
 for(let piece of [thigh,calf,shoe,sleeve,fore])batch(piece);legs.push(leg)
 }
}
function limb(o,a,b,length){let d=b.clone().sub(a);o.position.copy(a);o.scale.y=d.length()/length;o.quaternion.setFromUnitVectors(up,d.normalize())}
function pose(dt,delayCape=false){upper.position.x=0;
 let cadence=sin(crank),flex=min(1,speed/10),bounce=pedal?cadence*.012:0;
 upper.rotation.y=0;upper.rotation.x=-.244-.136*flex-.02*bounce;upper.rotation.z=.02*cadence;upper.position.y=1.094+bounce+.004*sin(time*2.3);
 mouth.scale.y=speaking&&"PR".includes(speaking.cue[0])?1.05+.24*abs(sin(time*13)*cos(time*5)):1;for(let o of head.userData.eyes)o.scale.y=1-.95*Math.pow(max(0,cos(time*1.62)),380);head.rotation.x=-upper.rotation.x-.037+.032*sin(time*2.1);head.rotation.y=steer*-.32+.053*sin(time*1.6);
 front.rotation.y=-steer*.26;bellLever.rotation.x=bellTime>time?sin(85*time)*.8:0;cranks.rotation.x=crank;
 for(let w of wheels)w.rotation.x=wheelAngle;
 if(walkState?.t>=1.15&&!tea&&delayCape)return;for(let {s,thigh,calf,shoe,sleeve,fore,pedalPad} of legs){
 pedalPad.position.set(.141*s,.31+.161*cos(crank)*s,.161*sin(crank)*s);
 let hip=new V(.091*s,1.071+bounce,.117),ankle=new V(.141*s,.39+.161*cos(crank)*s,.036+.161*sin(crank)*s);
 let d=ankle.clone().sub(hip),knee=hip.clone().lerp(ankle,.49).addScaledVector(new V(0,-d.z,d.y).normalize(),sqrt(max(.001,.435**2-d.lengthSq()*.25)));knee.x+=s*.025;
 limb(thigh,hip,knee,.407);limb(calf,knee,ankle,.438);
 shoe.position.copy(ankle);shoe.position.y-=.049;shoe.rotation.x=sin(crank)*.135*s;
 let shoulder=new V(.208*s,.433,0).applyEuler(upper.rotation).add(upper.position),hand=new V(.297*s,1.17,.224).applyEuler(front.rotation).add(front.position);
 let elbow=shoulder.clone().lerp(hand,.495).add(new V(.048*s,-.061,.062));
 limb(sleeve,shoulder,elbow,.29);limb(fore,elbow,hand,.308)
 }
 if(!delayCape)updateCloth(dt)
}
const cols=14,rows=23;
function makeCape(){
 cloth=[];let g=new T.PlaneGeometry(1,1,cols,rows),tex=paint(512,768,(a,w,h)=>{
 a.fillStyle='#de1121';a.fillRect(0,0,w,h);for(let i of [8,17,28]){a.strokeStyle='#ffb337';a.lineWidth=i===17?6:2;a.strokeRect(i,i,w-i*2,h-i*2)}
 a.fillStyle='#ffc849';for(let j=50;j<480;j+=38){a.save();a.translate(j,717);a.rotate(.785);a.fillRect(-6,-6,12,12);a.restore()}
 for(let i=0;i<1500;i++){a.fillStyle='#fff4cc0a';a.fillRect(rnd()*512,0,1,768)}
 });
 cape=shape(rider,g,unique(new T.MeshLambertMaterial({map:tex,side:T.DoubleSide})),0,0,0);cape.frustumCulled=false;
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){let v=new V((i/cols-.5)*.44,1.59-.022*j,.15+.05*j);cloth.push({v,prev:v.clone()})}
}
function updateCloth(dt){
 const arr=cape.geometry.attributes.position,W=cols+1;
 let f=unit(0,12,speed+walkSpeed*.78),amp=clamp(dt*60,.2,2),a=upper.position.clone().add(new V(0,.49,.11).applyEuler(upper.rotation));
 let foot=walkState?unit(0,1.1,walkState.t):tea?unit(.12,1.36,tea.t-tea.d)*unit(7.38,6.12,tea.t-tea.d):0;
 const damp=.76**amp;
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
 let q=cloth[j*W+i],t=j/rows,u=i/cols-.5,v=q.v;
 let x=a.x+u*(.43+(.18+.28*f)*t)+t*(-.21-f*.42+(.027+.14*f)*sin(time*2-t*4)+steer*.31);
 let y=a.y-t*(1.096-1.07*f-.31*foot)+(.014+.083*f)*t*sin(5*time-8*t+u*4)+.023*sin(u*17+time*2-t*6)+.11*abs(u);
 let z=a.z+.051*foot*unit(0,.35,t)+t*(.86+.39*f-.54*foot)+.19*(1-f)*sin(t*pi)+.035*cos(u*15+time*3-7*t);
 if(!j){let seam=new V(u*.325,.5,.11-.128*abs(u)).applyEuler(upper.rotation).add(upper.position);v.copy(seam);q.prev.copy(v);continue}
 let vx=v.x-q.prev.x,vy=v.y-q.prev.y,vz=v.z-q.prev.z;q.prev.copy(v);

 v.x+=damp*vx+(x-v.x)*.17*amp;v.y+=damp*vy+((y-v.y)*.13-.004)*amp;v.z+=damp*vz+(z-v.z)*.17*amp
 }
 for(let pass=0;pass<(save.low?2:4);pass++)for(let j=1;j<=rows;j++)for(let i=0;i<=cols;i++){
 let k=j*W+i,p=cloth[k].v;
 for(let dir=W;dir>=1;dir-=W-1){if(dir===1&&!i)continue;let b=cloth[k-dir].v,dx=p.x-b.x,dy=p.y-b.y,dz=p.z-b.z,l=sqrt(dx*dx+dy*dy+dz*dz)||.001,target=dir===1?(.43+.46*j/rows)/cols:1.41/rows;
 if(l<target)continue;let s=(1-target/l)*.5;p.x-=dx*s;p.y-=dy*s;p.z-=dz*s;if(k-dir>=W){b.x+=dx*s;b.y+=dy*s;b.z+=dz*s}}
 }
 cloth.forEach(({v},i)=>arr.setXYZ(i,v.x,v.y,v.z));arr.needsUpdate=true;cape.geometry.computeVertexNormals()
}
