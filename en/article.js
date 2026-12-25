document.addEventListener('click',async e=>{
const c=e.target.closest('[data-ig]');
if(c){const f=document.createElement('iframe'),w=c.parentNode.clientWidth;f.src='https://www.instagram.com/reel/'+c.dataset.ig+'/embed/';f.title='Instagram video';f.allow='autoplay; encrypted-media; fullscreen';f.allowFullscreen=true;f.height=Math.round(Math.min(400,w)*1.25+209);c.replaceWith(f);f.focus();return}
const b=e.target.closest('.share button');if(!b)return;
const url=document.querySelector('link[rel=canonical]').href,title=document.querySelector('h1').textContent,say=b.parentNode.querySelector('span');
if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title,url})}catch{}return}
try{await navigator.clipboard.writeText(url);say.textContent='Link copied'}catch{say.textContent=url}});
