const c=document.getElementById('sky'),x=c.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let parts=[];
function size(){c.width=innerWidth;c.height=innerHeight}
size();addEventListener('resize',size);
function burst(px,py){
  if(calm)return;
  const hue=Math.random()*50+5;
  for(let i=0;i<70;i++){
    const a=Math.random()*Math.PI*2,s=Math.random()*4+1;
    parts.push({x:px,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1,hue});
  }
}
const random=()=>burst(Math.random()*c.width,Math.random()*c.height*.6+40);
function draw(){
  x.clearRect(0,0,c.width,c.height);
  parts=parts.filter(p=>p.life>0);
  for(const p of parts){
    p.x+=p.vx;p.y+=p.vy;p.vx*=.98;p.vy=p.vy*.98+.04;p.life-=.012;
    x.fillStyle=`hsla(${p.hue},100%,70%,${Math.max(p.life,0)})`;
    x.beginPath();x.arc(p.x,p.y,2.2,0,7);x.fill();
  }
  requestAnimationFrame(draw);
}
draw();random();setInterval(()=>{if(!document.hidden)random()},900);
c.addEventListener('pointerdown',e=>burst(e.clientX,e.clientY));
const music=document.getElementById('music');
const slider=document.getElementById('volume');
slider.addEventListener('input',()=>{music.volume=slider.value});
document.getElementById('open').addEventListener('click',e=>{
  music.volume=slider.value;
  music.play().catch(()=>{});
  document.getElementById('volume-box').hidden=false;
  document.getElementById('note').hidden=false;
  document.getElementById('toast').hidden=false;
  e.target.setAttribute('aria-expanded','true');
  e.target.hidden=true;
  for(let i=0;i<5;i++)setTimeout(random,i*200);
});