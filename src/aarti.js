let rites=[],aartiLight,stars=[],nextChime=0,beat=0,boomBuffer;
function aarti(){
 rites=[];stars=[];nextChime=0;beat=0;
 if(map!==9)return;
 const halo=paint(96,96,a=>{let g=a.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,'#fff68b');g.addColorStop(.14,'#ffa71dcb');g.addColorStop(.5,'#fc58193c');g.addColorStop(1,'#fc340000');a.fillStyle=g;a.fillRect(0,0,96,96)});
 const glow=unique(new T.SpriteMaterial({map:halo,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));
 function litHalo(p,x,y,z,r){let l=new T.Sprite(glow);l.position.set(x,y,z);l.scale.setScalar(r);p.add(l);return l}
 aartiLight=new T.PointLight(0xffa024,52,19,1.45);aartiLight.position.set(3,3.3,-180);scene.add(aartiLight);
 for(let j=-2;j<=2;j++){
 let s=180+j*4.1,x=road(s)+6.25;
 let deck=group(world,x,-.48,-s);
 box(deck,wood,0,.28,0,2.48,.59,3.39);box(deck,'#cf411b',0,.61,0,2.57,.12,3.42);
 for(let k of [-1,1]){
 box(deck,gold,k*1.1,.68,0,.055,.02,3.38);cyl(deck,brass,.87,1.04,k*1.43,.055,.84);
 cyl(deck,gold,.87,1.47,k*1.43,.094,.16,2);
 oval(deck,'!#ffcb37',.87,1.71,k*1.43,.059,.161,.059);
 litHalo(scene,x+.87,1.2,-s+k*1.43,.84)}
 let body=group(scene,x,.21,-s);body.rotation.y=1.31;
 let robes=group(body);
 for(let k of [-1,1]){
 oval(robes,skin,k*.119,.052,.063,.083,.061,.152);
 cyl(robes,ivory,k*.107,.472,0,.133,.76,1.18,14);
 cyl(robes,gold,k*.107,.133,0,.135,.034,1,14);
 for(let q=0;q<7;q++)rod(robes,cream,[k*.12+.126*sin(q*.88),.16,.125*cos(q*.88)],[k*.105,.81,.081],.013)}
 cyl(robes,'#ed8624',0,1.131,0,.215,.647,1.08,16);
 cyl(robes,red,0,.891,0,.231,.106);
 oval(robes,skin,0,1.59,.025,.15,.195,.158,16);
 oval(robes,hair,0,1.68,-.011,.154,.125,.164);
 oval(robes,hair,0,1.8,-.08,.084);
 for(let k of [-1,1]){
 oval(robes,hair,k*.066,1.6,.169,.022,.014,.008);
 oval(robes,skin,k*.146,1.57,.015,.029,.04,.033);
 rod(robes,'#ad2015',[k*.177,1.44,-.158],[k*.137,.721,-.232],.057);
 rod(robes,gold,[k*.18,1.44,-.21],[k*.14,.724,-.281],.016)}
 oval(robes,red,0,1.659,.176,.009,.037,.009);joinPart(robes);
 let lamp=group(body),flame=group(lamp),arms=[];
 for(let a of [-1,1]){
 let upper=group(body),lower=group(body);
 rod(upper,'#f69426',[0,0,0],[0,1,0],.085,.84);
 rod(lower,skin,[0,0,0],[0,1,0],.073,.72);
 oval(lower,skin,0,1,0,.062,.138,.062);
 arms.push({a,upper,lower})}
 cyl(flame,brass,0,.36,0,.034,.81);
 for(let m=0;m<5;m++){
 let y=.12+m*.14,r=.266-m*.044;
 cyl(flame,brass,0,y,0,r*.61,.083,1.65,16);
 for(let j=0;j<10-m;j++){
 let a=TAU*j/(10-m);oval(flame,'!#ff8c0b',r*cos(a),y+.113,r*sin(a),.041,.113,.041,7);
 oval(flame,'!#fff6a1',r*1.07*cos(a),y+.096,r*1.07*sin(a),.031,.072,.034,7)
 }}
 joinPart(flame);let aura=litHalo(lamp,0,.51,0,1.85);
 rites.push({body,lamp,arms,j,aura});
 for(let k=0;k<4;k++){
 let z=s-1.55+k*.79;
 resident(road(z)+4.11,z,pi/2,false);
 if(k===1)resident(road(z)+4.64,z+.11,pi/2,false)
 }
 }
 for(let i=0;i<95;i++){
 let s=154+rnd()*53,u=road(s)+10+rnd()*13;
 oval(world,wood,u,-.819,-s,.15,.059,.15);oval(world,'!#ffbf2e',u,-.722,-s,.052,.11,.052);
 if(i%2===0)litHalo(scene,u,-.726,-s,.73)
 }
 for(let j=0;j<4;j++){
 let n=340,pos=new Float32Array(3*n),col=new Float32Array(3*n),g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));
 let m=unique(new T.PointsMaterial({transparent:true,vertexColors:true,depthWrite:false,blending:T.AdditiveBlending,size:.39}));
 let points=new T.Points(g,m);points.frustumCulled=false;scene.add(points);
 stars.push({points,pos,col,j,last:-1})
 }
}
function boom(gain){
 if(!context||!save.sound)return;
 if(!boomBuffer){
 boomBuffer=context.createBuffer(1,context.sampleRate*1.8,context.sampleRate);
 let a=boomBuffer.getChannelData(0);
 for(let i=0;i<a.length;i++){let t=i/context.sampleRate;a[i]=(Math.random()*2-1)*(Math.exp(-t*5)+.19*Math.exp(-t*2)*Math.pow(Math.sin(t*57),18))}}
 let src=context.createBufferSource(),f=context.createBiquadFilter(),g=context.createGain();
 src.buffer=boomBuffer;f.type='lowpass';f.frequency.value=480;g.gain.value=gain;src.connect(f).connect(g).connect(context.destination);src.start(context.currentTime+.22);
 tone(123,.76,gain*.31,.22,37,'triangle')
}
function festival(){
 if(map!==9)return;
 let near=unit(57,11,abs(180+z));
 aartiLight.visible=near>0;
 if(near&&!speaking&&!conversation.length&&time>nextChime){
 let v=near*(playingRequested?.54:1);
 if(beat%5===0)sample('temple',.31*v,.48,.85+Math.random()*.17);
 for(let [hz,level] of [[1080,.065],[1613,.031],[2152,.024],[2763,.017],[3840,.014]])tone(hz*(beat%2?1:1.12),.87,v*level,0);
 tone(148,.29,v*.053,.02,78,'triangle');tone(228,.16,v*.025,.24,127);
 beat++;nextChime=time+.52
 }
 for(let {body,lamp,arms,j,aura} of rites){
 body.visible=abs(z+180)<74;if(!body.visible)continue;
 let a=time*1.69+j*.068;
 lamp.position.set(.32*cos(a),1.35+.43*sin(a),.51+.067*cos(a));
 aura.scale.setScalar(1.68+.2*sin(time*23+j));
 for(let {upper,lower,a:k} of arms){
 let shoulder=new V(k*.209,1.364,0),wrist=lamp.position.clone().add(new V(k*.048,0,0)),elbow=shoulder.clone().lerp(wrist,.51).add(new V(k*.09,-.158,-.012));
 for(let [o,start,end] of [[upper,shoulder,elbow],[lower,elbow,wrist]]){
 let v=end.clone().sub(start);o.position.copy(start);o.scale.y=v.length();o.quaternion.setFromUnitVectors(up,v.normalize())}
 }}
 for(let f of stars){
 let {j,points:p,pos,col}=f,s=201+j*104;
 p.visible=abs(z+s)<97;if(!p.visible)continue;
 let phase=time/3.78+j*.374,cycle=floor(phase),t=(phase-cycle)*3.78;
 if(cycle!==f.last){
 f.last=cycle;f.fired=false;
 p.position.set(25+9*sin(cycle*4+j),13+3*cos(cycle*2),-s+11*sin(cycle));
 let c=new T.Color(['#ff5838','#ffbd32','#54edd7','#ff62aa','#ffe092'][(cycle+j)%5]);
 for(let i=0;i<340;i++){let l=1-.17*(i%5);col.set([c.r*l,c.g*l,c.b*l],i*3)}
 p.geometry.attributes.color.needsUpdate=true
 }
 let burst=t-.71;
 if(burst>0&&!f.fired){f.fired=true;if(burst<.22)boom(.31*unit(99,19,abs(z+s)))}
 for(let i=0;i<340;i++){
 let k=floor(i/5),a=k*2.399,y=2*k/68-1,r=sqrt(1-y*y),u=max(0,burst-(i%5)*.048),d=(1-Math.exp(-u*1.7))*(7.3+sin(k)*1.5);
 pos.set(burst<0?[0,max(-14,burst*19-(i%5)*.19),0]:[r*d*cos(a),y*d-1.56*u*u,r*d*sin(a)],i*3)
 }
 p.geometry.attributes.position.needsUpdate=true;p.material.opacity=burst<0?.63:unit(2.52,.8,burst);
 }
}

function riverLights(){
 let pano=cropArt('ghatNight',[0,.015,1,.997],'#ffffff',false),flowers=cropArt('garland',[0,0,1,1]);
 for(let j=-1;j<5;j++){
 let p=plane(scene,pano,71,8.1,-161-j*66,66.5,18.1);p.rotation.y=-pi/2;p.castShadow=false}
 for(let s of [147,163,200,221]){
 let p=group(world,road(s),0,-s);
 for(let k of [-1,1])cyl(p,brass,k*3.96,2.94,0,.062,5.88);
 rod(p,wood,[-4,5.86,0],[4,5.86,0],.054);
 plane(p,flowers,0,4.98,0,8.1,1.87).castShadow=false
 }
}
function cityVerge(){
 if(!is(1,3,10,12,14))return;
 let m=cropArt('groves',[0,0,1,.48]);
 for(let side of [-1,1]){
 if(side>0&&waterfront)continue;
 for(let s=-20;s<740;s+=26){
 let a=road(s)+side*(map===10?17:21);
 let p=plane(scene,m,a,3.36,-s,26.7,8.21);
 p.rotation.y=-side*pi/2;p.castShadow=false;
 p.frustumCulled=false;p.boundingSphere=new T.Sphere(p.position,15);regions.push(p)
 }
 if(map===10)continue;
 for(let i=0;i<720;i+=3){
 let u=road(i)+side*(width(i)+.97),v=road(i+3)+side*(width(i+3)+.97),h=H(u,i);
 if(i%36>26||abs(i-44)<10)continue;
 for(let k of [.22,.58])rod(world,'#204641',[u,h+k,-i],[v,H(v,i+3)+k,-i-3],.034);
 cyl(world,'#2a5549',u,h+.31,-i,.064,.77);oval(world,brass,u,h+.719,-i,.078);
 if(i%6===0)for(let j=0;j<4;j++){
 let y=i+j*.73,x=road(y)+side*(width(y)+1.74);
 oval(world,j%2?'#528348':'#769647',x,H(x,y)+.24,-y,.65,.36,.53,7)
 }
 }
 }
}
