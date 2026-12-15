// WebGPU produces a moving slope field. The scene stays in Three's WebGL
// renderer so devices without an adapter keep the same city geometry.
let waveGPU=null;
const waveFallback=new T.DataTexture(new Uint8Array([128,128,128,255]),1,1);
waveFallback.needsUpdate=true;
const slopeMap={value:waveFallback};
async function setupRipples(){
 if(!navigator.gpu)return;
 try{
 const adapter=await navigator.gpu.requestAdapter();
 if(!adapter)return;
 const device=await adapter.requestDevice();
 const c=document.createElement('canvas');c.width=c.height=256;
 const gpu=c.getContext('webgpu'),format=navigator.gpu.getPreferredCanvasFormat();
 gpu.configure({device,format,alphaMode:'opaque'});
 const mod=device.createShaderModule({code:`
 @group(0) @binding(0) var<uniform> t:f32;
 @vertex fn vs(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{
 let a=vec2f(f32((i<<1u)&2u),f32(i&2u));return vec4f(a*2.-1.,0.,1.);}
 @fragment fn fs(@builtin(position) p:vec4f)->@location(0) vec4f{
 let v=p.xy*(6.2831853/256.);
 var d=vec2f(0.);
 for(var j=1;j<7;j++){
 let k=f32(j);
 let q=vec2f(k*3.-7.,k*k-10.);
 d+=normalize(q)*cos(dot(q,v)+t*(1.+0.33*k)+sin(v.x*4.+v.y*2.-t))*.13;
 }
 return vec4f(.5+d*.57,.5,1.);
 }`});
 const pipe=await device.createRenderPipelineAsync({layout:'auto',vertex:{module:mod,entryPoint:'vs'},fragment:{module:mod,entryPoint:'fs',targets:[{format}]}});
 const buf=device.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});
 const bind=device.createBindGroup({layout:pipe.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:buf}}]});
 const tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=false;tex.minFilter=T.LinearFilter;
 device.lost.then(()=>{waveGPU=null;slopeMap.value=waveFallback;tex.dispose()});
 waveGPU=()=>{
 const enc=device.createCommandEncoder();device.queue.writeBuffer(buf,0,new Float32Array([time]));
 const pass=enc.beginRenderPass({colorAttachments:[{view:gpu.getCurrentTexture().createView(),loadOp:'clear',clearValue:{r:.5,g:.5,b:0,a:1},storeOp:'store'}]});
 pass.setPipeline(pipe);pass.setBindGroup(0,bind);pass.draw(3);pass.end();device.queue.submit([enc.finish()]);tex.needsUpdate=true;slopeMap.value=tex
 }
 }catch{waveGPU=null;slopeMap.value=waveFallback}
}
