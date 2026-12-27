/* Why a simulator: the usual collect-and-train flow, its long-tail gap, training inside a simulator,
   and (last click) our simulator that also generates radar point clouds. */
(() => {
 'use strict';
 const C={ink:'#182a3b',muted:'#5f7080',line:'#7f91a2',blue:'#418cb6',blueD:'#174f88',blueL:'#eaf2fb',red:'#c9545a',redD:'#9c2f38',redL:'#fdecec',green:'#6ba065',greenD:'#3f6b3a',greenL:'#e9f3e5',orange:'#de8a2a'};
 const ID='simw';
 const tx=(x,y,v,size=17,fill=C.ink,extra='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${v}</text>`;
 const mid=(x,y,v,size,fill,extra='')=>tx(x,y,v,size,fill,'text-anchor="middle" '+extra);
 const rect=(x,y,w,h,fill,stroke,rx=10,sw=1.6,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${extra}/>`;
 const box=(x,y,w,h,lines,fill='#fff',stroke='#b9c8d6',color=C.ink,size=18)=>rect(x,y,w,h,fill,stroke)+lines.map((v,i)=>mid(x+w/2,y+h/2+size*.36+(i-(lines.length-1)/2)*size*1.3,v,size,color,'font-weight="700"')).join('');
 const arrow=(d,c='line')=>`<path d="${d}" fill="none" stroke="${C[c]}" stroke-width="2.4" marker-end="url(#${ID}-${c})"/>`;
 const marker=c=>`<marker id="${ID}-${c}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${C[c]}"/></marker>`;
 const row=(y,h,fill,stroke,color,lines)=>rect(0,y,1160,h,fill,stroke,14,1.4)+lines.map((v,i)=>mid(74,y+h/2+7+(i-(lines.length-1)/2)*25,v,20,color,'font-weight="750"')).join('')+`<path d="M146 ${y+16}V${y+h-16}" stroke="${stroke}" stroke-width="1.4"/>`;
 const step=(n,html)=>`<g class="simw-step" data-simw="${n}">${html}</g>`;

 /* The same street seen by the camera and by the radar (136 x 88). */
 const camera=(x,y)=>`<g transform="translate(${x} ${y})"><clipPath id="${ID}-cam-${x}"><rect width="136" height="88" rx="8"/></clipPath><g clip-path="url(#${ID}-cam-${x})"><rect width="136" height="88" fill="#cfe1ee"/><path d="M0 14H26V46H0zM30 24H46V46H30zM136 10H108V46H136zM104 26H90V46H104z" fill="#a9b8c5"/><rect y="42" width="136" height="46" fill="#b9c6b0"/><path d="M58 42H78L122 88H14Z" fill="#7b8792"/><path d="M68 47V54M68 60V69M68 76V88" stroke="#fff" stroke-width="2.6"/>
  <g transform="translate(84 66)"><path d="M-13 0V-9L-9 -17H9L13 -9V0Z" fill="${C.blue}"/><path d="M-8 -10L-6 -15H6L8 -10Z" fill="#e8f1f7"/><path d="M-11 0h5v3h-5zM6 0h5v3H6z" fill="#23303c"/></g>
  <g stroke="${C.orange}" stroke-width="3" stroke-linecap="round" fill="none"><circle cx="38" cy="45" r="3.6" fill="${C.orange}" stroke="none"/><path d="M38 51V60M38 60L34 69M38 60L42 69M33 54H43"/></g></g><rect width="136" height="88" rx="8" fill="none" stroke="#b9c8d6" stroke-width="1.4"/></g>`;
 function radar(x,y){
  const p=(deg,r)=>[(68+r*Math.sin(deg*Math.PI/180)).toFixed(1),(82-r*Math.cos(deg*Math.PI/180)).toFixed(1)];
  const arc=r=>`M${p(-58,r)}A${r} ${r} 0 0 1 ${p(58,r)}`;
  const dots=(list,c)=>list.map(([a,r])=>{const [cx,cy]=p(a,r);return `<circle cx="${cx}" cy="${cy}" r="2.5" fill="${c}"/>`;}).join('');
  return `<g transform="translate(${x} ${y})"><rect width="136" height="88" rx="8" fill="#12263a"/><path d="M68 82L${p(-58,72)}M68 82L${p(58,72)}M68 82V10" stroke="#3d5a73" stroke-width="1.1"/>${[24,48,72].map(r=>`<path d="${arc(r)}" fill="none" stroke="#3d5a73" stroke-width="1.1"/>`).join('')}
  ${dots([[-34,45],[-31,49],[-36,50],[-33,41]],'#ffb25c')}${dots([[20,35],[24,38],[28,35],[21,41],[27,42],[31,39]],'#6cc3f0')}${dots([[-52,64],[-46,68],[48,66],[54,60],[-4,66],[8,60],[-12,30],[44,28]],'#8ea6ba')}<path d="M68 76L73 85H63Z" fill="#fff"/></g>`;
 }

 const collect=()=>row(0,158,'#f5f7f9','#d3dce4',C.ink,['기존','방식'])
  +box(166,16,196,60,['실제 도로 데이터 수집'])+arrow('M366 46H406')+box(412,16,176,60,['모델 학습'])+arrow('M592 46H632')+box(638,16,196,60,['실제 도로 주행']);
 const problem=()=>arrow('M838 46H878','red')+rect(884,16,260,60,C.redL,C.red,10,2.2)+mid(1014,41,'Long-tail 시나리오에서',18,C.redD,'font-weight="700"')+mid(1014,64,'문제 발생 가능',18,C.redD,'font-weight="700"')
  +rect(166,94,422,50,'#fff',C.red,10,1.6,'stroke-dasharray="6 5"')+mid(377,125,'Long-tail 데이터는 수집이 불가능하거나 아주 어려움',17,C.redD,'font-weight="650"')
  +arrow('M592 119H632','red')+rect(638,94,196,50,'#fff',C.red,10,1.6,'stroke-dasharray="6 5"')+mid(736,125,'해당 상황을 학습 못함',17,C.redD,'font-weight="650"')
  +arrow('M838 119H1014V82','red');
 /* Two extra top-down tiles in the style of RAPHY_SCENE_TILE (160 x 96). */
 const ego=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-7" y="-12" width="14" height="24" rx="4" fill="#2f6fb3"/><rect x="-5" y="-7" width="10" height="5" rx="1.5" fill="#fff" fill-opacity=".75"/></g>`;
 const frame=(key,body)=>`<clipPath id="${ID}-own-${key}"><rect width="160" height="96" rx="8"/></clipPath><g clip-path="url(#${ID}-own-${key})"><rect width="160" height="96" fill="#e7eef4"/><rect x="36" width="88" height="96" fill="#c3ced8"/><path d="M80 0V96" stroke="#fff" stroke-width="2" stroke-dasharray="8 7"/>${body}</g><rect width="160" height="96" rx="8" fill="none" stroke="#c9d6e2" stroke-width="1.2"/>`;
 const cone=(x,y)=>`<path d="M${x-6} ${y}L${x} ${y-14}L${x+6} ${y}Z" fill="#e8742c"/><path d="M${x-3.6} ${y-5}H${x+3.6}" stroke="#fff" stroke-width="2.4"/><path d="M${x-8} ${y+1}H${x+8}" stroke="#b9531a" stroke-width="2.6" stroke-linecap="round"/>`;
 const own={
  construction:()=>frame('construction',`<rect x="38" y="0" width="40" height="22" fill="#a98d6c"/><path d="M42 19L52 7L59 13L66 5L75 19Z" fill="#7d6448"/><rect x="38" y="26" width="42" height="12" rx="2" fill="#fff" stroke="#c9542a" stroke-width="1.4"/><path d="M42 38L48 26M52 38L58 26M62 38L68 26M72 38L78 26" stroke="#e8742c" stroke-width="5"/>${cone(88,20)}${cone(88,46)}${cone(44,55)}${ego(58,80)}<path d="M58 65Q60 54 84 54Q104 53 104 26" fill="none" stroke="#2f6fb3" stroke-width="2.6" stroke-dasharray="5 4" stroke-linecap="round" marker-end="url(#${ID}-sb)"/>`),
  handsignal:()=>frame('handsignal',`<path d="M40 58H76" stroke="#fff" stroke-width="4"/><g stroke-linecap="round" fill="none"><path d="M86 38L82 53M92 38L96 53" stroke="#2b3b4a" stroke-width="5"/><path d="M82 22L64 20M96 22L108 6" stroke="#e8742c" stroke-width="5"/><path d="M64 20L48 17" stroke="#e23b3b" stroke-width="4.5"/></g><rect x="80" y="18" width="18" height="22" rx="4" fill="#e8742c"/><path d="M80 29H98M85 18V40M93 18V40" stroke="#ffe36b" stroke-width="2.2"/><circle cx="89" cy="10" r="6" fill="#f1c9a5"/><path d="M82 9A7 7 0 0 1 96 9Z" fill="#ffd23c"/><circle cx="108" cy="5" r="3.6" fill="#f1c9a5"/>${ego(58,78)}`)
 };
 const tiles=[['pedestrian','보행자 횡단'],['cutin','끼어들기'],['construction','공사 현장'],['handsignal','수신호']];
 const simulate=()=>row(172,172,'#f3f8f1','#c3d9bd',C.greenD,['시뮬레이션','학습'])
  +box(166,216,136,68,['학습한 모델'],'#fff',C.green)+arrow('M306 250H342','green')
  +rect(348,184,574,148,'#fff',C.green,12,2,'stroke-dasharray="8 6"')+tx(364,207,'시뮬레이션: 직접 설정한 여러 long-tail 시나리오',17,C.greenD,'font-weight="700"')
  +tiles.map(([ty,l],i)=>`<g transform="translate(${364+i*101} 217) scale(.575)">${(own[ty]?own[ty]():window.RAPHY_SCENE_TILE(ID,ty,0,0))}</g>${mid(410+i*101,289,l,14.5,C.ink,'font-weight="600"')}`).join('')
  +arrow('M763 245H784','green')+box(790,217,118,56,['시나리오','속에서 학습'],C.greenL,C.green,C.greenD,16.5)
  +arrow('M849 277V314H561V297','green')+`<rect x="680" y="303" width="52" height="22" fill="#fff"/>`+mid(706,320,'반복',15.5,C.greenD,'font-weight="650"')
  +arrow('M926 250H962','green')+box(968,212,176,76,['Long-tail 상황에도','대응하는 모델'],C.greenL,C.green,C.greenD,18);
 const ours=()=>row(358,147,'#f1f6fc','#bcd3ea',C.blueD,['우리의','개발 방향'])
  +rect(166,370,356,123,'#fff','#b9c8d6',12)+tx(184,397,'기존: 비전 기반 시뮬레이션',18,C.ink,'font-weight="700"')+`<g transform="translate(184 408) scale(.86)">${camera(0,0)}</g>`+tx(322,440,'카메라 영상',22,C.ink,'font-weight="700"')+tx(322,470,'중심으로 동작',22,C.ink,'font-weight="700"')
  +arrow('M528 431H564','blueD')
  +rect(570,370,574,123,'#fff',C.blueD,12,2.4)+tx(588,397,'개발 중: 레이더 포인트 클라우드도 생성하는 시뮬레이션',18,C.blueD,'font-weight="750"')+`<g transform="translate(588 408) scale(.86)">${camera(1,0)}</g>`+mid(722,455,'+',26,C.blueD,'font-weight="700"')+`<g transform="translate(738 408) scale(.86)">${radar(0,0)}</g>`
  +tx(874,434,'카메라 영상',17,C.ink,'font-weight="700"')+tx(874,458,'+ 레이더 포인트 클라우드',17,C.blueD,'font-weight="700"')+tx(874,481,'레이더를 쓰는 모델도 학습 가능',15.5,C.muted);

 window.VLA_SCENES['sim-motivation']={
  render:(s,edit)=>`<div class="vla-heading">${edit('title',s.title,'h1','alignment-title')}</div><div class="simw-viewport"><svg class="simw-svg" viewBox="-2 -2 1164 510" role="group" aria-label="기존 방식은 long-tail 데이터를 수집하기 어려워 문제가 생길 수 있고, 시뮬레이션에서 설정한 long-tail 시나리오로 학습한다. 우리는 레이더 포인트 클라우드도 생성하는 시뮬레이션을 개발 중이다." xmlns="http://www.w3.org/2000/svg"><defs>${['line','red','green','blueD'].map(marker).join('')}${window.RAPHY_SCENE_TILE_DEFS(ID)}</defs>${collect()}${step(1,problem())}${step(2,simulate())}${step(3,ours())}</svg></div>`,
  maxStep:3,
  update:(el,n,editing)=>el.querySelectorAll('[data-simw]').forEach(g=>g.classList.toggle('on',editing||Number(g.dataset.simw)<=n))
 };
})();
