if(mobile)$('feed').textContent='Treat';$('walk').onclick=dismount;$('feed').onclick=feedDog;
let opening=false,frameId,themeClock=false,themeFade;
const titleMusic=new Audio();
titleMusic.loop=true;titleMusic.volume=0;titleMusic.preload='none';
function titleActive(on){
 opening=on;cancelAnimationFrame(frameId);
 if(on){breeze(performance.now());if(context&&save.sound&&save.music!==false)startTheme()}
 else stopTheme()
}
function themeVolume(to){
 clearInterval(themeFade);
 const begin=performance.now(),from=titleMusic.volume;
 themeFade=setInterval(()=>{
 let u=unit(0,to?.64:.37,(performance.now()-begin)*.001);
 titleMusic.volume=clamp(mix(from,to,u),0,1);
 if(u>=1){clearInterval(themeFade);if(!to)titleMusic.pause()}
 },24)
}
function stopTheme(){
 themeClock=false;themeVolume(0);$('theme').textContent='♫   Play theme'
}
document.addEventListener("pointerdown",e=>{if(opening&&save.music!==false&&!e.target.closest("button"))startTheme()});
function startTheme(){
 if(!opening||!save.sound||themeClock)return;
 if(!titleMusic.src)titleMusic.src='assets/theme.mp3';
 themeClock=true;themeVolume(.57);$('theme').textContent='Ⅱ   Pause theme';
 titleMusic.play().catch(e=>{if(themeClock&&e.name!=='AbortError')stopTheme()})
}
$('theme').onclick=()=>{if(themeClock){save.music=false;stopTheme()}else{save.sound=save.music=true;startTheme();hud()}writeSave()};
function breeze(ms){
 if(!opening)return;
 let c=$('breeze'),w=innerWidth,h=innerHeight,t=ms*.001;
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 let a=c.getContext('2d');a.clearRect(0,0,w,h);
 for(let i=0;i<13;i++){
 let x=mod(101*i+t*25,w+170)-80,y=h*(.103+.09*sin(i*7.234)) +12*sin(t*.57+i);
 a.beginPath();a.moveTo(x-7,y-4*sin(t*3+i));a.quadraticCurveTo(x-3,y-3,x,y+1);a.quadraticCurveTo(x+3,y-3,x+7,y-4*sin(t*3+i));a.strokeStyle='#44341c91';a.lineWidth=1.35;a.stroke()
 }
 for(let i=0;i<63;i++){
 let x=mod(i*573.09+t*(14+i%7*3),w+38)-19,y=mod(i*57.7-t*9+33*sin(t*.85+i),h);
 a.fillStyle=i%5?'#ffe19499':'#fff4bc';a.beginPath();a.ellipse(x,y,i%9===0?5:1.6,.94,t+i,0,TAU);a.fill()
 }
 frameId=requestAnimationFrame(breeze)
}
