{
// ===== CẤU HÌNH =====
// Chạy trên thegioiphongthuy.live thì nhận đơn thật. Mở ở nơi khác là bản xem trước, đơn không gửi đi.
const XEM_TRUOC=!/(^|\.)thegioiphongthuy\.live$/.test(location.hostname);
// Đơn từ mức này shop chịu phí ship. Đổi mốc thì sửa cả các câu ghi 99.000đ trong các trang.
const FREE_SHIP=99000;
// Đơn gửi về email shop qua FormSubmit. FormSubmit có thể trả mã thành công mà vẫn báo lỗi trong nội dung, nên phải đọc nội dung.
const guiDon=(t,ma,tong)=>fetch('https://formsubmit.co/ajax/'+window.CH.email,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({_subject:`Đơn web ${ma} – ${d(tong)}`,_template:'box',_captcha:'false',Đơn:t})}).then(async r=>{const j=await r.json().catch(()=>({}));if(!r.ok||String(j.success)==='false')throw 0});
const NHA=!!document.getElementById('ga'),TRANG=document.body.dataset.sp||'';
// ====================
const C=[['','Tất cả'],['huong','Trầm và đàn hương'],['vong','Vòng tay'],['mat','Mặt dây chuyền'],['xu','Xu Tết'],['dan','Miếng dán'],['ban','Để bàn']];
const HOT=['49473017163','50022940719','52920287144','49721675865','47121617003','40686758408','57173032578','55771556801'];
const SP=window.SP,$=i=>document.getElementById(i);
const e=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const d=n=>n.toLocaleString('vi-VN')+'đ';
const kd=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const by=id=>SP.find(p=>p.id===id);
const stock=p=>p.v.reduce((a,v)=>a+v[2],0);
// Phân loại có số thứ tư là đang chờ ảnh thật: chưa nhận đặt, số thứ tư là tồn kho để mở lại.
const cho=p=>p.v.every(v=>v.length>3);
const ban=p=>stock(p)?p.v.filter(v=>v[2]):p.v,lo=p=>Math.min(...ban(p).map(v=>v[1])),hi=p=>Math.max(...ban(p).map(v=>v[1]));
const gia=p=>lo(p)===hi(p)?d(lo(p)):'Từ '+d(lo(p));
const giam=window.CH.giam||0,cu=g=>giam?` <s>${d(g)}</s> <em>-${giam}%</em>`:'',gocLo=p=>Math.min(...ban(p).map(v=>v.goc));
// Tạm ngưng nhận đơn: hàng có mã số là hàng đang có trên Shopee, giá bên đó là giá gốc.
const NGUNG=!window.CH.nhanDon,muaNgoai=(p,v)=>/^\d+$/.test(p.id)?`<div class="buy"><a class="btn" href="https://shopee.vn/product/1195569561/${p.id}" rel="noopener">Mua trên Shopee, ${d(v.goc)}</a></div><p class="note"><b>Web đang tạm ngưng nhận đơn.</b> Giá trên Shopee là ${d(v.goc)}, chưa giảm ${giam}% như giá web. Phí ship và đổi trả theo Shopee.</p>`:'<div class="buy"><button class="btn" disabled>Tạm ngưng nhận đơn</button></div><p class="note"><b>Web đang tạm ngưng nhận đơn.</b> Món này chưa có trên Shopee.</p>';
const lotus='<svg viewBox="0 0 40 40" fill="none" stroke="#f3c766" stroke-width="1.6" aria-hidden="true"><path d="M20 7c5 5 6 13 0 22-6-9-5-17 0-22Z"/><path d="M14 14c-4-1-6 0-6 0 0 8 5 14 12 15M26 14c4-1 6 0 6 0 0 8-5 14-12 15"/></svg>';
const pic=(p,i=0,nho=true)=>p.img[i]?`<img src="img/${i||!nho?p.img[i]:'nho/'+p.img[0].replace('.jpg','.webp')}" alt="${e(p.name)}" width="480" height="480" ${nho?'loading="lazy"':'fetchpriority="high"'}>`:`<div class="noimg">${lotus}Chờ ảnh thật</div>`;
const duong=p=>XEM_TRUOC?'#sp-'+p.id:'sp/'+p.u+'.html';
const card=p=>`<a class="card" href="${duong(p)}"><div class="ph">${pic(p)}${cho(p)?'<span class="tag off">Chờ ảnh thật</span>':p.wait?'<span class="tag">Sắp về</span>':stock(p)?'':'<span class="tag off">Tạm hết hàng</span>'}</div><b>${e(p.name)}</b><div class="p"><span class="pr">${gia(p)}</span>${cu(gocLo(p))}${p.v.length>1?`<div class="sm">${p.v.length} phân loại</div>`:''}</div></a>`;

let cat='',cart=[],view={};
window.napGio=()=>{try{cart=JSON.parse(localStorage.getItem('gio')||'[]').filter(l=>{const p=by(l.id),v=p&&p.v[l.k];if(!v||!(l.n>0)||!v[2])return false;l.n=Math.min(l.n,v[2]);return true})}catch{}};napGio();
const monGio=L=>L.map(l=>{const p=by(l.id),v=p.v[l.k];return{id:p.id,ten:p.name+(v[0]?' – '+v[0]:''),gia:v[1],n:l.n}}),tongGio=()=>cart.reduce((a,l)=>a+l.n*by(l.id).v[l.k][1],0);
const save=()=>{try{localStorage.setItem('gio',JSON.stringify(cart))}catch{}$('cn').textContent=cart.reduce((a,l)=>a+l.n,0)};
let tt;const toast=t=>{$('toast').textContent=t;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,2600)};

function list(){
  if(!NHA)return;
  const q=kd($('q').value.trim()),hit=p=>(!cat||p.cat===cat)&&(!q||q.split(/\s+/).every(w=>kd([p.name,p.full||'',...p.v.map(v=>v[0])].join(' ')).includes(w)));
  const s=$('sort').value,rk=p=>{const i=HOT.indexOf(p.id);return(stock(p)?0:99)+(i<0?50:i)};
  const f=l=>l.filter(hit).sort((a,b)=>s==='1'?lo(a)-lo(b):s==='2'?hi(b)-hi(a):rk(a)-rk(b));
  const a=f(SP.filter(p=>!p.wait)),b=f(SP.filter(p=>p.wait));
  $('ga').innerHTML=a.map(card).join('');$('gb').innerHTML=b.map(card).join('');
  $('cnt').textContent=a.length?a.length+' sản phẩm'+(q?' khớp “'+$('q').value.trim()+'”':''):'Không có sản phẩm đang bán nào khớp. Thử từ khóa khác hoặc chọn Tất cả.';
  $('sap-ve').hidden=!b.length;
  $('cats').innerHTML=C.map(c=>`<button data-c="${c[0]}" aria-pressed="${c[0]===cat}">${c[1]}</button>`).join('');
}
function descHTML(p){return p.desc.map(l=>{
  if(/^[-•]\s*/.test(l))return`<p class="li">•&ensp;${e(l.replace(/^[-•]\s*/,''))}</p>`;
  const m=l.match(/^((?:\d\.|\(\d\))?\s*[^:]{3,45}):\s*(.*)$/);
  if(m&&(!m[2]||m[1]===m[1].toUpperCase()||/^\d\. [^,.]*$/.test(m[1])))return`<h3>${e(m[1])}</h3>${m[2]?`<p>${e(m[2])}</p>`:''}`;
  if(l.length<70&&l===l.toUpperCase())return`<h3>${e(l)}</h3>`;
  return`<p>${e(l)}</p>`}).join('')}
function product(p){
  if(view.id!==p.id)view={id:p.id,k:Math.max(0,p.v.findIndex(v=>v[2])),n:1,i:0};
  if(view.da!==p.id){view.da=p.id;ghiNhan('ViewContent',[{id:p.id,ten:p.name,gia:p.v[view.k][1],n:1}],p.v[view.k][1])}
  const v=p.v[view.k],open=v[2]>0;
  const inCart=(cart.find(l=>l.id===p.id&&l.k===view.k)||{n:0}).n,max=v[2]-inCart;
  $('sp').firstElementChild.innerHTML=`<a class="back" href="#san-pham">← Tất cả sản phẩm</a><div class="g"><div><div class="big">${pic(p,view.i,false)}</div>${p.img.length>1?`<div class="th">${p.img.map((m,i)=>`<button data-i="${i}" aria-pressed="${i===view.i}" aria-label="Ảnh ${i+1}"><img src="img/${m}" alt=""></button>`).join('')}</div>`:''}${giam&&p.ag?`<p class="sm" style="margin-top:10px">Giá in trên ảnh là giá trước khi giảm ${giam}%.</p>`:''}</div>
<div><h1>${e(p.name)}</h1><p class="giaz"><span class="pr big2">${d(v[1])}</span>${cu(v.goc)}</p>
<p class="sm">${v.length>3?'Đang chờ ảnh thật, shop tạm chưa nhận đặt.':p.wait?NGUNG?'Hàng sắp về':'Hàng sắp về, đặt trước được. Shop gọi báo ngày giao khi xác nhận đơn.':v[2]?'Còn hàng':'Tạm hết hàng'}</p><br>
${p.v.length>1?`<b>Phân loại</b><div class="vs">${p.v.map((x,i)=>`<button data-k="${i}" class="${x[2]?'':'no'}" aria-pressed="${i===view.k}">${e(x[0])}</button>`).join('')}</div>`:''}
${NGUNG?muaNgoai(p,v):open?`<div class="qty"><button data-n="-1" aria-label="Bớt một">−</button><output>${view.n}</output><button data-n="1" aria-label="Thêm một">+</button></div>
<div class="buy"><button class="btn" data-add="1" ${max<1?'disabled':''}>${max<1?'Đã đủ số shop nhận đặt':p.wait?'Đặt trước':'Thêm vào giỏ'}</button><button class="btn gold" data-add="2">${p.wait?'Đặt ngay':'Mua ngay'}</button></div>`:`<div class="buy"><button class="btn" disabled>${v.length>3?'Chờ ảnh thật':'Tạm hết hàng'}</button></div>`}
${NGUNG?'':`<p class="note"><b>Đơn từ ${d(FREE_SHIP)} miễn phí ship.</b> Đơn dưới mức này khách trả phí ship. Trả tiền khi nhận hàng. Đổi trả trong 7 ngày nếu hàng lỗi hoặc giao sai mẫu.</p>`}</div></div>
<div class="desc"><h2>Mô tả sản phẩm</h2>${descHTML(p)}</div>
<div class="rel"><h2>Cùng nhóm</h2><div class="grid">${SP.filter(x=>x.cat===p.cat&&x!==p&&!x.wait&&stock(x)).slice(0,4).map(card).join('')}</div></div>`;
}
let form={},don='',loi='',dangGui=false;
// ----- Chọn địa chỉ: tỉnh/thành rồi phường/xã. Mỗi tỉnh một file dia-chi/<mã>.json: [mã, tên hiện nay, [tên cũ]] -----
const TINH=window.TINH,XA_GOI_Y='Gõ tên phường, xã mới hoặc cũ';
const kho={};let xs=[],xi=-1,tuDo=false;
const gon=s=>kd(s).replace(/[^a-z0-9]+/g,' ').trim();
const taiXa=t=>kho[t]||(kho[t]=fetch('dia-chi/'+t+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(l=>l.map(x=>({ma:x[0],ten:x[1],k:gon(x[1]),cu:x[2].map(c=>[c,gon(c)])}))).catch(x=>{delete kho[t];throw x}));
function dong(){$('xl').hidden=true;$('xa').setAttribute('aria-expanded','false');$('xa').removeAttribute('aria-activedescendant');xi=-1}
async function moXa(){
  const t=$('tinh').value;if(!t)return;let l;
  try{l=await taiXa(t);tuDo=false}catch{tuDo=true;if($('xc'))$('xc').textContent='Chưa tải được danh sách. Anh chị gõ tên phường, xã vào ô trên giúp shop.';return}
  if(!$('xa')||$('tinh').value!==t||document.activeElement!==$('xa'))return;
  const q=form.ma?'':gon($('xa').value),w=q.split(' ').filter(Boolean),co=k=>{const z=k.split(' ');return w.every((x,i)=>/^\d+$/.test(x)?z.includes(x):i<w.length-1?z.includes(x):z.some(y=>y.startsWith(x)))};
  xs=[];for(const x of l){
    if(!q||co(x.k))xs.push({x,cu:'',d:x.k===q||x.k.endsWith(' '+q)?0:1});
    else{const c=x.cu.filter(c=>co(c[1]));if(c.length)xs.push({x,cu:c[0][0],them:c.length-1,d:c.some(y=>y[1].startsWith(q))?2:3})}}
  xs.sort((a,b)=>a.d-b.d);const thua=q?Math.max(0,xs.length-40):0;if(thua)xs.length=40;
  xi=-1;$('xl').innerHTML=xs.length?xs.map((o,i)=>`<div role="option" id="x${i}" data-x="${i}" aria-selected="${form.ma===o.x.ma}">${e(o.x.ten)}${o.cu?`<small>Trước là ${e(o.cu)}${o.them?` và ${o.them} nơi khác`:''}</small>`:''}</div>`).join('')+(thua?`<p>Còn ${thua} kết quả, gõ thêm để lọc.</p>`:''):'<p>Không thấy phường, xã này. Kiểm tra lại tỉnh, thành phố đã chọn hoặc gõ tên khác.</p>';
  $('xl').hidden=false;$('xl').scrollTop=0;$('xa').setAttribute('aria-expanded','true');
}
function chonXa(o){if(o.them)o={x:o.x,cu:''};form.ma=o.x.ma;form.xa=o.x.ten;form.cu=o.cu;$('xa').value=o.x.ten;$('xc').textContent=o.cu?'Trước là '+o.cu:'';$('e-xa').textContent='';$('xa').removeAttribute('aria-invalid');dong();$('dc').focus()}
const ghi=()=>{for(const i of['ten','sdt','dc','cc','gc','tinh'])form[i]=$(i).value.trim();if(!form.ma)form.xa=$('xa').value.trim()};
function gio(){
  if(NGUNG){$('gio').firstElementChild.innerHTML='<h2>Web tạm ngưng nhận đơn</h2><p style="margin:10px 0 20px">Anh chị chọn sản phẩm rồi bấm Mua trên Shopee.</p><a class="btn" href="./#san-pham">Xem sản phẩm</a>';return}
  if(loi){$('gio').firstElementChild.innerHTML=`<h2>Đơn chưa gửi được</h2><p style="margin:10px 0">Đường truyền đang trục trặc, shop <b>chưa nhận</b> được đơn này. Anh chị bấm gửi lại, hoặc sao chép nội dung dưới đây gửi về <a href="mailto:${e(CH.email)}">${e(CH.email)}</a>${CH.zalo?' hoặc Zalo '+e(CH.zalo):''}.</p><pre id="nd">${e(loi)}</pre><div class="buy"><button class="btn" data-lai="1">Quay lại gửi lần nữa</button><button class="btn gold" data-chep="1">Sao chép đơn</button></div>`;return}
  const T=cart.reduce((a,l)=>a+l.n*by(l.id).v[l.k][1],0),w=$('gio').firstElementChild;
  if(don){w.innerHTML=`<h2>${XEM_TRUOC?'Đơn thử đã tạo xong':'Đã gửi đơn'}</h2><p style="margin-top:10px">${XEM_TRUOC?'Đây là nội dung shop sẽ nhận khi web mở bán. Đơn này chưa được gửi đi đâu.':'Shop sẽ gọi lại để xác nhận trước khi gửi hàng.'}</p><pre>${e(don)}</pre><br><a class="btn" href="#san-pham" data-new="1">Về trang sản phẩm</a>`;return}
  if(!cart.length){w.innerHTML='<h2>Giỏ hàng đang trống</h2><p style="margin:10px 0 20px">Chọn vài món rồi quay lại đây để điền nơi nhận.</p><a class="btn" href="#san-pham">Xem sản phẩm</a>';return}
  w.innerHTML=`<h2>Giỏ hàng</h2><div class="g"><div>${cart.map((l,i)=>{const p=by(l.id),v=p.v[l.k];return`<div class="ln"><a class="ph" href="${duong(p)}">${pic(p)}</a><div><b>${e(p.name)}</b><div class="sm">${v[0]?e(v[0])+' · ':''}${d(v[1])}${p.wait?' · <b>Sắp về</b>':''}</div><div class="qty" style="margin-top:6px"><button data-l="${i}" data-q="-1" aria-label="Bớt một">−</button><output>${l.n}</output><button data-l="${i}" data-q="1" aria-label="Thêm một">+</button></div></div><div class="r"><b>${d(l.n*v[1])}</b><br><button class="rm" data-rm="${i}">Xóa</button></div></div>`}).join('')}<div class="sum"><span>Tiền hàng</span><span class="pr" style="font-size:26px">${d(T)}</span></div><div class="ship"><span>Phí ship</span><b>${T>=FREE_SHIP?'Miễn phí':'Khách trả, shop báo khi gọi xác nhận'}</b></div>${T>=FREE_SHIP?'':`<p class="note" style="margin-top:12px">Mua thêm <b>${d(FREE_SHIP-T)}</b> để được miễn phí ship. <a href="#san-pham">Chọn thêm món</a></p>`}</div>
<form class="fm" id="of" novalidate><h2>Nơi nhận hàng</h2>
<label for="ten">Họ và tên</label><input id="ten" autocomplete="name" value="${e(form.ten||'')}"><div class="err" id="e-ten"></div>
<label for="sdt">Số điện thoại</label><input id="sdt" type="tel" inputmode="tel" autocomplete="tel" value="${e(form.sdt||'')}"><div class="err" id="e-sdt"></div>
<label for="tinh">Tỉnh, thành phố</label><select id="tinh" autocomplete="address-level1"><option value="">Chọn tỉnh, thành phố</option>${TINH.map(t=>`<option value="${t[0]}"${t[0]===form.tinh?' selected':''}>${e(t[1])}</option>`).join('')}</select><div class="err" id="e-tinh"></div>
<label for="xa">Phường, xã</label><div class="cb"><input id="xa" role="combobox" aria-expanded="false" aria-controls="xl" aria-autocomplete="list" autocomplete="off" placeholder="${form.tinh?XA_GOI_Y:'Chọn tỉnh, thành phố trước'}" value="${e(form.xa||'')}" ${form.tinh?'':'disabled'}><div id="xl" role="listbox" aria-label="Phường, xã" hidden></div></div><p class="sm" id="xc">${form.cu?'Trước là '+e(form.cu):''}</p><div class="err" id="e-xa"></div>
<label for="dc">Số nhà, tên đường, thôn xóm</label><input id="dc" autocomplete="street-address" placeholder="Ví dụ: 12 Hàng Bạc" value="${e(form.dc||'')}"><div class="err" id="e-dc"></div>
<label for="cc">Tên chung cư, tòa nhà, số phòng (nếu có)</label><input id="cc" autocomplete="address-line2" placeholder="Ví dụ: Chung cư Hoa Sen, tòa B, phòng 1205" value="${e(form.cc||'')}">
<label for="gc">Ghi chú (không bắt buộc)</label><input id="gc" value="${e(form.gc||'')}">
<button class="btn">Đặt hàng, trả tiền khi nhận</button><p class="sm" style="margin-top:10px">Bấm đặt hàng là anh chị đồng ý để shop dùng các thông tin trên để xác nhận và giao đơn, theo <a href="chinh-sach.html#bao-mat">chính sách bảo mật</a>. Shop gọi xác nhận đơn rồi mới gửi hàng.${cart.some(l=>by(l.id).wait)?' Đơn có món sắp về, shop báo ngày giao khi gọi.':''}</p></form></div>`;
}
function send(){
  if(dangGui||NGUNG)return;ghi();const tinh=TINH.find(t=>t[0]===form.tinh);
  const so=form.sdt.replace(/[\s.\-]/g,'').replace(/^\+?84/,'0');
  const er={ten:form.ten?'':'Điền tên người nhận.',sdt:/^0\d{9}$/.test(so)?'':'Số điện thoại cần đủ 10 số, bắt đầu bằng 0.',tinh:tinh?'':'Chọn tỉnh, thành phố.',xa:form.ma||tuDo&&form.xa?'':'Chọn phường, xã trong danh sách.',dc:form.dc.length>1?'':'Điền số nhà, tên đường hoặc thôn xóm.'};
  let bad;for(const i in er){$('e-'+i).textContent=er[i];$(i).setAttribute('aria-invalid',!!er[i]);if(er[i]&&!bad)bad=i}
  if(bad){const o=$(bad);(o.disabled?$('tinh'):o).focus();return}
  const T=cart.reduce((a,l)=>a+l.n*by(l.id).v[l.k][1],0);
  const n0=new Date(),h2=x=>String(x).padStart(2,'0'),ma='W'+h2(n0.getDate())+h2(n0.getMonth()+1)+'-'+Math.random().toString(36).slice(2,6).toUpperCase(),mon=monGio(cart);
  const text=['ĐƠN WEB '+ma+', trả tiền khi nhận',...cart.map(l=>{const p=by(l.id),v=p.v[l.k];return`${l.n} × ${p.name}${v[0]?' ('+v[0]+')':''}${p.wait?' [SẮP VỀ, đặt trước]':''}: ${d(l.n*v[1])}`}),'Tiền hàng: '+d(T),'Phí ship: '+(T>=FREE_SHIP?'miễn phí (đơn từ '+d(FREE_SHIP)+')':'khách trả, báo khách khi gọi xác nhận'),'Người nhận: '+form.ten,'Điện thoại: '+so,'Địa chỉ: '+[form.cc,form.dc,form.xa,tinh[1]].filter(Boolean).join(', '),...(form.cu?['Địa chỉ cũ: '+form.cu]:[]),...(form.gc?['Ghi chú: '+form.gc]:[]),'Nguồn khách: '+layNguon()].join('\n');
  if(XEM_TRUOC){don=text;cart=[];form={};save();gio();scrollTo(0,0);return}
  dangGui=true;const nut=$('of').querySelector('.btn');nut.disabled=true;nut.textContent='Đang gửi đơn…';
  guiDon(text,ma,T).then(()=>{ghiNhan('Purchase',mon,T,ma);don=text;cart=[];form={};save()}).catch(()=>{loi=text}).finally(()=>{dangGui=false;gio();scrollTo(0,0)});
}
function route(){
  const h=location.hash.slice(1),p=h.startsWith('sp-')?by(h.slice(3)):!h&&TRANG?by(TRANG):null,g=h==='gio-hang';
  if(!g){don='';loi=''}
  if(NHA)$('home').hidden=!!(p||g);$('sp').hidden=!p;$('gio').hidden=!g;
  if(p){view={};product(p);scrollTo(0,0)}else if(g){gio();scrollTo(0,0);if(cart.length&&!window.daVaoGio){window.daVaoGio=1;ghiNhan('InitiateCheckout',monGio(cart),tongGio())}}
  else if(h&&$(h))$(h).scrollIntoView();else scrollTo(0,0);
}
if(NHA)$('cats').onclick=x=>{const b=x.target.closest('button');if(b){cat=b.dataset.c;list()}};
if(NHA)$('sort').onchange=list;
const goList=()=>{if($('home').hidden)location.hash='san-pham'};
// Trang sản phẩm riêng không có danh sách: nhớ từ khóa rồi mở trang chủ.
if(NHA){try{$('q').value=sessionStorage.getItem('tim')||'';sessionStorage.removeItem('tim')}catch{}
  $('q').oninput=()=>{list();if($('q').value.trim()){goList();$('san-pham').scrollIntoView()}}}
$('sf').onsubmit=x=>{x.preventDefault();if(!NHA){try{sessionStorage.setItem('tim',$('q').value)}catch{}location.href='./#san-pham';return}goList();$('san-pham').scrollIntoView()};
$('sp').onclick=x=>{const b=x.target.closest('button');if(!b||b.disabled)return;const p=by(view.id),D=b.dataset,s=p.v[view.k];
  const L=cart.find(l=>l.id===p.id&&l.k===view.k),max=s[2]-(L?L.n:0);
  if(D.i)view.i=+D.i;if(D.k){view.k=+D.k;view.n=1;if(p.vi)view.i=p.vi[view.k]}
  if(D.n)view.n=Math.max(1,Math.min(Math.max(1,max),view.n+ +D.n));
  if(D.add){if(max>0){const n=Math.min(view.n,max);L?L.n+=n:cart.push({id:p.id,k:view.k,n});view.n=1;save();ghiNhan('AddToCart',[{id:p.id,ten:p.name,gia:s[1],n}],s[1]*n)}
    if(D.add==='2'){location.hash='gio-hang';return}toast('Đã thêm vào giỏ: '+p.name)}
  product(p)};
$('gio').onclick=x=>{const b=x.target.closest('button,a');if(!b)return;const D=b.dataset;
  if(D.lai){loi='';gio();return}
  if(D.chep){navigator.clipboard.writeText($('nd').textContent).then(()=>toast('Đã sao chép đơn')).catch(()=>{const r=document.createRange();r.selectNodeContents($('nd'));const s=getSelection();s.removeAllRanges();s.addRange(r);toast('Nội dung đã được bôi đen, giữ để sao chép')});return}
  if(D.q||D.rm){ghi();
    if(D.rm)cart.splice(+D.rm,1);else{const l=cart[+D.l];l.n=Math.max(1,Math.min(by(l.id).v[l.k][2],l.n+ +D.q))}save();gio()}};
$('gio').addEventListener('change',x=>{if(x.target.id!=='tinh')return;
  Object.assign(form,{tinh:x.target.value,ma:'',xa:'',cu:''});const o=$('xa');o.value='';o.disabled=!form.tinh;o.placeholder=form.tinh?XA_GOI_Y:'Chọn tỉnh, thành phố trước';$('xc').textContent='';$('e-tinh').textContent='';dong();if(form.tinh)taiXa(form.tinh).catch(()=>{})});
$('gio').addEventListener('focusin',x=>{if(x.target.id==='xa')moXa()});
$('gio').addEventListener('focusout',x=>{if(x.target.id==='xa')dong()});
$('gio').addEventListener('input',x=>{const lo=$('e-'+x.target.id);if(lo){lo.textContent='';x.target.removeAttribute('aria-invalid')}if(x.target.id!=='xa')return;form.ma='';form.cu='';$('xc').textContent='';moXa()});
$('gio').addEventListener('pointerdown',x=>{if(x.target.id==='xa'&&document.activeElement===x.target&&$('xl').hidden)moXa()});
$('gio').addEventListener('mousedown',x=>{if(x.target.closest('#xl'))x.preventDefault()});
$('gio').addEventListener('click',x=>{const o=x.target.closest('[data-x]');if(o)chonXa(xs[+o.dataset.x])});
$('gio').addEventListener('keydown',x=>{if(x.target.id!=='xa')return;const mo=!$('xl').hidden,k=x.key;
  if(k==='ArrowDown'||k==='ArrowUp'){x.preventDefault();if(!mo){moXa();return}if(!xs.length)return;if(xi>=0)$('x'+xi).classList.remove('on');xi=(xi+(k==='ArrowDown'?1:xi<0?0:-1)+xs.length)%xs.length;$('x'+xi).classList.add('on');$('x'+xi).scrollIntoView({block:'nearest'});x.target.setAttribute('aria-activedescendant','x'+xi)}
  else if(k==='Enter'&&mo){x.preventDefault();if(xs.length&&(xi>=0||xs.length===1))chonXa(xs[Math.max(0,xi)])}
  else if(k==='Escape')dong()});
$('gio').addEventListener('submit',x=>{x.preventDefault();send()});
addEventListener('hashchange',route);
$('pv').hidden=!XEM_TRUOC;
if(NHA)$('wn').textContent=NGUNG?'Shop báo khi hàng về.':'Đặt trước được. Shop gọi báo ngày giao trước khi gửi, nhận hàng mới trả tiền.';
save();list();route();
}
