// الصفحة الرئيسية (تعتمد على دوال index.html)
const hcard=(...k)=>el('div',{class:'card',style:'margin-top:14px'},...k);
const hbtn=(t,f,c='btn')=>el('button',{class:c,style:'width:100%;margin-top:8px',onclick:f},t);
const goOrder=()=>{S.tab='order';render();window.scrollTo(0,0)};
async function hsend(p,msg){
  try{S.home=await call('home',{staffId:S.me,pin:S.pin,...p});S.homeFor=S.me;S.homeAt=Date.now();if(msg)toast(msg);if(p.op==='recv')await reload(true);refresh()}
  catch(e){S.homeAt=Date.now();fail(e)}
}
// بطاقة التصويت: مخطط دائري ملون مع مفتاح للمطاعم التي نالت أصواتاً
const PIE=['#2E7D5B','#F4823C','#E9B949','#3B82C4','#B5473B','#8E6BBF','#2BA6A4','#D4669A','#7A8B3C','#8C6A4F'];
function voteDonut(){
  const t=voteTally(),n=S.votes.length,mine=S.votes.find(v=>v.staffId===S.me);
  const L=voteRests().map((r,i)=>({r,c:PIE[i%PIE.length],k:t[r.id]||0})).filter(x=>x.k).sort((a,b)=>b.k-a.k);
  const sum=L.reduce((a,x)=>a+x.k,0);let at=0;
  const g=L.map(x=>x.c+' '+at/sum*100+'% '+(at+=x.k)/sum*100+'%').join(',');
  return el('div',{class:'card vpie',style:'margin-top:14px',onclick:goOrder},el('h2',{},el('span',{},'🗳️ التصويت مفتوح'),el('span',{class:'vtap',onclick:e=>{e.preventDefault();e.stopPropagation();goOrder()}},'اضغط للتصويت')),
    el('div',{class:'vwrap'},
      el('div',{class:'donut',style:'background:'+(sum?'conic-gradient('+g+')':'var(--bd)')},el('div',{},el('bdi',{dir:'ltr'},roll('vn',n+' / '+S.staff.length)),el('small',{},'صوّتوا'))),
      el('div',{class:'vleg'},...(L.length?L.map(x=>el('div',{},el('i',{style:'background:'+x.c}),el('span',{},(mine&&mine.rid===x.r.id?'✓ ':'')+x.r.name),el('b',{},roll('vp'+x.r.id,Math.round(x.k*100/n)+'%')))):[el('p',{class:'mut'},'لا أصوات بعد')]))));
}
function rHome(){
  const c=el('div'),h=S.home||{},me=S.staff.find(s=>s.id===S.me),mine=!S.admin&&S.orders.find(x=>x.staffId===S.me);
  needHome();
  {const g=dayGreet(me);if(g)c.append(g);else if(me&&!S.admin)c.append(el('div',{class:'greet'},el('h2',{},'مرحباً '+me.name)))}
  if(h.ann)c.append(el('div',{class:'banner note',style:'margin-top:12px'},el('b',{},'📢 إعلان'),el('div',{},h.ann.t)));
  c.append(...askCards());
  {const t=S.home?.trip?.s<2&&trCard(),r=S.home?.crate&&!S.home.crate.v&&crCard();c.append(...[t,r].filter(Boolean))}
  const w=S.admin&&h.wait;
  if(w&&(w.pay||w.acc||w.pin))c.append(fr('wait',hcard(el('h2',{},'⏳ بانتظارك'),...[['pay','💳 بلاغات السداد',w.pay],['accounts','👤 حسابات جديدة',w.acc],['pinreqs','🔑 طلبات الرمز',w.pin]].filter(x=>x[2]).map(([k,n,v])=>hbtn(n+' ('+v+')',()=>goTo(k))))));
  if(S.admin&&canDo('msgs')){
    const t=el('input',{type:'text',maxlength:200,placeholder:'نص الإعلان (اتركه فارغاً لحذفه)',value:h.ann?.t||''}),u=el('input',{type:'date',value:h.ann?.until||key}),n=el('input',{type:'checkbox'});
    c.append(fr('ann',el('details',{class:'card',style:'margin-top:14px'},el('summary',{},'📢 إدارة الإعلان'),t,el('label',{},'ينتهي في'),u,el('label',{class:'vck'},n,'أرسل إشعاراً أيضاً'),
      hbtn('حفظ الإعلان',()=>hsend({op:'ann',text:t.value,until:u.value,push:n.checked},'تم الحفظ ✓'),'btn pri'))));
  }
  if(mine&&h.arrived&&stOf(mine)<4)c.append(el('div',{class:'card',id:'harr',style:'margin-top:14px;border-color:var(--coral)'},el('h2',{},'🍽️ وصل الغداء!'),pickupLine(),hbtn('استلمت',()=>hsend({op:'recv'},'بالهناء والشفاء ✓'),'btn pri')));
  if(S.orders.length){
    const r=h.runner,can=me&&!S.prev;
    c.append(fr('runner',hcard(el('h2',{},'🙋 من يستلم طلبية اليوم؟'),
      el('p',{class:'mut'},r?r.name+' يستلم طلبية اليوم، شكراً!':'خطوة صغيرة منك تُفرح الفريق كله.'),
      !r&&can?hbtn('أتطوع لاستلام الطلبية',()=>hsend({op:'take'}),'btn pri'):null,
      r&&(r.id===S.me||(S.admin&&canDo('day','deliver')))?hbtn(r.id===S.me?'تراجع':'إلغاء المتطوع',()=>hsend({op:'drop'})):null,
      S.admin&&canDo('day','deliver')?el('select',{onchange:e=>e.target.value&&hsend({op:'take',who:e.target.value})},el('option',{value:''},'تغيير المتطوع…'),...S.staff.map(s=>el('option',{value:s.id},s.name))):null)));
  }
  if(me&&h.q){
    const x=h.q,tot=x.n.reduce((a,b)=>a+b,0);
    // data-raw: نص السؤال وأجوبته يبقى كما كُتب دون ترجمة
    const qc=hcard(el('h2',{},'😄 سؤال اليوم'),el('p',{dir:'auto','data-raw':''},x.t),...x.opts.map((o,i)=>{
      const b=hbtn(o+(x.my!=null&&tot?' — '+Math.round(x.n[i]*100/tot)+'%':'')+(x.my===i?' ✓':''),()=>hsend({op:'qa',i}));
      b.dir='auto';b.setAttribute('data-raw','');return b}));
    qc.classList.add('qcard');c.append(fr('q',qc));
  }
  const vc=(title,sub)=>fr('day',el('button',{class:'card'+(!closed()&&!S.none&&!S.early&&!tied()?' beam':''),style:lap(4000)+';display:block;width:100%;margin-top:14px;text-align:start;font:inherit;color:inherit;cursor:pointer',onclick:goOrder},el('h2',{},title),...sub));
  if(S.none)c.append(vc('🚫 لا يوجد غداء اليوم',[el('div',{},'لن تُستقبل طلبات اليوم')]));
  else if(S.early)c.append(vc('🗳️ التصويت لم يبدأ',[el('div',{},'يبدأ الساعة '+S.early)]));
  else if(voting())c.append(fr('day',voteDonut()));
  else if(tied())c.append(vc('⚖️ تعادل في التصويت',[el('div',{},'بانتظار اعتماد المسؤول')]));
  else c.append(vc(closed()?'🔒 الطلبات مغلقة':'✅ الطلبات مفتوحة',[el('div',{},el('span',{},'عدد الذين طلبوا:'),' ',el('bdi',{dir:'ltr'},S.orders.filter(o=>openL(o).length).length+' / '+S.staff.length)),el('div',{class:'mut'},!closed()&&S.cfg.closeAt&&S.cfg.openDay!==key?'تُغلق الساعة '+S.cfg.closeAt:'اضغط لفتح «تقديم الطلب»')]));
  if(me&&!S.admin){if(S.duesFor!==S.me)loadDues();const d=duesCard();if(d){d.append(hbtn('عرض حسابي المالي',()=>goTab('money')));c.append(fr('dues',d))}}
  if(me&&!S.admin){if(notifCard()&&!askLater&&OS)c.append(fr('push',hbtn('🔔 فعّل الإشعارات من «إعداداتي»',()=>goTab('me'))))}
  if(mine){
    const L=openL(mine),t=ordTotal({lines:L}),lk=lns(mine).some(l=>l.done)||mine.paid!=null||!!mine.claim;
    if(L.length)c.append(fr('mine',hcard(el('h2',{},'✅ طلبك الحالي'),el('div',{},L.map(lineTxt).join('، ')),t?el('div',{class:'mut'},'الإجمالي (تقديري): '+money(t)):null,
      closed()?null:hbtn('عدّل طلبك',goOrder))));
    c.append(fr('mine',hbtn('📦 حالة طلبك: '+STATUS[stOf(mine)],()=>goTab('today'))));
  }
  if(me&&h.rate)c.append(fr('rate',hcard(el('h2',{},'⭐ كيف كان غداؤك الأخير؟'),el('div',{class:'mut'},'اختياري · '+h.rate.rn),
    el('div',{class:'row'},...['😋 لذيذ','😐 عادي','🙁 لم يعجبني'].map((n,i)=>el('button',{class:'btn'+(h.rate.my===i?' pri':''),style:'flex:1',onclick:()=>hsend({op:'rate',i})},n))))));
  return c;
}

// إدارة أسئلة اليوم (صفحة الإدارة)
// كل مقطع سؤال ثم أجوبته في أسطر، وبين السؤالين سطر فارغ. أو سؤال كامل في سطر: السؤال | جواب | جواب
function parseQs(text){
  return text.split(/\n\s*\n/).flatMap(b=>{
    const L=b.split('\n').map(x=>x.trim()).filter(Boolean);
    return L.every(x=>x.includes('|'))?L.map(x=>x.split('|')):L.length?[L]:[];
  }).map(q=>q.map(x=>x.trim().replace(/^([0-9٠-٩]+[.)-]|[-•*])\s+/,'').slice(0,100)).filter(Boolean));
}
function rQs(){
  if(Date.now()-(S.homeAt||0)>30000){S.homeAt=Date.now();hsend({})}
  const list=S.home?.qs;
  if(!list)return skel();
  const d=S.qd??={i:-1,o:''};
  const o=el('textarea',{rows:10,placeholder:d.i<0?'كيف تحب الشاورما؟\nمع ثوم\nمع مخلل\n\nمشروبك مع الغداء؟\nعيران\nكولا\nماء':'السطر الأول للسؤال، ثم كل جواب في سطر',oninput:e=>d.o=e.target.value});o.value=d.o;
  const send=qs=>hsend({op:'qs',qs},'تم الحفظ ✓');
  const save=async()=>{
    const add=parseQs(d.o);
    if(!add.length)return toast('اكتب سؤالاً واحداً على الأقل');
    const bad=add.find(q=>q.length<3||q.length>5);
    if(bad)return toast('«'+bad[0]+'» يحتاج من جوابين إلى أربعة');
    if(d.i>=0&&add.length>1)return toast('عدّل سؤالاً واحداً فقط');
    const qs=list.slice();let skip=0;
    if(d.i>=0)qs[d.i]=add[0];
    else for(const q of add){if(qs.some(x=>x[0]===q[0]))skip++;else qs.push(q)}
    if(qs.length>200||JSON.stringify(qs).length>45000)return toast('القائمة كبيرة، احذف أسئلة قديمة أولاً');
    S.qd=null;await send(qs);
    if(skip)toast('تم الحفظ، وتُرك المكرر: '+skip);
  };
  return el('div',{},
    hcard(el('h2',{},d.i<0?'➕ إضافة أسئلة':'✏️ تعديل السؤال'),el('p',{class:'mut'},'السؤال ثم أجوبته (2 إلى 4) كل منها في سطر، واترك سطراً فارغاً بين سؤال وآخر.'),o,
      hbtn('حفظ',save,'btn pri'),d.i<0?null:hbtn('إلغاء',()=>{S.qd=null;render()})),
    el('p',{class:'mut'},list.length?'يظهر سؤال واحد كل يوم بالتناوب. العدد: '+list.length:'لا توجد أسئلة، لذلك لا تظهر البطاقة للموظفين.'),
    ...list.map((x,i)=>hcard(el('b',{},x[0]),el('div',{class:'mut'},x.slice(1).join(' / ')),
      el('div',{class:'row'},el('button',{class:'btn',style:'flex:1',onclick:()=>{S.qd={i,o:x.join('\n')};render();window.scrollTo(0,0)}},'تعديل'),
        el('button',{class:'btn danger',style:'flex:1',onclick:()=>{if(confirm('تأكيد الحذف؟')){S.qd=null;send(list.filter((_,j)=>j!==i))}}},'حذف')))));
}
