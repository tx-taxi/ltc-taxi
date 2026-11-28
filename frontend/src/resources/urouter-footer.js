/* Shared, optional footer promotion. No third-party code or tracking requests. */
(() => {
  'use strict';
  if (window.txTaxiUrouterFooter) return;
  window.txTaxiUrouterFooter = true;
  const configured = document.currentScript?.dataset.chain;
  const chains = new Set(['btc','eth','xmr','ltc','bch','dash','doge','ton']);
  const hostChain = location.hostname.split('.')[0];
  const chain = chains.has(hostChain) ? hostChain : configured;
  if (!chains.has(chain)) return;
  const key = `tx_taxi_urouter_hidden_${chain}`;
  const ref = location.hostname === 'lightning.btc.tx.taxi' ? 'lightning-btc' : location.hostname === 'masterchain.ton.tx.taxi' ? 'masterchain-ton' : chain;
  const labels = {en:'Hide forever',es:'Ocultar para siempre',fr:'Masquer définitivement',de:'Dauerhaft ausblenden',it:'Nascondi per sempre',pt:'Ocultar para sempre',nl:'Voorgoed verbergen',ru:'Скрыть навсегда',uk:'Приховати назавжди',pl:'Ukryj na zawsze',cs:'Skrýt navždy',sk:'Skryť navždy',sl:'Skrij za vedno',hr:'Sakrij zauvijek',sr:'Сакриј заувек',ro:'Ascunde definitiv',hu:'Elrejtés végleg',da:'Skjul permanent',sv:'Dölj permanent',fi:'Piilota pysyvästi',nb:'Skjul permanent',no:'Skjul permanent',tr:'Kalıcı olarak gizle',ar:'إخفاء نهائيًا',fa:'برای همیشه پنهان کن',he:'הסתר לצמיתות',zh:'永久隐藏',ja:'今後表示しない',ko:'다시 표시하지 않기',id:'Sembunyikan selamanya',vi:'Ẩn vĩnh viễn',th:'ซ่อนถาวร',hi:'हमेशा के लिए छिपाएँ',ne:'सधैँका लागि लुकाउनुहोस्',ka:'სამუდამოდ დამალვა',mk:'Сокриј засекогаш',lt:'Slėpti visam laikui',el:'Οριστική απόκρυψη'};
  let hidden = false, failed = false, scheduled = 0;
  const saved = () => {
    try { if (localStorage.getItem(key) === '1') return true; } catch {}
    try { return document.cookie.split(';').some(part => part.trim() === `${key}=1`); } catch { return false; }
  };
  const remember = () => {
    try { localStorage.setItem(key,'1'); } catch {}
    // Renew the shared preference when revisiting; localStorage has no expiry.
    const domain = /(^|\.)tx\.taxi$/.test(location.hostname) ? '; Domain=tx.taxi' : '';
    try { document.cookie = `${key}=1; Path=/; Max-Age=34560000; SameSite=Lax${domain}${location.protocol==='https:'?'; Secure':''}`; } catch {}
  };
  const observer = new MutationObserver(() => {
    if (!scheduled && !hidden && !failed) scheduled=requestAnimationFrame(()=>{scheduled=0;mount();});
  });
  function remove() {
    document.querySelectorAll('[data-urouter-footer]').forEach(node=>node.remove());
    observer.disconnect();cancelAnimationFrame(scheduled);scheduled=0;
  }
  function dismiss() { hidden=true;remember();remove(); }
  function sync() { if (saved()) dismiss(); }
  function mount() {
    if (hidden || failed || saved()) { if(saved())dismiss();return; }
    const root = document.body?.querySelector(':scope > app-root');
    if (!root) return;
    for (const footer of root.querySelectorAll('app-global-footer footer')) {
      if (footer.previousElementSibling?.hasAttribute('data-urouter-footer')) continue;
      const wrap=document.createElement('aside');wrap.setAttribute('data-urouter-footer','');wrap.setAttribute('aria-label','uRouter');
      const link=document.createElement('a');link.href=`https://urouter.net/?ref=${ref}-tx-taxi`;link.target=matchMedia('(hover: none) and (pointer: coarse)').matches?'_self':'_blank';link.rel='noopener noreferrer';
      const img=document.createElement('img');img.alt='uRouter — from the makers of tx.taxi';img.loading='lazy';img.decoding='async';
      img.addEventListener('error',()=>{failed=true;remove();},{once:true});
      img.src=`/resources/urouter/urouter-${chain}.gif`;
      const button=document.createElement('button');button.type='button';
      const language=document.documentElement.lang.toLowerCase();
      button.textContent=/^zh-(tw|hk|hant)/.test(language)?'永久隱藏':labels[language.split('-')[0]]||labels.en;
      button.addEventListener('click',dismiss);
      link.append(img);wrap.append(link,button);footer.before(wrap);
    }
  }
  function start() {
    if (saved()) {dismiss();return;}
    const style=document.createElement('style');style.dataset.urouterFooterStyle='';
    style.textContent=`[data-urouter-footer]{display:flex;flex-direction:column;align-items:center;gap:4px;box-sizing:border-box;width:calc(100% - 32px);max-width:728px;margin:32px auto 0;padding:0;clear:both}[data-urouter-footer]>a{display:block;width:100%;line-height:0;touch-action:manipulation}[data-urouter-footer] img{display:block;width:100%;height:auto;aspect-ratio:728/90;border:0}[data-urouter-footer]>button{appearance:none;display:block;align-self:center;border:0;background:none;color:var(--secondary-text,#9ca3af);font:inherit;font-size:11px;line-height:16px;padding:4px 8px;margin:0;cursor:pointer;opacity:.7}[data-urouter-footer]>button:hover{opacity:1;text-decoration:underline}[data-urouter-footer]>button:focus-visible,[data-urouter-footer]>a:focus-visible{outline:2px solid var(--primary,#ffcf00);outline-offset:3px}@media print{[data-urouter-footer]{display:none}}`;
    document.head.append(style);mount();observer.observe(document.body,{childList:true,subtree:true});
  }
  addEventListener('storage',event=>{if(event.key===key)sync();});
  addEventListener('focus',sync);addEventListener('pageshow',sync);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync();});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
