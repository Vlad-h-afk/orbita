// Запуск ракеты
$('go').onclick=()=>{
  let n=5;
  const r=$('rocket'), b=$('go');
  b.disabled=true; r.classList.add('shake'); $('count').textContent=n;
  const timer=setInterval(()=>{
    if(--n>0){$('count').textContent=n;return}
    clearInterval(timer);
    r.classList.remove('shake'); $('count').textContent='Поехали!'; launch(r);
    setTimeout(()=>{r.style.visibility=''; $('count').textContent='Готовы?'; b.disabled=false},3500);
  },800);
};

// Взлёт: копия ракеты летит вверх через весь экран и оставляет огонь и дым
function launch(r){
  const box=r.getBoundingClientRect(), x=box.left+box.width/2, y=box.top+box.height/2;
  const ship=document.createElement('div');
  ship.className='ship'; ship.textContent='🚀';
  ship.style.left=x+'px'; ship.style.top=y+'px';
  document.body.append(ship);
  r.style.visibility='hidden';
  const fly=ship.animate(
    [{transform:'translate(-50%,-50%) rotate(-45deg)'},
     {transform:`translate(-50%,${-y-200}px) rotate(-45deg)`}],
    {duration:2500,easing:'cubic-bezier(.5,0,.9,.5)',fill:'forwards'});
  const smoke=setInterval(()=>{
    const s=ship.getBoundingClientRect(), p=document.createElement('div');
    p.className='puff';
    p.style.left=s.left+s.width/2-12+(Math.random()*16-8)+'px';
    p.style.top=s.bottom-25+'px';
    document.body.append(p);
    p.animate(
      [{background:'#ffd34d',transform:'scale(1)',opacity:1},
       {background:'#ff6a3d',transform:'scale(1.8)',opacity:.8,offset:.3},
       {background:'#8c88a8',transform:'translateY(60px) scale(3.5)',opacity:0}],
      {duration:1100,fill:'forwards'}).onfinish=()=>p.remove();
  },35);
  fly.onfinish=()=>{clearInterval(smoke); ship.remove()};
}
