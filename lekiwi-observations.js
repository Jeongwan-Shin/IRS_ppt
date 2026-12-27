/* Robotics page 34: the LeKiwi 플랫폼, radar verification setup and outdoor multi-target scene side by side.
   Next clicks move the outdoor scene to the far left and show the point cloud, then the range–azimuth map, large on the right. */
(() => {
 'use strict';
 const A='assets/vla/';
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const steps=['LeKiwi 플랫폼, radar verification and outdoor scene','Point cloud of the outdoor scene','Mark the two targets in the scene','Point-cloud detections checked','거리–방위각 맵 of the outdoor scene','Range–azimuth peaks checked'];
 const photo=(cls,src,alt,cap,extra='')=>`<figure class="lk-ph ${cls}"><div class="lk-img"><img src="${A}${src}" alt="${alt}">${extra}</div><figcaption>${cap}</figcaption></figure>`;
 // Red boxes on the outdoor photo (percent of the image): the tripod target and the person.
 const targets=`<span class="lk-box" style="left:40.6%;top:15.6%;width:7.4%;height:7.2%"></span><span class="lk-box" style="left:68%;top:14%;width:16.4%;height:19.6%"></span>`;
 const output=(cls,src,alt,title,text,extra='')=>`<figure class="lk-out ${cls}"><h2>${title}</h2><img src="${A}${src}" alt="${alt}"><figcaption>${text}${extra}</figcaption></figure>`;
 // Green check drawn at the end of the point-cloud sentence.
 const check=`<svg class="lk-check" viewBox="0 0 24 24" aria-label="checked" role="img"><circle cx="12" cy="12" r="10.5"/><path d="M6.8 12.4l3.4 3.4 7-7.4"/></svg>`;
 function render(s,edit){
  return `<div class="vla-heading">${edit('title',s.title,'h1','alignment-title')}${s.subtitle?edit('subtitle',s.subtitle,'p','alignment-subtitle'):''}</div>
  <div class="lk-stage" data-demo-interactive>
   ${photo('lk-p1','lekiwi-configuration.jpg','LeKiwi mobile manipulator with radar and cameras','LeKiwi 플랫폼')}
   ${photo('lk-p2','radar-gt-setup.jpg','TI AWR2944, corner reflector and laser distance meter','레이더 검증 환경')}
   ${photo('lk-p3','multi-target-scene.jpg','실외 다중 표적 장면 with the LeKiwi radar platform','실외 다중 표적 장면',targets)}
   ${output('lk-pc','point-cloud.jpg','Radar point-cloud output of the outdoor scene','Point cloud','학습용 표현을 정하기 전에 포인트 클라우드 검출 결과를 확인.',check)}
   ${output('lk-ra','range-azimuth.jpg','Radar range–azimuth heatmap of the outdoor scene','거리–방위각 맵','거리–방위각 피크로 표적 분리와 배경 반응을 확인.',check)}
  </div>
  <div class="alignment-tools vla-tools"><button class="scene-button" data-scene-reset>Reset</button><span class="scene-state" aria-live="polite"></span><button class="scene-button scene-advance" data-scene-next>Reveal next</button></div>`;
 }
 function update(el,step,editing){
  const last=steps.length-1,n=editing?0:Math.max(0,Math.min(last,step));
  el.classList.add('vla-slide','lk-slide');el.dataset.lk=String(n);
  const st=el.querySelector('.scene-state');if(st)st.textContent=`${step+1} / ${steps.length} · ${steps[n]}`;
  const next=el.querySelector('[data-scene-next]');if(next){next.disabled=editing;next.textContent=step===last?'Next slide':'Reveal next';}
 }
 window.VLA_SCENES['lekiwi-observations']={render,maxStep:steps.length-1,update};
})();
