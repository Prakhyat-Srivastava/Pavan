// Independent media playback survives scene changes without decoding an entire album to PCM.
const tape=new Audio();
tape.loop=true;tape.preload='none';
let radioLevel=clamp(save.volume??6,0,10),playingRequested=false;
function radioUpdate(){
 $('deck').classList.toggle('playing',!tape.paused&&!tape.ended&&tape.readyState>=2);
 $('station').textContent=playingRequested?'Stop':'Radio';
 $('radio').title=(playingRequested?'Stop':'Play')+' radio · B';
 $('radio').setAttribute('aria-label',$('radio').title);
 $('radio').setAttribute('aria-pressed',String(playingRequested));
 $('pilot').setAttribute('aria-pressed',String(save.auto));
 $('vol').textContent=radioLevel*10+'%';tape.volume=radioLevel/10*(typeof radioMixSafe==="function"?radioMixSafe():1);
}
function radioToggle(){
 if(playingRequested){playingRequested=false;tape.pause();radioUpdate();return}
 $('deck').classList.remove('error');
 if(!tape.src)tape.src='assets/theme.mp3';
 playingRequested=true;remark("P76",10);radioUpdate();
 tape.play().catch(e=>{if(e.name==='AbortError')return;playingRequested=false;radioUpdate();$('deck').classList.add('error');$('song').firstChild.nodeValue='Audio unavailable '})
}
tape.onplaying=tape.onpause=radioUpdate;
tape.onwaiting=()=>$('deck').classList.remove('playing');
tape.ontimeupdate=()=>{let s=floor(tape.currentTime);$('playTime').textContent=floor(s/60)+':'+String(s%60).padStart(2,'0');$('progress').style.transform='scaleX('+(tape.currentTime/tape.duration||0)+')'};
function adjustRadio(v){radioLevel=save.volume=clamp(radioLevel+v,0,10);radioUpdate();writeSave()}
function setPilot(on){if(tea||walkState)return;
 save.auto=on;remark(on?"P64":"P65",6);if(on&&mode==='ride'){
 if(abs(x-road(-z))>width(-z)*.65||cos(heading)<.5)resetRide();
 autoAssist=true;steer=0
 }
 radioUpdate();writeSave()
}
$('pilot').onclick=()=>setPilot(!save.auto);$('radio').onclick=radioToggle;
$('quieter').onclick=()=>adjustRadio(-1);$('louder').onclick=()=>adjustRadio(1);
addEventListener('keydown',e=>{if(mode!=='ride'||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.code==='KeyB')radioToggle();if(e.code==='KeyT')setPilot(!save.auto);
 if(e.code==='Equal'||e.code==='Minus')adjustRadio(e.code==='Equal'?1:-1)
});
radioUpdate()
