// القائمة والشريط السفلي، وصفحات: طلب اليوم، الطلبات السابقة، حسابي المالي، الإحصاءات، إعداداتي، وأقسام الإدارة
// (تعتمد على دوال index.html)
const PI=p=>'<svg class="i" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="'+p+'"/></svg>';
const NAV_ICONS={
  money:PI('M21 18v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1h-9a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h9Zm-9-2h10V8H12v8Zm4-2.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z'),
  me:PI('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-2.7 0-8 1.3-8 4v2h16v-2c0-2.7-5.300-4-8-4Z'),
  pay:PI('M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 14H4v-6h16v6Zm0-10H4V6h16v2Z'),
  mrest:PI('M20 4H4v2h16V4Zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6h1Zm-9 4H6v-4h6v4Z'),
  people:PI('M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 2c-2.300 0-7 1.200-7 3.500V19h14v-2.500C15 14.200 10.300 13 8 13Zm8 0-1 .1a4.200 4.200 0 0 1 2 3.400V19h6v-2.500c0-2.300-4.700-3.500-7-3.500Z'),
  more:PI('M3 18h18v-2H3v2Zm0-5h18v-2H3v2Zm0-7v2h18V6H3Z')};
// [المفتاح، الاسم، الأيقونة، لمن: '' للجميع، acct لصاحب حساب، adm للمسؤول]
const NAV=[['home','الرئيسية','home',''],['order','تقديم الطلب','order',''],['today','طلب اليوم','sum',''],['past','الطلبات السابقة','log',''],['money','حسابي المالي','money','acct'],['dir','المطاعم','dir',''],['stats','الإحصاءات','stats',''],['me','إعداداتي','me',''],
  ['pay','المدفوعات','pay','adm'],['mrest','إدارة المطاعم','mrest','adm'],['people','الأشخاص','people','adm'],['system','إعدادات النظام','admin','adm']];
const BAR=[['home','الرئيسية'],['order','اطلب'],['today','طلب اليوم'],['money','المستحقات']];
const canTab=k=>{const n=NAV.find(x=>x[0]===k);return !!n&&(n[3]==='adm'?mgr():n[3]==='acct'?!!S.auth:true)};
const navIcon=k=>{const n=NAV.find(x=>x[0]===k),x=document.createElement('span');x.setAttribute('aria-hidden','true');x.innerHTML=NAV_ICONS[n?n[2]:k]||TAB_ICONS[n?n[2]:k];return x};
// أيام غير مسدّدة لم يُبلَّغ بها، لصاحب الحساب نفسه
const unpaidDays=()=>{const x=S.dues;return x&&!x.err&&S.auth&&x.me===S.auth.id?x.O.filter(o=>(o.date!==key||!openL(o).length)&&!o.claim).length:0};
const navCount=k=>{const w=mgr()&&S.home?.wait;return k==='money'?unpaidDays():!w?0:k==='pay'?w.pay:k==='people'?w.acc+w.pin:0};
const navBtn=(k,n,cls)=>{const c=navCount(k),b=el('button',{class:cls+(S.tab===k?' on':''),title:n,'aria-current':S.tab===k?'page':'false',onclick:()=>{goTab(k);window.scrollTo(0,0)}},navIcon(k),el('span',{},n));if(c)b.append(el('em',{class:'nb'},String(c)));return b};
function paintNav(){
  const all=NAV.filter(x=>canTab(x[0])),a=all.filter(x=>x[3]!=='adm'),m=all.filter(x=>x[3]==='adm');
  $('#tabs').replaceChildren(...a.map(x=>navBtn(x[0],x[1],'tab')),...(m.length?[el('div',{class:'nsep'},el('span',{},'الإدارة')),...m.map(x=>navBtn(x[0],x[1],'tab'))]:[]));
  let b=$('#bbar');
  if(!b){b=el('nav',{id:'bbar','aria-label':'التنقل السريع'});document.body.append(b)}
  b.hidden=locked();
  const bar=BAR.filter(x=>canTab(x[0]));
  const more=el('button',{class:'bb'+(bar.some(x=>x[0]===S.tab)?'':' on'),'aria-label':'المزيد',onclick:()=>sideSet('open')},navIcon('more'),el('span',{},'المزيد'));
  if(m.some(x=>navCount(x[0])))more.append(el('em',{class:'nb dot'}));
  b.replaceChildren(...bar.map(x=>navBtn(x[0],x[0]==='today'&&document.documentElement.lang==='en'?'Today':x[1],'bb')),more);
}
const pageOf=()=>({home:rHome,order:rOrder,today:rToday,past:rPast,money:rMoney,dir:rDir,stats:rStats,me:rMe,pay:rPay,mrest:rMRest,people:rPeople,system:rSystem})[S.tab];
function paintPage(a){
  const n=NAV.find(x=>x[0]===S.tab);
  a.replaceChildren(...(S.tab==='home'?[]:[el('h1',{class:'ptitle'},n[1])]),pageOf()());
}

// ---------- حالة الدفع: لون واحد لكل حالة في كل الصفحات ----------
const isPaid=(o,due)=>o.paid!=null&&+o.paid>=due-0.005;
const payState=(o,due)=>isPaid(o,due)?'ok':o.claim?'wait':'due';
const PAY_NAME={ok:'مسدّد',wait:'قيد التأكيد',due:'غير مسدّد'};
const payChip=s=>el('span',{class:'pchip p-'+s},PAY_NAME[s]);
const needHome=()=>{if(S.homeFor!==S.me||Date.now()-(S.homeAt||0)>30000){S.homeFor=S.me;S.homeAt=Date.now();hsend({})}};
const dayName=d=>new Date(d+'T12:00').toLocaleDateString(LOC,{weekday:'long',day:'numeric',month:'long',year:'numeric'});

// ---------- طلب اليوم ----------
const STEPS=[['before','التصويت'],['during','الطلب'],['after','الوصول'],['finish','الإنهاء'],['pay','السداد']];
function dayStep(){
  const O=S.orders,open=O.some(o=>openL(o).length),C=openCnt(O),F={[key]:fee()};
  if(voting()||tied())return'before';
  if(O.length&&!open)return O.some(o=>{const v=dueOf(o,F,C);return v>0&&!isPaid(o,v)})?'pay':'done';
  if(open&&S.home?.arrived)return'finish';
  return closed()&&open?'after':'during';
}
const openSec=(k,id)=>{S.op['t'+k]=true;render();scrollToId(id)};
function stepBar(cur){
  const at=cur==='done'?5:STEPS.findIndex(x=>x[0]===cur);
  const H={before:[tied()?'تعادل في التصويت، اختر المطعم المعتمد':'التصويت جارٍ. اعتمد المطعم عندما يكتمل','اختيار المطعم',()=>openSec('before','mode')],
    during:closed()?['الطلبات مغلقة ولا توجد طلبات','إعادة فتح الطلبات',()=>saveCfg({closed:false,openDay:key})]:['استقبال الطلبات مفتوح','إغلاق الطلبات',()=>saveCfg({closed:true})],
    after:['أغلقت الطلبات. أبلغ الموظفين عند وصول الطعام','📣 وصل الطلب',sendArrived],
    finish:['وصل الطلب. راجع رسوم التوصيل والأسعار ثم أنهِ الطلبية','مراجعة وإنهاء',()=>openSec('after','fin')],
    pay:['أُنهيت الطلبية. سجّل المبالغ المستلمة','تسجيل السداد',()=>openSec('pay','tpay')],done:['اكتمل اليوم، كل الطلبات مسدّدة']}[cur];
  return el('div',{class:'card steps'},el('ol',{},...STEPS.map(([k,n],i)=>el('li',{class:i<at?'past':i===at?'cur':'','aria-current':i===at?'step':null},el('i',{},i<at?'✓':String(i+1)),el('span',{},n)))),
    el('div',{class:'snext'},el('span',{},H[0]),H[1]?el('button',{class:'btn pri sm',onclick:H[2]},H[1]):null));
}
async function sendArrived(){await notify('arrived');await hsend({})}
function section(k,title,def,kids){
  const id='t'+k,open=S.op[id]??def;
  return el('details',{class:'card sec',id:'sec-'+k,open,ontoggle:e=>{const o=e.target.open;if((S.op[id]??def)===o)return;S.op[id]=o;render()}},el('summary',{},title),...(open?kids().filter(Boolean):[]));
}
// ملخص كل مطعم، والنص الجاهز للإرسال إليه
function restSummary(O){
  const by={},out=[];let txt='';
  for(const o of O)for(const l of openL(o))(by[l.rn]??=[]).push({...l,staffName:o.staffName});
  for(const[name,os]of Object.entries(by)){
    const g={};for(const o of os){const k=o.item+'|'+(o.note||'');g[k]??={item:o.item,note:o.note,q:0};g[k].q+=o.qty||1}
    const rt=os.reduce((a,o)=>a+(o.price||0)*(o.qty||1),0);
    txt+=name+'\n'+Object.values(g).map(x=>'• '+x.q+' × '+x.item+(x.note?' ('+x.note+')':'')).join('\n')+'\n\n';
    out.push(el('div',{class:'card'},el('h2',{},name+(rt?' — '+money(rt):'')),
      el('div',{class:'thead tsum'},el('span',{},'الصنف'),el('span',{},'الكمية'),el('span',{},'من طلب')),
      ...Object.entries(g).map(([k,x])=>el('div',{class:'line tsum'},el('span',{},x.item+(x.note?' ('+x.note+')':'')),el('b',{},'× '+x.q),
        el('span',{class:'wc'},...os.filter(o=>o.item+'|'+(o.note||'')===k).map(o=>el('i',{},o.staffName,(o.qty||1)>1?' ×'+o.qty:null))))),
      el('details',{style:'margin-top:8px'},el('summary',{class:'mut'},'من طلب ماذا'),...[...os].sort((a,b)=>a.staffName.localeCompare(b.staffName,'ar')).map(o=>el('div',{class:'line'},el('span',{},o.staffName),el('span',{class:'mut'},o.qty+' × '+o.item+(o.note?' — '+o.note:'')))))));
  }
  if(S.admin)for(const[name,os]of Object.entries(by)){const card=contactCard(name,os);if(card)out.push(card)}
  if(txt){const ta=el('textarea',{readonly:true,value:txt.trim()});out.push(el('div',{class:'card'},el('h2',{},'نص جاهز للإرسال للمطعم'),ta,el('button',{class:'btn',style:'margin-top:8px',onclick:()=>share(ta.value)},'📤 مشاركة / نسخ')))}
  return out;
}
function missCard(cur_){
  if(!S.staff.length)return null;
  const miss=S.staff.filter(s=>!cur_.some(o=>o.staffId===s.id)).map(s=>s.name).sort((a,b)=>a.localeCompare(b,'ar'));
  return el('details',{class:'card',open:S.op.miss||false,ontoggle:e=>{S.op.miss=e.target.open}},el('summary',{},'لم يطلبوا بعد ('+miss.length+')'),el('div',{class:'mut',style:'margin-top:8px'},miss.join('، ')||'الجميع طلب 🎉'));
}
const offHit=O=>{const hit=[];for(const o of O)for(const l of openL(o))if(isOff(l.rid,l.item))hit.push(o.staffName+': '+l.item);return hit.length?el('div',{class:'banner bad'},'⚠️ طلبات تحوي أصنافاً نفدت: '+hit.join('، ')):null};
const feeCard=O=>el('div',{class:'card'},el('label',{style:'margin-top:0'},'رسوم التوصيل الإجمالية'+cur()),el('input',{type:'number',min:0,step:'any',value:fee()||'',placeholder:'0',onchange:e=>saveCfg({fee:Math.max(0,parseFloat(nd(e.target.value))||0)})}),openCnt(O)[key]&&fee()?el('div',{class:'mut',style:'margin-top:6px'},'تخص الطلبية الحالية فقط، وتُوزَّع على '+openCnt(O)[key]+' موظف: '+money(fee()/openCnt(O)[key])+' لكل واحد'):null);
function finishBtn(O){
  if(!O.some(o=>openL(o).length))return O.length?el('div',{class:'banner note',id:'fin'},'✅ تم استلام طلبية اليوم'):null;
  let armed=0;const lbl='✅ تأكيد استلام الطلبية وإنهاؤها';
  const fb=el('button',{class:'btn pri',id:'fin',style:'margin:0 0 14px',onclick:async()=>{
    if(!armed){armed=1;fb.textContent='اضغط للتأكيد — التوصيل: '+(money(fee())||'0')+' (لا يمكن التراجع)';setTimeout(()=>{armed=0;fb.replaceChildren(ic(lbl))},4000);return}
    fb.disabled=true;
    if(await W('finishDay',{},'تم إنهاء الطلبية ✓')){S.op.tpay=true;S.op.tafter=false;await saveCfg({closed:true})}else fb.disabled=false}},lbl);
  return fb;
}
function priceCard(O){
  const g={};for(const o of O)for(const l of lns(o)){const k=l.rn+'|'+l.item;(g[k]??={item:l.item,rn:l.rn,p:l.price||0,q:0}).q+=l.qty||1}
  const ins={};
  const prow=Object.entries(g).map(([k,x])=>{const i=el('input',{type:'number',min:0,step:'any',value:S.pd[k]??x.p,style:'width:110px',oninput:e=>{S.pd[k]=e.target.value}});ins[k]=i;return el('div',{class:'line'},el('span',{},x.item+' — '+x.rn+' (×'+x.q+')'),i)});
  return el('details',{class:'card',open:S.op.pr||false,ontoggle:e=>{S.op.pr=e.target.open}},el('summary',{},'✏️ تعديل الأسعار الفعلية بعد الشراء'),el('p',{class:'mut'},'غيّر سعر أي صنف تغيّر عند المطعم، وتُعاد حساب مبالغ كل من طلبه. لا يتغير سعر الصنف في المنيو.'),...prow,el('button',{class:'btn pri',onclick:()=>{const np={};for(const[k,i]of Object.entries(ins))np[k]=Math.max(0,parseFloat(nd(i.value))||0);W('prices',{np},'تم تحديث الأسعار ✓').then(ok=>{if(ok){S.pd={};render()}})}},'حفظ الأسعار'));
}
function amountsCard(O,cur_){
  if(!cur_.length)return null;
  const F={[key]:fee()},oc=openCnt(O),sh=fee()/cur_.length,amt=o=>up(ordTotal({lines:openL(o)})+sh),totR=cur_.reduce((a,o)=>a+amt(o),0);
  const rows=[...cur_].sort((a,b)=>a.staffName.localeCompare(b.staffName,'ar')).map(o=>(isPaid(o,dueOf(o,F,oc))?'✅ ':'• ')+o.staffName+' — '+(money(amt(o))||'—'));
  const dt='💰 المبالغ المستحقة — '+key+'\n\n'+rows.join('\n')+'\n\nالإجمالي: '+(money(totR)||'—')+(fee()?'\nشامل توصيل '+money(sh)+' على كل شخص':'\n'+EST)+(RN?'\n'+RN:'');
  return el('div',{class:'card'},el('h2',{},'المبالغ المستحقة على الموظفين'),el('textarea',{readonly:true,value:dt}),el('button',{class:'btn',style:'margin-top:8px',onclick:()=>share(dt)},'📤 مشاركة / نسخ للمجموعة'));
}
// تسجيل سداد طلبات اليوم. بعد الإنهاء فقط، لأن حصة التوصيل والأسعار قد تتغير قبله
function payToday(O){
  const C=openCnt(O),F={[key]:fee()},due=o=>dueOf(o,F,C),L=[...O].filter(o=>due(o)>0).sort((a,b)=>a.staffName.localeCompare(b.staffName,'ar'));
  const go=async os=>{S.lsel??=new Set();await paySend(os.map(o=>({o,v:due(o)})));await reload(true).catch(()=>{});render()};
  const ready=L.filter(o=>!openL(o).length),left=ready.filter(o=>!isPaid(o,due(o))),box=el('div',{id:'tpay'});
  box.append(el('button',{class:'btn',style:'width:100%;margin-bottom:8px',onclick:remindPay},'💰 تذكير بالدفع'));
  if(S.lmsg)box.append(payMsg(S.lmsg));
  if(L.length>ready.length)box.append(el('p',{class:'mut'},'يُسجَّل السداد بعد إنهاء الطلبية، لأن رسوم التوصيل والأسعار قد تتغير قبلها.'));
  if(!ready.length){if(!L.length)box.append(el('p',{class:'mut'},'لا توجد طلبات اليوم.'));return box}
  if(left.length>1)box.append(el('button',{class:'btn pri',style:'margin:0 0 8px',disabled:S.lbusy,onclick:()=>go(left)},'✅ تسجيل سداد الجميع — '+left.length));
  ready.forEach(o=>{const v=due(o),s=payState(o,v);
    box.append(el('div',{class:'line prow'},el('div',{class:'ph'},el('b',{},o.staffName),payChip(s),el('b',{class:'pa'},money(v))),
      s==='ok'?el('button',{class:'btn sm',style:'width:auto;margin:0',disabled:S.lbusy,onclick:async()=>{if(confirm('إلغاء تسجيل هذا الدفع؟')){await unpay(o.id);render()}}},'إلغاء التسجيل')
        :payRow(o,r2(v-(+o.paid||0)),el('button',{class:'btn sm pri',style:'width:auto;margin:0',disabled:S.lbusy,onclick:()=>go([o])},s==='wait'?'تأكيد الاستلام':'تسجيل دفع'))))});
  return box;
}
const payMsg=m=>el('div',{class:'banner '+(m.failed.length?'bad':'note')},el('b',{},m.n===null?'لم يصل رد الخادم، راجع السجل قبل إعادة المحاولة':'✅ تم تأكيد '+m.n+' دفعة'+(m.failed.length?'، وفشلت '+m.failed.length:'')),...m.failed.map(t=>el('div',{},t)));
function rToday(){
  needHome();
  const c=el('div'),O=S.orders,cur_=O.filter(o=>openL(o).length),tot=cur_.reduce((a,o)=>a+ordTotal({lines:openL(o)}),0),run=S.home?.runner;
  const stats=()=>el('div',{class:'stats'},el('div',{class:'stat'},el('b',{},cur_.length+' / '+S.staff.length),'طلبوا'),el('div',{class:'stat'},el('b',{},money(tot)||'—'),'الإجمالي (تقديري)'));
  const who=run?el('div',{class:'banner note'},'🙋 مستلم طلبية اليوم: '+run.name):null,lv=lastVoteCard();
  if(!S.admin){
    const mine=O.find(o=>o.staffId===S.me);
    c.append(stats(),...[mine?statusCard(mine):null,who,O.length&&!cur_.length?el('div',{class:'banner note'},'✅ تم استلام طلبية اليوم'):null,closed()?el('div',{class:'banner'},'الطلبات مغلقة'):null,offHit(O)].filter(Boolean),
      ...restSummary(O),...[cur_.length||O.length?null:el('p',{class:'mut'},'لا توجد طلبات حتى الآن.'),missCard(cur_),lv].filter(Boolean));
    return c;
  }
  const step=dayStep();
  c.append(stepBar(step),...[who,offHit(O)].filter(Boolean),dashCard(),
    section('before','🗳️ قبل الطلب: المطعم والتصويت والإغلاق',step==='before',()=>[summaryLine(),modeCard(),closeCard(),stockAdmin(),lv,auditCard()]),
    section('during','🧺 أثناء الطلب: الحالات والملخص',step==='during',()=>[
      el('button',{class:'btn',style:'margin-bottom:12px',onclick:()=>closed()?saveCfg({closed:false,openDay:key}):saveCfg({closed:true})},closed()?'🔓 إعادة فتح الطلبات':'🔒 إغلاق الطلبات'),
      statusBoard(),...restSummary(O),cur_.length?null:el('p',{class:'mut'},'لا توجد طلبات حتى الآن.'),missCard(cur_),cur_.length?delCard(cur_):null]),
    section('after','🍽️ بعد الوصول: التوصيل والأسعار والإنهاء',step==='after'||step==='finish',()=>[
      O.length?el('button',{class:'btn',style:'width:100%;margin-bottom:12px',onclick:sendArrived},'📣 وصل الطلب'):null,pickupCard(),feeCard(O),O.length?priceCard(O):null,amountsCard(O,cur_),finishBtn(O)]),
    section('pay','💳 السداد',step==='pay',()=>[payToday(O)]));
  return c;
}

// ---------- الطلبات السابقة ----------
const monthEnd=m=>{const[y,x]=m.split('-').map(Number);return m+'-'+String(new Date(y,x,0).getDate()).padStart(2,'0')};
const pf0=()=>({mode:'month',month:key.slice(0,7),from:key.slice(0,8)+'01',to:key,rest:'',st:'',pay:'',emp:'',q:''});
const pfRange=()=>{const f=S.pf;return f.mode==='month'?[f.month+'-01',monthEnd(f.month)]:[f.from,f.to]};
const histRow=r=>({id:r.id,date:r.date,month:r.date.slice(0,7),staffId:r.staffId,staffName:r.staffName,lines:JSON.parse(r.lines||'[]'),ts:+r.ts||0,paid:r.paid==null||r.paid===''?null:+r.paid||0,claim:+r.claim||0,st:JSON.parse(r.status||'[]')});
const getHist=async(from,to)=>{const d=await call('history',{from,to});return{O:d.rows.map(histRow),F:d.fees||{},C:d.count||{}}};
async function loadPast(){
  const q=S.pq={},[from,to]=pfRange();
  try{const d=await getHist(from,to);if(S.pq!==q)return;S.logO=d.O;S.logF=d.F;S.logC=d.C;S.perr=''}
  catch(e){if(S.pq!==q)return;S.logO=[];S.logF={};S.logC={};S.perr=(e&&e.message)||'خطأ'}
  render();
}
const pDue=o=>dueOf(o,S.logF||{},S.logC||{});
function pastList(){
  const f=S.pf,q=norm(f.q);
  return S.logO.filter(o=>(!f.emp||o.staffId===f.emp)&&(!f.rest||lns(o).some(l=>l.rn===f.rest))&&(f.st===''||stOf(o)===+f.st)&&(!f.pay||payState(o,pDue(o))===f.pay)&&(!q||lns(o).some(l=>norm(l.item).includes(q))));
}
function rPast(){
  S.pf??=pf0();S.lsel??=new Set();
  const f=S.pf,c=el('div',{id:'past'}),out=el('div');
  if(S.logO===undefined){S.logO=null;loadPast()}
  const redo=()=>{S.logO=undefined;S.lsel.clear();S.lmsg=null;render()},draw=()=>out.replaceChildren(...pastOut(redo));
  const sel=(k,label,opts)=>el('div',{},el('label',{},label),el('select',{onchange:e=>{f[k]=e.target.value;S.lsel.clear();draw()}},el('option',{value:''},'الكل'),...opts.map(([v,n])=>el('option',{value:v,selected:f[k]===v},n))));
  const date=(k,label)=>el('div',{},el('label',{},label),el('input',{type:'date',value:f[k],max:key,onchange:e=>{if(!e.target.value)return;f[k]=e.target.value;if(f.from>f.to)f[k==='from'?'to':'from']=f[k];e.target.blur();redo()}}));
  const O=S.logO||[],rests=[...new Set(O.flatMap(o=>lns(o).map(l=>l.rn)).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ar')),emps=[...new Map(O.map(o=>[o.staffId,o.staffName]))].sort((a,b)=>a[1].localeCompare(b[1],'ar'));
  const on=[f.rest,f.st,f.pay,f.emp,f.q].filter(x=>x!=='').length;
  c.append(el('div',{class:'card pfil'},
    el('div',{class:'row'},...[['month','شهر'],['range','من تاريخ إلى تاريخ']].map(([k,n])=>el('button',{class:'chip'+(f.mode===k?' on':''),'aria-pressed':String(f.mode===k),style:'flex:1',onclick:()=>{if(f.mode===k)return;if(k==='range'){f.from=f.month+'-01';f.to=monthEnd(f.month)>key?key:monthEnd(f.month)}else f.month=f.to.slice(0,7);f.mode=k;redo()}},n))),
    f.mode==='month'?el('input',{type:'month','aria-label':'الشهر',value:f.month,max:key.slice(0,7),style:'margin-top:10px',onchange:e=>{if(!e.target.value)return;f.month=e.target.value;e.target.blur();redo()}}):el('div',{class:'pgrid'},date('from','من تاريخ'),date('to','إلى تاريخ')),
    el('details',{open:S.op.pf??false,ontoggle:e=>{S.op.pf=e.target.open}},el('summary',{},'🔍 فلاتر إضافية',on?el('em',{class:'nb in'},String(on)):null),
      el('input',{type:'search',placeholder:'بحث باسم الصنف','aria-label':'بحث باسم الصنف',value:f.q,style:'margin-top:10px',oninput:e=>{f.q=e.target.value;S.lsel.clear();draw()}}),
      el('div',{class:'pgrid'},sel('rest','المطعم',rests.map(r=>[r,r])),sel('pay','حالة الدفع',Object.entries(PAY_NAME)),sel('st','حالة الطلب',STATUS.map((n,i)=>[String(i),n])),S.admin?sel('emp','الموظف',emps):null)),
    el('button',{class:'btn sm',style:'margin-top:10px',onclick:()=>{S.pf=pf0();redo()}},'✕ مسح الفلاتر')),out);
  draw();
  return c;
}
function pastOut(redo){
  if(S.logO===null)return[el('p',{class:'mut'},'جارٍ التحميل…')];
  if(S.perr)return[el('div',{class:'banner bad'},S.perr),el('button',{class:'btn',onclick:redo},'🔄 تحديث')];
  const L=pastList(),d=r2(L.reduce((a,o)=>a+pDue(o),0)),p=r2(L.reduce((a,o)=>a+(+o.paid||0),0)),left=r2(L.reduce((a,o)=>a+Math.max(0,pDue(o)-(+o.paid||0)),0)),stat=(v,l)=>el('div',{class:'stat'},el('b',{},v),l);
  if(!L.length)return[el('p',{class:'mut'},'لا توجد طلبات مطابقة.')];
  return[el('div',{class:'stats pst'},stat(String(L.length),'طلبات'),stat(money(d)||'—','الإجمالي'),stat(money(p)||'—','المسدّد'),stat(money(left)||'—','المتبقي')),
    RN?el('div',{class:'mut',style:'margin:0 2px 10px'},RN):null,
    ...(S.admin?pastAdmin(L):[...L].sort((a,b)=>a.date<b.date?1:-1).map(pastCard)),
    el('button',{class:'btn',style:'width:100%;margin-top:4px',onclick:()=>exportXlsx(L)},'⬇️ تصدير النتائج إلى Excel')].filter(Boolean);
}
const stChip=o=>{const s=stOf(o);return el('span',{class:'pill s'+s},STATUS[s])};
function pastCard(o){
  const v=pDue(o),names=[...new Set(lns(o).map(l=>l.rn).filter(Boolean))].join('، ');
  return el('div',{class:'card pcard'},el('div',{class:'ph'},el('b',{},dayName(o.date)),payChip(payState(o,v))),el('div',{class:'mut'},names),
    ...lns(o).map(l=>el('div',{class:'line'},el('span',{},lineTxt(l)),el('span',{class:'mut'},money((l.price||0)*(l.qty||1))||'—'))),
    el('div',{class:'ph pf'},el('b',{},el('span',{},'المبلغ'),': '+(money(v)||'—')),stChip(o)),
    el('button',{class:'btn sm',onclick:()=>repeatPast(o)},'🔁 كرّر هذا الطلب'));
}
function repeatPast(o){
  const l0=lns(o)[0],r=l0&&(S.rest.find(x=>x.id===l0.rid)||S.rest.find(x=>x.name===l0.rn));
  if(!r)return toast('هذا المطعم لم يعد في القائمة');
  if(closed())return toast('الطلبات مغلقة');
  if(S.early||voting()||tied())return toast('لم يُعتمد مطعم اليوم بعد');
  if(only()&&only()!==r.id)return toast('هذا المطعم غير متاح اليوم');
  const mine=S.orders.find(x=>x.staffId===S.me);
  S.tab='order';
  if(mine&&openL(mine).length){render();return toast('لديك طلب اليوم، عدّله من هنا')}
  S.sel.r=r.id;repeatLast(r,{lines:lns(o).filter(l=>l.rid===l0.rid)});
}
// المسؤول: قائمة مجمّعة حسب الموظف مع تسجيل السداد
function pastAdmin(L){
  const due=pDue,pd=o=>+o.paid||0,full=o=>isPaid(o,due(o)),by={},c=[];
  const tot=os=>({d:r2(os.reduce((a,o)=>a+due(o),0)),p:r2(os.reduce((a,o)=>a+pd(o),0))}),rem=os=>r2(os.reduce((a,o)=>a+Math.max(0,due(o)-pd(o)),0));
  for(const o of L)(by[o.staffId]??={id:o.staffId,name:o.staffName||'—',os:[]}).os.push(o);
  const list=Object.values(by).map(e=>({...e,t:tot(e.os),m:rem(e.os),pend:e.os.filter(o=>o.claim&&!full(o))})).sort((a,b)=>(b.pend.length>0)-(a.pend.length>0)||a.name.localeCompare(b.name,'ar'));
  const item=o=>({o,v:due(o)}),todo=os=>os.filter(o=>!full(o)&&due(o)>0);
  const box=(os,label)=>{const k=os.filter(o=>S.lsel.has(o.id)).length;const i=el('input',{type:'checkbox','aria-label':label,style:'width:auto;margin:0 0 0 8px',checked:os.length>0&&k===os.length,disabled:S.lbusy||!os.length,onclick:ev=>ev.stopPropagation(),onchange:ev=>{os.forEach(o=>ev.target.checked?S.lsel.add(o.id):S.lsel.delete(o.id));render()}});i.indeterminate=k>0&&k<os.length;return i};
  if(S.lmsg)c.push(payMsg(S.lmsg));
  const all=todo(L),sel=all.filter(o=>S.lsel.has(o.id));
  if(all.length)c.push(el('div',{class:'card'},el('label',{style:'display:flex;align-items:center;margin-top:0'},box(all,'تحديد الكل'),'تحديد الكل'),
    el('button',{class:'btn pri',style:'width:100%',disabled:S.lbusy||!sel.length,onclick:()=>paySend(sel.map(item))},S.lbusy?'جارٍ التأكيد…':'تأكيد المدفوعات المحددة — '+sel.length)));
  c.push(el('div',{class:'thead tlog'},el('span',{},'الاسم'),el('span',{},'الأيام'),el('span',{},'الإجمالي'),el('span',{},'المسدّد'),el('span',{},'المتبقي')));
  const row=o=>{const v=due(o),s=payState(o,v);return el('div',{class:'line prow'},el('div',{class:'ph'},s!=='ok'&&v>0?box([o],'تحديد '+o.date):null,el('span',{style:'flex:1'},o.date+' — '+lns(o).map(lineTxt).join('، ')+(v?' · '+money(v):'')),payChip(s)),
    s==='ok'?el('button',{class:'btn sm',disabled:S.lbusy,onclick:()=>{if(confirm('إلغاء تسجيل هذا الدفع؟'))unpay(o.id)}},'إلغاء التسجيل'):payRow(o,r2(v-pd(o)),el('button',{class:'btn sm pri',disabled:S.lbusy,onclick:()=>paySend([item(o)])},s==='wait'?'🔔 تأكيد الدفع':'تسجيل دفع')))};
  for(const e of list)c.push(el('details',{class:'emp',open:S.op[e.id]||false,ontoggle:ev=>{S.op[e.id]=ev.target.open}},
    el('summary',{},box(todo(e.os),'تحديد '+e.name),el('span',{class:'en'},e.name,el('small',{class:'mut'},' · '+e.os.length+' يوم')),
      el('span',{class:'tc'},String(e.os.length)),el('span',{class:'tc'},money(e.t.d)||'—'),el('span',{class:'tc'},money(e.t.p)||'—'),
      el('span',{class:'er'},e.pend.length?el('button',{class:'btn pri sm',onclick:ev=>{ev.preventDefault();ev.stopPropagation();paySend(e.pend.map(item))}},'🔔 تأكيد'):null,el('b',{class:'am '+(e.m>0.005?'due':'ok')},e.t.d?(e.m>0.005?money(e.m):'✅ مسدّد'):'—'))),
    el('div',{class:'eb'},e.m>0.005&&e.t.p?el('div',{class:'mut',style:'margin:8px 0'},'مسدّد '+money(e.t.p)+' من '+money(e.t.d)):null,
      e.m>0.005?el('button',{class:'btn sm',style:'margin:8px 0;width:100%',onclick:()=>paySend(todo(e.os).map(item))},'✅ تسجيل سداد كل الأيام'):null,...e.os.sort((a,b)=>a.date<b.date?-1:1).map(row))));
  const line=e=>!e.t.d?'• '+e.name+' — —':e.m>0.005?'• '+e.name+' — '+money(e.m)+(e.t.p?' (من أصل '+money(e.t.d)+')':''):'✅ '+e.name+' — مسدّد',[a,b]=pfRange();
  const mt='💰 المستحقات — '+(S.pf.mode==='month'?S.pf.month:a+' ← '+b)+'\n\n'+list.map(line).join('\n')+'\n\nالمتبقي: '+(money(rem(L))||'—')+(RN?'\n'+RN:''),ids=list.filter(e=>e.m>0.005).map(e=>e.id);
  c.push(el('details',{class:'card',open:S.op.ptx||false,ontoggle:e=>{S.op.ptx=e.target.open}},el('summary',{},'📤 مشاركة / نسخ المستحقات'),el('textarea',{readonly:true,value:mt,style:'margin-top:8px'}),el('button',{class:'btn',style:'margin-top:8px',onclick:()=>share(mt)},'📤 مشاركة / نسخ المستحقات')));
  if(ids.length)c.push(el('button',{class:'btn',style:'width:100%;margin-bottom:12px',onclick:async e=>{const x=e.currentTarget;x.disabled=true;await notify('pay',{ids});x.disabled=false}},'💰 تذكير بالدفع'));
  return c;
}

// ---------- حسابي المالي ----------
async function loadMoney(more){
  const q=more?S.mm:(S.mm={list:S.mm?.list||[],next:0,at:Date.now()});
  if(q.busy)return;
  q.busy=true;
  try{const d=await call('myMoney',more?{before:q.next}:{});q.list=more?q.list.concat(d.list):d.list;q.next=d.next;if(!more)q.bal=d.bal;q.ok=true;q.err=''}catch(e){q.err=(e&&e.message)||'خطأ'}
  q.busy=false;if(S.mm===q&&S.tab==='money')render();
}
const signed=v=>el('b',{dir:'ltr',class:v<0?'neg':'pos'},(v>0?'+':v<0?'−':'')+(money(Math.abs(v))||'0'));
function rMoney(){
  const c=el('div');
  if(!S.auth||S.me!==S.auth.id)return el('p',{class:'mut'},'جارٍ التحميل…');
  if(S.duesFor!==S.me)loadDues();
  if(!S.mm||Date.now()-S.mm.at>60000)loadMoney();
  const x=S.dues,m=S.mm,due=o=>dueOf(o,x.F,x.C),bal=x&&!x.err?x.B||0:0;
  if(x&&!x.err){
    const L=x.O.filter(o=>o.date!==key||!openL(o).length),sum=r2(L.reduce((a,o)=>a+due(o)-(+o.paid||0),0));
    c.append(el('div',{class:'stats'},el('div',{class:'stat'},el('b',{},money(sum)||'0'),'المستحق عليك'),el('div',{class:'stat'},el('b',{},money(Math.abs(bal))||'0'),bal>0?'رصيد لك':bal<0?'دين عليك':'الرصيد')));
    const d=duesCard();if(d)c.append(d);
    if(L.length)c.append(el('div',{class:'card'},el('h2',{},'أيام غير مسدّدة'),...[...L].sort((a,b)=>a.date<b.date?1:-1).map(o=>el('div',{class:'line prow'},el('div',{class:'ph'},el('span',{style:'flex:1'},dayName(o.date),el('div',{class:'mut'},lns(o).map(lineTxt).join('، '))),payChip(payState(o,due(o))),el('b',{class:'pa'},money(r2(due(o)-(+o.paid||0)))))))));
    else c.append(el('div',{class:'banner note'},'✅ لا توجد طلبات غير مسدّدة'));
  }else c.append(x?duesCard():el('p',{class:'mut'},'جارٍ التحميل…'));
  const t=el('div',{class:'card'},el('h2',{},'📒 حركاتي المالية'));
  if(m.err)t.append(el('div',{class:'banner bad'},m.err));
  m.list.forEach(r=>t.append(el('div',{class:'line prow'},el('div',{class:'ph'},el('span',{style:'flex:1'},el('b',{},r.type),el('div',{class:'mut'},[r.ts.slice(0,16),r.method,r.ref&&'مرجع: '+r.ref,r.orderDate&&'طلب '+r.orderDate].filter(Boolean).join(' · '))),
    el('span',{style:'text-align:end'},+r.amount?signed(+r.amount):null,+r.bal?el('div',{class:'mut'},el('span',{},'أثرها على الرصيد'),' ',signed(+r.bal)):null)))));
  if(m.ok&&!m.list.length)t.append(el('p',{class:'mut'},'لا توجد حركات بعد.'));
  if(!m.ok&&!m.err)t.append(el('p',{class:'mut'},'جارٍ التحميل…'));
  if(m.next)t.append(el('button',{class:'btn',onclick:()=>loadMoney(true)},'تحميل الأقدم'));
  S.sm??=key.slice(0,7);
  c.append(t,el('div',{class:'card'},el('h2',{},'⬇️ كشف حساب شهري'),el('p',{class:'mut'},'ملف Excel فيه طلباتك وحركاتك ورصيدك أول الشهر وآخره.'),el('input',{type:'month','aria-label':'الشهر',value:S.sm,max:key.slice(0,7),onchange:e=>{if(e.target.value)S.sm=e.target.value}}),
    el('button',{class:'btn pri',onclick:async e=>{const b=e.currentTarget;b.disabled=true;await statement(S.sm);b.disabled=false}},'تحميل الكشف')));
  return c;
}
async function statement(month){
  try{
    const[h,t]=await Promise.all([getHist(month+'-01',monthEnd(month)),call('myMoney',{month})]),due=o=>dueOf(o,h.F,h.C),O=h.O.sort((a,b)=>a.date<b.date?-1:1);
    if(!O.length&&!t.list.length)return toast('لا توجد بيانات في هذا الشهر');
    const d=r2(O.reduce((a,o)=>a+due(o),0)),p=r2(O.reduce((a,o)=>a+(+o.paid||0),0)),left=r2(O.reduce((a,o)=>a+Math.max(0,due(o)-(+o.paid||0)),0));
    saveXlsx([{name:'الخلاصة',w:[30,16],rows:[['كشف حساب شهري',month],['الموظف',S.staff.find(s=>s.id===S.auth.id)?.name||''],['عدد الطلبات',O.length],['قيمة الطلبات مع التوصيل',d],['المسدّد',p],['المتبقي',left],['الرصيد أول الشهر',t.open],['الرصيد آخر الشهر',t.close]]},
      {name:'الطلبات',w:[12,18,40,14,12,14],rows:[['التاريخ','المطعم','الأصناف','المبلغ','المسدّد','حالة الدفع'],...O.map(o=>[o.date,[...new Set(lns(o).map(l=>l.rn))].join('، '),lns(o).map(lineTxt).join('، '),due(o),+o.paid||0,PAY_NAME[payState(o,due(o))]])]},
      {name:'الحركات',w:[20,18,12,16,18,12],rows:[['الوقت','النوع','المبلغ','طريقة الدفع','المرجع','أثرها على الرصيد'],...t.list.map(r=>[r.ts,r.type,+r.amount||0,r.method||'',r.ref||'',+r.bal||0])]}],'lamma-'+month+'.xlsx');
  }catch(e){toast((e&&e.message)||'خطأ')}
}

// ---------- الإحصاءات (مجاميع يحسبها الخادم) ----------
async function loadStats(){
  const q=S.stat={month:S.month};
  try{q.d=await call('stats',{month:S.month})}catch(e){q.err=(e&&e.message)||'خطأ'}
  if(S.stat===q&&S.tab==='stats')render();
}
function rStats(){
  const c=el('div');
  c.append(el('label',{},'الشهر'),el('input',{type:'month',value:S.month,max:key.slice(0,7),onchange:e=>{if(e.target.value){S.month=e.target.value;S.stat=null;e.target.blur();render()}}}));
  if(!S.stat)loadStats();
  const d=S.stat.d;
  if(S.stat.err){c.append(el('div',{class:'banner bad',style:'margin-top:12px'},S.stat.err));return c}
  if(!d){c.append(el('p',{class:'mut'},'جارٍ التحميل…'));return c}
  if(!d.orders){c.append(el('p',{class:'mut'},'لا توجد طلبات في هذا الشهر.'));return c}
  const st=(v,l)=>el('div',{class:'stat'},el('b',{},v),l),max=(l,f)=>Math.max(...l.map(f),1);
  c.append(el('div',{class:'stats',style:'margin-top:12px'},st(d.days,'أيام فيها طلبات'),st(d.orders,'عدد الطلبات'),st(money(d.spend)||'—','قيمة الطلبات'),st(money(d.fees)||'—','رسوم التوصيل')));
  const rm=max(d.rests,x=>x.v||x.q),tm=max(d.top,x=>x.q),mm=max(d.mine,x=>x.q);
  c.append(el('div',{class:'card'},el('h2',{},'🏪 المطاعم'),...d.rests.map(x=>barRow(x.name,(x.v?money(r2(x.v))+' · ':'')+x.days+' يوم · '+x.q+' صنف',(x.v||x.q)/rm*100))),
    el('div',{class:'card'},el('h2',{},'🔥 أكثر الأصناف طلباً'),...d.top.map(x=>barRow(x.name+' — '+x.rn,'× '+x.q+(x.v?' · '+money(r2(x.v)):''),x.q/tm*100))));
  if(d.mine.length)c.append(el('div',{class:'card'},el('h2',{},'⭐ أصنافك الأكثر طلباً'),...d.mine.map(x=>barRow(x.name+' — '+x.rn,'× '+x.q,x.q/mm*100))));
  return c;
}

// ---------- إعداداتي ----------
function rMe(){
  const c=el('div'),me=S.auth&&S.staff.find(s=>s.id===S.auth.id);
  if(me){
    const nm=el('input',{type:'text',maxlength:60,value:S.nmd??me.name,'aria-label':'الاسم بالعربية',oninput:e=>{S.nmd=e.target.value}});
    c.append(el('div',{class:'card'},el('h2',{},'👤 حسابي'),el('label',{style:'margin-top:0'},'اسم المستخدم'),el('div',{class:'ro',dir:'ltr','data-raw':''},S.meInfo?.user||'—'),el('div',{class:'mut'},'لتغيير اسم المستخدم راجع المسؤول.'),
      el('label',{},'الاسم بالعربية'),nm,el('button',{class:'btn',style:'margin-top:8px',onclick:async e=>{
        const b=e.currentTarget,v=nm.value.trim().replace(/\s+/g,' ');
        if(v===me.name)return toast('لم يتغيّر الاسم');
        if(v.length<2||!/[\u0621-\u064A]/.test(v))return toast('اكتب اسمك بالعربية');
        if(!confirm('تغيير اسمك إلى «'+v+'»؟ سيظهر الاسم الجديد في كل طلباتك، ويصل إشعار للمسؤول.'))return;
        b.disabled=true;
        try{await call('setName',{name:v});S.nmd=undefined;toast('تم تغيير الاسم ✓');await reload(true);render()}catch(x){b.disabled=false;fail(x)}
      }},'حفظ الاسم بالعربية'),el('label',{},'الاسم بالإنجليزية'),enRow(me.id)));
    S.pw??=['','','']; // في الذاكرة فقط، حتى لا يمسحها تحديث الصفحة أثناء الكتابة
    const f=(ph,i)=>el('input',{type:'password',inputmode:'numeric',maxlength:6,placeholder:ph,'aria-label':ph,value:S.pw[i],style:'margin-top:8px',oninput:e=>{S.pw[i]=e.target.value}}),o=f('كلمة السر الحالية',0),a=f('كلمة السر الجديدة (6 أرقام)',1),b=f('أعد كتابة كلمة السر الجديدة',2);
    o.autocomplete='current-password';a.autocomplete=b.autocomplete='new-password';
    c.append(el('div',{class:'card'},el('h2',{},'🔑 تغيير كلمة السر'),o,a,b,el('button',{class:'btn pri',onclick:async e=>{
      const btn=e.currentTarget,old=nd(o.value.trim()),v=nd(a.value.trim());
      if(!old)return toast('اكتب كلمة السر الحالية');
      if(!/^\d{6}$/.test(v))return toast('كلمة السر الجديدة 6 أرقام');
      if(v!==nd(b.value.trim()))return toast('كلمتا السر غير متطابقتين');
      btn.disabled=true;
      try{await call('changePin',{id:S.auth.id,oldPin:old,newPin:v});S.pw=null;await enter(S.auth.id,v);toast('تم تغيير كلمة السر ✓')}catch(x){btn.disabled=false;toast((x&&x.message)||'خطأ')}
    }},'تغيير كلمة السر'),el('div',{class:'mut',style:'margin-top:8px'},'ستحتاج إلى الدخول من جديد على أجهزتك الأخرى.')));
    const nc=notifCard(),on=OS&&OS.User.PushSubscription.optedIn;
    c.append(nc||el('div',{class:'card'},el('h2',{},'🔔 الإشعارات'),el('p',{class:'mut'},TEST?'الإشعارات لا تعمل في النسخة المحلية.':on?'✅ الإشعارات مفعّلة على هذا الجهاز.':askLater?'الإشعارات غير مفعّلة.':'⏳ جارٍ تجهيز الإشعارات…'),askLater&&!on?el('button',{class:'btn',onclick:()=>{askLater=false;render()}},'تفعيل الإشعارات'):null));
  }
  const en=document.documentElement.lang==='en',inst=$('#inst');
  c.append(el('div',{class:'card'},el('h2',{},'⚙️ التطبيق'),
    el('div',{class:'line'},el('span',{},'اللغة'),el('button',{class:'btn sm','data-raw':'',style:'width:auto;margin:0',onclick:()=>$('#lang').click()},en?'العربية':'English')),
    inst&&!inst.hidden?el('div',{class:'line'},el('span',{},'التطبيق على الجهاز'),inst.disabled?el('span',{class:'mut'},'✅ التطبيق مثبّت'):el('button',{class:'btn sm',style:'width:auto;margin:0',onclick:()=>inst.click()},'📲 تنزيل التطبيق')):null));
  if(S.code)c.append(el('button',{class:'btn',style:'width:100%;margin-bottom:12px',onclick:leaveAdmin},S.auth?'إنهاء دخول الطوارئ':'🚪 تسجيل الخروج'));
  if(S.auth)c.append(el('button',{class:'btn danger',style:'width:100%',onclick:logout},'🚪 تسجيل الخروج'));
  return c;
}

// ---------- الإدارة ----------
const rPay=()=>el('div',{},claimsCard(),balCard(),txnCard(),walletCard());
const rMRest=()=>el('div',{},el('h2',{},'المطاعم والأصناف'),el('p',{class:'mut'},'اكتب كل صنف في سطر بهذا الشكل: اسم الصنف | السعر'),...[...S.rest].sort((a,b)=>a.name.localeCompare(b.name,'ar')).map(rc),rc(null),sugAdmin());
const rPeople=()=>el('div',{},reqCard(),el('div',{id:'staff'},rStaff()),boss()?visitsCard():null);
function alertsCard(){
  const D=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],g=S.cfg;
  return el('div',{class:'card'},el('h2',{},'🔔 التنبيهات التلقائية'),
    el('label',{style:'margin-top:0'},'تذكير أسبوعي بالدفع'),el('select',{onchange:e=>saveCfg({dueDay:e.target.value,...(e.target.value&&!g.dueAt?{dueAt:'10:00'}:{})})},el('option',{value:''},'معطّل'),...D.map((n,i)=>el('option',{value:String(i),selected:g.dueDay===String(i)},'كل يوم '+n))),
    g.dueDay?el('div',{style:'margin-top:8px'},timePick(g.dueAt||'10:00',v=>saveCfg(v?{dueAt:v}:{dueDay:'',dueAt:''}))):null,
    el('div',{class:'mut',style:'margin-top:6px'},'يصل فقط لمن عليه مستحقات لم يبلّغ بسدادها. بتوقيت دمشق.'),
    el('label',{},'تنبيه المسؤولين إذا كانت الطلبات أقل من'),el('input',{type:'number',min:0,max:500,step:1,inputmode:'numeric',placeholder:'معطّل',value:g.lowMin||'',onchange:e=>saveCfg({lowMin:nd(e.target.value)})}),
    el('div',{class:'mut',style:'margin-top:6px'},'يصل قبل الإغلاق التلقائي بنحو 20 دقيقة. اتركه فارغاً لتعطيله.'));
}
function rSystem(){
  const c=el('div');
  if(S.code&&!S.owner)c.append(ownerCard());
  c.append(el('div',{class:'card'},el('h2',{},'العملة'),el('label',{style:'margin-top:0'},'رمز العملة (اختياري)'),el('input',{type:'text',maxlength:8,placeholder:'₺',value:S.cfg.cur||'',onchange:e=>saveCfg({cur:e.target.value.trim()})}),el('div',{class:'mut',style:'margin-top:6px'},'يظهر بجانب كل المبالغ في التطبيق.')),
    alertsCard(),section('qs','😄 أسئلة اليوم',false,()=>[rQs()]));
  if(boss()){if(S.owner)c.append(ownerCard());c.append(codeCard(),auditLogCard())}
  return c;
}
