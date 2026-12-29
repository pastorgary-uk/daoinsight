// 閱讀統計：只在正式網站運作；不用 cookies；讀者可在 /privacy 停止統計
{const C='daoinsight',K='skipgc',off=()=>{try{return localStorage.getItem(K)==='t'}catch{return false}};
const send=()=>{if(!/^(www\.)?dao-insight\.com$/.test(location.hostname)||off()||navigator.webdriver||self!==top)return;
const c=document.querySelector('link[rel=canonical]'),q=new URLSearchParams,u=new URLSearchParams(location.search),k=new URLSearchParams;
for(const[n,v]of u)if(/^utm_/.test(n))k.set(n,v);
let r='';try{const x=new URL(document.referrer);if(!/(^|\.)dao-insight\.com$/.test(x.hostname))r=x.origin+x.pathname}catch{}
q.set('p',c?new URL(c.href).pathname:location.pathname);q.set('t',document.title);if(r)q.set('r',r);if(''+k)q.set('q','?'+k);q.set('rnd',Math.random().toString(36).slice(2,7));
navigator.sendBeacon&&navigator.sendBeacon('https://'+C+'.goatcounter.com/count?'+q)};
if(document.visibilityState==='visible')send();else document.addEventListener('visibilitychange',function f(){if(document.visibilityState==='visible'){document.removeEventListener('visibilitychange',f);send()}});
const b=document.getElementById('nocount');if(b){const s=b.nextElementSibling,show=()=>{const o=off();b.textContent=b.dataset[o?'on':'off'];s.textContent=s.dataset[o?'on':'off']};show();
b.onclick=()=>{try{off()?localStorage.removeItem(K):localStorage.setItem(K,'t');show()}catch{s.textContent=s.dataset.err}}}}
