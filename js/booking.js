// Форма заявки: проверка полей и список в localStorage
const KEY='orbitaOrders';
let orders=[];
try{const s=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(s))orders=s}catch(e){}
function show(){
  $('orders').replaceChildren(...orders.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));
  $('clear').hidden=!orders.length;
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(orders))}catch(e){}show()}
$('form').onsubmit=e=>{
  e.preventDefault();
  const name=$('name').value.trim(), n=+$('people').value;
  if(name.length<2){$('msg').textContent='Введите имя, минимум 2 буквы.';return}
  if(!Number.isInteger(n)||n<1||n>6){$('msg').textContent='Пассажиров может быть от 1 до 6.';return}
  orders.push(`${name}: ${$('dest').value}, пассажиров: ${n}`);
  $('msg').textContent='Заявка сохранена.';
  $('name').value='';
  save();
};
$('clear').onclick=()=>{orders=[];save()};
show();
