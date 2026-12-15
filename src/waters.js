const mirrorCam=new T.PerspectiveCamera(),waves={value:.46},rugosity={value:.37},sunTilt={value:36};
let mirrorPass=0;
function waterStart(){
 waves.value=coast?.82:map?.49:.33;rugosity.value=coast?.68:.35;wet=[];reflection?.dispose();reflection=new T.WebGLRenderTarget(save.low?320:640,save.low?192:384);
 mirrorPass=0
}
// Each row ends at the bank. Pond rows also follow the road's safety margin.
function waterStrip(from,to,center,radius,length){
 let pond=radius>0,base=pond?-.17:-.87;
 let g=new T.PlaneGeometry(1,1,pond?26:18,pond?86:1260),a=g.attributes.position;
 for(let i=0;i<a.count;i++){
 let u=a.getX(i)+.5,s=mix(from,to,a.getY(i)+.5),r=road(s);
 let left=r+shore(s)-.28,right=r+159;
 if(pond){
 let extent=radius*sqrt(max(0,1-((s-(from+to)/2)/length)**2));
 left=center-extent;right=center+extent;
 if(center<0){right=min(right,r-width(s)-.91);left=min(left,right)}
 else{left=max(left,r+width(s)+.91);right=max(right,left)}
 }
 a.setXYZ(i,mix(left,right,pond?u:u*u),base,-s)
 }
 let m=unique(new T.ShaderMaterial({side:T.DoubleSide,uniforms:{slopeMap,clock:tick,waves,rugosity,mirror:{value:reflection.texture},darkSea:{value:night?1:0},pond:{value:pond?1:0},light:{value:sun.position}},
 vertexShader:`varying vec3 v; varying vec2 st;varying vec4 screen;uniform float waves,clock,pond;
 void main(){v=position;st=uv;float f=sin(v.z*1.9+v.x+clock*1.4)+.51*sin(v.x*2.1-v.z*2.7+clock*2.);
 v.y+=waves*(.074-.042*pond)*f;gl_Position=screen=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,
 fragmentShader:`uniform float waves,rugosity,clock,darkSea,pond;uniform sampler2D mirror,slopeMap;uniform vec3 light;
 varying vec3 v;varying vec2 st;varying vec4 screen;
 void main(){
 vec2 p=v.xz;float t=clock;
 vec2 d=vec2(cos(p.y*2.+p.x+t*1.4),sin(p.x*1.7-p.y*3.+t*1.9))*.066;
 d+=sin(p.xy*12.+p.yx*7.+sin(p.yx*6.-t)+t*2.)*.044*rugosity;
 d+=(texture2D(slopeMap,p*.091).rg-.5)*.12;d*=waves;
 vec3 n=normalize(vec3(d.x,1.,d.y)),eye=normalize(cameraPosition-v);
 float f=.14+.63*pow(1.-max(0.,dot(n,eye)),3.);
 vec2 uv=screen.xy/screen.w*.5+.5;uv.x=1.-uv.x;uv+=d*.64;
 vec3 ref=texture2D(mirror,clamp(uv,.003,.997)).rgb;
 vec3 body=mix(vec3(.018,.28,.32),vec3(.008,.027,.081),darkSea);
 vec3 col=mix(body,ref,f*.72);col=mix(col,col*vec3(.61,.74,1.),darkSea);
 float glint=pow(max(dot(reflect(-eye,n),normalize(vec3(-.6,.27,-.66))),0.),mix(490.,49.,rugosity));
 col+=vec3(1.,.82,.45)*glint*.73;
 float edge=pond>.5?min(min(st.x,1.-st.x),min(st.y,1.-st.y)):.6*st.x;
 col+=.35*(1.-smoothstep(.002,.038,edge+d.x*.26))*smoothstep(-.3,.71,sin(p.x*7.+t)+cos(p.y*9.-t));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}));
 let mesh=shape(scene,g,m,0,0,0);mesh.castShadow=false;wet.push(mesh)
}
function reflectWater(){
 if(!wet.length||save.low&&mirrorPass++%3)return;
 let level=map?-.87:-.17;
 if(waveGPU)waveGPU();mirrorCam.copy(cam);mirrorCam.position.y=2*level-cam.position.y;
 let dir=cam.getWorldDirection(new V());dir.y*=-1;mirrorCam.lookAt(dir.add(mirrorCam.position));
 wet.forEach(m=>m.visible=false);let shadows=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;
 renderer.clippingPlanes=[new T.Plane(new V(0,1,0),-level+.02)];
 renderer.setRenderTarget(reflection);renderer.render(scene,mirrorCam);renderer.setRenderTarget(null);
 renderer.clippingPlanes=[];renderer.shadowMap.autoUpdate=shadows;wet.forEach(m=>m.visible=true)
}
function boat(x,s){
 let p=group(scene,x,-.69,-s);p.rotation.y=rnd()*1.3;boats.push(p);
 let trim=pick([jade,red,'#186992']),v=[],ix=[],colors=[];
 for(let i=0;i<=24;i++){
 let t=i/12-1,w=.94*(1-.98*t*t),h=.37*t*t;
 for(let [j,[a,b]] of [[-.99,.32],[-.78,-.09],[0,-.34],[.78,-.09],[.99,.32]].entries()){
 let n=v.length/3;v.push(w*a,b+h,3.4*t);colors.push(.36,.132,.055);
 if(i&&j)ix.push(n-6,n-5,n,n,n-1,n-6)}
 }
 meshData(p,v,colors,ix,unique(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})));
 for(let k of [-1,1])for(let j of [0,1]){
 let line=[];for(let i=-8;i<=8;i++){let t=i/8;line.push([k*.94*(1-.98*t*t),.32+.37*t*t-j*.09,3.4*t])}
 pipe(p,j?trim:cream,line,.047)}
 for(let j=-3;j<=3;j++)box(p,wood,0,.26,j*.72,1.8*(1-(j*.21)**2),.075,.27);
 for(let k of [-1,1]){rod(p,sand,[0,.39,k*.51],[k*1.58,-.044,-.68],.037);oval(p,wood,k*1.62,-.053,-.73,.29,.042,.12).rotation.y=-.55*k}
 cyl(p,wood,0,1.28,-1.64,.039,2.27);box(p,trim,.4,2.23,-1.64,.83,.41,.04);
 batch(p)
}
