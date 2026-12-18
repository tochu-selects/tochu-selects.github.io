/* 途中の代購 v2：訂單（喊單、快速記單、結單、缺貨退款、出貨）、結算（這趟＋所有旅行）、收單頁發布 */
(function(){
const T=window.TC;if(!T)return;
const S=T.S,esc=T.esc,num=T.num,fmt=T.fmt,toast=T.toast,head=T.head,segHTML=T.segHTML,segUX=T.segUX,segVal=T.segVal;
const $=id=>document.getElementById(id);
const BST=[['new','未私訊'],['msg','已私訊'],['paid','已付清'],['sent','已寄出']];
const BSN={new:'未私訊',msg:'已私訊',paid:'已付清',sent:'已寄出'};
const PAIDS={paid:1,sent:1};
const F={st:''};
let shopLoaded=false,stockLoaded=false,ordLoaded=false;const waitS={},stamped={},moved={};

const st=document.createElement('style');st.textContent=".oc{display:block;background:var(--card);border-radius:16px;padding:12px 14px;margin-top:10px;box-shadow:0 6px 14px -10px rgba(47,58,43,.55);cursor:pointer} .oc .h{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap} .oc .h b{font-size:17px;font-weight:700} .oc .h small{color:var(--mute);font-size:13px;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis} .pill{font-size:12px;padding:2px 10px;border-radius:99px;background:#EAE2D0;white-space:nowrap} .pill.msg{background:#E9CA80}.pill.paid{background:#DDE8D5}.pill.sent{background:var(--moss);color:#F5F0E5}.pill.ref{background:#F3D3C2} .oc ul{list-style:none;margin:6px 0 0;padding:0;font-size:14px} .oc li{display:flex;gap:6px;padding:3px 0;border-top:1px dashed #E2D8C3} .oc li:first-child{border-top:0} .oc li .c{font:700 13px 'DM Sans',sans-serif;color:var(--orangeInk);min-width:30px} .oc li .n{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis} .oc li .n small{color:var(--mute);margin-left:6px} .oc li .p{font:700 14px 'DM Sans',sans-serif;white-space:nowrap} .oc li.out .n{color:var(--mute)} .oc .f{display:flex;justify-content:space-between;align-items:baseline;margin-top:6px;font-size:13px;color:var(--mute)} .oc .f b{font:700 18px 'DM Sans',sans-serif;color:var(--ink)} .shopbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:14px;padding:10px 12px;border-radius:14px;background:var(--card);font-size:15px} .shopbar .dot{width:10px;height:10px;border-radius:50%;background:#B9AE95;flex:none} .shopbar .dot.on{background:#5E9B4E} .shopbar .tx{flex:1;min-width:150px} .shopbar .tx small{display:block;color:var(--mute);font-size:12px} .warnbox{margin-top:10px;padding:10px 12px;border-radius:14px;background:#F3D3C2;font-size:14px} .infobox{margin-top:10px;padding:10px 12px;border-radius:14px;background:var(--card);font-size:14px} .qi{display:grid;grid-template-columns:46px minmax(0,1fr) auto;gap:4px 10px;align-items:center;padding:6px 0;border-top:1px solid #E2D8C3} .qi .t{width:46px;height:46px;border-radius:10px;overflow:hidden;background:#EAE2D0;display:grid;place-items:center;font:700 12px 'DM Sans',sans-serif;color:var(--orangeInk)} .qi .t img{width:100%;height:100%;object-fit:cover} .qi .m{font-size:14px;line-height:1.35} .qi .m b{font:700 13px 'DM Sans',sans-serif;color:var(--orangeInk);margin-right:4px} .qi .m small{display:block;color:var(--mute)} .qi .spec{grid-column:2/4} .qi .spec input{width:100%;min-height:38px;padding:6px 10px;border-radius:10px;border:1.5px solid #D9CFBB;background:#fff;font-size:15px} .stp{display:flex;align-items:center;gap:4px} .stp button{width:38px;height:38px;border-radius:50%;border:1.5px solid #D9CFBB;background:#fff;font-size:18px;line-height:1} .stp span{min-width:24px;text-align:center;font:700 16px 'DM Sans',sans-serif} .ln{display:grid;grid-template-columns:minmax(0,1fr) 62px 62px;gap:4px 8px;align-items:end;padding:8px 0;border-top:1px solid #E2D8C3} .ln .m{font-size:14px;line-height:1.35;align-self:center} .ln .m b{font:700 13px 'DM Sans',sans-serif;color:var(--orangeInk);margin-right:4px} .ln .m small{display:block;color:var(--mute)} .ln label{font-size:11px;color:#66705F} .ln input{width:100%;min-height:38px;padding:4px 8px;border-radius:10px;border:1.5px solid #D9CFBB;background:#fff;font-size:15px} .ln .spec{grid-column:1/4} .calc{background:#EAE2D0;border-radius:14px;padding:10px 12px;margin:0 0 12px;font-size:14px} .calc div{display:flex;justify-content:space-between;gap:8px} .calc b{font-family:'DM Sans',sans-serif} .tblw{overflow-x:auto;margin-top:8px;border-radius:14px} .st-t{width:100%;border-collapse:collapse;background:var(--card);font-size:14px} .st-t th,.st-t td{padding:8px 10px;text-align:right;border-top:1px solid #E2D8C3;white-space:nowrap} .st-t th:first-child,.st-t td:first-child{text-align:left;white-space:normal;min-width:96px} .st-t thead th{border-top:0;font-weight:500;color:var(--mute);font-size:12px} .st-t td{font-family:'DM Sans','Zen Maru Gothic',sans-serif} .st-t tr.tot td{font-weight:700} .st-t .neg{color:var(--orangeInk)} .kv{background:var(--card);border-radius:14px;padding:2px 14px;margin-top:10px} .kv>div{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 0;border-top:1px dashed #E2D8C3;font-size:15px} .kv>div:first-child{border-top:0} .kv span small{display:block;font-size:12px;color:var(--mute)} .kv b{font:700 17px 'DM Sans',sans-serif;white-space:nowrap} .kv .neg{color:var(--orangeInk)} .kv .big b{font-size:22px} .h3{display:flex;align-items:center;gap:8px;margin:24px 2px 0;font-size:17px;font-weight:700} .h3 span{flex:1} .res{margin-top:10px;padding:12px 14px;border-radius:14px;background:var(--moss);color:#F5F0E5;font-size:16px} .res small{display:block;opacity:.8;font-size:13px}";document.head.appendChild(st);

/* ---------- helpers ---------- */
const P=()=>T.people();
const tripOf=id=>S.trips.find(t=>t.id===id);
const itemOf=id=>S.items.find(i=>i.id===id);
const ck=n=>String(n||'').trim().toLowerCase().replace(/[\/\s.#$\[\]]+/g,'_').slice(0,80)||'_';
const bid=(t,c)=>t+'__'+ck(c);
const intOf=v=>Math.max(0,parseInt(v)||0);
const effQ=o=>Math.max(0,intOf(o.qty)-intOf(o.out));
const sp=o=>[o.optName,o.spec].filter(Boolean).join('・');
const nm=o=>{const it=itemOf(o.item);return (it&&it.name)||o.name||'';};
const lp=o=>{if(num(o.price)>0)return Math.round(num(o.price));const it=itemOf(o.item);return it?T.priceOf(it):0;};
const payeeOf=t=>(t&&(t.payee||t.buyer))||P()[0];
const oCode=o=>{const n=parseInt(String(o.code||'').replace(/^\D+/,''));return isFinite(n)?n:1e9;};
const shipOf=t=>t&&num(t.ship)>0?Math.round(num(t.ship)):38;
const dtl=ms=>{if(!(num(ms)>0))return '';const d=new Date(num(ms)),p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'T'+p(d.getHours())+':'+p(d.getMinutes());};
const money=n=>(n<0?'−':'')+'NT$'+fmt(Math.abs(n));
const DEP=0.7,depOf=g=>Math.ceil(g*DEP/10)*10;
function copy(t){(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('已複製，可以貼到私訊'),()=>T.openSheet(head('長按全選後複製')+'<label class="field"><textarea style="min-height:260px">'+esc(t)+'</textarea></label>'));}

function groups(tid){
  const g={};
  (S.orders||[]).filter(o=>o.trip===tid).forEach(o=>{const k=ck(o.cust);
    if(!g[k])g[k]={k,cust:String(o.cust||'').trim(),contact:'',lines:[],ts:o.ts||0};
    g[k].lines.push(o);if(o.contact&&!g[k].contact)g[k].contact=o.contact;g[k].ts=Math.min(g[k].ts,o.ts||0);});
  return Object.values(g).map(x=>{
    const b=(S.bills||[]).find(b=>b.id===bid(tid,x.cust))||{};x.bill=b;x.st=b.status||'new';
    x.lines.sort((a,c)=>oCode(a)-oCode(c)||(a.ts||0)-(c.ts||0));
    x.total=x.lines.reduce((a,o)=>a+effQ(o)*lp(o),0);x.n=x.lines.reduce((a,o)=>a+effQ(o),0);
    x.gross=x.lines.reduce((a,o)=>a+intOf(o.qty)*lp(o),0);x.depDue=num(b.depDue)>0?num(b.depDue):depOf(x.gross);x.dep=num(b.dep);
    x.paid=PAIDS[x.st]?(b.paid!=null&&b.paid!==''?num(b.paid):Math.max(x.total,x.dep)):x.dep;x.depOwe=PAIDS[x.st]?0:Math.max(0,x.depDue-x.dep);
    x.refunded=num(b.refunded);x.due=Math.max(0,x.paid-x.total);x.pend=Math.max(0,x.due-x.refunded);
    x.owe=Math.max(0,x.total-x.paid);if(b.contact)x.contact=b.contact;return x;}).sort((a,c)=>a.ts-c.ts);
}
function tripsBar(){
  const ts=S.trips.slice().sort((a,b)=>(b.ts||0)-(a.ts||0));
  if(!ts.some(t=>t.id===S.trip)&&ts[0])S.trip=ts[0].id;
  $('trips').innerHTML=ts.map(t=>'<button type="button" class="trip" data-trip="'+esc(t.id)+'" aria-pressed="'+(S.trip===t.id)+'">'+(window.avaTag?avaTag(t.buyer):'')+esc((t.name||'（沒有名字）')+(t.buyer?'・'+t.buyer:''))+'</button>').join('');
}
const shopUrl=id=>location.origin+location.pathname.replace(/[^\/]*$/,'')+'shop/?t='+encodeURIComponent(id);

/* ---------- 私訊文字 ---------- */
function depText(x,t,lines,due){
  lines=lines||x.lines;
  const L=lines.filter(o=>intOf(o.qty)>0).map(o=>(o.code?o.code+' ':'')+(nm(o)||'商品')+(sp(o)?'（'+sp(o)+'）':'')+' ×'+intOf(o.qty)+'　NT$'+fmt(intOf(o.qty)*lp(o)));
  const g=lines.reduce((a,o)=>a+intOf(o.qty)*lp(o),0);due=due==null?depOf(g):due;
  return x.cust+' 你好～謝謝你在「途中の代購｜'+(t.name||'')+'」喊單 🧳\n\n'+L.join('\n')+'\n\n商品合計 NT$'+fmt(g)+'\n👉 請先匯訂金 70%：NT$'+fmt(due)+'\n匯款帳號：'+(t.bank||'（帳號）')+'\n匯好後傳「帳號後五碼」給我們就可以囉～\n\n回國後會開賣貨便收尾款＋運費 '+shipOf(t)+' 元；沒買到的會退款給你，不用擔心！';
}
function msgText(x,t,lines,dep){
  lines=lines||x.lines;dep=dep==null?num(x.bill&&x.bill.dep):num(dep);
  const L=lines.filter(o=>effQ(o)>0).map(o=>(o.code?o.code+' ':'')+(nm(o)||'商品')+(sp(o)?'（'+sp(o)+'）':'')+' ×'+effQ(o)+'　NT$'+fmt(effQ(o)*lp(o)));
  const tot=lines.reduce((a,o)=>a+effQ(o)*lp(o),0),link=(x.bill&&x.bill.link)||'';
  if(dep>0)return x.cust+' 你好～你的東西買好囉 🧳\n\n'+L.join('\n')+'\n\n商品合計 NT$'+fmt(tot)+'\n已付訂金 NT$'+fmt(dep)+'\n尾款 NT$'+fmt(Math.max(0,tot-dep))+'\n運費 '+shipOf(t)+' 元在賣貨便結帳時另付\n\n👉 請到這個賣貨便付尾款：\n'+(link||'（賣場連結）')+'\n\n付完就幫你寄出 📦 謝謝你！';
  return x.cust+' 你好～謝謝你在「途中の代購｜'+(t.name||'')+'」喊單 🧳\n\n'+L.join('\n')+'\n\n商品合計 NT$'+fmt(tot)+'\n運費 '+shipOf(t)+' 元在賣貨便結帳時另付\n\n👉 請到這個賣貨便下單付款：\n'+(link||'（賣場連結）')+'\n\n付款完成才算下單成功，買到後會再跟你說，謝謝你！';
}
function refundText(x,lines,amt){
  lines=lines||x.lines;
  const L=lines.filter(o=>intOf(o.out)>0).map(o=>(o.code?o.code+' ':'')+(nm(o)||'商品')+(o.optName?'（'+o.optName+'）':'')+' 缺貨 '+intOf(o.out)+' 個');
  return x.cust+' 你好，很抱歉，這次有商品沒買到 🙇\n\n'+L.join('\n')+'\n\n會退你 NT$'+fmt(amt)+'，請告訴我們方便的退款方式，謝謝你的耐心！';
}

/* ---------- 訂單分頁 ---------- */
function renderOrders(){
  tripsBar();const ov=$('ordView'),t=tripOf(S.trip);
  if(!t){$('cnt').textContent=0;$('statLbl').textContent='位客人';ov.innerHTML='<div class="empty"><b>還沒有旅行</b>先到「代購清單」按「＋ 新的旅行」。</div>';return;}
  const gs=groups(t.id);
  $('cnt').textContent=gs.length;$('statLbl').textContent='位客人';
  const sum=k=>gs.reduce((a,x)=>a+x[k],0);
  const shop=(S.shop||[]).find(s=>s.id===t.id),pubN=shop&&shop.items?shop.items.length:0;
  let h='<div class="shopbar"><span class="dot'+(t.open?' on':'')+'"></span><span class="tx">收單頁：'+(t.open?'<b>收單中</b>':'沒有開')+'<small>'+(t.open?(t.deadline?'截單 '+esc(t.deadline)+'・':'')+(num(t.closeAt)>0?dtl(t.closeAt).replace('T',' ')+' 自動截單・':'')+'客人看得到 '+pubN+' 件':'打開後，客人可以自己在網頁上喊單')+'</small></span>'+
    '<button type="button" class="btn sm" data-oa="shopset">收單設定</button>'+(t.open?'<button type="button" class="btn sm" data-oa="link">複製連結</button><a class="btn sm" href="'+esc(shopUrl(t.id))+'" target="_blank" rel="noopener">打開</a>':'')+'</div>';
  h+='<div class="fsum"><div>喊單金額<b>NT$'+fmt(sum('total'))+'</b></div><div>已收款<b>NT$'+fmt(sum('paid')-sum('refunded'))+'</b></div><div>待退款<b>NT$'+fmt(sum('pend'))+'</b></div></div>';
  const short=S.items.filter(i=>(i.trip||'')===t.id&&i.got!=null&&i.got!==''&&intOf(i.got)<T.ordQ(i));
  if(short.length)h+='<div class="warnbox"><b>買不夠的商品</b>：'+short.map(i=>esc((i.code?i.code+' ':'')+(i.name||''))+' 要 '+T.ordQ(i)+' 個、買到 '+intOf(i.got)+' 個').join('；')+'。請點客人的訂單，在「缺貨」填誰少拿幾個。</div>';
  const cnt={'':gs.length,ref:0,dep:0};BST.forEach(s=>cnt[s[0]]=0);gs.forEach(x=>{cnt[x.st]++;if(x.pend>0)cnt.ref++;if(x.depOwe>0)cnt.dep++;});
  const chips=[['','全部']].concat(BST).concat([['dep','未付訂金'],['ref','要退款']]);
  h+='<div class="lbl">只看</div><div class="chips">'+chips.filter(c=>c[0]===''||cnt[c[0]]||F.st===c[0]).map(c=>'<button type="button" class="chip" data-of="'+c[0]+'" aria-pressed="'+(F.st===c[0])+'">'+esc(c[1])+(cnt[c[0]]?'<small>'+cnt[c[0]]+'</small>':'')+'</button>').join('')+'</div>';
  h+='<div class="tools"><span class="sp"></span>'+(gs.length?'<button type="button" class="btn sm" data-oa="csv">匯出試算表（CSV）</button>':'')+'</div>';
  const list=gs.filter(x=>!F.st||(F.st==='ref'?x.pend>0:F.st==='dep'?x.depOwe>0:x.st===F.st));
  if(!gs.length)h+='<div class="empty"><b>還沒有人喊單</b>客人在留言、私訊喊單時，按下面的「記一筆喊單」；或打開收單頁讓客人自己喊。</div>';
  else if(!list.length)h+='<div class="empty">這個篩選沒有客人</div>';
  else h+=list.map(x=>'<div class="oc" role="button" tabindex="0" data-bill="'+esc(x.k)+'"><div class="h"><b>'+esc(x.cust)+'</b><small>'+esc(x.contact||'')+'</small><span class="pill '+x.st+'">'+BSN[x.st]+'</span>'+(x.pend>0?'<span class="pill ref">要退 '+fmt(x.pend)+'</span>':'')+(x.depOwe>0?'<span class="pill ref">'+(x.dep>0?'訂金還差 ':'未付訂金 ')+fmt(x.depOwe)+'</span>':(x.dep>0&&!PAIDS[x.st]?'<span class="pill paid">訂金 ✓</span>':''))+'</div><ul>'+
    x.lines.map(o=>'<li'+(intOf(o.out)?' class="out"':'')+'><span class="c">'+esc(o.code||'')+'</span><span class="n">'+esc(nm(o)||'商品')+(sp(o)?'<small>'+esc(sp(o))+'</small>':'')+(intOf(o.out)?'<small>缺 '+intOf(o.out)+'</small>':'')+'</span><span class="p">×'+effQ(o)+'</span></li>').join('')+
    '</ul><div class="f"><span>'+x.n+' 件'+(x.bill.track?'・'+esc(x.bill.track):'')+'</span><b>NT$'+fmt(x.total)+'</b></div></div>').join('');
  ov.innerHTML=h;
}

/* 記一筆喊單（內部快速記單） */
function quickSheet(cust,contact){
  const t=tripOf(S.trip);if(!t){toast('先建立一趟旅行');return;}
  const its=S.items.filter(i=>(i.trip||'')===t.id).sort((a,b)=>T.codeN(a)-T.codeN(b));
  const custs=groups(t.id),cnt={};
  T.openSheet(head('記一筆喊單')+
    '<label class="field"><span>客人的 LINE 名稱（跟收單頁一樣，才會合成同一張單）</span><input name="cust" list="custList" value="'+esc(cust||'')+'" placeholder="例如 kelly 🐶" autocomplete="off"><datalist id="custList">'+custs.map(g=>'<option value="'+esc(g.cust)+'">').join('')+'</datalist></label>'+
    '<label class="field"><span>聯絡方式（可不填）</span><input name="contact" value="'+esc(contact||'')+'" placeholder="例如 脆私訊、IG @mimi、LINE 社群"></label>'+
    '<label class="field"><span>找商品（打編號或名稱）</span><input name="q" placeholder="例如 A03、Mont-Bell" autocomplete="off"></label>'+
    '<div id="qlist">'+its.flatMap(i=>(i.opts&&i.opts.length?i.opts.map(p=>[i,p]):[[i,null]])).map(([i,p])=>'<div class="qi" data-i="'+esc(i.id+(p?'|'+p.k:''))+'"><span class="t">'+(T.imgTag(p&&p.img||i.img)||esc(i.code||''))+'</span><span class="m"><b>'+esc(i.code||'')+'</b>'+esc(i.name||'（沒寫名稱）')+(p?'（'+esc(p.name)+'）':'')+'<small>'+(T.priceOf(i)?'NT$'+fmt(T.priceOf(i)):'還沒有售價')+((p?T.ordQO(i,p.k):T.ordQ(i))?'・已喊 '+(p?T.ordQO(i,p.k):T.ordQ(i)):'')+'</small></span><span class="stp"><button type="button" data-d="-1" aria-label="少一個">−</button><span>0</span><button type="button" data-d="1" aria-label="多一個">＋</button></span><label class="spec" hidden><input name="spec" placeholder="規格／色號（可不填）"></label></div>').join('')+'</div>'+
    (its.length?'':'<p class="hint">這趟還沒有商品，先到「代購清單」上傳。</p>')+
    '<label class="field" style="margin-top:10px"><span>備註（可不填）</span><input name="note"></label>'+
    '<p class="hint" id="qsum"></p>'+
    '<div class="acts" style="flex-wrap:wrap"><button type="button" class="btn" data-x>關閉</button><span class="sp"></span><button type="button" class="btn" id="saveNext">記下，換下一位</button><button type="button" class="btn pri" id="save">記下來</button></div>',
  sh=>{
    const ci=sh.querySelector('[name=cust]'),co=sh.querySelector('[name=contact]');
    ci.addEventListener('change',()=>{const g=custs.find(x=>x.k===ck(ci.value));if(g&&!co.value)co.value=g.contact||'';});
    const upd=()=>{let n=0,a=0;Object.keys(cnt).forEach(id=>{if(cnt[id]>0){n+=cnt[id];const it=itemOf(id.split('|')[0]);a+=cnt[id]*(it?T.priceOf(it):0);}});sh.querySelector('#qsum').textContent=n?'共 '+n+' 個，NT$'+fmt(a):'按＋選他喊的商品';};
    sh.querySelector('#qlist').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;const r=b.closest('.qi'),id=r.dataset.i;
      cnt[id]=Math.min(99,Math.max(0,(cnt[id]||0)+(+b.dataset.d)));r.querySelector('.stp span').textContent=cnt[id];r.querySelector('.spec').hidden=!cnt[id];upd();});
    const norm=s=>String(s||'').toLowerCase().replace(/^([a-z])0+(\d)/,'$1$2');
    sh.querySelector('[name=q]').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();
      sh.querySelectorAll('.qi').forEach(r=>{const it=itemOf(r.dataset.i.split('|')[0])||{};const s=((it.code||'')+' '+(it.name||'')+' '+(it.store||'')).toLowerCase();
        r.hidden=!!q&&!cnt[r.dataset.i]&&!(s.includes(q)||norm(it.code)===norm(q));});});
    upd();
    const save=async next=>{
      const c=ci.value.trim();if(!c){toast('請填客人名字');ci.focus();return;}
      const ids=Object.keys(cnt).filter(id=>cnt[id]>0);if(!ids.length){toast('還沒選商品');return;}
      sh.querySelectorAll('#save,#saveNext').forEach(b=>b.disabled=true);
      const contact=co.value.trim(),note=sh.querySelector('[name=note]').value.trim(),base=Date.now();let ok=0;
      for(let k=0;k<ids.length;k++){const ik=ids[k].split('|'),it=itemOf(ik[0]);if(!it)continue;const op=ik[1]?(it.opts||[]).find(p=>p.k===ik[1]):null;const r=sh.querySelector('.qi[data-i="'+ids[k]+'"]');
        try{await T.db.collection('orders').doc().set({trip:t.id,item:it.id,code:it.code||'',name:it.name||'',opt:op?op.k:'',optName:op?op.name:'',cust:c,contact,qty:cnt[ids[k]],price:T.priceOf(it)||0,spec:r.querySelector('[name=spec]').value.trim(),note,src:'staff',by:T.me()||'',ts:base+k});ok++;
          if(T.stOf(it)==='idea'){try{await T.db.collection('items').doc(it.id).update({status:'buy',auto:true});}catch(e){}}}catch(e){}}
      toast(ok===ids.length?'已記下 '+c+' 的 '+ok+' 件':'有 '+(ids.length-ok)+' 件沒記到，請再試一次');
      T.closeSheet();if(next)quickSheet();
    };
    sh.querySelector('#save').onclick=()=>save(false);sh.querySelector('#saveNext').onclick=()=>save(true);
  });
}

/* 一位客人的結單 */
function billSheet(k){
  const t=tripOf(S.trip);if(!t)return;const x=groups(t.id).find(g=>g.k===k);if(!x)return;const b=x.bill;
  T.openSheet(head(x.cust)+
    '<label class="field"><span>聯絡方式</span><input name="contact" value="'+esc(x.contact)+'" placeholder="脆／IG／LINE 帳號"></label>'+
    '<div class="field"><span>結單狀態</span></div>'+segHTML('st',BST,x.st)+
    '<div class="field"><span>喊了什麼（數量改成 0 就是刪掉這件；沒買到的填「缺貨」）</span></div>'+
    x.lines.map(o=>'<div class="ln" data-o="'+esc(o.id)+'"><span class="m"><b>'+esc(o.code||'')+'</b>'+esc(nm(o)||'商品')+(o.optName?'（'+esc(o.optName)+'）':'')+'<small>NT$'+fmt(lp(o))+' / 個'+(o.src==='web'?'・客人自己喊的':'')+'</small></span><label>數量<input name="qty" type="number" inputmode="numeric" min="0" value="'+esc(intOf(o.qty))+'"></label><label>缺貨<input name="out" type="number" inputmode="numeric" min="0" value="'+(intOf(o.out)||'')+'" placeholder="0"></label><label class="spec">規格／色號<input name="spec" value="'+esc(o.spec||'')+'"></label></div>').join('')+
    '<div class="acts" style="margin:4px 0 14px"><button type="button" class="btn sm" id="addLine">＋ 幫他多記一件</button></div>'+
    '<div class="row"><label class="field"><span>已收訂金（70% 應付 NT$'+fmt(x.depDue)+'）</span><input name="dep" type="number" inputmode="numeric" min="0" value="'+esc(num(b.dep)||'')+'" placeholder="還沒收"></label><label class="field"><span>匯款帳號後五碼</span><input name="last5" inputmode="numeric" maxlength="5" value="'+esc(b.last5||'')+'"></label></div>'+
    '<div class="calc" id="calc"></div>'+
    '<label class="field"><span>賣貨便連結</span><input name="link" value="'+esc(b.link||'')+'" placeholder="開好快速結帳賣場後貼上"></label>'+
    '<div class="field"><span>誰的賣貨便收款</span></div>'+segHTML('who',P().map(p=>[p,p]),b.who||payeeOf(t))+
    '<div class="row"><label class="field"><span>實收金額（空白＝商品合計）</span><input name="paid" type="number" inputmode="numeric" min="0" value="'+esc(b.paid!=null?b.paid:'')+'"></label><label class="field"><span>已退款</span><input name="refunded" type="number" inputmode="numeric" min="0" value="'+esc(num(b.refunded)||'')+'"></label></div>'+
    '<div class="row"><label class="field"><span>出貨日期</span><input name="shipDate" type="date" value="'+esc(b.shipDate||'')+'"></label><label class="field"><span>物流編號</span><input name="track" value="'+esc(b.track||'')+'"></label></div>'+
    '<label class="field"><span>備註</span><input name="note" value="'+esc(b.note||'')+'"></label>'+
    '<div class="acts" style="flex-wrap:wrap;margin-bottom:10px"><button type="button" class="btn sm" id="cpDep">複製訂金私訊</button><button type="button" class="btn sm" id="cpMsg">複製結單私訊</button><button type="button" class="btn sm" id="cpRef">複製退款私訊</button></div>'+
    '<div class="acts"><button type="button" class="btn" id="delAll">刪除這位客人</button><span class="sp"></span><button type="button" class="btn pri" id="save">儲存</button></div>',
  sh=>{
    segUX(sh);
    const live=()=>{const lines=[...sh.querySelectorAll('.ln')].map(r=>{const o=x.lines.find(l=>l.id===r.dataset.o);const q=intOf(r.querySelector('[name=qty]').value);
        return Object.assign({},o,{qty:q,out:Math.min(q,intOf(r.querySelector('[name=out]').value)),spec:r.querySelector('[name=spec]').value.trim()});});
      const total=lines.reduce((a,o)=>a+effQ(o)*lp(o),0),s=segVal(sh,'st'),pv=sh.querySelector('[name=paid]').value;
      const gross=lines.reduce((a,o)=>a+intOf(o.qty)*lp(o),0),dep=num(sh.querySelector('[name=dep]').value),depDue=num(b.depDue)>0?num(b.depDue):depOf(gross);
      const paid=PAIDS[s]?(pv!==''?num(pv):Math.max(total,dep)):dep,ref=num(sh.querySelector('[name=refunded]').value),due=Math.max(0,paid-total);
      return {lines,total,paid,ref,due,pend:Math.max(0,due-ref),s,dep,depDue};};
    const upd=()=>{const v=live();
      sh.querySelector('#calc').innerHTML='<div><span>商品合計</span><b>NT$'+fmt(v.total)+'</b></div><div><span>訂金 70%（應付）</span><b>NT$'+fmt(v.depDue)+'</b></div><div><span>已收訂金</span><b>NT$'+fmt(v.dep)+'</b></div>'+(PAIDS[v.s]?'<div><span>實收</span><b>NT$'+fmt(v.paid)+'</b></div>':(v.dep>0&&v.total>v.dep?'<div><span>尾款（賣貨便，運費 '+shipOf(t)+' 另付）</span><b>NT$'+fmt(v.total-v.dep)+'</b></div>':''))+
        (v.due?'<div><span>應退款（缺貨）</span><b>NT$'+fmt(v.due)+'</b></div><div><span>還沒退</span><b>NT$'+fmt(v.pend)+'</b></div>':'');
      sh.querySelector('#cpRef').hidden=!v.lines.some(o=>intOf(o.out)>0);};
    sh.addEventListener('input',upd);sh.addEventListener('click',e=>{if(e.target.closest('[data-seg]'))setTimeout(upd,0);});upd();
    sh.querySelector('#addLine').onclick=()=>{T.closeSheet();quickSheet(x.cust,sh.querySelector('[name=contact]').value.trim());};
    sh.querySelector('#cpDep').onclick=()=>{const v=live();copy(depText(x,t,v.lines,v.depDue));};
    sh.querySelector('#cpMsg').onclick=()=>{const v=live();copy(msgText(Object.assign({},x,{bill:Object.assign({},b,{link:sh.querySelector('[name=link]').value.trim()})}),t,v.lines,v.dep));};
    sh.querySelector('#cpRef').onclick=()=>{const v=live();copy(refundText(x,v.lines,v.pend||v.due||v.lines.reduce((a,o)=>a+intOf(o.out)*lp(o),0)));};
    sh.querySelector('#save').onclick=async e=>{
      const v=live();e.target.disabled=true;let bad=0;
      for(const o of v.lines){const old=x.lines.find(l=>l.id===o.id);
        try{if(o.qty<=0)await T.db.collection('orders').doc(o.id).delete();
          else if(o.qty!==intOf(old.qty)||o.out!==intOf(old.out)||o.spec!==(old.spec||''))await T.db.collection('orders').doc(o.id).update({qty:o.qty,out:o.out,spec:o.spec});}catch(err){bad++;}}
      const pv=sh.querySelector('[name=paid]').value;let shipDate=sh.querySelector('[name=shipDate]').value;if(v.s==='sent'&&!shipDate)shipDate=T.todayISO();
      const d={trip:t.id,cust:x.cust,contact:sh.querySelector('[name=contact]').value.trim(),status:v.s,link:sh.querySelector('[name=link]').value.trim(),who:segVal(sh,'who'),dep:Math.round(num(sh.querySelector('[name=dep]').value))||0,last5:sh.querySelector('[name=last5]').value.trim(),depDue:num(b.depDue)||0,
        paid:pv!==''?Math.round(num(pv)):(PAIDS[v.s]?v.paid:null),refunded:Math.round(v.ref),shipDate,track:sh.querySelector('[name=track]').value.trim(),note:sh.querySelector('[name=note]').value.trim(),ts:Date.now()};
      try{await T.db.collection('bills').doc(bid(t.id,x.cust)).set(d);}catch(err){bad++;}
      T.closeSheet();toast(bad?'有 '+bad+' 個地方沒存到，請再試一次':'已儲存');
    };
    const del=sh.querySelector('#delAll');del.onclick=async()=>{
      if(!del.dataset.arm){del.dataset.arm=1;del.textContent='再按一次，刪掉他的 '+x.lines.length+' 筆';del.classList.add('warn');return;}
      for(const o of x.lines){try{await T.db.collection('orders').doc(o.id).delete();}catch(e){}}
      try{await T.db.collection('bills').doc(bid(t.id,x.cust)).delete();}catch(e){}
      T.closeSheet();toast('已刪除');
    };
  });
}

/* 收單頁設定 */
function shopSheet(){
  const t=tripOf(S.trip);if(!t)return;
  T.openSheet(head('收單頁設定')+
    '<div class="field"><span>收單頁</span></div>'+segHTML('open',[['1','收單中'],['0','關閉']],t.open?'1':'0')+
    '<label class="field"><span>截單時間（顯示給客人看）</span><input name="deadline" value="'+esc(t.deadline||'')+'" placeholder="例如 12/15（一）23:59"></label>'+
    '<label class="field"><span>自動截單（時間到收單頁自動關閉，空白＝不自動）</span><input name="closeAt" type="datetime-local" value="'+esc(dtl(t.closeAt))+'"></label>'+
    '<div class="row"><label class="field"><span>報價匯率</span><input name="qrate" type="number" step="0.001" inputmode="decimal" value="'+esc(num(t.qrate)>0?t.qrate:0.24)+'"></label><label class="field"><span>賣貨便運費</span><input name="ship" type="number" inputmode="numeric" value="'+shipOf(t)+'"></label></div>'+
    '<p class="hint">售價公式：日幣（含稅）× 報價匯率，進位到十元；每件最低 NT$100（¥400 以下的商品都是 NT$100）。商品裡填「自訂售價」就照自訂的。</p>'+
    '<label class="field"><span>訂金匯款帳號（只會放進「訂金私訊」，收單頁看不到）</span><input name="bank" value="'+esc(t.bank||'')+'" placeholder="例如 (822) 1234-5678-9012"></label>'+
    '<label class="field"><span>給客人看的說明（可不填）</span><textarea name="intro" placeholder="例如 12/18–12/22 沖繩，會去唐吉訶德、Mont-Bell、寶可夢中心">'+esc(t.intro||'')+'</textarea></label>'+
    '<p class="hint">收單頁只放「有照片或名稱、而且有售價」的商品，商品改了會自動更新（要有人開著這個網站）。</p>'+
    '<div class="acts"><button type="button" class="btn" data-x>取消</button><span class="sp"></span><button type="button" class="btn pri" id="save">儲存</button></div>',
  sh=>{segUX(sh);sh.querySelector('#save').onclick=async()=>{
    const v={open:segVal(sh,'open')==='1',deadline:sh.querySelector('[name=deadline]').value.trim(),closeAt:(()=>{const s=sh.querySelector('[name=closeAt]').value;const ms=s?new Date(s).getTime():0;return isFinite(ms)?ms:0;})(),qrate:num(sh.querySelector('[name=qrate]').value)||0.24,ship:Math.round(num(sh.querySelector('[name=ship]').value)),intro:sh.querySelector('[name=intro]').value.trim(),bank:sh.querySelector('[name=bank]').value.trim()};
    if(v.open&&v.closeAt&&v.closeAt<=Date.now()){toast('自動截單時間已經過了，請改時間或清空');return;}delete bumped['c'+t.id];
    try{await T.db.collection('trips').doc(t.id).update(v);T.closeSheet();toast(v.open?'收單頁打開了，正在更新商品…':'已儲存');}catch(e){toast('沒有存到，你可能沒有編輯權限');}};});
}

function exportCsv(){
  const t=tripOf(S.trip);if(!t)return;const gs=groups(t.id);
  const rows=[['旅遊批次','客人','聯絡方式','喊單時間','商品編號','商品名稱','規格／色號','訂購數量','缺貨數量','單件售價','小計','付款狀態','這位客人實收','這位客人已退款','這位客人待退款','訂金應付','已收訂金','匯款後五碼','賣貨便收款人','出貨日期','物流編號','來源','備註']];
  gs.forEach(x=>x.lines.forEach(o=>rows.push([t.name,x.cust,x.contact,o.ts?new Date(o.ts).toLocaleString('zh-TW',{hour12:false}):'',o.code||'',nm(o),sp(o),intOf(o.qty),intOf(o.out),lp(o),effQ(o)*lp(o),BSN[x.st],x.paid,x.refunded,x.pend,x.depDue,x.dep,x.bill.last5||'',x.bill.who||payeeOf(t),x.bill.shipDate||'',x.bill.track||'',o.src==='web'?'客人自己喊':'記單',[o.note,x.bill.note].filter(Boolean).join('／')])));
  const s='﻿'+rows.map(r=>r.map(v=>{v=String(v==null?'':v);return /[",\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;}).join(',')).join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'text/csv;charset=utf-8'}));a.download=String(t.name||'訂單').replace(/[\/\\:*?"<>|]/g,'-')+' 訂單.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);
}

/* ---------- 結算 ---------- */
function bought(i){if(i.got!=null&&i.got!=='')return intOf(i.got);return T.stOf(i)==='done'?T.needOf(i):0;}
function calc(t){
  const its=S.items.filter(i=>(i.trip||'')===t.id),gs=groups(t.id);
  let goods=0,miss=0,unsold=0;
  its.forEach(i=>{const b=bought(i);if(b>0){const c=Math.round(num(i.yen)*num(i.rate));if(c>0)goods+=c*b;else miss++;}unsold+=Math.max(0,b-T.ordQ(i));});
  const rev=gs.reduce((a,x)=>a+x.paid-x.refunded-x.pend,0),ordered=gs.reduce((a,x)=>a+x.total,0),pend=gs.reduce((a,x)=>a+x.pend,0),owe=gs.reduce((a,x)=>a+x.owe,0);
  const cs=(S.costs||[]).filter(c=>c.trip===t.id).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))||(b.ts||0)-(a.ts||0)),other=cs.reduce((a,c)=>a+num(c.amount),0);
  const profit=rev-goods-other,fp=num(t.fundPct),hp=num(t.help);
  const toFund=profit>0?Math.round(profit*fp/100):0,dist=profit-toFund;
  const ppl=P(),buyer=t.buyer||ppl[0],helper=ppl.find(p=>p!==buyer)||'';
  const share={};ppl.forEach(p=>share[p]=0);share[buyer]=dist-Math.round(dist*hp/100);if(helper)share[helper]=Math.round(dist*hp/100);
  const adv={};ppl.forEach(p=>adv[p]={goods:0,other:0});if(adv[buyer])adv[buyer].goods=goods;cs.forEach(c=>{if(adv[c.who])adv[c.who].other+=num(c.amount);});
  const payee=t.payee||buyer,other2=ppl.find(p=>p!==payee)||'';
  const xfer=other2?(share[other2]||0)+adv[other2].goods+adv[other2].other:0;
  return {gs,goods,miss,unsold,rev,ordered,pend,owe,cs,other,profit,toFund,dist,share,adv,payee,other2,xfer,buyer,helper,fp,hp};
}
function expect(t,c){
  let rev=0,cost=0;const miss=new Set();
  c.gs.forEach(x=>x.lines.forEach(o=>{const q=effQ(o);if(!q)return;rev+=q*lp(o);const i=itemOf(o.item);const y=i?num(i.yen):0,r=i&&num(i.rate)>0?num(i.rate):num(t.rate);if(y>0&&r>0)cost+=q*y*r;else miss.add(o.code||nm(o)||'商品');}));
  const n=c.gs.filter(x=>x.total>0).length,pack=t.pack!=null&&t.pack!==''?num(t.pack):10,packT=n*pack;cost=Math.round(cost);
  return {rev,cost,n,pack,packT,miss:[...miss],profit:rev-cost-packT-c.other};
}
function renderSettle(){
  tripsBar();const ov=$('ordView'),t=tripOf(S.trip);
  if(!t){$('cnt').textContent=0;$('statLbl').textContent='這趟利潤';ov.innerHTML='<div class="empty"><b>還沒有旅行</b></div>';return;}
  const c=calc(t);
  $('cnt').textContent=money(c.profit);$('statLbl').textContent='這趟利潤';
  const kv=(a,b,v,cls)=>'<div'+(cls?' class="'+cls+'"':'')+'><span>'+a+(b?'<small>'+b+'</small>':'')+'</span><b'+(v<0?' class="neg"':'')+'>'+money(v)+'</b></div>';
  const ex=expect(t,c);
  let h='<div class="h3" style="margin-top:14px"><span>預計賺多少</span><button type="button" class="btn sm" data-oa="split">改包材費</button></div><div class="kv">'+kv('預計營收','客人喊的金額（扣掉缺貨）',ex.rev)+kv('預計商品成本','喊的數量 × 日幣 × 匯率',-ex.cost)+kv('包材',ex.n+' 位客人 × NT$'+fmt(ex.pack),-ex.packT)+(c.other?kv('其他費用','下面的清單',-c.other):'')+kv('預計賺','',ex.profit,'big')+'</div>'+(ex.miss.length?'<div class="infobox">⚠️ <b>'+ex.miss.map(esc).join('、')+'</b> 沒填日幣，成本沒算進去，預計賺會偏多。到代購清單補上日幣就會變準。</div>':'')+
    '<div class="h3"><span>目前實際</span></div><div class="kv">'+kv('商品營收','客人已付的錢（含訂金），扣掉退款（含還沒退的）',c.rev)+kv('商品成本','買到的數量 × 日幣 × 買的那天匯率',-c.goods)+kv('其他費用','包材、平台費…（下面的清單）',-c.other)+kv('利潤','',c.profit,'big')+'</div>';
  const notes=[];
  if(c.owe>0)notes.push('還有 <b>NT$'+fmt(c.owe)+'</b> 沒收到（還沒付款的客人），收到後利潤會變多。');
  if(c.pend>0)notes.push('還要退客人 <b>NT$'+fmt(c.pend)+'</b>，退完記得在客人的訂單填「已退款」。');
  if(c.miss>0)notes.push('<b>'+c.miss+' 件</b>買到了但沒填日幣或匯率，成本會少算，請到代購清單補上。');
  if(c.unsold>0)notes.push('買多了、沒有人喊的有 <b>'+c.unsold+' 個</b>，成本已經算進去了。');
  if(notes.length)h+='<div class="infobox">'+notes.join('<br>')+'</div>';
  h+='<div class="h3"><span>兩個人怎麼分</span><button type="button" class="btn sm" data-oa="split">分帳設定</button></div><div class="kv">'+
    (c.fp?kv('存進公積金','利潤的 '+c.fp+'%（有賺才存）',c.toFund):'')+
    kv(esc(c.buyer)+' 分到','負責代購，'+(100-c.hp)+'%',c.share[c.buyer]||0)+(c.helper?kv(esc(c.helper)+' 分到','協助，'+c.hp+'%',c.share[c.helper]||0):'')+
    P().map(p=>(c.adv[p].goods||c.adv[p].other)?kv(esc(p)+' 先墊的錢',[c.adv[p].goods?'商品 NT$'+fmt(c.adv[p].goods):'',c.adv[p].other?'其他費用 NT$'+fmt(c.adv[p].other):''].filter(Boolean).join('、'),c.adv[p].goods+c.adv[p].other):'').join('')+'</div>';
  const xf=Math.round(c.xfer);
  h+='<div class="res">'+(c.other2?(xf>0?esc(c.payee)+' 要轉 <b>NT$'+fmt(xf)+'</b> 給 '+esc(c.other2):xf<0?esc(c.other2)+' 要轉 <b>NT$'+fmt(-xf)+'</b> 給 '+esc(c.payee):'兩個人之間不用轉帳'):'')+
    (c.toFund?'<br>'+esc(c.payee)+' 存 <b>NT$'+fmt(c.toFund)+'</b> 進公積金（記得到「公積金」記一筆）':'')+
    '<small>客人的錢都進 '+esc(c.payee)+' 的賣貨便；照目前已收到的錢（含訂金）計算，還沒收完前數字會變。</small></div>';
  h+='<div class="h3"><span>其他費用</span><button type="button" class="btn sm" data-oa="cost">＋ 記一筆費用</button></div>';
  h+=c.cs.length?c.cs.map(x=>{const dd=String(x.date||'');return '<button type="button" class="frow" data-cost="'+esc(x.id)+'"><span class="d">'+esc(dd.slice(8,10)||'–')+'<small>'+esc(dd.slice(5,7)?Number(dd.slice(5,7))+'月':'')+'</small></span><span class="m">'+esc(x.what||'費用')+'<small>'+esc(x.who?x.who+' 付的':'')+'</small></span><span class="a neg">−'+fmt(num(x.amount))+'</span></button>';}).join(''):'<p class="hint" style="margin:8px 2px">包材、賣貨便手續費、額外行李費…一筆記一行，誰付的就記誰。</p>';
  const rows=S.trips.slice().sort((a,b)=>(b.ts||0)-(a.ts||0)).map(tr=>({tr,k:calc(tr)}));
  const tot=rows.reduce((a,r)=>({rev:a.rev+r.k.rev,cost:a.cost+r.k.goods+r.k.other,profit:a.profit+r.k.profit,unsold:a.unsold+r.k.unsold,owe:a.owe+r.k.owe}),{rev:0,cost:0,profit:0,unsold:0,owe:0});
  h+='<div class="h3"><span>所有旅行合計</span></div><div class="tblw"><table class="st-t"><thead><tr><th>旅行</th><th>營收</th><th>成本＋費用</th><th>利潤</th><th>沒賣掉</th></tr></thead><tbody>'+
    rows.map(r=>'<tr><td>'+esc(r.tr.name||'')+(r.tr.buyer?'<br><small style="color:var(--mute)">'+esc(r.tr.buyer)+' 代購</small>':'')+'</td><td>'+fmt(r.k.rev)+'</td><td>'+fmt(r.k.goods+r.k.other)+'</td><td'+(r.k.profit<0?' class="neg"':'')+'>'+(r.k.profit<0?'−':'')+fmt(Math.abs(r.k.profit))+'</td><td>'+r.k.unsold+'</td></tr>').join('')+
    '<tr class="tot"><td>合計</td><td>'+fmt(tot.rev)+'</td><td>'+fmt(tot.cost)+'</td><td'+(tot.profit<0?' class="neg"':'')+'>'+(tot.profit<0?'−':'')+fmt(Math.abs(tot.profit))+'</td><td>'+tot.unsold+'</td></tr></tbody></table></div>'+
    '<p class="hint" style="margin:6px 2px 0">金額是台幣。營收算已收到的錢（含訂金）'+(tot.owe?'，各趟還有 NT$'+fmt(tot.owe)+' 沒收到':'')+'。</p>';
  ov.innerHTML=h;
}
function splitSheet(){
  const t=tripOf(S.trip);if(!t)return;const ppl=P(),buyer=t.buyer||ppl[0];
  T.openSheet(head('這趟怎麼分')+
    '<p class="hint" style="margin:0 0 12px">預設：誰去代購，這趟利潤全拿。出發前有請對方幫忙（客服、統整訂單、包貨），就填講好的協助比例。這趟負責代購的是 <b>'+esc(buyer)+'</b>（在「代購清單」的「編輯這趟」改）。</p>'+
    '<div class="row"><label class="field"><span>協助比例（%）</span><input name="help" type="number" inputmode="numeric" min="0" max="100" value="'+esc(num(t.help)||0)+'"></label><label class="field"><span>公積金比例（%）</span><input name="fundPct" type="number" inputmode="numeric" min="0" max="100" value="'+esc(num(t.fundPct)||0)+'"></label></div>'+
    '<label class="field"><span>包材費（每位客人，台幣）</span><input name="pack" type="number" inputmode="numeric" min="0" value="'+esc(t.pack!=null&&t.pack!==''?num(t.pack):10)+'"></label>'+
    '<div class="field"><span>客人的錢進誰的賣貨便</span></div>'+segHTML('payee',ppl.map(p=>[p,p]),t.payee||buyer)+
    '<div class="acts"><button type="button" class="btn" data-x>取消</button><span class="sp"></span><button type="button" class="btn pri" id="save">儲存</button></div>',
  sh=>{segUX(sh);sh.querySelector('#save').onclick=async()=>{
    const v={help:Math.min(100,Math.max(0,num(sh.querySelector('[name=help]').value))),fundPct:Math.min(100,Math.max(0,num(sh.querySelector('[name=fundPct]').value))),payee:segVal(sh,'payee'),pack:Math.max(0,Math.round(num(sh.querySelector('[name=pack]').value)))};
    try{await T.db.collection('trips').doc(t.id).update(v);T.closeSheet();toast('已儲存');}catch(e){toast('沒有存到');}};});
}
function costSheet(id){
  const t=tripOf(S.trip);if(!t)return;const c=id?(S.costs||[]).find(x=>x.id===id):null;if(id&&!c)return;
  const v=c||{date:T.todayISO(),what:'',amount:'',who:T.me()||P()[0]};
  T.openSheet(head(id?'編輯費用':'記一筆費用')+
    '<div class="row"><label class="field"><span>日期</span><input name="date" type="date" value="'+esc(v.date||T.todayISO())+'"></label><label class="field"><span>金額（台幣）</span><input name="amount" type="number" inputmode="numeric" min="0" value="'+esc(v.amount)+'" placeholder="例如 450"></label></div>'+
    '<label class="field"><span>買了什麼／什麼費用</span><input name="what" value="'+esc(v.what||'')+'" placeholder="例如 破壞袋、泡泡紙"></label>'+
    '<div class="field"><span>誰付的</span></div>'+segHTML('who',P().map(p=>[p,p]),v.who)+
    '<div class="acts">'+(id?'<button type="button" class="btn" id="del">刪除</button>':'<button type="button" class="btn" data-x>取消</button>')+'<span class="sp"></span><button type="button" class="btn pri" id="save">'+(id?'儲存':'記下來')+'</button></div>',
  sh=>{segUX(sh);
    sh.querySelector('#save').onclick=async()=>{const d={trip:t.id,date:sh.querySelector('[name=date]').value||T.todayISO(),amount:Math.round(num(sh.querySelector('[name=amount]').value)),what:sh.querySelector('[name=what]').value.trim(),who:segVal(sh,'who')};
      if(!(d.amount>0)){toast('請填金額');return;}
      try{if(id)await T.db.collection('costs').doc(id).update(d);else await T.db.collection('costs').doc().set(Object.assign(d,{ts:Date.now()}));T.closeSheet();toast('已記下');}catch(e){toast('沒有存到');}};
    const del=sh.querySelector('#del');if(del)del.onclick=async()=>{if(!del.dataset.arm){del.dataset.arm=1;del.textContent='再按一次確定';del.classList.add('warn');return;}
      try{await T.db.collection('costs').doc(id).delete();T.closeSheet();toast('已刪除');}catch(e){toast('刪不掉');}};
  });
}

/* ---------- 收單頁發布（商品改了自動更新） ---------- */
const bumped={},thDone={},lastSig={};let pubT=null,pubBusy=false;
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36)+'.'+s.length;};
function payload(t){
  const its=S.items.filter(i=>(i.trip||'')===t.id&&(i.name||i.img)&&T.priceOf(i)>0).sort((a,b)=>T.codeN(a)-T.codeN(b));
  return {name:t.name||'',deadline:t.deadline||'',intro:t.intro||'',ship:shipOf(t),open:!!t.open,closeAt:num(t.closeAt)>0?num(t.closeAt):0,items:its.map(i=>({id:i.id,code:i.code||'',name:i.name||'',desc:String(i.desc||'').slice(0,1000),price:T.priceOf(i),lim:Math.max(0,Math.floor(num(i.lim)||0)),opts:(i.opts||[]).filter(p=>p.name).map(p=>({k:p.k,name:p.name,code:p.code||'',hex:p.hex||'',lim:Math.max(0,Math.floor(num(p.lim)||0)),img:/^[\w-]+$/.test(p.img||'')?p.img:''})),img:/^[\w-]+$/.test(i.img||'')?i.img:'',pics:(i.pics||[]).filter(x=>/^[\w-]+$/.test(x))}))};
}
async function thumb(img){
  const id='th_'+img;if(thDone[id])return id;const FB=window.FB;
  const ex=await FB.getDoc(FB.doc(FB.fs,'files',id));if(ex.exists()){thDone[id]=1;return id;}
  let src=(T.fileCache()||{})[img];
  if(!src){const d=await FB.getDoc(FB.doc(FB.fs,'files',img));src=d.exists()?d.data().data:'';}
  if(!src||!/^data:image\//.test(src))return '';
  const data=await new Promise((res,rej)=>{const im=new Image();im.onload=()=>{const m=420,s=Math.min(1,m/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.8));};im.onerror=rej;im.src=src;});
  await FB.setDoc(FB.doc(FB.fs,'files',id),{data,ts:Date.now()});thDone[id]=1;return id;
}
/* 限量：stock/{商品id} = {trip, lim 限量, n 已喊, last 最後一筆客人喊單 id}；收單頁喊單時用交易扣，這裡用訂單重算校正 */
async function syncStock(t){
  if(!stockLoaded)return;
  const its=S.items.filter(i=>(i.trip||'')===t.id),want={};
  /* 沒有顏色：stock id＝商品id；有顏色：每個有限量的顏色一份，id＝商品id__顏色k */
  its.forEach(i=>{if(i.opts&&i.opts.length)i.opts.forEach(p=>{const l=Math.max(0,Math.floor(num(p.lim)||0));if(l>0&&p.name)want[i.id+'__'+p.k]={lim:l,n:T.ordQO(i,p.k)};});
    else{const l=Math.max(0,Math.floor(num(i.lim)||0));if(l>0)want[i.id]={lim:l,n:T.ordQ(i)};}});
  for(const sid of Object.keys(want)){const w=want[sid],cur=(S.stock||[]).find(s=>s.id===sid);
    if(cur&&cur.n>w.n&&cur.last&&!(S.orders||[]).some(o=>o.id===cur.last)){const ww=waitS[sid]||(waitS[sid]=Date.now());if(Date.now()-ww<10000){setTimeout(()=>{clearTimeout(pubT);pubT=setTimeout(autoPub,100);},10500);continue;}}
    delete waitS[sid];
    if(!cur||cur.lim!==w.lim||cur.n!==w.n||cur.trip!==t.id)await T.db.collection('stock').doc(sid).set({trip:t.id,lim:w.lim,n:w.n,last:'',ver:11});}
  for(const s of (S.stock||[]))if(s.trip===t.id&&!want[s.id]&&num(s.lim)!==0)await T.db.collection('stock').doc(s.id).set({trip:t.id,lim:0,n:0,last:'',ver:11});
}
async function autoPub(){
  if(pubBusy||!T.db||!S.ready||!shopLoaded||!window.FB)return;pubBusy=true;
  try{for(const t of S.trips){
    const cur=(S.shop||[]).find(s=>s.id===t.id);if(!t.open&&!(cur&&cur.open))continue;
    try{await syncStock(t);}catch(e){}
    const p=payload(t),h=hash(JSON.stringify(p));if(lastSig[t.id]===h||(cur&&cur.sig===h)){lastSig[t.id]=h;continue;}
    const items=[];for(const it of p.items){let th='';if(it.img){try{th=await thumb(it.img);}catch(e){}}const opts=[];for(const p of (it.opts||[])){let pth='';if(p.img){try{pth=await thumb(p.img);}catch(e){}}opts.push({k:p.k,name:p.name,code:p.code,hex:p.hex,lim:p.lim,th:pth});}
    const pics=[];for(const x of (it.pics||[])){try{const t2=await thumb(x);if(t2)pics.push(t2);}catch(e){}}
    items.push({id:it.id,code:it.code,name:it.name,desc:it.desc||'',price:it.price,lim:it.lim,opts,pics,th});}
    await T.db.collection('shop').doc(t.id).set({name:p.name,deadline:p.deadline,intro:p.intro,ship:p.ship,open:p.open,closeAt:p.closeAt,items,ver:11,sig:h,ts:Date.now()});
    lastSig[t.id]=h;}
  }catch(e){}finally{pubBusy=false;}
}
function tick(){
  if(!T.db||!S.ready)return;
  const now=Date.now();
  (S.orders||[]).forEach(o=>{const it=itemOf(o.item);if(!it)return;
    if(T.stOf(it)==='idea'&&!bumped[it.id]){bumped[it.id]=1;delete bumped['r'+it.id];T.db.collection('items').doc(it.id).update({status:'buy',auto:true}).catch(()=>{});}
    /* 喊單時的價格存進訂單，之後改價不影響已經喊的 */
    if(!(num(o.price)>0)&&!stamped[o.id]){const p=T.priceOf(it);if(p>0){stamped[o.id]=1;T.db.collection('orders').doc(o.id).update({price:p}).catch(()=>{delete stamped[o.id];});}}
    /* 買到後又有人喊：移回已接單，已經買的數量記在「實際買到」 */
    const mk=it.id+':'+num(it.boughtAt);
    if(T.stOf(it)==='done'&&num(it.boughtAt)>0&&(o.ts||0)>num(it.boughtAt)&&!moved[mk]){moved[mk]=1;
      const before=(S.orders||[]).filter(x=>x.item===it.id&&(x.ts||0)<=num(it.boughtAt)).reduce((a,x)=>a+Math.max(0,intOf(x.qty)-intOf(x.out)),0);
      const ch={status:'buy',rebuy:true};if(it.got==null||it.got==='')ch.got=before;
      T.db.collection('items').doc(it.id).update(ch).then(()=>toast((it.code||'商品')+' 買到後又有人喊，已移回「已接單」')).catch(()=>{delete moved[mk];});}});
  /* 自動移到已接單的商品，訂單都沒了就退回口袋名單 */
  if(ordLoaded)S.items.forEach(i=>{if(T.stOf(i)==='buy'&&i.auto&&!(S.orders||[]).some(o=>o.item===i.id)&&!bumped['r'+i.id]){bumped['r'+i.id]=1;delete bumped[i.id];T.db.collection('items').doc(i.id).update({status:'idea',auto:false}).catch(()=>{});}});
  /* 自動截單 */
  S.trips.forEach(t=>{if(t.open&&num(t.closeAt)>0&&now>=num(t.closeAt)&&!bumped['c'+t.id]){bumped['c'+t.id]=1;T.db.collection('trips').doc(t.id).update({open:false}).catch(()=>{});}});
  clearTimeout(pubT);pubT=setTimeout(autoPub,1500);
}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-bill],[data-oa],[data-of],[data-cost]');if(!b||b.closest('.sheet')||!$('ordView').contains(b))return;
  if(b.dataset.bill){billSheet(b.dataset.bill);return;}
  if(b.dataset.cost){costSheet(b.dataset.cost);return;}
  if(b.dataset.of!=null){F.st=b.dataset.of;T.render();return;}
  const a=b.dataset.oa,t=tripOf(S.trip);
  if(a==='shopset')shopSheet();
  else if(a==='link'&&t)(navigator.clipboard?navigator.clipboard.writeText(shopUrl(t.id)):Promise.reject()).then(()=>toast('收單頁連結已複製'),()=>T.openSheet(head('收單頁連結')+'<label class="field"><input value="'+esc(shopUrl(t.id))+'" readonly></label>'));
  else if(a==='csv')exportCsv();
  else if(a==='split')splitSheet();
  else if(a==='cost')costSheet(null);
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.bill&&!e.target.closest('.sheet'))billSheet(e.target.dataset.bill);});

window.ORD={
  render(){if(S.view==='orders')renderOrders();else renderSettle();},
  tick,add(){quickSheet();},
  subscribe(db,unsub){
    S.orders=[];S.bills=[];S.costs=[];S.shop=[];S.stock=[];shopLoaded=false;stockLoaded=false;ordLoaded=false;
    const m=(c,cb)=>unsub.push(db.collection(c).onSnapshot(s=>{S[c]=s.docs.map(d=>Object.assign({},d.data(),{id:d.id}));cb&&cb();T.render();},()=>{}));
    m('orders',()=>{ordLoaded=true;});m('bills');m('costs');m('shop',()=>{shopLoaded=true;});m('stock',()=>{stockLoaded=true;});
  }
};
/* 到了自動截單時間，就算沒人操作也會關掉收單頁 */
setInterval(()=>{if(T.db&&S.ready&&S.trips.some(t=>t.open&&num(t.closeAt)>0&&Date.now()>=num(t.closeAt)))tick();},20000);
T.render();
})();
