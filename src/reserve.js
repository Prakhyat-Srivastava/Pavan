let reserve=[];
function reservePark(){
 reserve=[];
 if(!is(0,1,3,7,10,11,12,14))return;
 const mats=['safari','langur','salforest'].map((id,i)=>map!==10&&i!==1?null:unique(new T.MeshBasicMaterial({map:art(id),alphaTest:[.76,.5,.44][i],side:T.DoubleSide})));
 let bed=group(scene);
 function animal(i,s,d,w,lift=0){
 if(i<9)w*=[.71,.74,.76,.71,.83,.87,.88,.89,.85][i];let u=road(s)-width(s)-d,y=H(u,s)+lift+.025;
 let g=new T.PlaneGeometry(1,1),uv=g.attributes.uv,n=i<9?3:2,k=i<9?i:i-9,row=floor(k/n);
 let l=k%n*1254/n+4,r=l+1254/n-8,t=(n===3?[0,419,818]:[0,626])[row],b=[399,395,394,735,802,800,1242,1236,1232,612,603,1225,1237][i]+3;
 if(i===1)l=428;
 for(let j=0;j<4;j++)uv.setXY(j,(l+(r-l)*uv.getX(j))/1254,1-(b-(b-t)*uv.getY(j))/1254);
 let h=w*(b-t)/(r-l)*(i===3?.72:1),p=shape(scene,g,mats[i<9?0:1],u,y+h/2,-s,w,h,1);p.castShadow=false;
 let shade=plane(scene,pawShadow,u,y,-s,w*1.27,w*.48);shade.rotation.x=-pi/2;shade.castShadow=false;
 reserve.push({p,shade,s,u})
 }
 function monkey(s){
 let u=road(s)-width(s)-.69,y=H(u,s),p=group(scene,u,y,-s),head=group(p,0,.65,.06),tail=group(p,0,.16,-.1);
 let fur='#b49672',face='#453735';
 oval(p,fur,0,.34,0,.155,.266,.177);oval(p,'#dfc899',0,.35,.096,.125,.218,.107);
 oval(head,'#d8c4a1',0,0,0,.153,.151,.141);oval(head,face,0,-.015,.073,.132,.123,.106);
 oval(head,'#69504a',0,-.06,.153,.076,.054,.056);
 for(let a of [-1,1]){
 oval(head,face,a*.14,0,.017,.044,.055,.03);
 oval(head,black,a*.052,.011,.17,.024);oval(head,ivory,a*.055,.019,.19,.008);
 oval(p,fur,a*.13,.144,.04,.085,.15,.126);oval(p,face,a*.15,.036,.152,.06,.039,.104);
 pipe(p,fur,[[a*.12,.49,0],[a*.186,.324,.14],[a*.086,.26,.24]],.047);
 oval(p,face,a*.08,.26,.24,.05)
 }
 pipe(tail,fur,[[0,0,0],[.24,-.126,-.23],[.54,-.106,-.42],[.72,.14,-.47],[.61,.35,-.47],[.49,.28,-.45]],.026);
 reserve.push({p,head,tail,u,s})
 }
 if(map===10){
 for(let s=169;s<555;s+=16){
 let u=road(s)-width(s)-14;
 let shrub=plane(scene,mats[2],u,4.7,-s,33,12.8);shrub.rotation.y=pi/2-atan2(road(s+8)-road(s-8),16);shrub.castShadow=false;
 for(let j=0;j<16;j++)rock(bed,pick(['#49643c','#769737','#b0b052','#79704b']),u+3+rnd()*3,.04,-s+rnd()*15-7,.44+rnd()*1.2,.28+rnd()*.6,.69+rnd())
 }
 for(let [i,s,d,w] of [[6,185,4.5,2.4],[7,189,6,1.88],[7,193,3.7,1.68],[0,215,3.5,3.54],[8,239,4.7,3.1],[5,259,3.5,1.94],[5,262,4,1.33],[3,283,3.85,4.4],[1,314,4.1,3.62],[2,346,3.58,3],[4,378,4.1,2.58],[6,403,5,2.48],[7,406,4,1.8],[8,432,4.2,3.06],[3,456,4.12,4.15],[1,491,4,3.65],[7,517,3.64,2.12],[6,521,5,2.36]]) {
 let u=road(s)-width(s)-d;
 if(i===3){oval(bed,'#4e9995',u-1,-.01,-s,2.93,.11,6.7,24);for(let a=0;a<14;a++)rock(bed,'#998568',u-1+cos(a*.45)*2.8,.07,-s+6.45*sin(a*.45),.37,.22,.49)}
 if(i===0||i===2||i===1)rock(bed,'#a58864',u,.04,-s,1.77,.37,1.68);
 animal(i,s,d,w,i===3?.065:[0,1,2].includes(i)?.35:0);
 }
 }
 let spots=map===10?[170,225,268,299,333,361,388,417,468,534]:map===0?[72,486]:[115,304,528];
 for(let [k,s] of spots.entries()){
 monkey(s);
 animal(9+k%4,s+2,1.12,1.28);
 if(k%2===0)animal(10,s+3.36,1.38,1.06);
 }
 batch(bed,44)
}
function parkTick(){
 for(let {p,shade,u,s,head,tail} of reserve){
 p.visible=abs(s+z)<72;if(shade)shade.visible=p.visible;if(!p.visible)continue;
 p.rotation.y=atan2(cam.position.x-u,cam.position.z+s);
 if(head){let alert=unit(18,4,abs(s+z));head.rotation.y=(1-alert)*.71*sin(time*1.6+s);head.rotation.x=-.24*alert+.08*sin(time*3+s);tail.rotation.y=.32*sin(time*2+s)}
 }
}
