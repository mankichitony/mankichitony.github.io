// Dùng chung cho mọi trang: nguồn khách, đo quảng cáo, liên hệ, giỏ hàng đếm số, bộ quà.
(()=>{
const CH=window.CH,doc=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},luu=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const that=/(^|\.)thegioiphongthuy\.live$/.test(location.hostname);
const e=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

// ----- Nguồn khách: nhớ quảng cáo gần nhất trong 30 ngày, ghi vào đơn -----
const q=new URLSearchParams(location.search),lay=k=>(q.get(k)||'').replace(/[^\p{L}\p{N} ._\-|]/gu,'').slice(0,60);
let nguon=[lay('utm_source'),lay('utm_medium'),lay('utm_campaign'),lay('utm_content')].filter(Boolean).join(' / ');
if(!nguon)nguon=q.has('ttclid')?'tiktok quảng cáo':q.has('gclid')?'google quảng cáo':q.has('fbclid')?'facebook':'';
if(!nguon&&document.referrer){try{const h=new URL(document.referrer).hostname;if(h!==location.hostname)nguon='từ '+h}catch{}
  const cu=doc('nguon');if(cu&&Date.now()-cu.luc<2592e6&&!cu.t.startsWith('từ '))nguon=''}
if(nguon)luu('nguon',{t:nguon,luc:Date.now()});
window.layNguon=()=>{const n=doc('nguon');return n&&Date.now()-n.luc<2592e6?n.t:'vào thẳng'};

// ----- Đo quảng cáo: chỉ tải khi có mã và khách đồng ý -----
const coMa=that&&(CH.ga4||CH.metaPixel||CH.tiktokPixel);let cho=[],bat=false;
const js=u=>{const s=document.createElement('script');s.async=true;s.src=u;document.head.append(s)};
function moDo(){
  bat=true;
  if(CH.ga4){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',CH.ga4);js('https://www.googletagmanager.com/gtag/js?id='+CH.ga4)}
  if(CH.metaPixel){const n=window.fbq=window._fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};n.push=n;n.loaded=true;n.version='2.0';n.queue=[];js('https://connect.facebook.net/en_US/fbevents.js');fbq('init',CH.metaPixel);fbq('track','PageView')}
  if(CH.tiktokPixel){const id=CH.tiktokPixel,t=window.ttq=window.ttq||[];window.TiktokAnalyticsObject='ttq';
    t.methods=['page','track','identify','instances','debug','on','off','once','ready','alias','group','enableCookie','disableCookie'];
    t.setAndDefer=(o,m)=>{o[m]=function(){o.push([m].concat([].slice.call(arguments)))}};t.methods.forEach(m=>t.setAndDefer(t,m));
    t._i={[id]:[]};t._i[id]._u='https://analytics.tiktok.com/i18n/pixel/events.js';t._t={[id]:+new Date};t._o={[id]:{}};
    js('https://analytics.tiktok.com/i18n/pixel/events.js?sdkid='+id+'&lib=ttq');t.page()}
  cho.forEach(a=>doi(...a));cho=[];
}
const GA={ViewContent:'view_item',AddToCart:'add_to_cart',InitiateCheckout:'begin_checkout',Purchase:'purchase'};
function doi(ten,mon,tong,ma){
  const ids=mon.map(m=>m.id);
  if(window.gtag)gtag('event',GA[ten],{currency:'VND',value:tong,transaction_id:ma,items:mon.map(m=>({item_id:m.id,item_name:m.ten,price:m.gia,quantity:m.n}))});
  if(window.fbq)fbq('track',ten,{currency:'VND',value:tong,content_type:'product',content_ids:ids},ma?{eventID:ma}:{});
  if(window.ttq)ttq.track(ten,{currency:'VND',value:tong,contents:mon.map(m=>({content_id:m.id,content_type:'product',content_name:m.ten,price:m.gia,quantity:m.n}))},ma?{event_id:ma}:{});
}
window.ghiNhan=(...a)=>{if(!coMa)return;if(bat)doi(...a);else if(doc('dongydo')!==false)cho.push(a)};
if(coMa){
  if(doc('dongydo')===true)moDo();
  else if(doc('dongydo')===null){
    const d=document.createElement('div');d.id='xinphep';d.innerHTML='<p>Shop muốn dùng công cụ đo của Google, Facebook, TikTok để biết quảng cáo nào có ích. <a href="chinh-sach.html#bao-mat">Xem chính sách</a></p><div><button class="btn" data-y="1">Đồng ý</button><button class="btn ghost" data-y="0">Không</button></div>';
    d.onclick=x=>{const b=x.target.closest('button');if(!b)return;const y=b.dataset.y==='1';luu('dongydo',y);d.remove();if(y)moDo();else cho=[]};document.body.append(d)}
}

// ----- Thông tin shop -----
const o=(a,b)=>b?`<p><b>${a}:</b> ${b}</p>`:'';
const tel=s=>`<a class="in" href="tel:${e(s.replace(/\D/g,''))}">${e(s)}</a>`;
document.querySelectorAll('[data-shop]').forEach(x=>{x.innerHTML=o('Chủ shop',e(CH.tenChuShop))+o('Địa chỉ',e(CH.diaChi))+o('Mã số thuế',e(CH.maSoThue))+o('Điện thoại',CH.dienThoai&&tel(CH.dienThoai))+o('Zalo',CH.zalo&&`<a class="in" href="https://zalo.me/${e(CH.zalo.replace(/\D/g,''))}" rel="noopener">${e(CH.zalo)}</a>`)});
const han=new Date(CH.nhacTetDenHet+'T23:59:59+07:00');
document.querySelectorAll('[data-tet]').forEach(x=>x.hidden=Date.now()>han);

// ----- Tạm ngưng nhận đơn -----
if(!CH.nhanDon){
  document.body.classList.add('ngung');
  document.querySelectorAll('.tet').forEach(x=>{x.hidden=false;x.firstElementChild.textContent='Web đang tạm ngưng nhận đơn. Anh chị mua trên Shopee của shop, giá Shopee chưa giảm 10%.'});
  document.querySelectorAll('[data-mon]').forEach(x=>{const n=document.createElement('p');n.className='sm';n.textContent='Bộ này tạm ngưng nhận đặt.';x.replaceWith(n)});
}

// ----- Giỏ -----
window.demGio=()=>{const c=document.getElementById('cn');if(c)c.textContent=(doc('gio')||[]).reduce((a,l)=>a+l.n,0)};demGio();
document.addEventListener('click',x=>{const b=x.target.closest('[data-mon]');if(!b)return;x.preventDefault();
  const g=doc('gio')||[];for(const[id,k,n]of JSON.parse(b.dataset.mon)){const l=g.find(y=>y.id===id&&y.k===k);l?l.n+=n:g.push({id,k,n})}
  luu('gio',g);if(window.napGio)napGio();demGio();
  if(document.getElementById('gio'))location.hash='gio-hang';else location.href='./#gio-hang'});
})();
