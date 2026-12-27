/* Print/PDF helper: open index.html?pdf=1 to lay out every slide at its final build step. */
(()=>{if(!/[?&]pdf=1/.test(location.search))return;
document.documentElement.classList.add('pdf-mode');
function reveal(){const els=[...document.getElementById('slides').children];const ids=window.IRSLAB_DECK_IDS||[];
els.forEach((el,i)=>{const s=window.POSTDOC_SLIDES.find(x=>x.id===ids[i]);if(!s)return;const reg=s.kind==='raphy'?window.RAPHY_SCENES:window.VLA_SCENES;const sc=reg&&reg[s.sceneKey];
if(sc&&sc.update){try{sc.update(el,sc.maxStep||0,false);}catch(e){}}
cancelAnimationFrame(el._dpRaf);el.querySelectorAll('[data-dp-count]').forEach(n=>n.textContent='2,984,608');el.querySelectorAll('.vla-reveal,.reveal,[data-step]').forEach(r=>r.classList.add('revealed'));
el.querySelectorAll('video').forEach(v=>{const src=v.getAttribute('src')||(v.querySelector('source')||{}).src||'';if(!/lrr-vs-lidar/.test(src)&&src){const rel=src.replace(location.origin+'/','').split('?')[0];v.removeAttribute('controls');v.preload='none';v.poster='_pdf/'+rel.replace(/\//g,'_').replace(/\.mp4$/,'.poster.jpg');v.removeAttribute('src');v.querySelectorAll('source').forEach(x=>x.remove());v.load();return;}v.removeAttribute('controls');v.muted=true;v.preload='auto';v.pause();const go=()=>{const t=/lrr-vs-lidar/.test(v.src)?15:Math.min(3,(v.duration||6)/2);try{v.currentTime=t;}catch(e){}};if(v.readyState>=1)go();else v.addEventListener('loadedmetadata',go,{once:true});});});
document.body.classList.add('pdf-ready');}
try{reveal();}catch(e){}window.addEventListener('load',()=>setTimeout(reveal,800));})();
