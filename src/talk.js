let chat=null;
function say(...ids){
 if(save.dialogue===false||!save.sound)return;
 getAudio();stopSpeech();conversation=ids;voiceGap=time+.07
}
function talkTo(a){
 if(!a||!walkState)return;
 let w=walkState;
 w.face=atan2(w.u-a.p.position.x,w.v-a.p.position.z);
 a.talk=time+3;
 let rows=[['Travel','Journey'],['Dog','Moti'],['Pins','Sunflowers'],['Path','Directions'],['Photograph','Photo'],['Tea','Chai'],['Fare','Bill'],['Bye','Goodbye']];
 chat=a;
 showPanel('<div class="eyebrow">'+data()[0]+'</div><h2>Take a moment</h2><div class="row">'+rows.map(([key,name])=>btn('talk'+key,name)).join('')+'</div>','topics')
}
function answer(key){
 let a=chat;if(!a)return;back();
 let n=a.dhoti?'L':'G',seq={
 Travel:[n+'4','R5',n+'5','R6',n+'6'],
 Dog:['R7',n+'7','R8',n+'8'],
 Pins:['R10',n+'10'],Path:['R11',n+'11'],
 Photograph:['R12',n+'12'],Tea:n==='L'?['R2','L2','R3']:['R2','G2'],
 Fare:['R13',n+'13'],Bye:[n+'14',n+'15']
 }[key];
 if(!seq)return;
 a.talk=time+seq.reduce((t,k)=>t+lines[k][1]-lines[k][0]+.36,0);
 a.p.rotation.y=atan2(walkState.u-a.p.position.x,walkState.v-a.p.position.z);
 say(...seq)
}
