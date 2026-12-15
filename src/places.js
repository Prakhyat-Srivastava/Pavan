const sand='#de955d',stone='#d8b079',cream='#ffdb99',jade='#298577',terra='#be5438',windowInk='#293f4a';
let signs,stops,animals,boats,solid,flags,flocks;
function building(x,s,w,d,dy=0,collision=true){
 let p=group(world,x,H(x,s)+dy,-s);
 if(collision)solid.push([x,-s,w/2+.37,d/2+.37]);return p
}
function panel(p,text,x,y,z,w,h,base='#185557',fg='#fff1bc',rot=0){
 let tex=paint(512,144,(a,W,L)=>{a.fillStyle=base;a.fillRect(0,0,W,L);a.strokeStyle=fg;a.lineWidth=5;a.strokeRect(8,8,W-16,L-16);a.fillStyle=fg;a.font='bold 68px "Nirmala UI", Arial';a.textBaseline='middle';a.textAlign='center';a.fillText(text,W/2,L/2,463)});
 let o=plane(p,unique(new T.MeshBasicMaterial({map:tex,side:T.DoubleSide})),x,y,z,w,h);o.rotation.y=rot;o.castShadow=false
}
function dome(p,x,y,z,r,c=ivory){
 cyl(p,c,x,y+.12*r,z,r,.28*r,1,16);oval(p,c,x,y+r*.44,z,r*1.02,.81*r,r*1.02,16);
 cyl(p,c,x,y+r*1.23,z,r*.57,.62*r,.03,16);cyl(p,gold,x,y+r*1.68,z,.08*r,.66*r);oval(p,gold,x,y+r*1.79,z,r*.147)
}
function chhatri(p,x,y,z,r,c=stone){
 cyl(p,c,x,y,z,r,.2*r,1,8);for(let i=0;i<6;i++)cyl(p,c,x+.68*r*cos(i*pi/3),y+.62*r,z+.68*r*sin(i*pi/3),.08*r,1.25*r);
 cyl(p,c,x,y+r*1.22,z,1.22*r,.21*r,1,8);dome(p,x,y+r*1.3,z,r*.79,c)
}
function arch(p,x,y,z,r,c,t=.19,d=.3){
 for(let i=0;i<18;i++){let a=(i+.5)*pi/18;box(p,c,x+cos(a)*r,y+sin(a)*r,z,t,r*.183,d).rotation.z=a}
}
function archWindow(p,x,y,z,r,c=cream){
 box(p,windowInk,x,y,z,r*1.65,r*1.96,.085);cyl(p,windowInk,x,y+r*.97,z,r*.83,.084,1,10).rotation.x=pi/2;
 for(let s of [-1,1])box(p,c,x+s*r,y,z+.04,r*.25,2.06*r,.2);
 ring(p,c,x,y+r,z+.074,r,.145*r,pi,12);box(p,c,x,y-r,z,r*2.38,r*.21,.38)
}
function gate(s,kind){
 let x=road(s),p=group(world,x,H(x,s),-s),c=kind===1?'#d99663':kind===4?'#e3c092':'#f0b66d';
 p.rotation.y=-atan2(road(s+1)-road(s-1),2);
 let r=kind===4?4.15:3.88,y=kind===1?6.65:5.3;
 for(let side of [-1,1]){
 let a=side*(r+1.95);solid.push([x+a,-s,2.23,2.36]);
 box(p,c,a,(y+r)/2,0,3.9,y+r,3.9);
 for(let h of [.4,1.1,y-.25,y+.18,y+r])box(p,h===1.1?c:cream,a,h,0,4.31,.28,4.28);
 for(let j of [-1,1])box(p,stone,a+j*1.27,y*.5,2,.39,y,.31);
 archWindow(p,a,3.48,2.04,.74,cream);
 }
 for(let i=-18;i<=18;i++){let a=i*r/18,h=y+sqrt(max(0,r*r-a*a));box(p,c,a,(h+y+r+.31)/2,0,r/17,y+r+.31-h,3.89)}
 for(let i of [-1,1])arch(p,0,y,i*2,r,c,.5,.4);
 for(let i=0;i<3;i++)box(p,i===1?cream:c,0,y+r+.21+i*.29,0,16.6-i*.46,.31,4.74);
 if(kind===1){box(p,c,0,12.37,0,12.5,2.1,4.2);box(p,stone,0,13.55,0,13.1,.35,4.77);box(p,c,0,14,0,9.44,.61,4.14);cyl(p,stone,0,14.45,0,1.64,.44,1.29);panel(p,'I N D I A',0,12.45,2.17,3.3,.87,'#c27a45','#ffde91')}
 else{
 for(let i=-6;i<=6;i++){archWindow(p,i*1.18,y+r+1.68,2.04,.39);box(p,c,i*1.18,y+r+1.62,0,1.18,1.45,3.94)}
 box(p,cream,0,y+r+2.61,0,16.55,.29,4.41);
 if(kind===4)for(let a of [-6.59,6.59])for(let z of [-2.76,2.76]){
 cyl(p,c,a,9.5,z,1.06,19,.69,12);
 for(let j of [5,10,13.3,16.5,19]){cyl(p,cream,a,j,z,1.23,.52,1.1);cyl(p,c,a,j+.48,z,1.24,.36)}
 chhatri(p,a,19.75,z,1.12,cream)}
 else{arch(p,0,y+.5,2.39,r+.6,cream,.28,.31);
 for(let j=0;j<17;j++){let a=j*pi/16;oval(p,cream,cos(a)*5.25,y+.5+sin(a)*5.25,2.37,.26,.48,.21).rotation.z=a-pi/2}
 for(let x of [-7.45,7.45])chhatri(p,x,12.02,0,.88);chhatri(p,0,12.19,0,1.49,ivory)}
 }
}
function house(x,s,type=map,w=7,h=7,rot=pi/2){
 let p=building(x,s,6,w,-.12),c=type===11?'#e47a59':type===9?pick([terra,sand,'#edb960']):type===7?stone:pick(['#fcd799','#ffbf88','#98c4be','#fcdeaa','#ed9677']);
 p.rotation.y=rot;let floors=max(1,Math.round(h/3));
 box(p,c,0,h*.5,0,w,h,5.7);box(p,wood,0,.5,0,w+.05,1,5.8);
 let styles={2:[3,3,4,8],4:[2,1,2],5:[3,4],6:[5,2,5],7:[6,7],8:[7,6],9:[1,1,7,2],11:[0,0,7],13:[4,4,3],14:[8,8,3]};
 shop(p,w,h,pick(styles[type]||[2,4]));
 box(p,cream,0,h,0,w+.18,.19,6.15);
 if([3,7,8,13].includes(type)){for(let side of [-1,1])box(p,terra,0,h+.53,side*1.49,w+.88,.26,3.61).rotation.x=side*.345}
 if(type===2){for(let k of [-1,1])cyl(p,cream,k*w*.48,h*.5,2.67,.38,h+.6);box(p,c,0,h+.51,0,w*.5,1.1,4);for(let k=0;k<3;k++)box(p,ivory,0,h+.28+k*.3,2.08,w*.52,.08,.12)}
 if(type===14)for(let k=-2;k<=2;k++)box(p,ivory,k*w*.22,h/2,3.23,.21,h+.92,1);
 if([9,11].includes(type))chhatri(p,0,h+.14,0,.93,cream)
}
function palace(x,s){
 let p=building(x,s,6,24);p.rotation.y=1.04;
 for(let i=-5;i<=5;i++){
 let h=5-floor(abs(i)*.5);let a=i*2.12,z=1.1*cos(i*1.51);
 box(p,'#e57959',a,h*1.34,z,2.16,h*2.68,4);
 for(let j=0;j<h;j++){
 let y=1.14+2.68*j;archWindow(p,a,y,z+2.02,.611);
 for(let m of [-1,0,1])box(p,cream,a+.286*m,y,z+2.11,.045,1.37,.07);
 for(let m of [-1,0,1])box(p,cream,a,y+.31*m,z+2.1,1.09,.048,.07);
 box(p,cream,a,y+1.31,z+1.95,2.29,.17,.87);
 for(let side of [-1,1])cyl(p,cream,a+.93*side,y,z+2,.061,2.63)
 }chhatri(p,a,h*2.68,z+1,.76,'#ffc184')}
}
function fort(x,s){
 let p=building(x,s,9,35);p.rotation.y=1.15;
 let c=map===7?'#96735c':'#b54e36';
 box(p,c,0,3,0,33,6,5);
 for(let i=-16;i<=16;i++)box(p,c,i,6.23,0,.74,.71,5.1);
 for(let j of [-15,-5,5,15]){cyl(p,c,j,3.45,1,2.53,7,1,12);cyl(p,cream,j,6.81,1,2.72,.33);chhatri(p,j,7.21,1,1.64)}
 box(p,sand,0,7.36,0,9,4.7,5.6);archWindow(p,0,2.55,2.87,2.19);
 for(let i=-2;i<=2;i++)archWindow(p,i*1.72,7.62,2.84,.6);
 if(map===7)box(p,terra,0,9.94,0,10,.41,6.7);else dome(p,0,9.65,0,2.1)
}
function temple(x,s,dravidian){
 let p=building(x,s,7,7);p.rotation.y=.73;
 if(dravidian){
 for(let j=0;j<9;j++){let w=10-.81*j,y=1.09+1.75*j,c=['#ce6050','#549b97','#e8a546','#8b76ac'][j%4];
 box(p,c,0,y,0,w,1.79,w*.55);box(p,gold,0,y+.85,0,w+.66,.19,w*.55+.51);
 for(let i=-floor(w/2);i<=floor(w/2);i++){cyl(p,pick([gold,jade,pink,ivory,skyblue]),i,y,w*.28,.39,1.28,.48,8);oval(p,cream,i,y+.64,w*.28,.225)}
 }for(let i=-2;i<=2;i++)dome(p,i*.77,16,0,.41,gold)
 }else{box(p,sand,0,2,0,5,4,5);for(let i=0;i<11;i++)cyl(p,i%2?'#ff902e':'#ce5b26',0,4+i*.72,0,2.8-i*.21,.8,.95,10);
 dome(p,0,11.78,0,.52,gold);cyl(p,wood,0,13.42,0,.054,2);box(p,red,.7,14,0,1.4,.66,.04)}
}
function bridge(s){
 let p=group(world,12,0,-s);
 for(let z of [-4,4]){
 box(p,iron,45,6,z,99,.69,.53);
 for(let j=0;j<18;j++){let x=j*5,y=8+8*abs(sin(j*pi/9)),b=8+8*abs(sin((j+1)*pi/9));
 rod(p,iron,[x,y,z],[x+5,b,z],.33);rod(p,iron,[x,6,z],[x,y,z],.24);rod(p,iron,[x,j%2?6:y,z],[x+5,j%2?b:6,z],.21)}
 }box(p,iron,45,5.6,0,99,.6,8);for(let x of [1,21,66])box(p,'#b7a185',x,2,0,2,7,8)
}
function nets(s){
 let p=group(world,road(s)+9,0,-s);
 for(let k of [-1,1]){rod(p,wood,[-2,0,k*1.65],[1,4.4,0],.153);
 rod(p,wood,[-4,.4,0],[8,6.7,k*3.8],.11);rod(p,iron,[8,6.7,k*3.8],[9,-.65,k*3.5],.028);rod(p,iron,[1,8,0],[8,6.7,k*3.8],.038)}
 rod(p,wood,[1,0,0],[1,8,0],.102);for(let j=0;j<10;j++)rod(p,dark,[8,j*.56,-3.51],[8,j*.56,3.51],.018);
 for(let i=-4;i<=4;i++)rod(p,dark,[8,0,i*.84],[8,6.52,i*.84],.023)
}
function taxi(x,s,moving=false){
 let p=moving?group(scene):building(x,s,1.93,4.28);let paintColor=map===6?gold:pick([ivory,jade,red,'#6690a7']);smoothBox(p,paintColor,0,.73,0,1.86,.77,4.27,.32);oval(p,paintColor,0,1.05,0,1.02,.37,2.23);smoothBox(p,windowInk,0,1.42,0,1.72,.73,2.34,.32);oval(p,paintColor,0,1.84,0,.96,.2,1.47);box(p,gold,0,2.1,0,.6,.2,.28);
 for(let t of [-1,1]){box(p,skyblue,.94*t,.74,0,.07,.13,4.14);box(p,gold,t*.86,1.46,0,.054,.8,.09);for(let z of [-1.34,1.34])cyl(p,black,t*.87,.47,z,.38,.27).rotation.z=pi/2;oval(p,'!#ff5435',t*.66,.8,2.11,.166,.16,.063);oval(p,'!#fffed3',t*.66,.8,-2.11,.166,.16,.063)}return p
}
function entryBoard(s,side=1){
 let x=road(s)+side*(width(s)+1.39),p=building(x,s,1.97,.2);p.rotation.y=side*-.28;
 for(let i of [-1,1])cyl(p,iron,i*.98,1.29,-.071,.045,2.58);
 panel(p,data()[2],0,2.34,0,2.85,.75);panel(p,data()[0]+'  ↑',0,1.61,0,2.85,.74)
}
