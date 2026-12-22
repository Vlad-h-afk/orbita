// Страница «Планеты»: выбор, вес и время полёта
// Время полёта: расстояния в млн км, в том же порядке, что и планеты
const DIST=[0.384,55,38,588,1200];
let cur=1;
function calc(){
  const kg=+$('kg').value;
  $('res').textContent=kg>0?`Там вы бы весили ${(kg*P[cur][1]).toFixed(1)} кг`:'Введите вес';
}
function pick(i){
  cur=i;const[n,,a,b,t]=P[i];
  $('name').textContent=n;$('info').textContent=t;
  $('ball').style.background=`radial-gradient(circle at 32% 30%,${a},${b})`;
  [...$('list').children].forEach((x,j)=>x.setAttribute('aria-pressed',j===i));
  calc();
  trip();
}
P.forEach((p,i)=>{const b=document.createElement('button');b.textContent=p[0];b.onclick=()=>pick(i);$('list').append(b)});
$('kg').oninput=calc;pick(1);

function trip(){
  const v=+$('speed').value, days=DIST[cur]*1e6/v/24;
  $('vout').textContent=v.toLocaleString('ru');
  $('time').textContent=days<60?`≈ ${days.toFixed(1)} суток`:days<730?`≈ ${Math.round(days/30.4)} мес.`:`≈ ${(days/365).toFixed(1)} года/лет`;
}
$('speed').oninput=trip;
trip();

