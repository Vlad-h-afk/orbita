// Звёздное небо на всех страницах
const $=id=>document.getElementById(id);
const c=$('sky'),g=c.getContext('2d'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W,H,S,mx=0;
function size(){W=c.width=innerWidth;H=c.height=innerHeight;S=Array.from({length:180},()=>({x:Math.random()*W,y:Math.random()*H,z:Math.random()+.2}));draw()}
function draw(){
  g.clearRect(0,0,W,H);
  S.forEach(s=>{g.globalAlpha=Math.min(s.z,1);g.fillStyle='#fff';g.fillRect((s.x+mx*s.z+W)%W,s.y,s.z*2,s.z*2)});
}
function loop(){S.forEach(s=>{s.y=(s.y+s.z*.5)%H});draw();requestAnimationFrame(loop)}
addEventListener('pointermove',e=>mx=(e.clientX/W-.5)*-30);
addEventListener('resize',size);size();
if(!calm)loop();

