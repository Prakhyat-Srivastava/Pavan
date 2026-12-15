let rotors=[],ducks=[];
function season(s){return mod(s+120,720)-120}
function pool(x,s){return Math.min((x+6)**2/144+(season(s)-12)**2/169,(x-11)**2/169+(season(s)-314)**2/324)}
function art(id){let t=new T.Texture($(id));t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t}
function sunflowers(){
 for(let small of [false,true]){
 let tex=art(small?'tufts':'blooms');
 let mat=unique(new T.MeshBasicMaterial({map:tex,alphaTest:.36,side:T.DoubleSide}));
 mat.customProgramCacheKey=()=>small?"wild":"gold";mat.onBeforeCompile=sh=>{
 sh.uniforms.windTime=tick;
 sh.vertexShader='attribute vec2 cell;uniform float windTime;\n'+sh.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n vMapUv=(cell+uv*.98+.01)*vec2('+(small?'.5,.5':'.25,1.')+');').replace('#include <begin_vertex>',`#include <begin_vertex>
 vec3 center=instanceMatrix[3].xyz;
 float phase=center.z*.53+center.x*.72;
 float sway=.08*sin(phase+windTime*2.45)+.057*sin(windTime*1.3+phase*.3);
 transformed.x+=(uv.y*uv.y*sway+uv.y*.18*sin(center.z*13.));
 vec2 facing=normalize(cameraPosition.xz-center.xz+vec2(.0001));
 transformed.xz*=instanceMatrix[0].x;
 transformed.xz=vec2(facing.y,-facing.x)*transformed.x;
 transformed.y*=instanceMatrix[1].y;
 transformed+=center;transformed.y-=3.0*(1.0-smoothstep(.65,1.42,distance(cameraPosition.xz,center.xz)));`).replace('#include <project_vertex>', 'vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;')
 };
 for(let start=-192;start<935;start+=48){
 let points=[],cells=[];
 for(let i=0;i<(map?235:small?980:1610);i++){
 let s=start+rnd()*48,side=i%2?1:-1,t=season(s),d=width(s)+(small?.09:.6)+rnd()**1.66*(map?3:small?5:16),x=road(s)+side*d;if(stops.some(([a,b])=>abs(s+b)<3.2&&abs(a-x)<3.4)||inLink(s)||!small&&map===10&&s>153&&s<565)continue;
 if(waterfront&&side>0||!map&&((small?pool(x,s)<1.08&&d>2.87:pool(x,s)<1.08&&d>2.96)||!small&&(side<0&&t>2.8&&t<27||sin(s*.13+side*2)+cos(x*.37)<-1.4&&d>5)))continue;
 let h=small?.29+rnd()*.53:.95+.73*rnd()+.22*sin(x*.6+s*.58);
 if(map)h*=map===10&&small?.55:.77;else if(side<0&&t<3&&t>-2)h*=.82;
 let m=new T.Matrix4().makeScale(h*(small?1.28:.51),h,1);
 m.setPosition(x,H(x,s)+h*(small?.4:.46),-s);
 let j=floor(rnd()*4);cells.push(small?j%2:j,small?floor(j/2):0);points.push([m,.72+rnd()*.48])
 }
 if(!points.length)continue;
 let g=new T.PlaneGeometry(1,1,1,small?1:2);
 g.setAttribute('cell',new T.InstancedBufferAttribute(new Float32Array(cells),2));
 let o=new T.InstancedMesh(g,mat,points.length);
 points.forEach(([m,c],i)=>{o.setMatrixAt(i,m);o.setColorAt(i,new T.Color(c,c*(.91+.14*rnd()),c*.87))});
 scene.add(o);o.computeBoundingSphere();regions.push(o)
 }
 }
}
function mill(x,s,size){
 let p=group(world,x,H(x,s)-.4,-s);p.scale.setScalar(size);
 cyl(p,'#f3dbac',0,4,0,2.7,8,.63,16);cyl(p,'#804031',0,9.12,0,2.22,2.54,.05,16);
 for(let h of [1,5.6,7.8])cyl(p,wood,0,h,0,2.86-h*.124,.21,1,16);
 for(let i=0;i<8;i++){let q=group(p);q.rotation.y=i*pi/4;box(q,iron,0,4.5,2.11,.62,1.32,.2);box(q,ivory,0,4.5,2.23,.055,1.32,.06)}
 box(p,wood,0,1.65,2.52,1.54,3,.21);
 let wheel=group(scene,x,p.position.y+7.28*size,-s+2.47*size);wheel.scale.setScalar(size);
 for(let i=0;i<4;i++){let a=group(wheel);a.rotation.z=i*pi/2;
 box(a,wood,0,3,0,.21,6.2,.22);box(a,ivory,.56,3.68,0,.95,4.72,.07);
 box(a,wood,1.06,3.68,.04,.1,4.84,.14);
 for(let j=0;j<10;j++)box(a,wood,.54,1.36+.52*j,.08,1.27,.076,.11)}
 oval(wheel,iron,0,0,0,.45);batch(wheel);rotors.push(wheel);solid.push([x,-s,2.65*size,2.65*size])
}
function pylons(){
 let last;
 for(let s=43;s<652;s+=72){
 let x=-24+4*sin(s*K*4),y=H(x,s),p=group(world,x,y,-s);
 for(let i=0;i<8;i++){
 let r=3.4-min(i,5)*.55,b=3.4-min(i+1,5)*.55;
 for(let a of [-1,1])for(let k of [-1,1]){
 let u=[a*r,i*2.4,k*r];rod(p,iron,u,[a*b,(i+1)*2.4,k*b],.081,1,5);
 rod(p,iron,u,[-a*b,(i+1)*2.4,k*b],.047,1,4);rod(p,iron,u,[a*b,(i+1)*2.4,-k*b],.047,1,4);
 if(!i)box(p,stone,u[0],0,u[2],.82,2.4,.82)
 }}
 for(let h of [12,15,18])for(let a of [-1,1]){
 rod(p,iron,[0,h,0],[a*4,h,0],.115);rod(p,iron,[0,h+1.45,0],[a*4,h,0],.078);cyl(p,black,a*4,h-.43,0,.104,.96);
 if(last){let prev=[last[0]+a*4,last[1]+h-1,-s+72];for(let j=1;j<=14;j++){let t=j/14,u=[mix(last[0],x,t)+a*4,mix(last[1],y,t)+h-1-13*t*(1-t),-s+72*(1-t)];rod(world,iron,prev,u,.033,1,4);prev=u}}
 }last=[x,y]
 }}
function valley(){
 pylons();neem(17.6,10,1.12);neem(-17,25,.79);neem(-10,33,.69);
 for(let offset of [-720,0,720]){
 for(let [x,s,k] of [[20,39,.94],[-12,61,.8],[23,213,1.21],[-17,361,1.14],[22,549,1]])if(s+offset>-190&&s+offset<930)mill(x,s+offset,k);
 for(let [cx,s,r,l] of [[-6,12,12,13],[11,314,13,18]]){
 s+=offset;if(s < -190||s>930)continue;
 waterStrip(s-l*1.15,s+l*1.15,cx,r*1.15,l*1.15);
 for(let i=0;i<6;i++){let d=group(scene);oval(d,ivory,0,0,0,.18,.17,.31);oval(d,ivory,0,.19,-.21,.11,.19,.105);oval(d,ivory,0,.34,-.23,.122);oval(d,gold,0,.32,-.36,.086,.037,.105);for(let a of [-1,1])oval(d,black,.097*a,.36,-.285,.024);for(let j=0;j<2;j++){
 let wake=shape(d,geo('wake',()=>new T.RingGeometry(.39,.408,36)),unique(new T.MeshBasicMaterial({color:0xcefffe,transparent:true,opacity:.38,side:T.DoubleSide})),0,-.018,.12+j*.2,.78+.24*j,1+.34*j,1);wake.rotation.x=-pi/2;wake.castShadow=false}
 batch(d);ducks.push([d,cx+2+i*.76,s-6+sin(i*5)*.65+i*.41])}
 }}
 for(let j=0;j<5;j++)neem(-22+j*2,18+j*2,.5+.18*sin(j));
 for(let s=0;s<654;s+=2.25){
 if(sin(s*.083)<.12||season(s)<30&&season(s)>0&&s>12)continue;
 let k=sin(s*.041)>0?1:-1,a=road(s)+k*3.05,b=road(s+2.25)+k*3.05,y=H(a,s);
 box(world,wood,a,y+.46,-s,.136,1.15,.14);
 for(let h of [.36,.81])rod(world,'#b87c48',[a,y+h,-s],[b,H(b,s+2.25)+h,-s-2.25],.083,1,4)
 }
}
function drawRoute(){
 if(mobile||viewOnly)return;if(drawRoute.map===map&&time<drawRoute.next)return;drawRoute.map=map;drawRoute.next=time+.08;
 let c=$('miniMap').getContext('2d');
 c.save();c.fillStyle='#93a94c';c.fillRect(0,0,240,240);c.translate(120,120);c.rotate(-heading);c.scale(4,4);c.translate(-(walkState?.u??x),-(walkState?.v??z));
 let s=-z;
 for(let j=0;j<100;j++){
 let a=Math.floor(s/30)*30-65+j*1.6,b=sin(j*32.1)*36+road(a);
 c.fillStyle=j%3?'#677e4249':'#f7db5b55';c.beginPath();c.arc(b,-a,1.4+j%5,0,TAU);c.fill()
 }
 c.fillStyle='#4bb3c2';
 if(waterfront){c.beginPath();c.moveTo(x+72,z+50);for(let i=s-50;i<=s+50;i++)c.lineTo(road(i)+shore(i),-i);c.lineTo(x+72,z-50);c.fill()}
 if(!map)for(let k of [0,720])for(let [u,v,r,l] of [[-6,12,12,13],[11,314,13,18]]){c.beginPath();c.ellipse(u,-v-k,r,l,0,0,TAU);c.fill()}
 c.beginPath();for(let j=-50;j<=50;j++)c.lineTo(road(s+j),z-j);
 c.strokeStyle='#ab805b';c.lineWidth=width(s)*2+.7;c.stroke();c.strokeStyle='#fff1c6';c.lineWidth=width(s)*2;c.stroke();
 for(let [a,b] of stops)if(abs(b-z)<48){c.fillStyle='#8a4726';c.beginPath();c.arc(a,b,1.6,0,TAU);c.fill()}
 if(walkState){c.fillStyle='#155579';c.beginPath();c.arc(x,z,1.8,0,TAU);c.fill()}c.restore();c.fillStyle='#dd4527';c.strokeStyle='white';c.lineWidth=3;c.beginPath();c.moveTo(120,96);c.lineTo(136,139);c.lineTo(120,132);c.lineTo(104,139);c.closePath();c.fill();c.stroke()
}
let canopy;
function neem(x,s,size){
 if(!canopy)canopy=unique(new T.MeshBasicMaterial({map:art('neem'),alphaTest:.44,side:T.DoubleSide}));
 let a=plane(scene,canopy,x,H(x,s)+size*3.52,-s,size*9.55,size*7.6);
 a.rotation.y=(rnd()-.5)*.57+(rnd()<.5?pi:0);if(x===17.6)a.rotation.y=pi-.27;
 a.position.x+=size*2.37*cos(a.rotation.y);a.position.z-=size*2.37*sin(a.rotation.y);
 a.frustumCulled=false;a.boundingSphere=new T.Sphere(a.position,6*size);regions.push(a);
 if(abs(x-road(s))<18)solid.push([x,-s,.48*size,.48*size])
}

