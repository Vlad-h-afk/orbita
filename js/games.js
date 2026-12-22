// Игра 1: метеориты
const cv=$('game'), ctx=cv.getContext('2d');
let ship=160, rocks=[], score=0, playing=false, move=0, frame=0, best=0;
try{best=+localStorage.getItem('orbitaBest')||0}catch(e){}
$('best').textContent=best;

function paint(){
  ctx.clearRect(0,0,320,420);
  ctx.font='36px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillStyle='#fff';
  rocks.forEach(r=>ctx.fillText('☄️',r.x,r.y));
  ctx.save(); ctx.translate(ship,385); ctx.rotate(-Math.PI/4); ctx.fillText('🚀',0,0); ctx.restore();
}
let last=0;
function tick(t){
  if(!playing)return;
  requestAnimationFrame(tick);
  if(t-last<15)return; // одинаковая скорость на любых экранах
  last=t; frame++;
  ship=Math.max(20,Math.min(300,ship+move*6));
  if(frame%Math.max(14,40-Math.floor(score/3))===0) rocks.push({x:20+Math.random()*280,y:-20});
  rocks.forEach(r=>r.y+=3+score/15);
  rocks=rocks.filter(r=>{
    if(r.y<440)return true;
    $('score').textContent=++score; return false;
  });
  paint();
  if(rocks.some(r=>Math.hypot(r.x-ship,r.y-385)<28)) stop();
}
function stop(){
  playing=false;
  if(score>best){best=score; $('best').textContent=best; try{localStorage.setItem('orbitaBest',best)}catch(e){}}
  ctx.fillStyle='#ff5fa2'; ctx.font='bold 30px sans-serif'; ctx.fillText('Столкновение!',160,200);
  $('start').textContent='Ещё раз';
}
$('start').onclick=()=>{
  if(playing)return;
  rocks=[]; score=0; frame=0; ship=160; playing=true; $('score').textContent=0;
  requestAnimationFrame(tick);
};
function point(e){const b=cv.getBoundingClientRect(); ship=Math.max(20,Math.min(300,(e.clientX-b.left)*320/b.width))}
cv.onpointermove=point; cv.onpointerdown=point;
addEventListener('keydown',e=>{
  const d={ArrowLeft:-1,ArrowRight:1}[e.key];
  if(d&&playing){move=d; e.preventDefault()}
});
addEventListener('keyup',e=>{if(e.key.startsWith('Arrow'))move=0});
paint();

// Игра 2: найди пару
const ICONS=['🚀','🪐','🌙','⭐','👽','🛰️'];
let open=[], found=0, moves=0, game=0;
function newPairs(){
  open=[]; found=0; moves=0; game++; $('moves').textContent='Ходов: 0';
  const deck=[...ICONS,...ICONS];
  for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
  $('pairs').replaceChildren(...deck.map(icon=>{
    const b=document.createElement('button');
    b.textContent='?'; b.dataset.icon=icon; b.onclick=()=>flip(b);
    return b;
  }));
}
function flip(b){
  if(open.length===2||b.textContent!=='?')return;
  b.textContent=b.dataset.icon; open.push(b);
  if(open.length<2)return;
  $('moves').textContent='Ходов: '+(++moves);
  const [x,y]=open;
  if(x.dataset.icon===y.dataset.icon){
    open=[];
    if(++found===ICONS.length)$('moves').textContent=`Победа! Ходов: ${moves}`;
  }else{
    const g0=game;
    setTimeout(()=>{if(g0!==game)return; x.textContent=y.textContent='?'; open=[]},800);
  }
}
$('again').onclick=newPairs;
newPairs();
