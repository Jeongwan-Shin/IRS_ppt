/* Full-bleed slides rendered from the ETRI seminar pptx, with GIFs and videos laid over their original positions. */
(() => {
 'use strict';
 const M='assets/etri/media/';
 const pos=it=>`left:${it.l}%;top:${it.t}%;width:${it.w}%;height:${it.h}%`;
 function media(it){
  const c=it.crop;
  const inner=c?`style="position:absolute;left:${-c.l/(1-c.l-c.r)*100}%;top:${-c.t/(1-c.t-c.b)*100}%;width:${100/(1-c.l-c.r)}%;height:${100/(1-c.t-c.b)}%;max-width:none"`:'';
  if(it.type==='gif')return `<div class="px-item" style="${pos(it)}"><img src="${M}${it.src}" alt="" ${inner} loading="lazy"></div>`;
  return `<div class="px-item px-video" style="${pos(it)}" data-demo-interactive><video src="${M}${it.src}" ${it.poster?`poster="${M}${it.poster}"`:''} ${inner} playsinline controls preload="none"></video></div>`;
 }
 const NO_NUM=/\/s(08|14|22|34|54|63)\.jpg/;
 function pgno(s,p){if(NO_NUM.test(p.img||''))return '';const ids=window.IRSLAB_DECK_IDS||[];const n=ids.indexOf(s.id)+1;return n>0?`<div class="px-pgno"><span>${n}</span></div>`:'';}
 function render(s){
  const d=(window.ETRI_PPTX_SLIDES||[]).find(x=>x.id===s.id);const p=s.pptx||(d&&d.pptx)||{items:[]};
  const steps=(p.steps||[]).map((src,i)=>`<img class="px-bg px-step" data-px-step="${i+1}" src="${src}" onerror="if(!this.dataset.retry){this.dataset.retry=1;setTimeout(()=>{this.src=this.getAttribute('src').split('#')[0]+(this.getAttribute('src').includes('?')?'&':'?')+'t='+Date.now()},400)}" alt="">`).join('');
  return `<div class="pptx-full"><img class="px-bg" src="${p.img}" onerror="if(!this.dataset.retry){this.dataset.retry=1;setTimeout(()=>{this.src=this.getAttribute('src').split('#')[0]+(this.getAttribute('src').includes('?')?'&':'?')+'t='+Date.now()},400)}" alt="${(s.title||'').replace(/"/g,'&quot;')}">${steps}${p.items.map(media).join('')}${pgno(s,p)}</div>`;
 }
 function update(el,step){el.classList.add('pptx-slide');el.querySelectorAll('.px-step').forEach(img=>img.classList.toggle('on',Number(img.dataset.pxStep)<=step));}
 window.VLA_SCENES=window.VLA_SCENES||{};
 window.VLA_SCENES['pptx-slide']={render,maxStep:0,update};
 window.VLA_SCENES['pptx-slide-1']={render,maxStep:1,update};
 const pauseAll=()=>document.querySelectorAll('.pptx-full video').forEach(v=>{if(!v.closest('.slide.active'))v.pause();});
 addEventListener('hashchange',()=>setTimeout(pauseAll,0));
})();
