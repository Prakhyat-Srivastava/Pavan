let wildlife=[],horizonGroup,blendStart=-10;
function cropArt(id,rect,c='#ffffff',fog=true){
 let t=art(id),[x,y,u,v]=rect;
 t.offset.set(x,1-v);t.repeat.set(u-x,v-y);t.anisotropy=4;
 return unique(new T.MeshBasicMaterial({map:t,color:c,alphaTest:.48,side:T.DoubleSide,fog}))
}
function avenue(){
 horizonGroup=group(scene);
 if(map){
 let row=is(1,10,12,14)?0:is(2,6)?1:is(9,11,8)?2:3;
 let mat=cropArt('horizon',[[0,.151,1,.278],[0,.34,1,.529],[0,.573,1,.753],[0,.813,1,.98]][row],night?'#c4c8f2':'#fffaf3',false);
 let radius=172;
 for(let i=0;i<8;i++){
 let a=i*pi/4,h=[20,30,21,23][row];
 let o=plane(horizonGroup,mat,radius*sin(a),h*.5-1.2,-radius*cos(a),143,h);o.rotation.y=-a;o.castShadow=false
 }
 let garden=cropArt('groves',is(2,5,13,3)?[0,.5,1,.966]:[0,0,1,.476],night?'#596584':'#fff9ee');
 for(let side of [-1,1]){
 if(side>0&&waterfront)continue;
 for(let j=0;j<22;j++){
 let s=-76+j*42.2,x=side*(is(1,3,10,14)?36:45),h=11+2*sin(j*1.24);
 let o=plane(scene,garden,x,h*.5-.46,-s,43,h);o.rotation.y=-side*pi/2;o.castShadow=false;
 o.frustumCulled=false;o.boundingSphere=new T.Sphere(o.position,24);regions.push(o)
 }}
 }
 const icons=[[0,.095,.523,.485],[.597,.004,.945,.49],[.012,.54,.51,.962],[.518,.548,.999,.952],[.003,.06,.49,.455],[.5,.026,.998,.459],[.003,.51,.473,.994],[.509,.51,.998,.99]];
 function monument(i,s,side,w,h,d,rot){
 let x=road(s)+side*d,base=H(x,s),p=group(world,x,base,-s);
 p.rotation.y=-side*rot;
 let mat=cropArt(i<4?'monuments':'heritage',icons[i],night?'#ffca91':'#ffffff');
 let o=plane(p,mat,0,h*.5+.19,0,w,h);o.castShadow=false;
 for(let k=0;k<4;k++)box(p,k%2?stone:sand,0,.17-k*.083,k*.31,w+.82,.16,.49);
 for(let a of [-1,1]){
 let q=plane(p,mat,a*w*.443,h*.28,-2.38,4.82,h*.56);q.rotation.y=pi/2;
 for(let j=0;j<3;j++)oval(p,leaf,a*(w*.48+j*.87),.85,j*.72,1.36,1.3,1.41)
 }
 solid.push([x,-s,w*.22,w*.47])
 }
 if(map===1){monument(0,152,-1,38,17,22,1.04);monument(4,411,1,31,13,19,1)}
 if(map===3)monument(5,166,-1,37,17,25,1.09);
 if(map===5)monument(6,39,-1,14,21,12,.98);
 if(map===6)monument(2,102,-1,37,19,22,1.02);
 if(map===2)monument(3,229,-1,26,19,18,1.06);
 if(map===10)monument(7,82,-1,36,18,22,1);
 if(map===4){
 let mat=cropArt('monuments',icons[1]);
 for(let k of [-1,1]){
 let p=group(world,road(44),0,-44);p.rotation.y=-atan2(road(45)-road(43),2);
 let o=plane(p,mat,0,12.45,3.99*k,17.65,26.14);o.castShadow=false
 }}
 wildlife=[];
 if(is(0,1,3,10,11,14))for(let s of (map===10?[177,231,327,422,505]:[31,292,470]))peacock(s);
 if(is(0,2,4,6,7,8,9,12,13))for(let s of [17,119,279,441,604])cat(s)
}
function peacock(s){
 let p=group(scene),tail=group(p,0,.51,-.17),body=group(p);
 oval(body,'#065880',0,.51,0,.188,.209,.31);
 for(let j of [-1,1]){
 oval(body,'#08745d',j*.126,.54,-.028,.104,.152,.239);
 cyl(body,wood,j*.067,.19,0,.017,.38);rod(body,wood,[j*.067,.02,0],[j*.106,.016,.117],.015)}
 rod(body,'#0445ae',[0,.53,.15],[0,1.03,.24],.102,.64);
 oval(body,'#0765bb',0,1.047,.25,.09,.085,.129);
 rod(body,cream,[0,1.04,.335],[0,1.021,.459],.041,.04);
 for(let j of [-1,1]){oval(body,ivory,j*.079,1.061,.271,.019,.035,.057);oval(body,black,j*.092,1.06,.28,.016)}
 for(let j=-2;j<=2;j++){rod(body,iron,[0,1.1,.23],[j*.034,1.248,.189],.006);oval(body,'#077b98',j*.034,1.248,.189,.019)}
 for(let j=-15;j<=15;j++){
 let q=group(tail);q.rotation.z=j*.096;
 let l=1.09+.15*cos(j*.83);
 oval(q,j%2?'#248249':'#137153',0,l*.48,0,.103,l*.59,.024,8);
 for(let [r,c,z] of [[.082,'#dca93f',.023],[.063,'#0cb2ad',.035],[.039,'#102c7a',.047]])oval(q,c,0,l,z,r,r*1.22,.013,8)
 }
 joinPart(body);joinPart(tail);wildlife.push({p,s,tail,bird:true})
}
function cat(s){
 let p=group(scene),body=group(p),tail=group(p,0,.19,-.11),coat=s%2?'#d27a36':'#777677';
 oval(body,coat,0,.225,0,.135,.227,.15);oval(body,ivory,0,.216,.086,.081,.163,.084);
 oval(body,coat,0,.466,.067,.152,.132,.126);
 for(let k of [-1,1]){
 rod(body,coat,[k*.085,.528,.063],[k*.127,.694,.056],.071,.06);
 oval(body,'#bcdf6b',k*.063,.48,.181,.033,.026,.018);
 oval(body,black,k*.063,.48,.197,.009,.022,.006);
 oval(body,ivory,k*.041,.424,.179,.047,.03,.025);
 oval(body,ivory,k*.074,.038,.119,.05,.04,.07);
 for(let j=0;j<3;j++)rod(body,ivory,[k*.06,.423,.2],[k*.207,.397+j*.029,.21],.003)
 }
 oval(body,'#592c31',0,.44,.208,.016);
 pipe(tail,coat,[[0,0,0],[.16,-.14,-.04],[.29,-.131,.062],[.35,.012,.09],[.303,.084,.104]],.032);
 joinPart(body);joinPart(tail);p.scale.setScalar(1.23);wildlife.push({p,s,tail,bird:false})
}
const heardCats=new WeakSet();
let lastMeow=-Infinity;
function sceneryTick(){
 horizonGroup.position.set(x,0,z);
 for(let {p,s,tail,bird} of wildlife){
 p.visible=abs(s+z)<62;if(!p.visible)continue;
 let side=bird?-1:1,u=road(s)+side*(width(s)+(bird?.24:.14));
 p.position.set(u,H(u,s)+.046,-s);p.rotation.y=clamp(atan2(x-u,z+s),-.78,.78);
 if(bird){tail.rotation.x=-.19+.064*sin(time*2);tail.scale.x=.93+.07*sin(time*2+s)}
 else {
   tail.rotation.y=sin(time*3+s)*.63;
   if(mode==='ride' && save.sound && sounds.cat && context?.state==='running' &&
      !heardCats.has(p) && context.currentTime-lastMeow>14){
     const distance=Math.hypot(u-x,s+z);
     if(distance<7){
       sample('cat',.48-distance*.028,(u-x)/9,1);
       heardCats.add(p);
       lastMeow=context.currentTime;
     }
   }
 }
 }
}
