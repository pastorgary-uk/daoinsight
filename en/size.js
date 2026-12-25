{const S=[.85,1,1.15,1.3,1.5,1.75],R=document.documentElement,B=[...document.querySelectorAll('[data-fs]')];
const now=()=>{const z=+R.style.getPropertyValue('--z')||1;return S.reduce((a,v,i)=>Math.abs(v-z)<Math.abs(S[a]-z)?i:a,0)};
const mark=()=>{const i=now();for(const b of B)b.setAttribute('aria-disabled',b.dataset.fs<0?i===0:i===S.length-1)};
const set=i=>{const a=scrollY>80&&[...document.querySelectorAll('article>*:not(nav),article li,.all li')].find(e=>e.getBoundingClientRect().bottom>60),t=a&&a.getBoundingClientRect().top,h=a&&a.offsetHeight;
R.style.overflowAnchor='none';R.style.setProperty('--z',S[i]);try{localStorage.fs=S[i]}catch{}
if(a){const f=t<60?(60-t)/h:0;scrollBy({top:a.getBoundingClientRect().top+f*a.offsetHeight-(t<60?60:t),behavior:'instant'})}
R.style.overflowAnchor='';mark()};
for(const b of B)b.onclick=()=>{const i=Math.max(0,Math.min(S.length-1,now()+ +b.dataset.fs));set(i);b.parentNode.querySelector('[role=status]').textContent='Text size '+Math.round(S[i]*100)+'%'};
addEventListener('storage',e=>{if(e.key==='fs'&&e.newValue){R.style.setProperty('--z',e.newValue);mark()}});mark()}
