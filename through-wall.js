/* Through-wall cube check: three wall types, one video each. Click 1-3 plays the matching video;
   the picker below selects one directly. Layout and styles follow the qualitative-video page. */
(() => {
 'use strict';
 const root='assets/through-wall/';
 const V=[
  ['foam-board','우드락','불투명한 벽 1개','카메라에는 흰 벽만 보이지만, 레이더 포인트는 벽 너머에도 찍힘.'],
  ['acrylic','아크릴','투명한 벽 1개','카메라로도 벽 너머가 보이는 조건. 레이더 포인트도 벽 너머에 찍힘.'],
  ['foam-acrylic','우드락 + 아크릴','벽 2개','벽을 두 겹으로 세워 카메라 시야가 가려진 조건에서도 레이더 포인트는 벽 너머에 찍힘.']
 ];
 const INTRO=['실험 방법','로봇이 제자리에서 자유롭게 회전하며 벽 너머에 큐브가 있는지 확인','벽의 종류를 바꿔 가며 실험: 우드락, 아크릴, 우드락 + 아크릴'];
 // Drawn over the video in its own pixels, so it stays aligned at any size and in full screen.
 const tag=(k,t)=>`<g class="tw-tag tw-tag-${k}" data-tw-tag="${k}"><circle r="${{w:21,a:16,c:25}[k]}"/><text x="${k==='c'?32:k==='a'?-24:-29}" y="9" text-anchor="${k==='c'?'start':'end'}">${t}</text></g>`;
 const OVERLAY=`<svg class="tw-overlay" viewBox="0 0 2896 578" aria-hidden="true">
   <g class="tw-turn" data-tw-turn transform="translate(872 500)"><path class="tw-turn-halo" d="M-92 -22A104 34 0 1 0 92 -22"/><path d="M-92 -22A104 34 0 1 0 92 -22"/><path class="tw-tip tw-tip-l" d="M66 -20L98 -30L112 0"/><path class="tw-tip tw-tip-r" d="M-66 -20L-98 -30L-112 0"/><text x="-126" y="22" text-anchor="end">제자리 회전</text></g>
   ${tag('c','큐브')}${tag('a','아크릴')}${tag('w','')}</svg>`;
 const WALL=['우드락','아크릴','우드락'];
 function place(el){
  const p=el.querySelector('[data-qv-player]'),i=V.findIndex(v=>v[0]===(p.dataset.file||V[0][0])),k=window.THROUGH_WALL_TRACKS[V[i][0]];
  const f=Math.min(k.r.length-1,Math.max(0,p.currentTime*10)),a=Math.floor(f),b=Math.min(k.r.length-1,a+1),u=f-a;
  ['w','a','c'].forEach(n=>{const g=el.querySelector(`[data-tw-tag="${n}"]`);g.style.display=k[n]?'':'none';if(!k[n])return;const q=d=>k[n][a*2+d]+(k[n][b*2+d]-k[n][a*2+d])*u;g.setAttribute('transform',`translate(${q(0).toFixed(1)} ${q(1).toFixed(1)})`);});
  ['w','a','c'].forEach(n=>{const g=el.querySelector(`[data-tw-tag="${n}"]`);g.style.opacity=(k.h[n]||[]).some(([x,y])=>a>=x&&a<=y)?0:1;});
  // With three tags, swap label sides on the left half so the texts do not cross the rings.
  const swap=!!k.a&&k.c[a*2]<k.a[a*2]-14,side=(n,left,gap)=>{const t=el.querySelector(`[data-tw-tag="${n}"] text`);t.setAttribute('x',left?-gap:gap);t.setAttribute('text-anchor',left?'end':'start');};
  side('a',!swap,24);side('c',swap,32);
  el.querySelector('[data-tw-tag="w"] text').textContent=WALL[i];
  el.querySelector('[data-tw-turn]').dataset.dir=String(k.r[a]);
 }
 // Follow the video while it plays; one loop per slide element.
 function follow(el){
  if(el.twFollow)return;el.twFollow=true;
  const tick=()=>{const p=el.querySelector('[data-qv-player]');if(!p||p.paused||!el.isConnected){el.twFollow=false;return;}place(el);requestAnimationFrame(tick);};
  requestAnimationFrame(tick);
 }
 function render(s,edit){
  return `<div class="alignment-heading qv-heading">${edit('title',s.title,'h1','alignment-title')}</div>
  <div class="qv-wrap" data-demo-interactive>
   <div class="qv-info" aria-live="polite"><span data-tw-number></span><h3 data-tw-title></h3><p data-tw-desc></p></div>
   <div class="qv-cinema"><div class="tw-stage" data-tw-stage><video data-qv-player muted loop playsinline preload="metadata" poster="${root}${V[0][0]}.jpg" src="${root}${V[0][0]}.mp4"></video>${OVERLAY}<span class="tw-big" aria-hidden="true">▶</span></div>
    <div class="tw-parts"><span>외부 촬영</span><span>레이더 포인트 (위에서 본 시점, 색은 신호 세기)</span><span>로봇 카메라</span></div>
    <div class="qv-bar"><div><span class="qv-dot"></span><span data-tw-now></span></div><button type="button" data-tw-full>전체 화면 ⛶</button></div></div>
   <div class="qv-picker tw-picker" role="group" aria-label="벽 종류 선택">${V.map(([f,t,d],i)=>`<button type="button" class="qv-choice" data-tw="${i+1}" aria-pressed="false"><span class="qv-thumb"><img src="${root}${f}.jpg" alt=""><span class="qv-play" aria-hidden="true">▶</span></span><span class="tw-label"><strong>${i+1}. ${t}</strong><small>${d}</small></span></button>`).join('')}</div>
  </div>`;
 }
 function update(el,step,editing){
  el.classList.add('qv-slide','tw-slide');
  const n=Math.max(0,Math.min(V.length,step)),v=V[Math.max(0,n-1)],p=el.querySelector('[data-qv-player]');if(!p)return;
  const put=(k,t)=>{el.querySelector(`[data-tw-${k}]`).textContent=t;};
  el.dataset.twStep=String(n);
  if((p.dataset.file||V[0][0])!==v[0]){p.pause();p.poster=`${root}${v[0]}.jpg`;p.src=`${root}${v[0]}.mp4`;p.load();}
  p.dataset.file=v[0];place(el);p.onplay=()=>follow(el);p.onseeked=()=>place(el);p.setAttribute('aria-label',`벽 너머 큐브 확인 영상: ${v[1]}`);
  put('number',n?`실험 ${n} / ${V.length}`:INTRO[0]);put('title',n?`${v[1]} 벽 너머 확인`:INTRO[1]);put('desc',n?v[3]:INTRO[2]);put('now',n?v[1]:'클릭하면 첫 번째 영상이 재생됩니다');
  el.querySelectorAll('[data-tw]').forEach(b=>{const on=Number(b.dataset.tw)===n;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
  if(n&&!editing&&el.classList.contains('active')){const r=p.play();if(r)r.catch(()=>{});}else p.pause();
 }
 const jump=(el,step)=>el.dispatchEvent(new CustomEvent('postdoc:scene-step',{bubbles:true,detail:{step}}));
 document.addEventListener('click',e=>{
  const b=e.target.closest('.tw-slide [data-tw]');if(b){const el=b.closest('.slide'),p=el.querySelector('[data-qv-player]');p.currentTime=0;jump(el,Number(b.dataset.tw));return;}
  const f=e.target.closest('.tw-slide [data-tw-full]');if(f){const g=f.closest('.qv-cinema').querySelector('[data-tw-stage]');(g.requestFullscreen||g.webkitRequestFullscreen||(()=>{})).call(g);return;}
  const st=e.target.closest('.tw-slide [data-tw-stage]');if(!st)return;
  const el=st.closest('.slide'),p=st.querySelector('video');
  if(el.dataset.twStep==='0')jump(el,1);else if(p.paused)p.play().catch(()=>{});else p.pause();
 });
 // Pause once the deck has switched to another slide.
 window.addEventListener('hashchange',()=>setTimeout(()=>document.querySelectorAll('.tw-slide:not(.active) [data-qv-player]').forEach(v=>v.pause()),0));
 window.RAPHY_SCENES['through-wall']={render,maxStep:V.length,update};
})();
