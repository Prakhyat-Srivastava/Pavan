// Reuse two motor and tyre voices across city changes.
let roadAudio;
function hushRoad(){
 if(roadAudio)for(let a of roadAudio){a.g.gain.cancelScheduledValues(context.currentTime);a.g.gain.setTargetAtTime(0,context.currentTime,.055)}
}
function cityAudio(){if(inLink(-z)){hushRoad();return}
 if(!context||!save.sound||!map||map===10&&-z>142&&-z<585){hushRoad();return}
 if(!roadAudio){
 let noise=context.createBuffer(1,context.sampleRate*2,context.sampleRate);
 let arr=noise.getChannelData(0);for(let i=0;i<arr.length;i++)arr[i]=Math.random()*2-1;
 roadAudio=[-1,1].map(dir=>{
 let g=context.createGain(),pan=context.createStereoPanner(),motor=context.createOscillator(),motorFilter=context.createBiquadFilter(),tyre=context.createBufferSource(),air=context.createBiquadFilter(),hiss=context.createGain();
 g.gain.value=0;motor.type='sawtooth';motorFilter.frequency.value=275;motorFilter.Q.value=.36;motor.connect(motorFilter).connect(g);motor.start();
 tyre.loop=true;tyre.buffer=noise;air.type='bandpass';air.frequency.value=680;air.Q.value=.48;hiss.gain.value=.88;tyre.connect(air).connect(hiss).connect(g);tyre.start(0,dir===1?0:1);
 g.connect(pan).connect(context.destination);return {g,pan,motor,motorFilter,air,dir}
 })
 }
 for(let a of roadAudio){
 let best=51,v;
 for(let t of traffic)if(t.dir===a.dir&&t.vehicle.visible){
 let d=Math.hypot(t.s+z,t.vehicle.position.x-x);
 if(d<best){best=d;v=t}
 }
 let now=context.currentTime;
 let target=(v?.auto?.082:.064)*(playingRequested?.55:1)/(1+(best/8)**1.77);
 a.g.gain.setTargetAtTime(v?target:0,now,.13);
 if(!v)continue;
 let gap=v.s+z,doppler=clamp((speed-v.dir*v.pace)*gap/(best*145+.01),-.16,.16);
 a.pan.pan.setTargetAtTime(clamp(((v.vehicle.position.x-x)*cos(heading)-gap*sin(heading))/(2+best*.45),-.95,.95),now,.075);
 a.motor.frequency.setTargetAtTime((v.auto?91:58)*(1+doppler+.045*sin(time*1.4+v.s*.04)+.009*sin(time*32)),now,.075);
 a.motorFilter.frequency.setTargetAtTime((v.auto?480:280)-best*3,now,.13);
 a.air.frequency.setTargetAtTime(1050-11*best,now,.12)
 }
}
