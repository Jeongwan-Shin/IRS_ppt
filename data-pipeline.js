/* RaPhy-AD training data generation (page 22).
   Left: the whole pipeline as a base map with the active stage highlighted.
   Right: one explanatory panel per click (shares the radar-encoder motion styles). */
(() => {
 'use strict';
 const V=window.RAPHY_DATA_VECTOR;
 const C={ink:'#182a3b',muted:'#6e7e8d',line:'#97a8b7',blue:'#418cb6',blueD:'#174f88',blueL:'#eaf2fb',green:'#78ad73',greenL:'#e7f0e1',
  purple:'#8a7cc4',purpleL:'#efecf9',orange:'#de8a2a',orangeL:'#fdf0e1',goldL:'#fff4d6',gray:'#f3f5f8'};
 const t=(x,y,v,size=16,fill=C.ink,extra='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${v}</text>`;
 const tc=(x,y,v,size,fill,extra='')=>t(x,y,v,size,fill,'text-anchor="middle" '+extra);
 const box=(x,y,w,h,fill,stroke,rx=8,sw=1.4,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${extra}/>`;
 const d=s=>`style="--d:${s}s"`;
 const arr=(x1,y1,x2,y2,id)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${C.line}" stroke-width="2" fill="none" marker-end="url(#${id}-m)"/>`;
 const W=750,X0=450;

 /* Simple line glyphs for the dataset modalities. */
 const glyph={
  camera:(x,y,c=C.blue)=>`<g transform="translate(${x} ${y})" fill="none" stroke="${c}" stroke-width="2"><rect x="-11" y="-7" width="16" height="14" rx="3"/><path d="M5 -3L11 -6V6L5 3"/></g>`,
  radar:(x,y,c=C.blue)=>`<g transform="translate(${x} ${y})" fill="none" stroke="${c}" stroke-width="2"><circle r="10"/><circle r="5.5"/><path d="M0 0L7 -7"/><circle r="1.6" fill="${c}"/></g>`,
  ego:(x,y,c=C.blue)=>`<g transform="translate(${x} ${y})" fill="none" stroke="${c}" stroke-width="2"><path d="M-10 5A10 10 0 0 1 10 5"/><path d="M0 5L5 -4"/></g>`,
  meta:(x,y,c=C.blue)=>`<g transform="translate(${x} ${y})" fill="none" stroke="${c}" stroke-width="2"><rect x="-8" y="-10" width="16" height="20" rx="2.5"/><path d="M-4 -3H4M-4 2H4M-4 7H1"/></g>`
 };

 /* ---------- Left: pipeline base map ---------- */
 function pipeline(id){
  const mods=[['camera','카메라'],['radar','레이더'],['ego','자차 상태'],['meta','메타데이터']];
  const scen=['차로 변경','보행자/자전거','교차로','끼어들기','교통 혼잡','주차','안개 / 눈','야간'];
  const tasks=['객체 탐지','주변 객체 궤적','자차 궤적','장면 설명','Physical CoT','질의응답 (QA)'];
  return `<g class="re-stage" data-re-stage="1">${box(0,0,400,96,'#f6f9fc','#c9d6e2',12)}${tc(200,22,'NVIDIA PhysicalAI-AV',14,C.ink,'font-weight="700"')}${tc(200,48,'주행 클립 160,761개',22,C.blueD,'font-weight="700"')}${mods.map(([g,l],i)=>glyph[g](58+i*95,66)+tc(58+i*95,90,l,11.5,C.ink)).join('')}</g>
   ${arr(200,98,200,110,id)}
   <g class="re-stage" data-re-stage="2">${box(0,112,400,148,'#f6f9fc','#c9d6e2',12)}${t(12,134,'① 롱테일 시나리오 선별',14,C.ink,'font-weight="700"')}
    ${[['VLM','장면 설명'],['사람','시드 클립 1,000개'],['RAG','시나리오 확장']].map(([a,b],i)=>box(10+i*130,144,120,48,'#fff','#c9d6e2',7)+tc(70+i*130,164,a,13.5,C.ink,'font-weight="700"')+tc(70+i*130,182,b,10.5,C.muted)).join('')}${[0,1].map(i=>tc(135+i*130,172,'→',12,C.muted)).join('')}
    ${scen.map((s,i)=>tc(52+(i%4)*99,214+Math.floor(i/4)*20,s,10.5,C.ink)).join('')}${tc(200,252,'다양하고 어려운 시나리오를 찾아 확장',10,C.muted)}</g>
   ${arr(200,262,200,274,id)}
   <g class="re-stage" data-re-stage="3">${box(0,276,400,134,'#f6f9fc','#c9d6e2',12)}${t(12,298,'② 멀티태스크 데이터 생성',14,C.ink,'font-weight="700"')}${box(10,306,380,22,'#1f3348','none',6,0)}${tc(200,321,'프로그램 기반 + LLM 보조 생성',11.5,'#fff','font-weight="600"')}
    ${tasks.map((s,i)=>box(10+(i%3)*128,334+Math.floor(i/3)*36,124,32,'#fff','#c9d6e2',6)+tc(72+(i%3)*128,354+Math.floor(i/3)*36,s,10.5,C.ink,'font-weight="600"')).join('')}</g>
   ${arr(200,412,200,424,id)}
   <g class="re-stage" data-re-stage="4">${box(0,426,400,72,'#f6f9fc','#c9d6e2',12)}${tc(200,444,'멀티모달 지시–응답 쌍',11.5,C.muted)}${tc(200,468,'2,984,608',21,C.blueD,'font-weight="700"')}${tc(200,488,'레이더 인식 SFT 데이터셋',12,C.ink,'font-weight="700"')}</g>`;
 }

 const head=(n,title)=>`${box(0,0,104,32,C.blueL,C.blue,16,1.4)}${tc(52,22,n,15,C.blueD,'font-weight="700"')}${t(118,24,title,24,C.ink,'font-weight="700"')}`;
 const panel=(step,html)=>`<g class="re-sub" data-re-sub="${step}">${html}</g>`;
 const video=(x,y,w,h,src,label)=>`<foreignObject x="${x}" y="${y}" width="${w}" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml" class="dp-video"><video src="${src}" muted loop playsinline preload="metadata" aria-label="${label}"></video></div></foreignObject>`;

 // Step 1: the dataset and its sensor videos.
 function datasetView(){
  const stats=[['306,151','클립 수 (각 20초)'],['약 1,700시간','주행 분량'],['25 · 2,500+','국가 · 도시 수'],['160,761','레이더 포함 클립']];
  return panel(2,`${head('데이터셋','NVIDIA PhysicalAI-AV')}
   <g class="re-a" ${d(.1)}>${video(0,50,368,207,'assets/nvidia-dataset/multi_camera.mp4','Multi-camera driving video')}${box(0,50,368,207,'none','#c9d6e2',8,1.2)}${glyph.camera(14,276)}${t(32,282,'멀티 카메라',17,C.ink,'font-weight="700"')}${t(152,282,'카메라 7대 · 1080p · 30 fps',14,C.muted)}</g>
   <g class="re-a" ${d(.35)}>${video(382,50,368,207,'assets/nvidia-dataset/multi_radar.mp4','Multi-radar point cloud video')}${box(382,50,368,207,'none','#c9d6e2',8,1.2)}${glyph.radar(398,276)}${t(416,282,'멀티 레이더',17,C.ink,'font-weight="700"')}${t(522,282,'레이더 최대 10개 · 3D 포인트',14,C.muted)}</g>
   ${stats.map(([a,b],i)=>`<g class="re-drop" ${d(.8+i*.15)}>${box(i*190,306,178,74,C.blueL,C.blue,12,1.2)}${tc(89+i*190,338,a,22,C.blueD,'font-weight="700"')}${tc(89+i*190,364,b,14,C.ink)}</g>`).join('')}
   <g class="re-a" ${d(1.5)}>${tc(W/2,414,'대규모 실제 주행 데이터: 멀티 카메라, LiDAR, 레이더, 자차 움직임, 풍부한 메타데이터.',16,C.muted)}</g>
   <g class="re-a" ${d(1.8)}>${box(70,430,W-140,52,C.goldL,'#d9a21e',12,1.4)}${tc(W/2,462,'RaPhy-AD는 레이더가 포함된 클립 160,761개를 사용함.',18,C.ink,'font-weight="700"')}</g>`);
 }

 /* Clear top-down scenario tiles (160 x 96). Ego = blue, key agent = orange. */
 function scene(id,type,x,y){
  const Wt=160,Ht=96,ego='#2f6fb3',oth='#8f9caa',key='#de8a2a';
  const car=(cx,cy,c,rot=0,op=1)=>`<g transform="translate(${cx} ${cy}) rotate(${rot})" opacity="${op}"><rect x="-7" y="-12" width="14" height="24" rx="4" fill="${c}"/><rect x="-5" y="-7" width="10" height="5" rx="1.5" fill="#fff" fill-opacity=".75"/></g>`;
  const arrow=(dd,c)=>`<path d="${dd}" fill="none" stroke="${c}" stroke-width="2.4" stroke-dasharray="5 4" stroke-linecap="round" marker-end="url(#${id}-${c===key?'sk':'sb'})"/>`;
  const vroad=(x1,x2,fill='#c3ced8')=>`<rect x="${x1}" y="0" width="${x2-x1}" height="${Ht}" fill="${fill}"/>`;
  const dash=(xx,c='#fff',op=1)=>`<path d="M${xx} 0V${Ht}" stroke="${c}" stroke-width="2" stroke-dasharray="8 7" opacity="${op}"/>`;
  const person=(px,py,c)=>`<g stroke="${c}" stroke-width="2.4" stroke-linecap="round" fill="none"><circle cx="${px}" cy="${py-9}" r="3.4" fill="${c}" stroke="none"/><path d="M${px} ${py-5}V${py+3}M${px} ${py+3}L${px-4} ${py+10}M${px} ${py+3}L${px+4} ${py+10}M${px-5} ${py-2}H${px+5}"/></g>`;
  const bike=(bx,by,c)=>`<g stroke="${c}" stroke-width="2" fill="none"><circle cx="${bx-7}" cy="${by+5}" r="5"/><circle cx="${bx+7}" cy="${by+5}" r="5"/><path d="M${bx-7} ${by+5}L${bx-2} ${by-3}H${bx+5}L${bx+7} ${by+5}M${bx-2} ${by-3}L${bx+1} ${by+5}"/><circle cx="${bx}" cy="${by-11}" r="3" fill="${c}" stroke="none"/><path d="M${bx} ${by-8}L${bx-1} ${by-3}"/></g>`;
  let bg='#e7eef4',body='';
  switch(type){
   case 'keep':body=vroad(36,124)+dash(80)+car(58,22,oth)+car(58,76,ego)+arrow('M58 62V40',ego);break;
   case 'startstop':body=vroad(36,124)+dash(80,'#fff',.6)+`<rect x="36" y="44" width="44" height="5" fill="#fff"/>`+`<circle cx="138" cy="22" r="9" fill="#c0695f"/><rect x="134" y="19" width="8" height="6" fill="#fff"/>`+car(58,70,ego)+arrow('M58 56V22',ego);break;
   case 'snow':bg='#dfe6ec';body=vroad(36,124,'#c3ccd5')+dash(80,'#fff',.8)+car(58,26,oth)+car(58,76,ego)+[[12,10],[28,34],[46,8],[70,26],[94,12],[112,40],[134,18],[150,46],[18,66],[146,78],[124,62],[8,86],[64,52],[100,70],[30,88],[140,92]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2.4" fill="#fff" stroke="#b8c4cf" stroke-width=".6"/>`).join('');break;
   case 'lane':body=vroad(36,124)+dash(80)+car(58,22,oth)+car(58,74,ego)+arrow('M58 60Q58 44 96 34',ego);break;
   case 'pedestrian':body=vroad(36,124)+dash(80,'#fff',.6)+[...Array(7)].map((_,k)=>`<rect x="${40+k*12}" y="26" width="7" height="18" fill="#fff"/>`).join('')+person(104,36,key)+arrow('M96 36H62',key)+bike(144,62,key)+car(58,76,ego);break;
   case 'intersection':body=vroad(58,102)+`<rect x="0" y="28" width="${Wt}" height="40" fill="#c3ced8"/><path d="M0 48H58M102 48H${Wt}" stroke="#fff" stroke-width="2" stroke-dasharray="8 7"/>`+car(30,58,oth,90)+car(91,84,ego)+arrow('M91 70Q91 40 132 38',ego);break;
   case 'cutin':body=vroad(36,124)+dash(80)+car(58,76,ego)+car(102,46,key,-28)+arrow('M96 34Q84 18 62 14',key);break;
   case 'dense':body=vroad(20,140)+dash(60)+dash(100)+[[40,16],[40,58],[80,30],[120,12],[120,52],[40,98],[120,92]].map(([a,b])=>car(a,b,oth)).join('')+car(80,74,ego);break;
   case 'parking':bg='#dfe6ec';body=`<rect x="0" y="0" width="${Wt}" height="50" fill="#cbd5de"/>`+[20,48,76,104,132,160].map(xx=>`<path d="M${xx-6} 4V48" stroke="#fff" stroke-width="2"/>`).join('')+car(28,26,oth)+car(56,26,oth)+car(112,26,oth)+car(140,26,oth)+`<rect x="70" y="6" width="28" height="42" fill="none" stroke="${ego}" stroke-width="1.6" stroke-dasharray="4 3"/>`+car(84,78,ego)+arrow('M84 64V40',ego);break;
   case 'fog':bg='#d8dee4';body=vroad(36,124,'#b5c0ca')+dash(80,'#fff',.6)+car(58,20,oth,0,.35)+car(58,76,ego)+`<rect x="0" y="0" width="${Wt}" height="56" fill="#f4f6f8" fill-opacity=".72"/>`+[[14,12],[30,40],[50,8],[72,30],[96,14],[110,44],[132,22],[148,50],[20,70],[140,80],[122,66],[8,88]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2.3" fill="#fff" stroke="#c7d1da" stroke-width=".6"/>`).join('');break;
   case 'night':bg='#1c2b3b';body=vroad(36,124,'#33465a')+dash(80,'#9fb2c4',.5)+`<path d="M52 64L36 8H74L64 64Z" fill="#ffe58a" fill-opacity=".38"/>`+car(58,18,'#5d6f82')+`<rect x="51" y="27" width="4" height="3" fill="#ff5a5a"/><rect x="61" y="27" width="4" height="3" fill="#ff5a5a"/>`+car(58,76,ego)+`<circle cx="140" cy="18" r="9" fill="#ffe58a"/><circle cx="145" cy="14" r="8" fill="${bg}"/>`;break;
  }
  return `<g transform="translate(${x} ${y})"><clipPath id="${id}-c-${type}"><rect width="${Wt}" height="${Ht}" rx="8"/></clipPath><g clip-path="url(#${id}-c-${type})"><rect width="${Wt}" height="${Ht}" fill="${bg}"/>${body}</g><rect width="${Wt}" height="${Ht}" rx="8" fill="none" stroke="#c9d6e2" stroke-width="1.2"/></g>`;
 }

 // Step 2: long-tail scenario selection.
 function longTailView(id){
  const steps=[['VLM','장면 설명','vlm'],['사람','시드 클립 1,000개','person'],['RAG','시나리오 확장','search']];
  const scen=[['차로 변경','lane'],['보행자 / 자전거','pedestrian'],['교차로','intersection'],['끼어들기','cutin'],['교통 혼잡','dense'],['주차','parking'],['안개 / 눈','fog'],['야간','night']];
  return panel(3,`${head('Step ①','롱테일 시나리오 선별')}
   ${steps.map(([a,b,ic],i)=>`<g class="re-drop" ${d(.15+i*.35)}>${box(i*258,54,234,124,'#fff','#c9d6e2',12,1.4)}${V.icon(id,ic,i*258+97,66,40,36)}${tc(i*258+117,134,a,21,C.ink,'font-weight="700"')}${tc(i*258+117,160,b,15,C.muted)}</g>`).join('')}
   ${[0,1].map(i=>`<g class="re-a" ${d(.4+i*.35)}>${arr(236+i*258,116,254+i*258,116,id)}</g>`).join('')}
   ${scen.map(([l,ty],i)=>{const x=(i%4)*190,y=206+Math.floor(i/4)*128;return `<g class="re-pop" ${d(1.2+i*.08)}>${scene(id,ty,x+10,y-8)}${tc(x+90,y+110,l,15,C.ink,'font-weight="600"')}</g>`;}).join('')}
   <g class="re-a" ${d(2)}>${tc(W/2,486,'다양하고 어려운 주행 시나리오를 찾아내고 확장함.',17,C.blueD,'font-weight="700"')}</g>`);
 }

 // Step 3: multi-task data generation.
 function multiTaskView(id){
  const tasks=[['객체 탐지','detect','객체의 거리, 각도, 속도'],['주변 객체 궤적','trajectory','주변 객체의 미래 움직임'],['자차 궤적','turn','자차의 미래 경로점'],['장면 설명','scene','장면과 상호작용 요약'],['Physical CoT','reason','물리량에 근거한 추론 과정'],['질의응답 (QA)','chat','주행 관련 질문과 답변']];
  return panel(4,`${head('Step ②','멀티태스크 데이터 생성')}
   <g class="re-a" ${d(.1)}>${box(0,52,150,96,'#fff','#c9d6e2',12,1.4)}${V.icon(id,'database',55,62,40,40)}${tc(75,124,'클립 + 메타데이터',15,C.ink,'font-weight="650"')}</g>
   <g class="re-a" ${d(.35)}>${arr(154,100,196,100,id)}</g>
   <g class="re-grow" ${d(.5)}>${box(200,70,550,60,'#1f3348','none',12,0)}${tc(475,107,'프로그램 기반 + LLM 보조 생성',20,'#fff','font-weight="700"')}</g>
   ${tasks.map(([a,ic,b],i)=>{const x=(i%3)*254,y=170+Math.floor(i/3)*150;return `<g class="re-drop" ${d(1+i*.15)}>${box(x,y,240,134,'#fff','#c9d6e2',12,1.4)}${V.icon(id,ic,x+100,y+14,40,38)}${tc(x+120,y+80,a,18,C.ink,'font-weight="700"')}${tc(x+120,y+106,b,13.5,C.muted)}</g>`;}).join('')}`);
 }

 // Step 4: resulting radar-aware SFT dataset.
 function outputView(){
  return panel(5,`${head('결과','레이더 인식 SFT 데이터셋')}
   <g class="re-a" ${d(.1)}>${tc(W/2,120,'멀티모달 지시–응답 쌍',22,C.muted,'font-weight="600"')}</g>
   <g class="re-pop" ${d(.3)}><text data-dp-count x="${W/2}" y="210" font-size="76" fill="${C.blueD}" font-weight="800" text-anchor="middle">2,984,608</text></g>
   <g class="re-a" ${d(.9)}>${tc(W/2,262,'레이더 인식 SFT 데이터셋',26,C.ink,'font-weight="700"')}</g>
   <g class="re-a" ${d(1.3)}>${[['160,761','레이더 포함 클립'],['6','태스크 종류'],['1,210','별도 테스트 클립']].map(([a,b],i)=>`${box(30+i*240,300,210,92,C.blueL,C.blue,12,1.2)}${tc(135+i*240,340,a,26,C.blueD,'font-weight="700"')}${tc(135+i*240,370,b,15,C.ink)}`).join('')}</g>
   <g class="re-a" ${d(1.7)}>${tc(W/2,440,'테스트 클립은 따로 분리해 두고 학습에는 전혀 사용하지 않음.',17,C.muted)}</g>`);
 }

 const steps=['Title only','Training data pipeline','Dataset · NVIDIA PhysicalAI-AV','① Long-tail scenario selection','② Multi-task data generation','Output · radar-aware SFT dataset'];
 const stageOf=[0,0,1,2,3,4];
 function render(s,edit){
  const id='dp-'+s.id.replace(/[^a-z0-9-]/gi,'');
  return `<div class="alignment-heading re-heading">${edit('title',s.title,'h1','alignment-title')}</div><div class="re-viewport alignment-viewport"><svg class="re-svg" viewBox="0 0 1200 500" role="group" aria-label="Training data generation pipeline: NVIDIA PhysicalAI-AV clips, long-tail scenario selection, multi-task data generation and a radar-aware SFT dataset" xmlns="http://www.w3.org/2000/svg">
   ${V.definitions(id)}<defs><marker id="${id}-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${C.line}"/></marker><marker id="${id}-sb" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#2f6fb3"/></marker><marker id="${id}-sk" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#de8a2a"/></marker></defs>
   <g class="re-left">${pipeline(id)}</g><g class="re-divider"><path d="M425 10V490" stroke="#dfe5eb" stroke-width="1.5"/></g>
   <g class="re-right" transform="translate(${X0} 0)">${datasetView()}${longTailView(id)}${multiTaskView(id)}${outputView()}</g></svg></div>
   <div class="alignment-tools"><button class="scene-button" data-scene-reset>Reset</button><span class="scene-state" aria-live="polite"></span><button class="scene-button scene-advance" data-scene-next>Reveal next</button></div>`;
 }
 function countUp(el){const n=el.querySelector('[data-dp-count]');if(!n)return;const end=2984608,t0=performance.now();cancelAnimationFrame(el._dpRaf);const tick=now=>{const p=Math.min(1,(now-t0-300)/1400);const v=p<=0?0:Math.round(end*(1-Math.pow(1-p,3)));n.textContent=v.toLocaleString('en-US');if(p<1)el._dpRaf=requestAnimationFrame(tick);};el._dpRaf=requestAnimationFrame(tick);}
 function update(el,step,editing){
  const last=steps.length-1,n=editing?last:Math.max(0,Math.min(last,step)),prev=el.dataset.reStep;
  el.classList.add('radar-encoder-slide','data-pipeline-slide');el.dataset.reStep=String(n);el.dataset.reStage=String(stageOf[n]);
  el.querySelectorAll('[data-re-sub]').forEach(g=>{const on=Number(g.dataset.reSub)===n;if(on&&!g.classList.contains('on'))void g.getBoundingClientRect();g.classList.toggle('on',on);
   g.querySelectorAll('video').forEach(v=>{if(on&&!editing){v.currentTime=0;v.play().catch(()=>{});}else v.pause();});});
  el.querySelectorAll('[data-re-stage]').forEach(g=>g.classList.toggle('active',Number(g.dataset.reStage)===stageOf[n]));
  if(n===5&&prev!=='5'&&!editing)countUp(el);
  const st=el.querySelector('.scene-state');if(st)st.textContent=`${step+1} / ${steps.length} · ${steps[n]}`;
  const next=el.querySelector('[data-scene-next]');if(next){next.disabled=editing;next.textContent=step===last?'Next slide':'Reveal next';}
 }
 window.RAPHY_SCENES.data={render,maxStep:steps.length-1,update};
 window.RAPHY_SCENE_TILE=(id,type,x,y)=>scene(id,type,x,y);
 window.RAPHY_SCENE_TILE_DEFS=id=>`<marker id="${id}-sb" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#2f6fb3"/></marker><marker id="${id}-sk" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#de8a2a"/></marker>`;
})();
