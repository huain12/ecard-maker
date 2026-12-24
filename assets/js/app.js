const T=window.TEMPLATES||[];function particles(el,type){const m={hearts:'💖',stars:'⭐',confetti:'🎊',balloons:'🎈'};for(let i=0;i<18;i++){let s=document.createElement('i');s.textContent=m[type]||'✨';s.style.left=Math.random()*95+'%';s.style.top=(-10-Math.random()*20)+'%';s.style.animationDuration=(3+Math.random()*4)+'s';el.appendChild(s)}}
document.querySelectorAll('.particles').forEach(p=>particles(p,p.dataset.anim));
let dark=localStorage.theme=='dark';if(dark)document.body.classList.add('dark');
function toggleTheme(){document.body.classList.toggle('dark');localStorage.theme=document.body.classList.contains('dark')?'dark':'light'}
function fav(id){let f=JSON.parse(localStorage.favs||'[]');f=f.includes(id)?f.filter(x=>x!=id):[...f,id];localStorage.favs=JSON.stringify(f);alert('Favorites updated')}
const search=document.getElementById('search');if(search)search.oninput=()=>{let q=search.value.toLowerCase();document.querySelectorAll('[data-title]').forEach(e=>e.style.display=e.dataset.title.toLowerCase().includes(q)?'':'none')};
