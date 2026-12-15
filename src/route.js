const loop=720,K=TAU/loop;
let rwidth=3,bank=11,paths,particles,mountains,flowers,water,signpost,trees,petals,flying;
function localRoad(s){
 if(!map){let t=season(s);return mix(t<0?1.3*(1-cos(t*.126)):6*(1-cos(t*.126)),10.5*sin(s*K*3-.93)+5*sin(s*K*5+.5)+2*sin(s*K*9+.8),unit(26,61,abs(t)))}
 if(map===14)return 0;
 if(map===9)return 3.7*sin(s*K*7)+1.38*sin(s*K*13);
 if(is(1,4,12))return 3.7*sin((s-44)*K*3);
 return (is(7,10,3)?9:5)*sin(s*K*3)+1.4*sin(s*K*6)
}
function localWidth(s){if(map===9)return 2.42+unit(30,98,mod(s,loop))*1.12;if(map===10)return 4-1.5*unit(165,248,mod(s,loop));return rwidth}
function shore(s){
 let t=mod(s,loop);
 if(map===4)return 10+72*(1-unit(82,164,t)*unit(676,553,t));
 if(map===9)return 8+29*(1-unit(39,103,t)*unit(711,631,t));
 if(map===10)return 7.7+.49*sin(s*K*5);
 return bank
}
function H(x,s){
 let d=x-road(s),a=abs(d),f=unit(3.2,36,a),t=s*K;
 let y=map===0? .75*sin(t*4)+.51*sin(t*7-.8)+.19*sin(t*12)+f*(4.3+3.7*sin(.085*x+4*t)+3.3*cos(.116*x-t*8)+1.8*sin(x*.21+t*11)):is(3,7,10)?sin(t*4)*.63+f*(2+3*sin(.12*x-4*t)):0;
 if(!map){
 let t=season(s),valleyY=unit(18,43,t)*1.86+f*(1.64+1.4*sin(.16*x+s*.17)+2*cos(x*.19-t*.12));
 y=mix(valleyY,y,unit(38,72,abs(t)));
 let w=pool(x,s);if(w<1.45)y=mix(-1.48,y,max(unit(.74,1.34,w),unit(4.15,3.05,a)))
 }
 if(map===7)y+=unit(91,244,mod(s,720))*unit(659,448,mod(s,720))*(7+3*sin(t*4));
 if(map===10)y*=unit(11,25,-d);
 if(map===9&&s>94&&s<624)y-=unit(3.95,8.12,d)*1.33; if(waterfront)y-=unit(shore(s)-.4,shore(s)+3,d)*2;
 return y*(1-linkMix(s))
}
function meshData(p,pos,colors,ids,mat){
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(ids);g.computeVertexNormals();let o=shape(p,g,mat,0,0,0);o.castShadow=false;return o
}
function ground(){
 let green=map===0?'#668239':is(3,7,10,14)?'#78ad51':is(9,11,4)?'#dbad75':'#8db953',gravel=map===0?'#c09260':is(9,7,11,3,10)?'#d6a46b':is(8,12,13)?'#d3aa86':'#797776';
 let mat=unique(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
 let dirt=paint(512,512,(a)=>{a.fillStyle='#fffefa';a.fillRect(0,0,512,512);
 for(let i=0;i<36000;i++){a.fillStyle=pick(['#44241135','#58431540','#af89475c','#fffcca95']);a.fillRect(rnd()*512,rnd()*512,rnd()*4+.2,rnd()*1.9+.2)}});
 dirt.wrapS=dirt.wrapT=T.RepeatWrapping;mat.map=dirt;
 let pos=[],col=[],idx=[],uv=[],N=0;
 for(let j=0;j<=840;j++){
 let s=j*1.5-270,w=width(s),x=road(s),b=shore(s);
 let a=[-196,-126,-96,-73,-56,-45,-37,-31,-26,-22,-18,-15,-12,-9,-7.6,-6.4].filter(t=>t<-7);
 let cuts=[...a,-w-1,-w-.3,-w,-w+.09,-w*.8,-w*.6,-w*.39,0,w*.39,w*.6,w*.8,w-.09,w,w+.3,w+1,...a.reverse().map(k=>-k)];
 let n=cuts.length;
 for(let i=0;i<n;i++){
 let u=cuts[i],d=abs(u),xx=x+u,y=H(xx,s);
 if(d>w+1&&(!waterfront||u<b-1))y+=rnd()*.072;
 let c=new T.Color(d<=w?gravel:green);
 if(d<=w&&map&&d>w-.18&&is(1,2,6,10,14))c.set("#ffe8ac");if(d>w&&map&&d<w+2.02&&!is(3,10))c.set('#e8c298');
 if(waterfront&&u>w&&map!==10)c.set(is(5,13)?'#f2c588':'#d9b388');
 if(map===10&&d<w)c.set(s>163&&s<552?"#9c8868":"#8f8981");
 let f=(.94+.084*rnd()+.028*sin(s*.23+u));
 if(!map){if(abs(d/w-.6)<.1)f+=.163;if(d<w*.28)f-=.066+.08*sin(s*.56);if(d>w)f+=-.19+.18*sin(xx*.73-s*.36)+.15*sin(xx*.32+s*.13)+.12*sin(s*.13+u*.73)}
 c.multiplyScalar(f);pos.push(xx,y,-s);col.push(c.r,c.g,c.b);uv.push(xx*.168,s*.168);
 if(i&&j){let prev=N-n;idx.push(prev-1,prev,N,N, N-1,prev-1)}N++
 }}
 let g=meshData(scene,pos,col,idx,mat).geometry;g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
}
function tree(x,s,scale=1,kind='banyan'){
 if(s>633&&s<770||!map&&pool(x,s)<1.3)return;if(kind==="banyan"&&abs(s-360)<557&&(!map||map===10||abs(x-road(s))>6))return neem(x,s,scale);let p=group(world,x,H(x,s)-.17,-s);p.scale.setScalar(scale);
 let trunk='#795033',shade=kind==='pink'?'#d75276':'#35824b';
 if(kind==='palm'){
 rod(p,copper,[0,0,0],[.42,4,0],.235,.71);rod(p,wood,[.42,4,0],[.24,6.6,0],.178,.71);
 for(let i=0;i<10;i++){
 let k=group(p,.24,6.47,0);k.rotation.y=i*2.4;k.rotation.x=.2*(i%4)-.36;
 for(let j=0;j<4;j++){let a=oval(k,i%2?'#407742':'#689742',0,sin(j*.72)*.68,.44+j*.72,.37-.04*j,.108,.75,7);a.rotation.x=-.57+j*.42;a.userData.wind=softWind}
 }return
 }
 cyl(p,trunk,0,1.84,0,.41,4,.47,8);
 for(let j=0;j<5;j++){let a=j*TAU/5,xx=cos(a)*1.69,zz=sin(a)*1.69;
 rod(p,trunk,[0,1.84,0],[xx,4,zz],.19,.51);if(kind==='banyan'&&j%2===0)rod(p,trunk,[xx*.92,.13,zz],[xx,4,zz],.043,1.4);
 }
 let count=kind==='banyan'?13:11;
 for(let j=0;j<count;j++){
 let r=j<7?1.9:j<12?1.28:.65,h=4+(j<7?0:j<12?1.03:1.65)+rnd()*.76;
 let col=kind==='pink'?pick(['#ff93aa','#ffb1bd','#d24d78','#f778a1']):j<5?'#326a43':pick(['#618e36','#489849','#87ac39','#529338','#7bb045']);
 let o=rock(p,col,r*sin(j*2.4),h,r*cos(j*2.4),1.32+rnd()*.7,.85+rnd()*.59,1.38+rnd()*.53);o.rotation.y=rnd()*pi; if(j<8&&abs(x-road(s))<16){let t=rock(p,kind==='pink'?pick(['#ffbdcb','#ff7087']):pick(['#a2ba47','#87b541','#43863a']),o.position.x*1.49,h+.31,o.position.z*1.48,.77,.57,.91);t.rotation.z=rnd()*pi}
 }
 if(abs(x-road(s))<18)solid.push([x,-s,.5*scale,.5*scale])
}
function grass(){
 let mat=unique(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}));
 mat.onBeforeCompile=sh=>{sh.uniforms.tick=tick;sh.vertexShader='uniform float tick;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
transformed.x+=.041*sin(position.z*.68+tick*2.8+position.x)*sin(position.y*8.);`)};
 for(let j=0;j<14;j++){let p=[],c=[],ix=[];
 for(let i=0;i<(map?320:1620);i++){
 let s=-220+j*84+rnd()*84,d=width(s)+.21+rnd()**2*14,x=road(s)+(i%2&&!waterfront?d:-d),h=H(x,s)-.034,col=new T.Color(pick(['#5b9223','#63903b','#8dad32','#b3c440','#dccd51']));
 if(inLink(s))continue;for(let t=0;t<3;t++){let r=.012+rnd()*.027,u=x+rnd()*.24,v=-s+rnd()*.17,n=p.length/3;p.push(u-r,h,v,u+r,h,v,u+rnd()*.38-.19,h+.14+rnd()*.34,v-.09);c.push(col.r*.48,col.g*.69,col.b,col.r,col.g,col.b,col.r*1.51,col.g*1.4,col.b);ix.push(n,n+1,n+2)}
 }meshData(scene,p,c,ix,mat)
 }}
function wires(){
 let last;
 for(let s=0;s<=645;s+=30){
 if(map===10&&s>=150&&s<=570){last=null;continue}let x=road(s)+(map?-1:1)*(width(s)+2.24),y=H(x,s),p=group(world,x,y,-s);
 cyl(p,'#69452e',0,4.38,0,.142,9.08,.72,9);
 for(let h of [7.49,8.53]){box(p,wood,0,h,0,2.85,.136,.154);for(let a of [-1,1]){rod(p,iron,[0,h-.8,0],[a,h,0],.034);cyl(p,iron,a*1.23,h+.16,0,.068,.32);cyl(p,ivory,a*1.23,h+.27,0,.09,.12)}}
 for(let i=0;i<3;i++){let o=[x+[-1.23,0,1.23][i],y+[8.84,9.04,8.84][i],-s];if(last){let start=[last[0]+o[0]-x,last[1]+o[1]-y,last[2]];for(let j=1;j<=9;j++){let t=j/9,u=[mix(last[0],x,t)+o[0]-x,mix(last[1],y,t)+o[1]-y-1.11*4*t*(1-t),-s+30*(1-t)];rod(world,iron,start,u,.019,1,4);start=u}}}
 last=[x,y,-s];solid.push([x,-s,.37,.37])
 }}
function district(start){
 const S=t=>start+t;
 for(let i=0;i<650;i+=9){
 let s=S(i),x=road(s),w=width(s),k=x-w-6;
 if(!(map===2&&abs(i-229)<23)&&!(map===6&&abs(i-102)<25)&&!(map===9&&(i<52||i%108===0))&&!(map===11&&(i<59||i%27===18&&i<630))&&is(2,4,5,6,7,8,9,11,13,14)&&!(is(5,7,8)&&i<66)&&!(map===7&&i>145&&i<513)&&!(map===11&&abs(i-36)<21)&&!(map===8&&abs(i-35)<17)&&!(map===4&&i>122&&i<385)){
 let style=map===6?6:map;house(k,s,style,8.5,3.3*(is(2,14)?3+floor(rnd()*3):2+floor(rnd()*2)),pi/2+rnd()*.15)
 }
 if(is(7,11,4,9)&&i<75&&!(map===4&&abs(i-43)<12))house(x+w+5.64,s,map,7.6,map===9?9:8,-pi/2);
 if(!(map===1&&(abs(i-152)<36||abs(i-411)<29)||map===3&&abs(i-166)<28||map===10&&abs(i-82)<27||map===6&&abs(i-102)<27||map===2&&abs(i-229)<25)&&is(1,3,7,10,12,14,0,13,5,2,6,8)&&!(map===12&&i<58)&&!(map===10&&i>146&&i<569)){
 let side=-1,kind=is(2,5,13)?'palm':map===3&&i%27!==0?'pink':'banyan';
 if((!map&&i%45===0)||map&&!(is(2,6,8)&&i%27!==0))tree(x-(w+(map?2.74:10+rnd()*13)),s,.72+rnd()*.58,kind);
 if(map&&!waterfront&&(map!==7||i>80))tree(x+w+3.3,s,.77+rnd()*.51,kind);
 if(waterfront&&is(5,13,2,14)&&i%18===0)tree(x+w+2.18,s,.87+rnd()*.25,kind)
 }
 if(waterfront){
 let b=shore(s);
 if(map===9&&i>93&&i<624){
 
 cyl(world,'#784125',x+5,.62,-s,.067,1.54);oval(world,'!#ffcb42',x+5,1.51,-s,.163,.28,.163);
 if(i%108===0)temple(k+1,s,false)
 }
 if(is(2,6,8,12,14)&&b<16){
 let a=x+b-1.4;
 cyl(world,stone,a,.21,-s,.18,.69,.79);
 rod(world,iron,[a,.83,-s],[road(s+9)+shore(s+9)-1.4,.83,-s-9],.058);
 cyl(world,iron,a,.48,-s,.068,1.06)
 }
 if(is(5,9,13,10)&&i%36===0&&b<19)boat(x+b+4+rnd()*9,s);
 if(map===2){for(let j=0;j<4;j++){let p=group(world,x+b+1.61+rnd()*2,-.61,-s+j*2.37);p.rotation.y=rnd()*TAU;for(let j=0;j<3;j++)cyl(p,'#748486',0,0,0,.42,2.75,.79,6).rotation.z=j*1.04}}
 if(map===13&&i%45===18)nets(s)
 }
 if(map===6&&i%54===9)taxi(x-w-1.53,s);
 
 
 }
 entryBoard(S(map?14:74),1);
 for(let i of [map?25:55,188,360,552]){let s=S(i);if(!is(8,11,9,12,10,4)||i>30)teaShop(road(s)-width(s)-1.53,s,.89)}
 for(let s0 of [0,240,480]){
 let s=S(s0+44),x=road(s);
 if(is(1,12,4)&&!s0)gate(s,map);
 if(map===1&&!s0){let p=building(x+22,s+16,10,9);box(p,sand,0,4,0,12,8,8);dome(p,0,8,0,4.5)}
 if(map===3&&!s0){let p=building(x-16,s-7,8,14);p.rotation.y=1.25;box(p,'#70b2ac',0,2.2,0,13,4.4,6);for(let i=-6;i<=6;i++){box(p,ivory,i,2.32,3.04,.1,4.67,.13);rod(p,ivory,[i,4.65,3],[i,6,0],.088)}dome(p,0,4.6,0,2.77,ivory)}
 if(map===5&&s0)temple(x-12.6,s-6,true);
 if(map===6&&!s0)bridge(s+13);
 if(map===7&&!s0)fort(x-14,s-6);
 if(map===8){let p=building(x-13,s-10,9,21);p.rotation.y=pi*.42;for(let j=0;j<6;j++)for(let k=0;k<7;k++){box(p,j%2?sand:cream,k*2.32-7,j*.39,4-j,.0+2.34,.47,1.1);cyl(p,stone,k*2.32-7,3.5,-j, .19,6.8,.85,8);box(p,cream,k*2.32-7,6.84,-j,2.4,.48,1.11)}
 for(let i=0;i<12;i++)box(p,pick([pink,red,jade,gold]),i-6,5,1,.79,2.21,.18)}
 if(map===11){fort(x+33,s+49)}
  
 }
 if(map===4){let p=group(world,road(S(208))+33,-.88,-S(208));cyl(p,stone,0,1,0,6,2);cyl(p,ivory,0,5.5,0,1.67,7,.64);oval(p,ivory,0,9.87,0,1,1.24,1)}
}
function deer(x,s){
 let p=group(scene,x,H(x,s),-s);animals.push(p);oval(p,'#b87739',0,1,0,.28,.38,.74);
 for(let j of [-1,1])for(let k of [-1,1])cyl(p,wood,j*.16,.52,k*.44,.041,1.02);
 rod(p,copper,[0,1,.51],[0,1.48,.79],.16);oval(p,copper,0,1.54,.87,.17,.22,.26);for(let j of [-1,1])rod(p,wood,[j*.09,1.62,.86],[j*.23,2,.76],.037);batch(p)
}
function* createStages(){
 night=is(2,6,9);canopy=null;wallAtlas=null;seed=1729+map;waterfront=is(2,4,5,6,8,9,10,12,13,14);coast=is(2,5,13);bank=map===5?17:map===13?9:10;
 rwidth=[2.15,5.65,4.4,3.29,3.88,4.56,4.73,3.51,3.8,2.38,4,3.61,4.22,3.56,4.32][map];
 solid=[];boats=[];animals=[];stops=[];flags=[];lightWorld();waterStart();yield;ground();yield;if(waterfront)waterStrip(-270,990,0,0,0);
 // One district per route. The shared gallery covers both boundaries.
 for(let start of [0]){
 let previous=world;world=group(scene);seed=752+map;district(start);yield;
 let keep=world.children.filter(o=>o.position.z<220&&o.position.z>-940);world.clear();world.add(...keep);batch(world,52);world=previous
 }
 yield;rotors=[];ducks=[];if(!map)valley();if(is(3,7,8,9,10,11,13))wires();
 if(!map||is(3,7,10,14)){grass();yield;sunflowers();yield;}
 if(map&&map!==9)for(let s=3;s<655;s+=6){
 let w=width(s);
 if(is(1,2,4,5,6,14))box(world,ivory,road(s),H(road(s),s)+.03,-s,.104,.033,2.42).rotation.y=-atan2(road(s+1)-road(s-1),2);
 if(s%18===3&&!(map===10&&s>150&&s<570)){
 let x=road(s)-w-.68,y=H(x,s);
 cyl(world,iron,x,y+2.6,-s,.075,5.4);cyl(world,iron,x,y+.36,-s,.186,.75,.72);oval(world,'!#fff4ac',x,y+5.58,-s,.24,.364,.24);cyl(world,iron,x,y+6.01,-s,.39,.4,.08,8)}
 }
 if(!map){for(let i=0;i<203;i++){let s=rnd()*1110-195;tree(road(s)+(i%2?1:-1)*(18+rnd()*68),s,.78+rnd()*1.12)}for(let i=0;i<37;i++){let s=rnd()*980-140;house(road(s)+(i%2?1:-1)*(27+rnd()*30),s,7,6,3.5)}}
 if(is(0,7,11,14))for(let i=0;i<124;i++){let s=rnd()*1130-200,x=(i%2&&!coast?1:-1)*(72+rnd()*81);if((coast||map===6)&&x>0)continue;
 let h=is(7,11,14)?22+rnd()*44:10+rnd()*23;oval(world,pick(["#407e67","#528363","#77a55c","#438274"]),x,-7,-s,26+rnd()*22,h*.71,36,13)}
 if(!map){for(let i=0;i<2250;i++){
 let s=-180+rnd()*1100,x=road(s)+(rnd()-.5)*width(s)*1.96;if(inLink(s))continue;rock(world,pick(['#ecbf76','#be7e4e','#f3cc8a']),x,H(x,s)+.016,-s,.023+rnd()*.091,.014,.079+rnd()*.1)
 }}
 yield;streets();yield;avenue();cityVerge();yield;aarti();if(map===9)riverLights();life();roadWear();if(map===9)ghatSteps();yield;batch(world,46);yield;motes();streetLife();atmosphere();reservePark();adventure();yield;gallery()
}
function motes(){
 let count=310,arr=new Float32Array(3*count);for(let i=0;i<arr.length;i++)arr[i]=rnd()*46-23;
 let g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(arr,3));particles=new T.Points(g,unique(new T.PointsMaterial({color:map===3?0xff91a7:0xffe89f,transparent:true,opacity:.78,size:map===3?.091:.051})));scene.add(particles);
 flocks=[];for(let j=0;j<11;j++){let g=group(scene),w=[];for(let s of [-1,1]){let wing=group(g);oval(wing,black,s*.19,0,0,.236,.019,.082,7);w.push(wing)}flocks.push([g,w])}
}




