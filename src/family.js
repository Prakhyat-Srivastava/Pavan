let shot=null,phone,preview='',familyLog=[];
try{familyLog=JSON.parse(localStorage.pavanPhotos||'[]').filter(a=>cities[a.city]&&/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(a.pic)).slice(-6)}catch{}
function buildPhone(){
 phone=group(rider);
 box(phone,'#102c38',0,0,0,.096,.179,.014);
 box(phone,'#7da3a6',0,0,.008,.086,.164,.006);
 for(let j of [-1,1])oval(phone,chrome,.021,j*.016+.046,-.011,.011,.011,.004);
 phone.visible=false
}
function selfie(){
 if(mode!=='ride'||tea||fall>0||inLink(-z)||walkState?.back||shot)return;
 if(!walkState)dismount();if(!walkState)return;
 stopSpeech();clearInput();shot={t:0};preview='';railUI(true)
}
function lensTick(dt){
 if(!shot||walkState.t<1.15)return;
 let t=shot.t+=dt,f=unit(0,.79,t);
 let arm=legs[1],hand=new V(.293,1.574,-.541);
 let shoulder=new V(.205,upper.position.y+.434,.115),elbow=new V(.339,1.299,-.195);
 blendJoint(arm.sleeve,shoulder,elbow,.29,f);blendJoint(arm.fore,elbow,hand,.308,f);
 head.rotation.y=-.37*f;head.rotation.x=.026;
 for(let eye of head.userData.eyes)eye.scale.y=1;
 phone.visible=true;phone.position.copy(hand).add(new V(.007,.052,-.016));phone.rotation.set(.04,-.37,.03);phone.scale.setScalar(f);
 let eye=phone.localToWorld(new V(0,.058,.024)),target=rider.localToWorld(new V(-.06,1.61,.11));
 let at=cam.getWorldDirection(new V()).multiplyScalar(4).add(cam.position);
 let swing=unit(.05,1.03,t),pos=rider.localToWorld(new V(1.16,1.96,-1.43));
 cam.position.lerp(pos,swing);cam.lookAt(at.lerp(target,swing));
 if(t>1.55){
 phone.visible=false;cam.position.copy(eye);cam.lookAt(target);cam.fov=cam.aspect<1?91:79;cam.updateProjectionMatrix()
 }
}
function takePicture(){
 if(!shot||shot.t<2.38)return;
 let card=document.createElement('canvas');card.width=720;card.height=540;
 let ctx=card.getContext('2d'),w=canvas.width,h=canvas.height,d=min(w/4,h/3);
 ctx.drawImage(canvas,(w-4*d)/2,(h-3*d)/2,d*4,d*3,0,0,720,540);
 preview=card.toDataURL('image/jpeg',.86);
 shot=null;phone.visible=false;railUI(false);tone(1142,.094,.075);tone(845,.1,.06,.085);
 showPanel('<div class="eyebrow">Prakhyat · '+data()[0]+'</div><h2>Selfie</h2><img class="snapshot" src="'+preview+'"><div class="row">'+btn('post','Send to Family','hot')+btn('retry','Retake')+'</div>','selfie')
}
function family(send=false){
 if(send&&preview){
 familyLog.push({city:map,pic:preview});preview='';familyLog=familyLog.slice(-6);
 try{localStorage.pavanPhotos=JSON.stringify(familyLog)}catch{}
 tone(625,.17,.059);tone(841,.21,.055,.09)
 }
 let feed=familyLog.map(({city,pic},i)=>{
 let a=['इतने सारे सूरजमुखी! 🌻','ज़रा पानी भी पी लेना, बेटा।','ये रंग कितने प्यारे हैं!','तुम्हारी मुस्कान देखकर दिन बन गया।','बहुत सुंदर! ❤️','आराम भी कर लेना।'][(city+i)%6];
 let b=['अपना गाँव कितना सुंदर है।','शाबाश! अगली तस्वीर का इंतज़ार है।','इस बार मैं भी साथ चलूँगा।','टोपी एकदम जँच रही है!','वाह! रास्ता कैसा है वहाँ?','ये वाली फ्रेम करवाऊँगा।'][(city+i)%6];
 if(city!==0&&(city+i)%6===0){a='कितनी प्यारी तस्वीर है!';b='साइकिल की हवा देख ली ना?'}
 return '<article><div class="mine"><b>Prakhyat</b><img src="'+pic+'"><span>'+cities[city][0]+' &nbsp; ✓✓</span></div><div><b>Maa</b>'+a+'</div><div><b>Papa</b>'+b+'</div></article>'
 }).reverse().join('');
 showPanel('<div class="eyebrow">IN-GAME CHAT</div><h2>Family</h2><small>Prakhyat · Maa · Papa</small><section>'+ (feed||'<p>No photos yet. Take a selfie to share your first stop.</p>')+'</section><div class="row">'+btn('back','Back','hot')+btn('retry','Take selfie')+'</div>','family');
 if(send){let el=$('family');el.classList.add('incoming');setTimeout(()=>{if(el.isConnected)el.querySelector('section').scrollTo({top:max(0,el.querySelector('article').offsetHeight-el.querySelector('section').clientHeight+20),behavior:'smooth'})},1960)}
}
$('phone').onclick=()=>family();$('snap').onclick=selfie;

