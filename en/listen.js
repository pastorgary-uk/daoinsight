for(const L of document.querySelectorAll('.listen')){const A=L.querySelector('audio'),S=L.querySelector('.spd'),M=L.querySelector('small'),I=M.textContent,G=[...L.querySelectorAll('[data-l]')],V=[...L.querySelectorAll('[data-v]')];
const get=k=>{try{return localStorage[k]}catch{}},put=(k,v)=>{try{localStorage[k]=v}catch{}};
const rate=v=>{A.defaultPlaybackRate=A.playbackRate=v;for(const b of V)b.setAttribute('aria-pressed',+b.dataset.v===v)};rate(V.some(b=>b.dataset.v===get('rate'))?+get('rate'):1);
for(const b of V)b.onclick=()=>{rate(+b.dataset.v);put('rate',b.dataset.v)};
const pref=document.documentElement.lang!=='en'&&G.find(b=>b.dataset.l!=='en'&&b.dataset.l===get('lang'));if(pref)L.querySelector('.langs').prepend(pref);
for(const b of G)b.onclick=()=>{const on=b.getAttribute('aria-pressed')==='true';if(on){A.paused?A.play().catch(()=>{}):A.pause();return}
for(const x of G)x.setAttribute('aria-pressed',x===b);if(b.dataset.l!=='en')put('lang',b.dataset.l);const v=A.playbackRate;M.textContent=I;A.src=b.dataset.src;A.hidden=S.hidden=false;A.setAttribute('aria-label',b.textContent+' reading');rate(v);A.play().catch(()=>{})};
A.onerror=()=>{M.textContent='The audio could not be loaded. Please check your connection and try again.';for(const x of G)x.setAttribute('aria-pressed',false);A.hidden=S.hidden=true}}
