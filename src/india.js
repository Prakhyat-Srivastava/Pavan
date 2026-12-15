let metro=null;
function smoothBox(p,c,x,y,z,w,h,d,r=.11){
 const g=geo('round'+[w,h,d,r],()=>{
 let g=new T.BoxGeometry(w,h,d,7,7,7),v=g.attributes.position,n=g.attributes.normal;
 for(let i=0;i<v.count;i++){
 let a=new V().fromBufferAttribute(v,i),b=a.clone().clamp(new V(-w/2+r,-h/2+r,-d/2+r),new V(w/2-r,h/2-r,d/2-r)),dir=a.sub(b).normalize();
 b.addScaledVector(dir,r);v.setXYZ(i,b.x,b.y,b.z);n.setXYZ(i,dir.x,dir.y,dir.z)}
 return g});return shape(p,g,c,x,y,z)
}
function railway(){
 metro=null;if(!is(1,3,6,14))return;
 let s=map===6?164:114,h=8,p=group(world,0,h,-s);
 for(let x=-112;x<=112;x+=14){
 if(abs(x-road(s))<width(s)+2)continue;cyl(p,'#998f82',x,-5,0,.81,10,1.12,16);
 box(p,stone,x,-1.09,0,2.8,.63,4.2);
 if(x%28===0){cyl(p,iron,x,2.71,-1.89,.083,5.4);box(p,iron,x,5.3,-.68,.09,.11,2.67)}
 }
 box(p,'#b0a699',0,-.42,0,243,1.18,4.29);
 for(let j of [-1,1]){box(p,cream,0,.12,j*2.1,243,.53,.13);box(p,iron,0,.36,j*.79,243,.18,.115);box(p,iron,0,5.02+j*.23,0,243,.029,.029)}
 for(let i=-150;i<=150;i++)box(p,wood,i*.79,.23,0,.23,.11,2.68);
 metro=group(scene,0,h,-s);
 for(let i=0;i<5;i++){
 let x=-11.47*i,b=group(metro,x,0,0),c=map===3?'#8642ac':map===6?'#254f9e':'#cf3925';
 smoothBox(b,'#d6e0de',0,2.19,0,11.19,2.88,2.97,.44);
 smoothBox(b,iron,0,3.67,0,7.67,.23,1.57,.08);
 for(let side of [-1,1]){
 box(b,c,0,1.49,side*1.493,10.89,.29,.043);
 for(let k=-4;k<=4;k++){
 smoothBox(b,night?'!#ffe1a2':'#263d50',k*1.13,2.52,side*1.49,.88,1.03,.067,.03);
 if(abs(k)===3)for(let a of [-1,1])box(b,iron,k*1.13+a*.53,2.11,side*1.51,.04,2.61,.04)
 }
 for(let j of [-4,-3,3,4])cyl(b,black,j,.78,side*.836,.35,.2,1,14).rotation.x=pi/2}
 if(!i){smoothBox(b,black,5.56,2.64,0,.15,1.24,2.49,.06);for(let j of [-1,1])oval(b,'!#ffffc9',5.61,1.58,j*.8,.063,.12,.19)}
 }joinPart(metro)
}
function facade(n,s,offset,w,h,rot){
 let x=road(s)-offset,p=building(x,s,3,w*.82);p.rotation.y=rot;
 let t=art('facades');t.anisotropy=8;
 let [u,v,r,b]=[[.002,.001,.5,.507],[.521,.003,.997,.509],[.003,.57,.498,.996],[.511,.524,.996,.997]][n];
 t.offset.set(u,1-b);t.repeat.set(r-u,b-v);
 let o=plane(p,unique(new T.MeshBasicMaterial({map:t,alphaTest:.52,side:T.DoubleSide,color:night?'#ffcd88':'#ffffff'})),0,h*.5-.05,0,w,h);
 box(p,n===0||n===3?'#c66448':'#e9b275',0,h*.25,-2,w*.92,h*.5,3.88);
 for(let a of [-1,1]){
 let sideWall=plane(p,o.material,a*w*.46,h*.274,-1.97,4.06,h*.56);sideWall.rotation.y=a*pi/2;
 for(let i=0;i<3;i++)cyl(p,n===0?cream:stone,a*w*.468,h*.218,-i*1.79,.114,h*.46,.92,12);
 chhatri(p,a*w*.43,h*.5,-1.92,.71,n===0?'#f3b28b':cream)
 }
 let rear=plane(p,o.material,0,h*.31,-3.99,w*.93,h*.64);rear.rotation.y=pi;
 for(let i=0;i<3;i++)box(p,stone,0,.16-i*.072,.26+i*.33,w+.27,.17,.42);
 if(n===3)for(let j=-3;j<=3;j++){
 let a=j*w*.131;box(p,'#9f4638',a,.96,.29,w*.117,1.7,.57);box(p,cream,a,1.94,.52,w*.128,.14,1);
 for(let k of [-1,1])cyl(p,cream,a+k*w*.055,1,.84,.073,1.87)}
 if(n===1){for(let k of [-1,1]){cyl(p,brass,k*3.4,1.36,1,.11,2.76);oval(p,'!#ffb83d',k*3.4,2.84,1,.13,.32,.13)}}
}
function streets(){
 if(map===11){facade(0,35,14,27,15.45,.95);for(let s=72;s<631;s+=27)facade(3,s,9.84,8.47,9.76,1.52)}
 if(map===9)facade(1,32,11,16,15.1,.99);
 if(map===12)facade(2,24,16,26,13.4,1.08);
 if(is(9,11,12)){
 let s=15,p=group(world,road(s)-width(s)-.87,0,-s);
 cyl(p,iron,0,1.38,0,.055,2.76);
 panel(p,map===9?'काशी विश्वनाथ':map===11?'हवा महल':'बड़ा इमामबाड़ा',0,2.51,0,2.25,.64,'#84452c',ivory,.28)
 }
 if(map===10){
 for(let s=0;s<651;s+=3){
 let w=width(s),r=road(s),a=r+shore(s)-1,b=road(s+3)+shore(s+3)-1;
 for(let h of [.19,.54,.92])rod(world,h>.7?cream:'#2a5358',[a,h,-s],[b,h,-s-3],.046,1,6);
 for(let j=0;j<7;j++)cyl(world,'#225557',mix(a,b,j/7),.45,-s-j*3/7,.026,.93,1,5);
 if(s<162||s>555)continue;
 let q=r-w-1.57,k=road(s+3)-width(s+3)-1.57;
 cyl(world,wood,q,.64,-s,.076,1.35);
 for(let h of [.29,.71,1.19])rod(world,'#425238',[q,h,-s],[k,h,-s-3],.024);
 if(s%30===0){tree(q-9,s,1.2);if(s%120===0)deer(q-6,s+6)}
 }
 let p=group(world,road(162),0,-162);
 for(let k of [-1,1]){cyl(p,wood,k*4.35,2.5,0,.29,5.24);box(p,stone,k*4.35,.69,0,1,1.38,1)}
 panel(p,'VAN VIHAR  •  वन विहार',0,4.96,0,9.36,1.21,'#234833',ivory);
 box(p,wood,0,5.66,0,9.83,.23,1.23)
 }
 if(!map){for(let j=0;j<5;j++){let s=84+j*11;house(road(s)-11,s,7,8,4,1.4)}}
 railway()
}

let wallAtlas;
function shop(p,w,h,i){
 if(!wallAtlas){
 let t=art('shops');t.anisotropy=8;
 wallAtlas=unique(new T.MeshBasicMaterial({map:t,color:night?'#e4b888':'#fff8ea'}))
 }
 let geom=geo('wall'+i,()=>{
 let g=new T.PlaneGeometry(),uv=g.attributes.uv;
 for(let j=0;j<4;j++)uv.setXY(j,(i%3+.012+.976*uv.getX(j))/3,(2-floor(i/3)+.012+.976*uv.getY(j))/3);
 return g});
 shape(p,geom,wallAtlas,0,h/2,2.92,w,h,1).castShadow=false;
 for(let a of [-1,1])shape(p,geom,wallAtlas,a*(w/2+.018),h/2,0,5.76,h,1).rotation.y=a*pi/2;
 if(i!==8){
 let trim=[cream,terra,wood,ivory,terra,sand,wood,jade,stone][i];
 box(p,trim,0,h*.314,3.24,w*.85,.125,.87).rotation.x=.18;
 for(let k of [-1,1])rod(p,trim,[k*w*.39,h*.25,2.96],[k*w*.39,h*.31,3.54],.037);
 if(i%2)for(let k of [-1,1]){
 cyl(p,terra,k*w*.39,.34,3.13,.18,.57,1.42,10);
 oval(p,leaf,k*w*.39,.81,3.13,.29,.43,.29)}
 }
}

let ruts=[],rebound=0;
function roadWear(){
 ruts=[];rebound=0;
 for(let i=0;i<8;i++){
 let s=58+i*83+map%4*5,offset=[-.35,1.14,-1.23,.62,.22,-1.16,.41,-.26][i],x=road(s)+offset;
 let p=group(world,x,H(x,s)+.023,-s);p.rotation.x=Math.atan((H(x,s+.5)-H(x,s-.5)));
 let wetSpot=i%3===0;
 for(let j=0;j<4;j++)oval(p,wetSpot?'#53706c':'#60493a',sin(j*3.9)*.23,.006,j*.22-.29,.29+rnd()*.18,.019,.41,10);
 for(let k=0;k<14;k++){let a=k*2.399;oval(p,wetSpot?'#93ada2':'#9f7954',sin(a)*.53,.008,cos(a)*.64,.046,.028,.091,6)}
 ruts.push({s,x,wetSpot})
 }
 if(is(1,3,10,12,14)){
 for(let j=0;j<95;j++){
 let s=5+j*7.46,x=road(s)-16-rnd()*28;
 if(map===12&&s<52||map===1&&s<114)continue;
 neem(x,s,.94+rnd()*.98)
 }}
}
function rideWear(dt){
 rebound*=Math.exp(-dt*6);
 for(let a of ruts)if(abs(a.s+z)<.81&&abs(a.x-x)<.57&&speed>2&&time>(a.last||0)){
 a.last=time+2;if(!a.wetSpot)remark('P67');sample(a.wetSpot?'splash':'impact',.21,0,1.32,.42);
 rebound=min(.13,speed*.01);speed*=.83;if(mobile)navigator.vibrate?.(26)
 }
 return rebound*sin(29*time)
}
function ghatSteps(){
 for(let s=98;s<620;s+=1.5){
 for(let j=0;j<9;j++){
 let offset=4.12+j*.49,dx=road(s+1.5)-road(s);
 let q=box(world,j%2?'#c58c61':'#dfae7d',road(s)+dx*.5+offset,-.132*j-.096,-s-.75,.522,.24,Math.hypot(dx,1.5)+.19);q.rotation.y=-atan2(dx,1.5)
 }
 if(s%6===2){
 let u=road(s)+6.17;oval(world,terra,u,-.431,-s,.19,.067,.19);oval(world,'!#ffc75b',u,-.344,-s,.063,.127,.063)
 }
 }
}
