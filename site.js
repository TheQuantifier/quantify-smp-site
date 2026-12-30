const $ = id => document.getElementById(id);
const slides = [
  ['gate.jpg', 'Aurelia · South Gate', 'Concept art', 'Two monumental figures guard the avenue leading to the palace'],
  ['forum.jpg', 'Aurelia · The Forum', 'Concept art', 'A purple crystal suspended over a plaza surrounded by tiled rooftops'],
  ['city.png', 'City Info', 'Menu preview · Sample data', 'City menu showing stats, rosters, executive powers, history and laws'],
  ['jobs.png', 'Job Board', 'Menu preview · Sample data', 'Preview of the in-game job board']
];
let selected = 0;
function show(index) {
  selected = (index + slides.length) % slides.length;
  const [file,title,kind,alt] = slides[selected];
  $('view').src = 'assets/' + file;
  $('view').alt = alt;
  $('caption').textContent = title;
  $('kind').textContent = kind;
  Array.from($('thumbs').children).forEach((btn,i) => btn.setAttribute('aria-pressed',i===selected));
}
slides.forEach(([file,title],i) => {
  const btn = document.createElement('button');
  const img = new Image();
  img.alt = title;
  img.loading = 'lazy';
  img.src = 'assets/' + file;
  btn.append(img);
  btn.onclick = () => show(i);
  $('thumbs').append(btn);
});
$('caption').setAttribute('aria-live','polite');
$('prev').onclick = () => show(selected-1);
$('next').onclick = () => show(selected+1);
show(0);
function menu(open) {
  $('links').classList.toggle('open',open);
  $('menu').setAttribute('aria-expanded',open);
}
$('menu').onclick = () => menu(!$('links').classList.contains('open'));
$('links').onclick = () => menu(false);
document.addEventListener('keydown',e => {if(e.key==='Escape') menu(false)});
function countdown(){
  const date = new Date();
  const today = Date.UTC(date.getFullYear(),date.getMonth(),date.getDate());
  const days = (Date.parse(document.querySelector('time').dateTime)-today)/86400000;
  $('count').textContent = days > 0 ? days + (days===1?' day':' days') + ' to target' : 'Check Discord for status';
  if(days<=0){
    document.querySelectorAll('a[href*="discord.gg"]').forEach(a=>a.href='https://discord.gg/28tzVgxzC9');
    document.querySelector('.launch div:last-child').innerHTML='<strong>Community</strong><br>Find your team on Discord';
  }
}
countdown();
setInterval(countdown,60000);
