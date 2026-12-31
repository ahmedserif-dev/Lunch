// تتبّع التوصيل والتقييم والأجور (يعتمد على دوال index.html و couriers.js)
const trEn=()=>document.documentElement.lang==='en',navSvg=k=>{const x=document.createElement('span');x.className='ic';x.setAttribute('aria-hidden','true');x.innerHTML=NAV_ICONS[k];return x};

// ---------- خريطة صغيرة بلا مكتبات: مربعات OpenStreetMap ودبابيس ----------
const mxy=(p,z)=>{const n=256*2**z,s=Math.sin(p.lat*Math.PI/180);return[(p.lng+180)/360*n,(.5-Math.log((1+s)/(1-s))/(4*Math.PI))*n]};
function miniMap(){
  const layer=el('div',{class:'tml'}),pins=el('div',{class:'tml'}),zb=(t,n,d)=>el('button',{class:'tmz','aria-label':n,title:n,onclick:()=>{m.dz=Math.max(-6,Math.min(6,m.dz+d));m.paint()}},t);
  const box=el('div',{class:'tmap',dir:'ltr'},layer,pins,el('div',{class:'tmzs'},zb('+','تكبير',1),zb('−','تصغير',-1)),el('a',{class:'tmc',href:'https://www.openstreetmap.org/copyright',target:'_blank',rel:'noopener'},'© OpenStreetMap')),tiles=new Map(),marks={};
  const m={box,dz:0,pts:{},set(p){m.pts=p;m.paint()},paint(){
    const w=box.clientWidth,h=box.clientHeight,P=Object.values(m.pts).filter(Boolean);if(!w||!P.length)return;
    let z=16;if(P.length>1)while(z>3){const a=P.map(p=>mxy(p,z)),dx=Math.abs(a[0][0]-a[1][0]),dy=Math.abs(a[0][1]-a[1][1]);if(dx<=w-90&&dy<=h-110)break;z--}
    const auto=z;z=Math.max(3,Math.min(18,z+m.dz));m.dz=z-auto;
    const a=P.map(p=>mxy(p,z)),c=m.dz>0?a[0]:[a.reduce((s,x)=>s+x[0],0)/a.length,a.reduce((s,x)=>s+x[1],0)/a.length],ox=Math.round(c[0]-w/2),oy=Math.round(c[1]-h/2-(m.dz>0?0:12)),keep=new Set(),n=2**z;
    for(let x=Math.floor(ox/256);x*256<ox+w;x++)for(let y=Math.floor(oy/256);y*256<oy+h;y++){
      if(y<0||y>=n)continue;const k=z+'/'+((x%n)+n)%n+'/'+y;keep.add(k);let t=tiles.get(k);
      if(!t){t=el('img',{alt:'',draggable:'false',src:'https://tile.openstreetmap.org/'+k+'.png'});t.onerror=()=>{t.style.visibility='hidden'};tiles.set(k,t);layer.append(t)}
      t.style.transform='translate('+(x*256-ox)+'px,'+(y*256-oy)+'px)'}
    for(const[k,t]of tiles)if(!keep.has(k)){t.remove();tiles.delete(k)}
    for(const k of ['courier','office']){const p=m.pts[k];if(!p){marks[k]?.remove();delete marks[k];continue}
      if(!marks[k])pins.append(marks[k]=el('div',{class:'tmp '+k},navSvg(k==='courier'?'couriers':'office')));
      const[x,y]=mxy(p,z);marks[k].style.transform='translate('+(x-ox)+'px,'+(y-oy)+'px)'}
  }};
  new ResizeObserver(()=>m.paint()).observe(box);return m;
}

// ---------- حالة التوصيل: لكل من طلب اليوم ----------
let trM=null;
const trKm=(a,b)=>{const r=Math.PI/180,x=Math.sin((b.lat-a.lat)*r/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin((b.lng-a.lng)*r/2)**2;return 12742*Math.asin(Math.sqrt(x))};
function trLine(t,at=S.trAt){
  const age=t.ago+Math.round((Date.now()-(at||Date.now()))/1000),m=Math.floor(age/60),en=trEn(),out=[];
  if(t.office){const d=trKm(t,t.office),far=d<1?Math.max(50,Math.round(d*20)*50)+(en?' m':' م'):d.toFixed(1)+(en?' km':' كم');out.push(en?'About '+far+' from work':'نحو '+far+' من مقر العمل')}
  out.push(m<1?(en?'Updated just now':'آخر تحديث الآن'):en?'Updated '+m+' min ago':'آخر تحديث قبل '+(m===1?'دقيقة':m===2?'دقيقتين':m<11?m+' دقائق':m+' دقيقة'));
  return out.join(' · ');
}
function trPaint(){
  const t=S.home?.trip;if(!t||t.lat==null)return;
  trM??=miniMap();trM.set({courier:{lat:t.lat,lng:t.lng},office:t.office});
  const x=document.getElementById('trline');if(x){x.textContent=trLine(t);x.classList.toggle('old',t.ago+(Date.now()-(S.trAt||0))/1000>150)}
}
const TR=[['mrest','عند المطعم','الطلب عند المطعم'],['couriers','في الطريق','الطلب في الطريق'],['office','وصل','وصل الطلب']];
const trSteps=t=>el('ol',{class:'trs'},...TR.map(([k,n],i)=>el('li',{class:i<t.s?'past':i===t.s?'cur':'','aria-current':i===t.s?'step':null},navSvg(k),el('span',{},n))));
function trCard(){
  const t=S.home?.trip;if(!t||(t.s===0&&!closed()))return null;
  if(S.trOf!==t){S.trOf=t;S.trAt=Date.now()}
  const c=el('div',{class:'card trip'},el('h2',{},TR[t.s][2]),trSteps(t));
  if(t.s===1){
    if(t.lat!=null){trM??=miniMap();c.append(trM.box,el('div',{class:'mut',id:'trline',role:'status'},trLine(t)));requestAnimationFrame(trPaint)}
    else c.append(el('p',{class:'mut'},'موقع التوصيل غير متاح الآن.'));
  }
  return c;
}
// تحديث خفيف: كل 20 ثانية في الطريق، وكل دقيقة قبل ذلك. لا شيء والصفحة مخفية
let trNext=0,trBusy=false;
setInterval(async()=>{
  if(trBusy||document.hidden||locked()||!S.auth&&!S.code||!['home','today'].includes(S.tab)||!S.orders.some(o=>openL(o).length))return;
  const t=S.home?.trip;if(!closed()&&!t?.ack)return; // قبل الإغلاق يتابع المسؤولون والمستلم ردّ المندوب فقط
  if(t?.s===1&&t.lat!=null)trPaint();
  if(t?.s===2||Date.now()<trNext||!S.home)return;
  trBusy=true;trNext=Date.now()+(t?.s===1?20000:t?.ack?30000:60000);
  try{
    const d=await send0('track',{staffId:S.me,pin:S.pin}),o=S.home?.trip;
    if(!S.home)return;
    if(!d!==!o){await hsend({});return} // ظهر مندوب أو أُلغي
    if(!d)return;
    S.home.trip=d;S.trOf=d;S.trAt=Date.now();
    if(d.s!==o.s||d.ack!==o.ack||(d.lat==null)!==(o.lat==null)){if(d.s===2)await hsend({});else{trNext=Date.now()+20000;refresh()}}else trPaint();
  }catch{}finally{trBusy=false}
},5000);

// رابط المندوب: للمسؤولين ومستلم الطلبية
const ACK={sent:['send','لم يفتح الرابط بعد'],seen:['link','فتح الرابط ولم يُجب بعد'],ok:['check','وافق على التوصيلة والتتبّع'],no:['no','اعتذر عن التوصيلة، اختر مندوباً آخر']};
function trLink(x){
  if(!x.link)return null;
  const u=new URL('track.html',location.href.split(/[?#]/)[0]).href+'#'+x.link,w=cuWa(x.phone),t='مرحباً '+x.name+'، لديك توصيلة غداء اليوم. تفاصيل الطلب والموافقة في هذا الرابط:\n'+u;
  const k=S.home?.trip?.s===0?S.home.trip.ack:'',a=ACK[k];
  return el('div',{},a?el('div',{class:'ack '+k,role:'status'},navSvg(a[0]),el('span',{},a[1])):null,el('div',{class:'cuacts trl'},w?el('button',{class:'btn'+(k==='sent'?' pri':''),onclick:()=>window.open('https://wa.me/'+w+'?text='+encodeURIComponent(t),'_blank','noopener')},navSvg('send'),'إرسال تفاصيل الطلب'):null,
    el('button',{class:'btn',onclick:async()=>{try{await navigator.clipboard.writeText(u);toast('تم نسخ الرابط ✓')}catch{toast('تعذر النسخ')}}},navSvg('link'),'نسخ الرابط')),S.admin?el('button',{class:'cuchg',onclick:()=>confirm('سيتوقف الرابط الحالي، وترسل للمندوب رابطاً جديداً. متابعة؟')&&cuDo('courRenew',{},'رابط جديد جاهز ✓')},'إلغاء الرابط وإنشاء غيره'):null);
}

// ---------- التقييم ----------
const CR_WHY=[['time','الالتزام بالوقت'],['manner','التعامل'],['state','حالة الطلب']];
function crCard(){
  const x=S.home?.crate;if(!x)return null;
  const put=async(v,why)=>{if(S.crBusy)return;S.crBusy=true;try{await call('rateCour',{v,why});await hsend({},v?'شكراً لتقييمك ✓':'أُلغي التقييم')}catch(e){fail(e)}S.crBusy=false};
  const b=(v,k,n)=>el('button',{class:'btn crb'+(x.v===v?' pri':''),'aria-pressed':String(x.v===v),onclick:()=>put(x.v===v?0:v,'')},navSvg(k),n);
  return el('div',{class:'card crate'},el('h2',{},el('span',{},'كيف كان التوصيل؟')),el('div',{class:'mut'},x.name),el('div',{class:'cuacts'},b(1,'up','جيد'),b(-1,'down','غير جيد')),
    x.v?el('div',{},el('div',{class:'mut crw'},'السبب (اختياري)'),el('div',{class:'cuchips'},...CR_WHY.map(([k,n])=>el('button',{class:'chip'+(x.why===k?' on':''),'aria-pressed':String(x.why===k),onclick:()=>put(x.v,x.why===k?'':k)},n)))):null,
    el('p',{class:'mut'},'يرى النتائج المسؤولون فقط.'));
}
function crSum(x){
  const why=k=>CR_WHY.filter(([w])=>x.why[k+w]).map(([w,n])=>el('span',{class:'crt'},navSvg(k),el('span',{},n),' ',el('bdi',{},String(x.why[k+w]))));
  const y=[...why('up'),...why('down')];
  return el('div',{class:'crs'},el('span',{class:'crn',title:'جيد'},navSvg('up'),String(x.up)),el('span',{class:'crn',title:'غير جيد'},navSvg('down'),String(x.down)),el('span',{class:'crn',title:'عدد التوصيلات'},navSvg('couriers'),String(x.trips)),...(y.length?[el('div',{class:'crts'},...y)]:[]));
}

// ---------- الأجور ----------
const wgPay=async(month,days,on)=>{if(S.wgBusy)return false;S.wgBusy=true;try{const d=await call('courPaid',{month,days,on});if(S.wg?.m===month)S.wg.L=d;toast(on?'سُجّل الدفع ✓':'أُلغي التسجيل');await hsend({})}catch(e){fail(e)}S.wgBusy=false;render()};
const wgParts=r=>r.goods>0?el('div',{class:'mut wgp'},el('span',{},el('span',{},'الأجرة'),' ',el('bdi',{},money(r.fee)||'0')),' + ',el('span',{},el('span',{},'ثمن الطلب'),' ',el('bdi',{},money(r.goods)))):null;
function fareCard(O){
  const f=S.home?.fare;
  if(f){const due=f.fee+f.goods,ok=f.paid>=due-0.005;
    return el('div',{class:'card fare'},el('h2',{},'حساب مندوب اليوم'),el('div',{class:'wgr'},el('div',{},el('b',{},f.name),el('div',{class:'mut'},ok?'دُفعت':'لم تُدفع'),wgParts(f)),el('b',{},money(due)||'0'),due>0?el('button',{class:'btn sm'+(ok?'':' pri'),onclick:()=>(!ok||confirm('إلغاء تسجيل هذا الدفع؟'))&&wgPay(f.day.slice(0,7),[f.day],!ok)},ok?'إلغاء التسجيل':'تسجيل الدفع'):null))}
  if(!S.home||O.some(o=>openL(o).length)||!O.some(o=>lns(o).some(l=>+l.fee>0)))return null;
  return el('div',{class:'card fare'},el('h2',{},'حساب مندوب اليوم'),el('p',{class:'mut'},'لم يُحدَّد مندوب اليوم، فلم يُسجَّل حسابه.'),el('button',{class:'btn',onclick:()=>openSec('during','cupick')},'اختيار مندوب اليوم'));
}
function wgCard(){
  const now=key.slice(0,7);S.wg??={m:now};const g=S.wg;
  const get=async()=>{g.busy=true;try{g.L=await call('courLog',{month:g.m});g.err=''}catch(e){g.err=(e&&e.message)||'خطأ'}g.busy=false;refresh()};
  if(!g.L&&!g.busy&&!g.err)get();
  const move=n=>{const[y,m]=g.m.split('-').map(Number),d=new Date(Date.UTC(y,m-1+n,1));S.wg={m:d.toISOString().slice(0,7)};render()};
  const c=el('div',{class:'card wages'},el('h2',{},'حساب المندوبين'),el('div',{class:'wgm'},el('button',{class:'btn sm',onclick:()=>move(-1)},'الشهر السابق'),el('b',{dir:'ltr'},g.m),el('button',{class:'btn sm',disabled:g.m>=now,onclick:()=>move(1)},'الشهر التالي')));
  if(!g.L){c.append(el('p',{class:'mut'},g.err||'جارٍ التحميل…'));return c}
  const by={};for(const r of g.L)(by[r.cid]??=[]).push(r);
  if(!g.L.length)c.append(el('p',{class:'mut'},'لا توجد توصيلات مسجلة في هذا الشهر.'));
  for(const[id,R]of Object.entries(by).sort((a,b)=>a[1][0].name.localeCompare(b[1][0].name,'ar'))){
    const own=r=>r.fee+r.goods-r.paid,tot=R.reduce((a,r)=>a+r.fee,0),gd=R.reduce((a,r)=>a+r.goods,0),left=R.filter(r=>own(r)>0.005),rest=left.reduce((a,r)=>a+own(r),0),o='wg'+id;
    c.append(el('details',{class:'wgd',open:!!S.op[o],ontoggle:e=>{S.op[o]=e.target.open}},el('summary',{},el('b',{},R[0].name),' ',el('span',{class:'mut'},el('span',{},'التوصيلات'),' ',el('bdi',{},String(R.length))),el('div',{class:'wgs'},el('span',{},el('span',{},'الأجور'),el('b',{},money(tot)||'0')),el('span',{},el('span',{},'ثمن الطلبات'),el('b',{},money(gd)||'0')),el('span',{class:rest?'due':''},el('span',{},'المتبقي'),el('b',{},money(rest)||'0')))),
      left.length>1?el('button',{class:'btn pri',onclick:()=>confirm('تسجيل دفع المتبقي كله؟')&&wgPay(g.m,left.map(r=>r.day),true)},'تسجيل دفع المتبقي كله'):null,
      ...R.map(r=>{const ok=own(r)<=0.005;return el('div',{class:'wgr'},el('span',{},el('bdi',{dir:'ltr'},r.day),wgParts(r)),el('b',{},money(r.fee+r.goods)||'0'),r.fee+r.goods>0?el('button',{class:'btn sm'+(ok?'':' pri'),onclick:()=>(!ok||confirm('إلغاء تسجيل هذا الدفع؟'))&&wgPay(g.m,[r.day],!ok)},ok?'دُفعت':'تسجيل الدفع'):null)})));
  }
  return c;
}

// ---------- موقع مقر العمل ----------
let ofM=null;
function ofCard(){
  if(S.of===undefined){S.of=null;call('courOffice').then(x=>{S.of=x.pos;S.ofA=x.addr;refresh()},()=>{S.ofA??=''})}
  const save=async p=>{try{const x=await call('saveOffice',p);S.of=x.pos;if('addr'in p){S.ofA=x.addr;S.ofD=undefined}else S.ofT='';toast('تم الحفظ ✓');render()}catch(e){fail(e)}};
  const inp=el('input',{type:'text',id:'of-in',dir:'ltr',placeholder:'33.51380, 36.27650',maxlength:300,value:S.ofT||'',oninput:e=>{S.ofT=e.target.value}});
  const c=el('div',{class:'card office'},el('h2',{},'موقع مقر العمل'),el('p',{class:'mut'},'يظهر على الخريطة وتُحسب المسافة إليه. يكفي تحديده مرة واحدة.'));
  if(S.of){ofM??=miniMap();c.append(ofM.box);requestAnimationFrame(()=>ofM.set({office:S.of}))}
  // تطبيق أندرويد الحالي بلا إذن موقع
  if(navigator.geolocation&&!window.LammaNative)c.append(el('button',{class:'btn'+(S.of?'':' pri'),onclick:e=>{const b=e.currentTarget;b.disabled=true;navigator.geolocation.getCurrentPosition(g=>{b.disabled=false;save({lat:g.coords.latitude,lng:g.coords.longitude})},()=>{b.disabled=false;toast('تعذر تحديد موقعك. اسمح بالموقع أو الصق الإحداثيات')},{enableHighAccuracy:true,timeout:20000})}},navSvg('pin'),'أنا في المقر الآن، استخدم موقعي'));
  c.append(el('label',{for:'of-in'},'أو الصق الإحداثيات'),inp,el('p',{class:'mut'},'في خرائط غوغل اضغط مطولاً على المبنى، ثم انسخ الرقمين الظاهرين.'),el('button',{class:'btn',onclick:()=>{const m=/(-?\d{1,2}\.\d+)\s*[,،\s]\s*(-?\d{1,3}\.\d+)/.exec(nd(S.ofT||''));m?save({lat:+m[1],lng:+m[2]}):toast('اكتب الرقمين هكذا: 33.51380, 36.27650')}},'حفظ الإحداثيات'));
  c.append(el('label',{for:'of-ad',class:'ofad'},'عنوان المقر للمندوب'),el('textarea',{id:'of-ad',rows:2,maxlength:200,placeholder:'مثال: شارع بغداد، بناء 12، الطابق الثالث',value:S.ofD??S.ofA??'',oninput:e=>{S.ofD=e.target.value}}),
    el('p',{class:'mut'},'يظهر للمندوب في رابط التوصيل فقط.'),el('button',{class:'btn',onclick:()=>save({addr:S.ofD??S.ofA??''})},'حفظ العنوان'));
  return c;
}

// ---------- تجربة التتبّع: بلا طلبات ولا مندوب، ويراها المسؤولون فقط ----------
let tsM=null,tsAt=0,tsBusy=false;
async function tsGo(op){
  if(tsBusy)return;tsBusy=true;
  try{const d=op?await call('courTest',{op}):await send0('courTest',{}),o=S.ts;S.ts=d;tsAt=Date.now();
    if(op||!d!==!o||d&&(d.link!==o.link||d.trip.s!==o.trip.s||d.trip.ack!==o.trip.ack||(d.trip.lat==null)!==(o.trip.lat==null)))op?render():refresh();else tsPaint()}
  catch(e){if(op)fail(e);S.ts??=null}finally{tsBusy=false}
}
function tsPaint(){
  const t=S.ts?.trip;if(!t||t.lat==null)return;
  tsM??=miniMap();tsM.set({courier:{lat:t.lat,lng:t.lng},office:t.office});
  const x=document.getElementById('tsline');if(x)x.textContent=trLine(t,tsAt);
}
let tsN=0;setInterval(()=>{if(S.tab!=='couriers'||document.hidden||locked()||!S.ts||S.ts.trip.s===2)return;tsPaint();if(++tsN%2===0)tsGo()},5000);
function tsCard(){
  if(S.ts===undefined){S.ts=null;tsGo()}
  const c=el('div',{class:'card trip office'},el('h2',{},'تجربة التتبّع')),x=S.ts,t=x?.trip;
  if(!t||t.s===2){c.append(el('p',{class:'mut'},'رابط تجريبي دون طلبات ودون مندوب. يرى الخريطة المسؤولون فقط، ولا يصل إشعار لأحد.'),el('button',{class:'btn pri',onclick:()=>tsGo('start')},navSvg('link'),'إنشاء رابط تجريبي'));return c}
  const u=new URL('track.html',location.href.split(/[?#]/)[0]).href+'#'+x.link;
  c.append(trSteps(t));
  if(t.s===0){const a=ACK[t.ack];c.append(el('div',{class:'ack '+t.ack,role:'status'},navSvg(a[0]),el('span',{},t.ack==='no'?'اعتذر عن التوصيلة':a[1])),el('p',{class:'mut'},'افتح الرابط على هاتف آخر ليس عليه تطبيق لمّة، ووافق، ثم اضغط «أنا في الطريق».'))}
  else if(t.lat!=null){tsM??=miniMap();c.append(tsM.box,el('div',{class:'mut',id:'tsline',role:'status'},trLine(t,tsAt)));requestAnimationFrame(tsPaint)}
  else c.append(el('p',{class:'mut'},'موقع التوصيل غير متاح الآن.'));
  c.append(el('div',{class:'cuacts trl'},el('button',{class:'btn'+(t.s===0?' pri':''),onclick:()=>window.open('https://wa.me/?text='+encodeURIComponent('رابط تجربة التتبّع في لمّة:\n'+u),'_blank','noopener')},navSvg('send'),'إرسال عبر واتساب'),
    el('button',{class:'btn',onclick:async()=>{try{await navigator.clipboard.writeText(u);toast('تم نسخ الرابط ✓')}catch{toast('تعذر النسخ')}}},navSvg('link'),'نسخ الرابط'),el('button',{class:'btn',onclick:()=>tsGo('end')},'إنهاء التجربة')));
  return c;
}
