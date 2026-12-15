// Audio sprites retain the supplied recordings. Clip offsets use the decoded sample clock.
const speechData={R:'assets/R.mp3',G:'assets/G.mp3',L:'assets/L.mp3',P:'assets/P.mp3',F:'assets/F.mp3',M:'assets/M.mp3'},lines={"R1":[0,2.86,0.978],"R2":[3.25,6.39,0.993],"R3":[6.68,10.8,1.018],"R4":[11.2,14.05,1.05],"R5":[14.31,19.25,1.05],"R6":[19.73,22.16,0.92],"R7":[22.64,26.91,1.05],"R8":[27.29,30.21,1.05],"R9":[30.71,34.64,0.934],"R10":[35.03,38.86,1.05],"R11":[39.28,43.07,1.05],"R12":[43.44,45.48,1.05],"R13":[45.79,48.8,1.05],"R14":[49.22,52.37,1.006],"R15":[52.77,56.5,0.989],"G1":[0,2.33,1.05],"G2":[2.6,6.04,1.05],"G3":[6.54,9.73,0.612],"G4":[10.07,12.54,0.687],"G5":[13.2,16.18,0.57],"G6":[16.67,18.63,0.772],"G7":[18.8,22.46,0.777],"G8":[22.52,25.64,0.911],"G9":[25.91,28.76,0.957],"G10":[28.83,32.59,0.904],"G11":[32.65,36.71,1.05],"G12":[36.96,39,0.8],"G13":[39.41,42.41,0.776],"G14":[42.71,45.69,0.956],"G15":[45.98,48.35,0.849],"L1":[0,3.35,1.05],"L2":[3.78,6.71,1.035],"L3":[7.19,10.46,1.05],"L4":[11.03,14.3,1.045],"L5":[14.76,19.4,1.05],"L6":[19.85,23.58,1.05],"L7":[24.25,27.69,1.05],"L8":[28,31.63,1.05],"L9":[31.99,34.57,1.05],"L10":[35.22,40.83,1.05],"L11":[41.43,45.71,1.05],"L12":[46.27,49.07,1.05],"L13":[49.65,53,1.05],"L14":[53.53,56.22,1.05],"L15":[56.91,61.27,1.05],"P1":[0,2.48,0.969],"P2":[2.77,6.84,0.886],"P3":[7.33,11.24,1.037],"P4":[11.48,15.54,0.906],"P5":[16.33,20.21,0.96],"P6":[20.46,26.31,0.894],"P7":[26.81,31.26,1.05],"P8":[31.51,35.38,0.98],"P9":[35.65,39.45,0.978],"P10":[39.75,45.13,0.921],"P11":[45.13,48.02,0.97],"P12":[48.11,50.63,1.05],"P13":[50.89,56.16,1.028],"P14":[56.25,60.27,0.866],"P15":[60.49,64.64,1.05],"P16":[64.78,67.18,0.994],"P17":[67.33,70.72,0.987],"P18":[71.07,74.92,1.05],"P19":[75.08,78.92,0.952],"P20":[79.35,81.61,0.799],"P21":[82.05,85.74,0.984],"P22":[85.88,90.26,0.849],"P23":[90.64,92.73,1.05],"P24":[92.85,95.84,0.935],"P25":[96.22,99.63,1.05],"P26":[99.86,103.39,1.05],"P27":[103.49,106.98,1.05],"P28":[107.12,110.21,1.022],"P29":[110.38,114.43,1.05],"P30":[114.57,118.68,0.978],"P31":[118.83,121.63,1.05],"P32":[121.7,124.71,1.016],"P33":[124.88,128.5,1.05],"P34":[128.65,133.38,1.05],"P35":[133.51,136.49,1.05],"P36":[136.71,140.19,0.819],"P37":[140.34,143.6,1.006],"P38":[143.76,147.24,1.05],"P39":[147.35,149.89,0.932],"P40":[149.99,152.5,1.05],"P41":[152.66,156.34,1.05],"P42":[156.49,159.87,1.02],"P43":[160.06,163.01,1.05],"P44":[163.21,166.5,0.925],"P45":[166.65,170.42,1.05],"P46":[170.7,174.88,0.965],"P47":[175.07,178.68,0.965],"P48":[179.12,183.82,0.987],"P49":[184.06,187.41,0.931],"P50":[187.77,191.84,0.988],"P51":[192.23,195.45,0.891],"P52":[195.72,198.63,1.021],"P53":[199.07,203.26,0.842],"P54":[203.56,208.66,1.05],"P55":[208.7,214.15,1.011],"P56":[214.37,216.8,0.783],"P57":[217.05,221.42,0.891],"P58":[221.59,224.78,0.875],"P59":[224.98,227.17,1.05],"P60":[227.28,230.72,0.985],"P61":[231.14,235.25,0.901],"P62":[235.32,238.88,0.654],"P63":[239.14,241.12,1.041],"P64":[241.5,244.24,1.05],"P65":[244.44,246.83,0.976],"P66":[247.01,250.06,0.83],"P67":[250.22,252.16,0.751],"P68":[252.39,255.37,0.72],"P69":[255.64,258.93,1.05],"P70":[259.05,261.86,0.857],"P71":[262.16,265.36,0.885],"P72":[265.63,268.22,0.946],"P73":[268.36,271.75,1.05],"P74":[272.05,275.55,1.011],"P75":[275.85,278.26,0.922],"P76":[278.44,281.72,0.974],"P77":[281.92,284.9,0.823],"P78":[285.04,287.18,0.619],"F1":[0.02,3.82,0.562],"F2":[3.98,8.59,0.567],"F3":[8.6,13.39,0.612],"F4":[13.48,17.23,0.619],"F5":[17.8,22.19,1.05],"F6":[22.26,27.11,1.05],"F7":[27.33,31.85,0.999],"F8":[32.18,36.09,0.961],"F9":[36.55,41.07,1.05],"F10":[41.11,45.16,1.05],"F11":[45.5,49.35,1.05],"F12":[49.43,53.49,1.05],"F13":[53.91,57.58,1.05],"F14":[57.76,61.7,1.05],"F15":[61.88,66.67,1.05],"F16":[66.86,70.87,1.05],"F17":[71.32,74.32,0.85],"F18":[74.64,77.79,0.879],"F19":[78.17,81.44,0.91],"F20":[81.77,83.56,0.781],"F21":[83.88,86.36,0.892],"F22":[86.72,89.6,0.708],"F23":[89.87,93.05,0.9],"M1":[0.01,3.59,1.05],"M2":[4.07,8.07,1.05],"M3":[8.28,12.45,1.05],"M4":[12.84,17.17,0.468],"M5":[17.45,21.75,0.478],"M6":[22.24,26.94,0.497],"M7":[27.28,31.48,0.512],"M8":[31.88,36.39,0.842],"M9":[36.78,40.43,0.746],"M10":[40.84,45.73,0.931],"M11":[46.08,49.18,0.951],"M12":[49.53,53.13,0.863],"M13":[53.47,57.66,0.796],"M14":[57.89,61.56,0.831],"M15":[61.7,66.3,0.817],"M16":[66.61,71.27,0.774],"M17":[71.44,74.56,0.841],"M18":[74.72,76.77,0.606],"M19":[76.84,79.43,0.851],"M20":[79.82,81.71,0.662],"M21":[81.99,85.73,0.887],"M22":[85.9,89.55,1.02],"M23":[89.79,93.16,0.697],"M24":[93.33,96.19,0.575]};
let reactions=new Map(),voices={},speechReady=false,speechLoading=false,spoken=new Set(),conversation=[],speaking=null,voiceGap=0,radioMix=1,homeRide=false,lastAdlib=-90,requestLine=null;
function prepareSpeech(){
 if(speechLoading||speechReady||save.dialogue===false)return;
 speechLoading=true;
 (async()=>{
 const decoder=new OfflineAudioContext(1,1,24000);
 for(let id of 'PFMRGL'){
 voices[id]=await decoder.decodeAudioData(await (await fetch(speechData[id])).arrayBuffer())
 }
 speechReady=true
 })().catch(e=>{speechLoading=false;console.warn('Dialogue unavailable',e)})
}
function radioMixSafe(){return radioMix}
function fadeTape(value){radioMix=value;tape.volume=radioLevel*.1*radioMix}
function stopSpeech(){
 if(speaking){speaking.onended=null;speaking.stop();speaking=null}
 conversation=[];requestLine=null;fadeTape(1);voiceGap=0
}
function beginJourneyLeg(returning=false){
 stopSpeech();spoken=new Set();homeRide=returning&&map===0;voiceGap=time+.28;lastAdlib=time-6
}
function speakClip(id){
 let [start,end,level]=lines[id],src=context.createBufferSource(),vol=context.createGain(),pan=context.createStereoPanner();
 src.buffer=voices[id[0]];pan.pan.value='PR'.includes(id[0])?0:'FL'.includes(id[0])?.19:-.23;
 src.connect(vol).connect(pan).connect(context.destination);
 let now=context.currentTime+.025,len=end-start;
 vol.gain.setValueAtTime(0,now);vol.gain.linearRampToValueAtTime(level,now+.014);
 vol.gain.setValueAtTime(level,now+len-.038);vol.gain.linearRampToValueAtTime(0,now+len);
 speaking=src;src.cue=id;
 src.onended=()=>{if(src!==speaking)return;speaking=null;voiceGap=time+(conversation.length?.24:(map===10&&-z<215||-z<80)?.62:1.75)};
 src.start(now,start,len)
}
function remark(id,life=2){
 if(time<(reactions.get(id)||0)||mode!=='ride'||!save.sound||save.dialogue===false||spoken.has(id)||inLink(-z))return;
 if(id==='P64'||id==='P65'||id==='P76'||id==='P75')requestLine={id,until:time+life};
 else if(!requestLine&&!conversation.length&&!speaking&&time-lastAdlib>12&&-z>50)requestLine={id,until:time+life}
}
function speechTick(dt){
 let s=-z;
 let duck=(speaking||conversation.length)&&!document.hidden ? .21 : 1;
 if(abs(radioMix-duck)>.001)fadeTape(mix(radioMix,duck,1-Math.exp(-dt*(duck<radioMix?13:3))));
 else if(radioMix!==duck)fadeTape(duck);
 if(!context||!save.sound||save.dialogue===false||!speechReady||context.state!=='running'||mode!=='ride'||speaking||time<voiceGap||inLink(s))return;
 if(!conversation.length){if(tea||walkState)return;
 let n=order.indexOf(map)+1,p=(n-1)*4,lap=save.homecomings||0;
 function cue(lo,hi,...ids){
 if(s<lo||s>hi||conversation.length||spoken.has(ids[0]))return;
 conversation=ids
 }
 if(!map){
 if(homeRide){
 cue(-18,18,'P61');cue(8,87,'P62','F16');cue(116,178,'M16');cue(290,380,'P63')
 }else{
 cue(0,18,'P1');cue(4,88,'F1','P4');cue(98,176,'P2');cue(182,247,'M1');cue(300,360,'P3')
 }
 }else{
 cue(-18,12,'P'+(p+1));
 let point=[0,25,46,28,36,45,78,25,42,20,47,18,16,52,69][map];
 cue(point,point+68,'P'+(p+2));
 if(map===10){
 cue(107,178,'F2','P8');
 cue(194,222,lap%2?'M21':'P69');cue(260,286,lap%2?'M22':'P70');
 cue(342,364,lap%2?'F20':'P71');cue(386,405,lap%2?'F19':'P72');
 }else if(map===9){
 cue(77,130,'P27');cue(132,195,['P73','F21','M23'][lap%3]);
 cue(210,271,'F7','P28');cue(308,365,lap%2?'F22':'P74');cue(480,550,'M7')
 }else{
 let local=map===5?229:map===13?134:map===7?305:map===14?116:154;
 cue(local,local+88,'F'+n,'P'+(p+4))
 }
 if(map!==9)cue(map===10?494:map===7?490:310,map===10||map===7?561:375,'P'+(p+3),'M'+n)
 }
 if(!conversation.length&&requestLine&&requestLine.until>time&&!spoken.has(requestLine.id)){
 let id=requestLine.id;requestLine=null;
 if(!(id==='P64'&&!save.auto||id==='P65'&&save.auto||id==='P76'&&!playingRequested)){conversation=[id];reactions.set(id,time+135);lastAdlib=time}
 }
 if(time-lastAdlib>16&&speed>1){
 if(!map&&!homeRide)cue(445,489,lap%2?'F18':'F17');
 if(map===[7,11,14][lap%3])cue(411,434,'M19');
 if(map===[6,1,4][lap%3])cue(448,473,'M24');
 if(map===[3,8,12][lap%3])cue(525,548,'M20');
 if(map===[2,5,13][lap%3]&&lap%2)cue(512,542,'M17');
 if(map===[0,2,4,6,7,8,9,12,13][lap%9])cue(591,606,'P78');
 if(speed>14&&map===7)cue(399,623,'P77')
 }
 }
 if(conversation.length){
 let id=conversation.shift();spoken.add(id);speakClip(id)
 }
}
function toggleDialogue(){
 save.dialogue=save.dialogue===false;stopSpeech();
 if(save.dialogue){getAudio();prepareSpeech()}
 writeSave()
}
addEventListener('keydown',e=>{if(e.code==='KeyV'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&mode==='ride')toggleDialogue()})

