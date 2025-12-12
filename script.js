const EMOJIS = ['😱','😭','🥰','😜','😝','😛','🤬','🤡','👺','👾','💀','👻','😾','🎃','💋','👄','🙏','🙉','🌚','🥀','💧','🍆','💦'];

function rand(min,max){return Math.random()*(max-min)+min;}
function createParticle({symbol,x,y,size}){
  const el=document.createElement('div');
  el.className='particle';
  el.style.position='fixed';
  el.style.left=x+'px';
  el.style.top=y+'px';
  el.style.fontSize=size+'px';
  el.style.pointerEvents='none';
  el.textContent=symbol;
  document.body.appendChild(el);
  const duration=rand(3500,7000);
  const endX=x+rand(-200,200), endY=window.innerHeight+100;
  el.animate([{transform:`translate(0,0) rotate(${rand(-40,40)}deg)`},{transform:`translate(${endX-x}px,${endY-y}px) rotate(${rand(90,360)}deg)`}],{duration,easing:'cubic-bezier(.25,.9,.35,1)'});
  setTimeout(()=>el.remove(),duration+50);
}
function burst(count=40){for(let i=0;i<count;i++){createParticle({symbol:EMOJIS[Math.floor(rand(0,EMOJIS.length))],x:rand(0,window.innerWidth),y:rand(-50,window.innerHeight/2),size:Math.floor(rand(16,40))});}}

let snowTimer=null,rainTimer=null;
function startSnow(){stopSnow();snowTimer=setInterval(()=>{createParticle({symbol:EMOJIS[Math.floor(rand(0,EMOJIS.length))],x:rand(0,window.innerWidth),y:-20,size:Math.floor(rand(14,28))});},120);}
function stopSnow(){if(snowTimer)clearInterval(snowTimer),snowTimer=null;}
function startRain(){stopRain();rainTimer=setInterval(()=>{createParticle({symbol:EMOJIS[Math.floor(rand(0,EMOJIS.length))],x:rand(0,window.innerWidth),y:-20,size:Math.floor(rand(16,40))});},100);}
function stopRain(){if(rainTimer)clearInterval(rainTimer),rainTimer=null;}

document.addEventListener('click',(e)=>{
  if(e.target.id==='startBtn'){burst(60);showPopup("Surprise! 😜");}
  if(e.target.id==='rainBtn'){startRain();setTimeout(stopRain,6000);}
  if(e.target.id==='snowBtn'){startSnow();setTimeout(stopSnow,6000);}
  if(e.target.id==='openCylinder'){document.getElementById('cylinder').classList.remove('closed');burst(35);}
});
document.addEventListener('keydown',(e)=>{if(e.key===' '){burst(80);}});

function showPopup(text){const p=document.createElement('div');p.style.position='fixed';p.style.left='50%';p.style.top='12%';p.style.transform='translateX(-50%)';p.style.padding='12px 20px';p.style.background='white';p.style.borderRadius='12px';p.style.fontWeight='600';p.style.boxShadow='0 10px 30px rgba(0,0,0,0.1)';p.textContent=text;document.body.appendChild(p);setTimeout(()=>p.remove(),2500);}
window.onload=()=>burst(25);
