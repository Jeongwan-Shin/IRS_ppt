/* Three families of autonomous-driving models (modular, end-to-end, foundation model).
   Every box, arrow, label and picture is drawn here as SVG, so all of it can be edited. */
(() => {
 'use strict';
 const BLUE=['#bdd7ee','#2e75b6'],PINK=['#f8cbd0','#d9777f'],GREEN=['#e8f1da','#7ba046'];

 /* ---------- diagram parts ---------- */
 const text=(x,y,v,size=17,extra='')=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" ${extra}>${v}</text>`;
 const label=(x,y,v)=>text(x,y,v,15.5,'font-style="italic" fill="#333"');
 const caption=(y,v)=>text(519,y,v,17,'font-weight="650" style="font-family:inherit"');
 const panel=(y,h)=>`<rect x="8" y="${y}" width="1022" height="${h}" rx="20" fill="#f0f1f3" stroke="#d5d9de"/>`;
 function box(x,y,w,h,lines,[fill,stroke]=BLUE,size=18){
  const a=[].concat(lines),lh=size*1.17,y0=y+h/2-(a.length-1)*lh/2+size*.35;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>${a.map((t,i)=>text(x+w/2,y0+i*lh,t,size)).join('')}`;
 }
 const arrow=(x1,x2,y)=>`<path d="M${x1} ${y}H${x2-6}" stroke="#111" stroke-width="1.8" stroke-dasharray="2.4 2"/><path d="M${x2-7} ${y-4.2}L${x2} ${y}L${x2-7} ${y+4.2}Z" fill="#111"/>`;
 const block=(x,y)=>`<path d="M${x} ${y-13}h24v-11l23 24l-23 24v-11h-24z" fill="url(#adp-arrow)"/>`;
 const features=(x,y)=>[0,1,2].map(i=>`<rect x="${x+i*18}" y="${y-11}" width="18" height="22" fill="#bdd7ee" stroke="#5b7f9f" stroke-width="1.2"/>`).join('');
 const token=(x,y,[fill,stroke])=>`<rect x="${x}" y="${y}" width="18" height="18" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="1.7"/>`;
 const dots=(x,y)=>[0,6,12].map(d=>`<circle cx="${x}" cy="${y+d}" r="1.4" fill="#111"/>`).join('');
 const out=(x,y,sub,fill='#111')=>`<text x="${x}" y="${y}" font-size="20" font-weight="700" font-style="italic" fill="${fill}" style="font-family:Georgia,'Times New Roman',serif">O<tspan font-size="14" dy="5">${sub}</tspan></text>`;
 const pic=(id,x,y,w,h)=>`<use href="#adp-${id}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;

 /* ---------- pictures ---------- */
 const rear=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="1" rx="13" ry="2" fill="#000" opacity=".35"/><path d="M-12 0v-9l3-2 3-7h12l3 7 3 2v9z" fill="${c}"/><path d="M-7.5-11l2-5h11l2 5z" fill="#26323d"/><path d="M-12-7h4v2.5h-4zM8-7h4v2.5h-4z" fill="#d8402f"/><path d="M-11 0h4v2h-4zM7 0h4v2h-4z" fill="#111"/></g>`;
 const side=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0v-8l7-2 6-7h15l8 7 8 2v8z" fill="${c}"/><path d="M-12-10l5-5h5v5zM0-15h5l6 5H0z" fill="#26323d"/><circle cx="-13" cy="0" r="4" fill="#111"/><circle cx="13" cy="0" r="4" fill="#111"/></g>`;
 const tree=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-1 0v-10h2V0z" fill="#5c4a3a"/><circle cy="-14" r="7" fill="#4f6b45"/><circle cx="-5" cy="-11" r="5" fill="#45603d"/><circle cx="5" cy="-11" r="5" fill="#5a784f"/></g>`;
 const tower=(x,w,top,c)=>`<rect x="${x}" y="${top}" width="${w}" height="${34-top}" fill="${c}"/>${Array.from({length:Math.floor((32-top)/5)},(_,i)=>`<path d="M${x+2} ${top+3+i*5}h${w-4}" stroke="#fff" stroke-width="1.5" stroke-dasharray="2 1.6" opacity=".45"/>`).join('')}`;
 function tile(i,inner,road='<path d="M34 34h16L84 60H0z" fill="#6d7378"/><path d="M42 37v4M42 44v5M42 53v7" stroke="#fff" stroke-width="1.6"/>'){
  const x=4+(i%3)*87,y=4+Math.floor(i/3)*63;
  return `<svg x="${x}" y="${y}" width="84" height="60" viewBox="0 0 84 60"><rect width="84" height="60" fill="#8b9094"/><rect width="84" height="35" fill="url(#adp-sky)"/><rect y="34" width="84" height="5" fill="#a9a79d"/>${road}${inner}</svg>`;
 }
 const flat='<rect y="38" width="84" height="22" fill="#6d7378"/><path d="M0 49h84" stroke="#fff" stroke-width="1.6" stroke-dasharray="9 6"/>';
 const camera=`<rect width="267" height="131" rx="4" fill="#fff"/>
  ${tile(0,tower(0,17,8,'#a58f7c')+tower(19,12,16,'#8f9aa5')+tree(60,37,.9)+tree(76,38,1.2)+rear(24,53,.8,'#d9dde0'))}
  ${tile(1,tower(0,14,14,'#97a1aa')+tower(68,16,5,'#b29b86')+tree(24,36,.7)+rear(42,43,.42,'#3c4a57')+rear(60,53,.8,'#eceff1')+'<path d="M58 4v14" stroke="#333" stroke-width="1.4"/><rect x="55.500" y="14" width="5" height="11" rx="1" fill="#222"/><circle cx="58" cy="22.500" r="1.500" fill="#49d17c"/>')}
  ${tile(2,tower(4,20,7,'#9c8877')+tree(34,37,.8)+'<path d="M46 48V20h32v28z" fill="#7b4f35"/><path d="M50 24h24v9H50z" fill="#96694a"/><circle cx="54" cy="49" r="4.500" fill="#111"/><circle cx="72" cy="49" r="4.500" fill="#111"/>',flat)}
  ${tile(3,tree(14,37,1)+tower(50,22,10,'#a8a29a')+side(38,52,1.35,'#e8ebed'),flat)}
  ${tile(4,tower(0,18,10,'#8e99a4')+tower(66,18,12,'#a58f7c')+tree(26,36,.7)+tree(58,36,.7)+rear(31,49,.6,'#49535c')+rear(56,56,.9,'#b33a30'))}
  ${tile(5,tower(0,24,6,'#b0a08e')+tower(27,14,15,'#8f9aa5')+tree(74,38,1.1)+side(44,53,1.25,'#c9ced2'),flat)}`;

 const person=(x,y,s,shirt,trousers,flip=1)=>`<g transform="translate(${x} ${y}) scale(${s*flip} ${s})" stroke-linecap="round" fill="none"><path d="M0-20L-5-10L-7 0M0-20L5-11L8-1" stroke="${trousers}" stroke-width="4"/><path d="M0-36V-21" stroke="${shirt}" stroke-width="9"/><path d="M-3-35L-8-26L-5-20M3-35L9-27" stroke="${shirt}" stroke-width="3"/><circle cy="-46" r="4.600" fill="#d9a987"/><path d="M-4.600-47a4.600 4.600 0 0 1 9.200 0z" fill="#2b211c"/></g>`;
 const perception=`<rect width="240" height="130" fill="#5b6166"/><rect width="240" height="56" fill="url(#adp-dusk)"/>
  <path d="M0 56V22h26v10h22v24zM240 56V16h-30v14h-18v26z" fill="#4a5560"/><path d="M4 28h18M4 36h18M4 44h40M214 24h22M214 33h22M196 42h40" stroke="#e9dca8" stroke-width="2.500" stroke-dasharray="3 3" opacity=".6"/>
  ${tree(66,57,1.500)}${tree(172,57,1.600)}${rear(118,60,.55,'#c5cbd0')}${rear(142,59,.45,'#8d3730')}
  <path d="M0 56h240v8H0z" fill="#7a7f82"/><path d="M10 82h220l10 34H0z" fill="#50565b"/>
  ${[0,1,2,3,4,5,6,7].map(i=>{const a=12+i*28,b=1+i*31;return `<path d="M${a} 84h15l${(b-a)+2} 30h-19z" fill="#eef0f1"/>`;}).join('')}
  ${person(84,102,1,'#c0392b','#25354a')}${person(134,104,1.050,'#e7e3da','#33302d',-1)}${person(184,99,1,'#4f7ea8','#20262c')}
  <g fill="none" stroke="#ffe11a" stroke-width="2.600"><rect x="68" y="47" width="32" height="59"/><rect x="117" y="47" width="33" height="62"/><rect x="169" y="44" width="31" height="59"/></g>`;

 const top=(x,y,c='#2f5fd0',r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-10" y="-5" width="20" height="10" rx="3" fill="${c}"/><rect x="-5" y="-3.500" width="4" height="7" rx="1" fill="#fff" opacity=".85"/><rect x="3" y="-3.500" width="3" height="7" rx="1" fill="#fff" opacity=".85"/></g>`;
 const path=(d,o=1,w=2.600)=>`<path d="${d}" fill="none" stroke="#e02424" stroke-width="${w}" opacity="${o}" marker-end="url(#adp-red)"/>`;
 const prediction=`<rect width="250" height="126" fill="#fff"/><path d="M0 4h250M0 92h72L36 124M250 92H132l42 32" fill="none" stroke="#222" stroke-width="2.200"/>
  <path d="M0 26h250M0 48h250M0 70h250" stroke="#555" stroke-width="1.400" stroke-dasharray="9 6"/>
  <circle cx="124" cy="50" r="33" fill="#7fd6a0" opacity=".5"/><path d="M124 50L95 34A33 33 0 0 1 153 34Z" fill="#f29b7c" opacity=".7"/><path d="M124 50L157 50A33 33 0 0 1 140 79Z" fill="#8fc4ef" opacity=".8"/>
  ${path('M72 15H168')}${path('M156 37H232')}${path('M72 59H100')}${path('M164 81C188 81 192 59 230 59')}${path('M164 81H232',.45,2)}${path('M64 110C82 98 90 82 122 81')}${path('M156 37C180 36 184 15 222 15',.45,2)}
  ${top(60,15)}${top(144,37)}${top(58,59)}${top(152,81)}${top(56,113,'#2f5fd0',-32)}${top(124,59,'#111')}`;

 const wire=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><g fill="#ff8a1f" fill-opacity=".28" stroke="#ffa53a" stroke-width="1.500" stroke-linejoin="round"><path d="M-34 6C-36-2-32-8-22-10L-10-21C-4-25 14-25 20-20L28-9C36-7 38-1 36 7L30 11H-28Z"/><path d="M-19-10L-8-19H3V-9ZM7-19C13-19 17-17 19-15L24-8L7-9Z" fill="#ffc46b" fill-opacity=".35"/><path d="M-34 0H36M-22-10L-26 9M5-9V11M26-8L30 9M-30 5H34" fill="none" stroke-width=".9" opacity=".8"/><circle cx="-19" cy="9" r="6.500" fill="#1a1430" fill-opacity="1"/><circle cx="21" cy="9" r="6.500" fill="#1a1430" fill-opacity="1"/><circle cx="-19" cy="9" r="2.600"/><circle cx="21" cy="9" r="2.600"/></g></g>`;
 const trajectory=`<rect width="264" height="124" fill="url(#adp-night)"/>
  <g stroke="#3f63d8" stroke-width="1" opacity=".6" fill="none">${[34,44,57,74,96,121].map(y=>`<path d="M0 ${y}H264"/>`).join('')}${[-9,-7,-5,-3,-1,1,3,5,7,9].map(i=>`<path d="M${132+i*17} 28L${132+i*48} 124"/>`).join('')}</g>
  ${[[24,92],[98,100],[120,72],[232,48],[150,112],[40,66]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.800" fill="#7fb4ff"/>`).join('')}
  <path d="M78 42C130 38 160 62 264 46V62C168 78 128 54 82 58Z" fill="#35d07f" fill-opacity=".45" stroke="#5cf0a2" stroke-width="1.600"/><path d="M80 50C130 46 164 70 264 54" fill="none" stroke="#c9ffe0" stroke-width="1.300" stroke-dasharray="6 4"/>
  ${wire(52,40,.82)}${wire(186,84,1.080)}`;

 const defs=`<defs>
  <linearGradient id="adp-arrow"><stop stop-color="#9cc3ea"/><stop offset="1" stop-color="#2f6fc4"/></linearGradient>
  <linearGradient id="adp-sky" x2="0" y2="1"><stop stop-color="#9fc0dc"/><stop offset="1" stop-color="#e6edf2"/></linearGradient>
  <linearGradient id="adp-dusk" x2="0" y2="1"><stop stop-color="#6f93b5"/><stop offset="1" stop-color="#d5dfe6"/></linearGradient>
  <linearGradient id="adp-night" x2="0" y2="1"><stop stop-color="#0b1030"/><stop offset="1" stop-color="#1b2a70"/></linearGradient>
  <marker id="adp-red" viewBox="0 0 8 8" refX="5" refY="4" markerWidth="4.500" markerHeight="4.500" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#e02424"/></marker>
  <symbol id="adp-camera" viewBox="0 0 267 131">${camera}</symbol><symbol id="adp-perception" viewBox="0 0 240 130" preserveAspectRatio="none">${perception}</symbol>
  <symbol id="adp-prediction" viewBox="0 0 250 126" preserveAspectRatio="none">${prediction}</symbol><symbol id="adp-trajectory" viewBox="0 0 264 124">${trajectory}</symbol></defs>`;

 /* ---------- the three rows ---------- */
 const modular=`<g role="group" aria-label="Modular AD models">${panel(6,150)}
  ${pic('camera',48,62,132,65)}${label(114,145,'Vision')}${arrow(182,197,95)}${box(199,68,92,54,['Vision','Encoder'])}${arrow(293,314,95)}${features(317,95)}${label(344,145,'Vision Features')}${arrow(373,394,95)}
  ${pic('perception',393,12,118,62)}${box(396,78,112,38,'Perception')}${block(514,97)}${label(537,145,'Explicit Interface')}
  ${pic('prediction',563,12,122,62)}<rect x="563" y="12" width="122" height="62" fill="none" stroke="#c3c9cf"/>${box(566,78,116,38,'Prediction')}${block(688,97)}${label(711,145,'Explicit Interface')}
  ${box(740,71,96,52,'Planning')}${arrow(838,856,97)}${pic('trajectory',859,64,132,62)}${out(905,145,'traj')}</g>${caption(174,'(a) 모듈형 자율주행 모델')}`;
 const e2e=`<g role="group" aria-label="End-to-end AD models">${panel(186,112)}
  ${pic('camera',26,201,132,65)}${label(92,286,'Vision')}${arrow(160,173,239)}${box(175,212,92,54,['Vision','Encoder'])}${arrow(269,286,239)}${features(289,239)}${label(316,286,'Latent')}${arrow(345,362,239)}
  ${box(365,220,114,38,'Perception')}${arrow(481,494,239)}${features(497,239)}${label(524,286,'Latent')}${arrow(553,568,239)}${box(571,220,106,38,'Prediction')}${arrow(679,692,239)}${features(695,239)}${label(722,286,'Latent')}${arrow(751,767,239)}
  ${box(770,213,94,52,'Planning')}${arrow(866,879,239)}${pic('trajectory',882,203,132,62)}${out(928,285,'traj')}</g>${caption(316,'(b) 종단간(E2E) 자율주행 모델')}`;
 const foundation=`<g role="group" aria-label="Foundation models for AD">${panel(328,140)}<g transform="translate(24 0)">
  ${pic('camera',175,340,132,65)}${label(241,424,'Vision')}${arrow(309,326,368)}${box(329,342,90,52,['Vision','Encoder'])}${arrow(421,438,368)}${features(441,368)}${label(468,395,'Vision')}${label(468,411,'Features')}${arrow(498,517,365)}
  ${box(520,338,108,52,['Vision','Adapter'],PINK)}${arrow(630,652,365)}<rect x="309" y="419" width="188" height="32" fill="#dceaf6"/>${text(403,441,'“Plan the trajectory”',17.5)}${arrow(499,517,435)}${box(520,409,108,52,['Text','Tokenizer'],GREEN)}${arrow(630,652,435)}
  ${token(655,333,PINK)}${dots(664,357)}${token(655,376,PINK)}${token(655,403,GREEN)}${dots(664,427)}${token(655,446,GREEN)}
  ${box(685,333,56,131,'LLM',PINK,20)}${arrow(743,763,361)}${out(769,367,'text','#a9aeb4')}<text x="822" y="367" font-size="15.5" font-weight="600" fill="#5f6b78" style="font-family:inherit">(추론과정, 설명가능성)</text>${arrow(743,763,435)}${out(769,441,'traj')}</g></g>${caption(486,'(c) 자율주행 파운데이션 모델')}`;

 window.VLA_SCENES['ad-paradigms']={
  render:(s,edit)=>`<div class="vla-heading">${edit('title',s.title,'h1','alignment-title')}</div><div class="adp-viewport"><svg class="adp-svg" viewBox="0 0 1038 494" role="group" aria-label="Comparison of modular, end-to-end and foundation models for autonomous driving" xmlns="http://www.w3.org/2000/svg">${defs}${modular}${e2e}${foundation}</svg></div>`,
  maxStep:0,update:()=>{}
 };
})();
