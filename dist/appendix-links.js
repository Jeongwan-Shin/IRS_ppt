/* Page 67 button that opens the detailed architecture pages in the appendix, and a way back from them. */
(() => {
 'use strict';
 const S=window.RAPHY_SCENES,page=id=>window.IRSLAB_DECK_IDS.indexOf(id)+1;
 const add=(key,html)=>{const sc=S[key];if(!sc)return;S[key]=Object.assign({},sc,{render:(s,edit)=>sc.render(s,edit)+html()});};
 add('architecture',()=>`<button type="button" class="apx-link apx-open" data-goto="${page('raphy-encoder')}">구체적인 아키텍처 설명 <span aria-hidden="true">→</span></button>`);
 for(const key of ['encoder','tokenizer'])add(key,()=>`<button type="button" class="apx-link apx-back" data-goto="${page('raphy-architecture')}"><span aria-hidden="true">←</span> 전체 구조로 돌아가기</button>`);
})();
