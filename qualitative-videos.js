/* RaPhy-AD qualitative results (page 27): the eight videos from the project page
   (https://raphy-ad.github.io/), in the same layout: selected-scene info, cinema player, scene picker.
   Each click / arrow step selects the next scene. */
(() => {
 'use strict';
 const root='assets/raphy-videos/';
 const V=[
  ['야간 · 좁은 길의 주차 차량','주차 차량이 늘어선 좁은 주택가 도로의 야간 주행. 레이더 관측, 물리 추론, 예측 궤적을 함께 보여줌.'],
  ['눈 · 교차로','눈 덮인 도로에서 교차로에 접근하는 장면. 교차로에 다가가는 동안 주변 장면, 레이더 측정값, 모델의 물리적 근거를 함께 보여줌.'],
  ['야간 · 고속 주행','시야가 제한된 야간 고속 주행. 레이더 관측과 예측 경로를 모델의 물리 추론과 함께 보여줌.'],
  ['눈 · 끼어드는 차량','눈길에서 다른 차량이 주행 장면에 들어오는 상황. 이 상호작용이 레이더 측정값, 물리적 근거, 궤적 예측에 어떻게 나타나는지 보여줌.'],
  ['무단횡단 보행자','보행자가 횡단보도가 아닌 곳을 건너는 상황. 보행자와의 상호작용을 레이더 관측, 모델의 주행 근거와 함께 보여줌.'],
  ['비 · 교차로 진입','비 오는 날 교차로에 진입하는 장면. 교차로에 다가가는 동안 카메라 영상, 레이더 측정값, 물리 추론을 함께 보여줌.'],
  ['눈 · 정차 차량 회피','눈 오는 날 정차한 차량 옆을 지나가는 장면. 주변 차량과 예측 경로를 레이더 관측, 모델의 물리적 근거와 함께 보여줌.'],
  ['정차 차량 감지','앞에 정차한 차량을 알아보는 장면. 물체의 거리와 상대 운동을 물리적 근거, 예측 궤적과 함께 보여줌.']
 ];
 const pad=n=>String(n).padStart(2,'0');
 function render(s,edit){
  return `<div class="alignment-heading qv-heading">${edit('title',s.title,'h1','alignment-title')}<span class="qv-count">정성 결과 영상 8개</span></div>
  <div class="qv-wrap" data-demo-interactive>
   <div class="qv-info" aria-live="polite"><span data-qv-number>장면 01 / 08</span><h3 data-qv-title>${V[0][0]}</h3><p data-qv-desc>${V[0][1]}</p></div>
   <div class="qv-cinema"><video data-qv-player muted loop playsinline preload="metadata" poster="${root}scene-01.jpg" src="${root}scene-01.mp4" aria-label="RaPhy-AD qualitative video 1 of 8"></video>
    <div class="qv-bar"><div><span class="qv-dot"></span><span data-qv-now>${V[0][0]}</span><span class="qv-frac" data-qv-frac>01 / 08</span></div><button type="button" data-qv-full>전체 화면 ⛶</button></div></div>
   <div class="qv-picker" role="group" aria-label="Choose a qualitative video">${V.map(([t],i)=>`<button type="button" class="qv-choice${i?'':' active'}" data-qv="${i}" aria-pressed="${!i}"><span class="qv-thumb"><img src="${root}scene-${pad(i+1)}.jpg" alt="" loading="lazy"><span class="qv-play" aria-hidden="true">▶</span><span class="qv-index">${pad(i+1)}</span></span><span class="qv-label">${t}</span></button>`).join('')}</div>
  </div>`;
 }
 function select(el,i,editing){
  const n=pad(i+1),p=el.querySelector('[data-qv-player]');if(!p)return;
  if(p.dataset.idx!==String(i)){p.pause();p.poster=`${root}scene-${n}.jpg`;p.src=`${root}scene-${n}.mp4`;p.dataset.idx=String(i);p.setAttribute('aria-label',`RaPhy-AD qualitative video ${i+1} of 8: ${V[i][0]}`);p.load();}
  el.querySelector('[data-qv-number]').textContent=`장면 ${n} / 08`;el.querySelector('[data-qv-title]').textContent=V[i][0];el.querySelector('[data-qv-desc]').textContent=V[i][1];
  el.querySelector('[data-qv-now]').textContent=V[i][0];el.querySelector('[data-qv-frac]').textContent=`${n} / 08`;
  el.querySelectorAll('[data-qv]').forEach(b=>{const on=Number(b.dataset.qv)===i;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
  if(!editing&&el.classList.contains('active')){const r=p.play();if(r)r.catch(()=>{});}
 }
 function update(el,step,editing){el.classList.add('qv-slide');select(el,Math.max(0,Math.min(7,step)),editing);}
 document.addEventListener('click',e=>{const b=e.target.closest('.qv-slide [data-qv]');if(b){const el=b.closest('.slide');el.dispatchEvent(new CustomEvent('postdoc:scene-step',{bubbles:true,detail:{step:Number(b.dataset.qv)}}));return;}
  const f=e.target.closest('.qv-slide [data-qv-full]');if(f){const v=f.closest('.qv-cinema').querySelector('video');(v.requestFullscreen||v.webkitRequestFullscreen||(()=>{})).call(v);}});
 // Pause the video when the slide is left.
 window.addEventListener('hashchange',()=>document.querySelectorAll('.qv-slide:not(.active) [data-qv-player]').forEach(v=>v.pause()));
 window.RAPHY_SCENES.qualitative={render,maxStep:7,update};
})();
