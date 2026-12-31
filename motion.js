// الحركات: أرقام تنزلق، نوافذ ورسائل، أشكال التحميل، خط الشريط السفلي، سحب الإطارات، الترحيب اليومي (يعتمد على دوال index.html)
// الصفحة تُرسم من جديد عند كل تحديث، فكل حركة تحفظ وقت بدايتها وتكمل من مكانها بدل أن تُعاد. من أوقف الحركات في جهازه لا يرى شيئاً منها
const MV_EASE='cubic-bezier(.23,1,.32,1)',calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const lap=ms=>'--lap:-'+Date.now()%ms+'ms'; // حركة مستمرة لا تبدأ من الصفر عند إعادة الرسم

// ---------- الأرقام ----------
// key يميّز المكان. text النص كاملاً، وأول رقم فيه هو الذي ينزلق من قيمته السابقة، ثم يعود نصاً عادياً
const RL=new Map(),RL_MS=450;
const rollEnd=k=>RL.delete(k);
function roll(k,text){
  text=String(text);
  const m=/\d[\d,.]*/.exec(text),num=m?m[0]:'',o=RL.get(k),now=Date.now();
  let x=o;
  if(!o)x={v:num,at:0};else if(o.v!==num)x={v:num,from:o.v,at:now};
  RL.set(k,x);
  const t=now-x.at;
  if(!num||!x.from||t>=RL_MS||calm())return text;
  const w=x.from.padStart(num.length,' ').slice(-num.length);
  const box=el('span',{class:'rlw',role:'text','aria-label':text},text.slice(0,m.index),el('span',{class:'rl','aria-hidden':'true','data-raw':''},...[...num].map((c,i)=>{
    if(!/\d/.test(c))return el('i',{},c);
    const col=el('i',{},...Array.from({length:10},(_,n)=>el('s',{},String(n)))),a=/\d/.test(w[i])?+w[i]:0,to='translateY('+-1.5*c+'em)';
    col.style.transform=to;
    if(a!==+c)col.animate([{transform:'translateY('+-1.5*a+'em)'},{transform:to}],{duration:RL_MS,easing:MV_EASE}).currentTime=t;
    return col;
  })),text.slice(m.index+num.length));
  setTimeout(()=>{if(box.isConnected)box.replaceWith(document.createTextNode(text))},RL_MS-t+30);
  return box;
}

// ---------- التحميل ----------
// page: مكان صفحة كاملة، وبدونها أسطر داخل بطاقة. وسم P يعني لبقية الكود أن الصفحة ما زالت تُحمَّل
const skel=page=>{
  const b=(w,h=14)=>el('span',{class:'sk',style:'width:'+w+'%;height:'+h+'px'}),card=(...k)=>el('span',{class:'card skc'},...k);
  return el('p',{class:'skel'+(page?' skp':''),role:'status',style:lap(1300)},el('span',{class:'skt'},'جارٍ التحميل…'),...(page?[card(b(45,18)),card(b(55,18),b(80),b(65)),card(b(40,18),b(70))]:[b(70),b(90),b(50)]));
};

// ---------- النوافذ والرسائل ----------
function closeSoft(ov){ // خروج النافذة قبل حذفها
  if(ov.dataset.out)return;
  ov.dataset.out=1;ov.style.pointerEvents='none';
  if(calm()||!ov.isConnected)return Element.prototype.remove.call(ov);
  ov.classList.add('out');setTimeout(()=>Element.prototype.remove.call(ov),180);
}
let toastT;
function toastOut(t){
  clearTimeout(toastT);
  if(calm()){t.hidden=true;return}
  t.classList.add('out');toastT=setTimeout(()=>{t.hidden=true;t.classList.remove('out')},180);
}

// ---------- خط الشريط السفلي ----------
let NL={x:null,at:0};
function navLine(bar){
  const on=bar.querySelector('.bb.on:not(.ord)');
  if(!bar.offsetWidth)return;
  if(!on){NL={x:null,at:0};return}
  const x=(on.offsetLeft+on.offsetWidth/2)/bar.offsetWidth*100,now=Date.now();
  if(NL.x===null||Math.abs(NL.x-x)>.5)NL={x,from:NL.x,at:now};
  const l=el('span',{class:'bbl','aria-hidden':'true',style:'left:'+x+'%'}),t=now-NL.at;
  bar.append(l);
  if(NL.from!=null&&t<300&&!calm())l.animate([{left:NL.from+'%'},{left:x+'%'}],{duration:300,easing:MV_EASE}).currentTime=t;
}

// ---------- ضغطة زر «اطلب» ----------
// أثناء اللمس تنكمش الدائرة من CSS (مستمع touchstart الفارغ يفعّل :active في iPhone). والضغط يعيد رسم الشريط، فتعود من هنا بنعومة
let ordAt=0;
function ordPop(f){
  const t=Date.now()-ordAt;
  if(t<280&&!calm())f.animate([{transform:'scale(.86)'},{transform:'scale(1.05)',offset:.6},{transform:'none'}],{duration:280,easing:'ease-out'}).currentTime=t;
  return f;
}

// ---------- الترحيب اليومي ----------
// مرة واحدة في اليوم لكل حساب على الجهاز، ويبقى النص ظاهراً دون حركة حتى تُفتح لمّة من جديد
function dayGreet(me){
  if(S.fl||!me||!S.loaded)return null;
  const k='gr:'+me.id;
  if(S.gr!==me.id){
    let last='';try{last=localStorage.getItem(k)||''}catch{}
    if(last===key||S.grd===me.id+key)return null;
    try{Object.keys(localStorage).filter(x=>x.startsWith('gr:')&&localStorage.getItem(x)!==key).forEach(x=>localStorage.removeItem(x));localStorage.setItem(k,key)}catch{}
    S.gr=me.id;S.grd=me.id+key;S.grAt=Date.now();
  }
  const en=document.documentElement.lang==='en',ask=!closed()&&!S.orders.some(o=>o.staffId===me.id&&o.date===key&&lns(o).length);
  const text=en?'Hello '+(me.en||me.name)+(ask?', what is your order today?':''):'مرحباً '+me.name+(ask?'، ما طلبك اليوم؟':'');
  const t=Date.now()-S.grAt,W=text.split(' ');
  return el('div',{class:'greet'},el('h2',{'data-raw':'',dir:en?'ltr':'rtl'},...(t>W.length*80+500||calm()?[text]:W.flatMap((w,i)=>[i?' ':'',el('span',{class:'gw',style:'animation-delay:'+(i*80-t)+'ms'},w)]))));
}

// ---------- سحب الإطارات في «ترتيب الصفحة» ----------
const rowTops=()=>new Map([...document.querySelectorAll('#fr-edit .frow')].map(r=>[r.dataset.k,r.getBoundingClientRect().top+scrollY]));
function glide(was,skip){
  if(calm())return;
  for(const r of document.querySelectorAll('#fr-edit .frow')){
    if(r===skip)continue;
    const d=(was.get(r.dataset.k)??NaN)-(r.getBoundingClientRect().top+scrollY);
    if(Math.abs(d)>1)r.animate([{transform:'translateY('+d+'px)'},{transform:'none'}],{duration:240,easing:MV_EASE});
  }
}
const GRIP='<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm6 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM9 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm6 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM9 16a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm6 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></svg>';
function grip(f){ // الأسهم تبقى لمن يستعمل لوحة المفاتيح أو قارئ الشاشة
  const g=el('span',{class:'frg','aria-hidden':'true',onpointerdown:e=>{if(e.button||S.drag)return;e.preventDefault();dragRow(f,g.closest('.frow'),e)}});
  g.innerHTML=GRIP;return g;
}
function dragRow(f,row,e){
  const id=e.pointerId,box=row.parentElement;let y=e.clientY,y0=y+scrollY,go=true;
  S.drag=true;row.classList.add('drag'); // render() ينتظر حتى يُفلت الإطار
  const put=()=>{
    row.style.transform='translateY('+(y+scrollY-y0)+'px)';
    const r=row.getBoundingClientRect(),p=row.previousElementSibling,n=row.nextElementSibling,half=x=>{const b=x.getBoundingClientRect();return b.top+b.height/2};
    const swap=(ref,before)=>{const was=rowTops(),t0=row.offsetTop;box.insertBefore(row,before?ref:ref.nextSibling);y0+=row.offsetTop-t0;row.style.transform='translateY('+(y+scrollY-y0)+'px)';glide(was,row)};
    if(p?.classList.contains('frow')&&r.top<half(p)-6)swap(p,true);
    else if(n?.classList.contains('frow')&&r.bottom>half(n)+6)swap(n,false);
  };
  const tick=()=>{ // قرب حافة الشاشة تتحرك الصفحة
    if(!go)return;
    const d=y<100?-9:y>innerHeight-130?9:0;
    if(d){scrollBy({top:d,behavior:'instant'});put()}
    requestAnimationFrame(tick);
  };
  const mv=ev=>{if(ev.pointerId===id){y=ev.clientY;put()}};
  const up=ev=>{
    if(ev.pointerId!==id)return;
    go=false;removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
    const from=rowTops(),k=row.dataset.k,keys=[...box.querySelectorAll('.frow')].map(r=>r.dataset.k);
    f.list.sort((a,b)=>keys.indexOf(a[0])-keys.indexOf(b[0]));f.last=k;
    S.drag=false;render();glide(from);
  };
  addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);requestAnimationFrame(tick);
}
