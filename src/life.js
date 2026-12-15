// Street scenes and lightweight animated residents
let people,traffic,ribbons,routeLights;
function autoRickshaw(x,s,moving=false){
 const p=moving?group(scene):building(x,s,1.45,2.82);
 const c=is(2,7)?'#242d34':is(5,6,4,13)?'#f3ac20':'#267052';
 smoothBox(p,c,0,.655,0,1.43,.72,2.29,.26);box(p,'#eea51e',0,1,0,1.46,.21,2.35);
 smoothBox(p,black,0,1.405,.87,1.39,.8,.49,.16);box(p,'#e1a428',0,1.86,0,1.58,.16,2.59);oval(p,'#ffc02a',0,1.91,0,.81,.21,1.29,12);
 smoothBox(p,'#303b46',0,1.42,-1,1.3,.76,.13,.058);box(p,iron,0,1.52,1.14,.92,.36,.024);
 for(let side of [-1,1]){
 rod(p,black,[side*.66,.71,-1.18],[side*.67,1.86,-.9],.039);rod(p,black,[side*.66,.7,.26],[side*.66,1.91,.18],.035);
 cyl(p,black,side*.69,.33,.68,.306,.157,1,12).rotation.z=pi/2;box(p,'!#ff7042',side*.54,.65,1.16,.16,.22,.05)
 }
 cyl(p,black,0,.34,-1.12,.335,.194,1,12).rotation.z=pi/2;box(p,'#ffdb58',0,.635,1.159,.56,.191,.045);oval(p,skin,0,1.52,-.32,.143,.183,.15);oval(p,hair,0,1.64,-.32,.151,.12,.155);oval(p,ivory,0,1.18,-.32,.229,.32,.192);oval(p,"!#fff1bc",0,.76,-1.19,.17,.14,.072);for(let k of [-1,1]){oval(p,iron,k*.82,1.44,-.78,.07,.11,.055);rod(p,chrome,[k*.61,1.35,-.71],[k*.82,1.44,-.78],.025)}return p
}
function resident(x,s,dir,walk){
 let main=walk?scene:world,p=group(main,x,H(x,s),-s),dress=pick(['#bf3524','#267575','#008392','#f3a822','#a44c77','#65b4ae','#fff1c6']),dhoti=rnd()>.54;
 p.rotation.y=dir;let size=.86+rnd()*.24;p.scale.setScalar(size);
 let g=group(p);
 cyl(g,dress,0,1.056,0,.191,.57,.88,8);
 oval(g,'#975335',0,1.512,0,.136,.19,.14,9);oval(g,hair,0,1.614,-.029,.152,.127,.146,9);
 for(let k of [-1,1]){oval(g,hair,k*.052,1.52,.129,.014,.018,.012,6);oval(g,"#995237",k*.128,1.49,0,.026,.039,.031,6)}oval(g,"#bd714d",0,1.478,.137,.021,.029,.018,6);oval(g,"#632e27",0,1.438,.12,.028,.006,.011,6);if(dhoti){cyl(g,dress,0,.56,0,.296,.96,.5,8);oval(g,hair,0,1.55,-.166,.095);rod(g,gold,[-.154,1.324,.08],[.15,.797,.105],.046)}
 else if(rnd()<.35){oval(g,terra,0,1.642,-.02,.18,.14,.18,9)}
 let legs=[];
 for(let j of [-1,1]){
 let l=group(p,j*.095,.84,0);legs.push(l);rod(l,dhoti?copper:iron,[0,0,0],[0,-.773,0],.089,.72);
 oval(l,wood,0,-.785,.055,.073,.061,.117,7);
 rod(g,dress,[j*.16,1.27,0],[j*.234,1,.024],.073,.79);rod(g,'#9f5430',[j*.234,1,.024],[j*.209,.813,.175],.055,.81)
 }
 if(walk){batch(g);people.push({p,legs,s,x,dir,dhoti})}
}
function market(x,s){
 let p=building(x,s,1.73,3.89);p.rotation.y=pi/2;
 box(p,wood,0,.56,0,3.9,1.08,1.45);
 for(let i=-1;i<=1;i++){box(p,'#d08a4c',i*1.21,1.12,0,1.18,.23,1.36);
 for(let j=0;j<8;j++)rock(p,[gold,'#a7c333','#cb3921'][i+1],i*1.24+rnd()*.79-.37,1.31+rnd()*.16,rnd()-.5,.156)}
 for(let a of [-1,1])cyl(p,wood,a*1.82,1.7,0,.052,2.39);
 for(let j=-3;j<=3;j++)box(p,j%2?ivory:pick([jade,red,gold]),j*.585,2.83,0,.59,.08,2.35).rotation.x=.16;
}
function festoon(s){
 let p=group(world,road(s),H(road(s),s),-s),w=width(s)+1.7;
 for(let side of [-1,1])cyl(p,wood,side*w,2.92,0,.05,5.84);
 for(let i=0;i<18;i++){
 let a=i/18,b=(i+1)/18,u=(2*a-1)*w,v=(2*b-1)*w,h=5.71-sin(pi*a);
 rod(p,iron,[u,h,0],[v,5.71-sin(pi*b),0],.017,1,4);
 let flag=cyl(p,pick([jade,pink,gold,terra,cream]),u,h-.21,0,.012,.42,19,4);flag.userData.wind=softWind
 }}
function life(){
 people=[];traffic=[];if(!map){for(let s of [48,127,207,375,535])resident(road(s)+width(s)+.25,s,-.5,true)}
 if(!map)return;
 for(let s=5;s<646;s+=21){
 let t=mod(s,loop),w=width(s),r=road(s),a=roundMod(s,5);
 if(is(1,5,14)&&a===2&&t>88)autoRickshaw(r-w-.68,s);
 if(is(4,9,11,8,12,13)&&t<160&&t>74){
 if(a%2===0&&abs(t-44)>8)festoon(s+3);
 if(!is(9,11)&&abs(t-108)>10)market(r-w-1.22,s+3);
 for(let j=0;j<3;j++)resident(r-w+.38+rnd()*.4,s+j+2,-1.19,false)
 }
 if(map===7&&t>132&&t<510||map===10&&t>156&&t<569)continue;
 if(t<9||abs(t-25)<3)continue;let side=a%2?1:-1;
 resident(r+side*(w+.31),s+1.41,side<0?.26:pi+.1,s>0&&s<720&&a%3===0);
 if(is(2,5,6,8,9,12,13,14)){resident(r+w+1.51,s+.44,-.8,false)}
 }
}
function lifeTick(){for(let o of routeLights)o.visible=!save.low;
 for(let a of people){let {p,legs,s,x,dir}=a;if(a.talk>time){legs.forEach(o=>o.rotation.x=0);continue}
 p.visible=abs(p.position.z-z)<71;if(!p.visible)continue;
 let t=time*.34+s,step=sin(t)*4,ds=s+step;
 p.position.set(road(ds)+x-road(s),H(x,ds)+.019*sin(t*16),-ds);p.rotation.y=cos(t)>0?pi:0;
 legs[0].rotation.x=sin(t*8)*.44;legs[1].rotation.x=-legs[0].rotation.x
 }
}
function roundMod(s,n){return mod(Math.round(s/21),n)}
// A soft lit fog volume in each local cumulus, with a painted sky beyond it.
function cumulus(){
 routeLights=[];const g=geo('cloudbox',()=>new T.BoxGeometry(2,2,2));
 const m=unique(new T.ShaderMaterial({transparent:true,side:T.BackSide,depthWrite:false,uniforms:{now:tick},vertexShader:`
 varying vec3 eye,point;
 void main(){point=position;eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 eye,point;uniform float now;
 float hash(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 vec2 k=vec2(0.,1.);
 return mix(mix(mix(hash(i),hash(i+k.yxx),f.x),mix(hash(i+k.xyx),hash(i+k.yyx),f.x),f.y),mix(mix(hash(i+k.xxy),hash(i+k.yxy),f.x),mix(hash(i+k.xyy),hash(i+1.),f.x),f.y),f.z);}
 void main(){vec3 d=normalize(point-eye),i=1./d,a=(-1.-eye)*i,b=(1.-eye)*i,c=min(a,b);
 float start=max(c.x,max(c.y,c.z)),end=length(point-eye),stepLen=(end-start)/10.;
 float sum=0.;vec3 rgb=vec3(0.);for(int j=0;j<10;j++){
 vec3 p=eye+d*(start+(float(j)+.5)*stepLen);vec3 q=p*vec3(3.,1.6,2.)+vec3(now*.012,0.,0.);
 float n=noise(q)+.36*noise(q*2.75)+.11*noise(q*6.);
 float density=clamp((.81-length(p*vec3(1.,1.18,1.))+.59*(n-.71))*8.,0.,1.);
 float light=smoothstep(-.5,.29,p.y-p.x*.24+.15*n);
 float alpha=density*(1.-sum)*.52;rgb+=mix(vec3(.89,.68,.63),vec3(1.,.966,.806),light)*alpha;sum+=alpha;
 }gl_FragColor=vec4(rgb/max(.001,sum),sum*.94);}`}));
 for(let j=0;j<11;j++){let a=j*TAU/11+.3;let cloud=shape(sky,g,m,177*sin(a),27+sin(15*j)*16,177*cos(a),34,10+cos(j)*4,22);cloud.rotation.y=a;cloud.castShadow=false;routeLights.push(cloud)}
}

