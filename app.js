'use strict';
/* SÕL · демо-стенд кабинета тренера. Всё работает в браузере, данные — демонстрационные,
   хранятся в localStorage этого телефона. Деньги не списываются. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const R=n=>Math.round(n).toLocaleString('ru-RU')+' руб.';
const N=n=>Math.round(n).toLocaleString('ru-RU');
const vib=(ms=8)=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const ic={
 bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 9a6 6 0 1 1 12 0c0 6.5 2.5 8 2.5 8h-17S6 15.5 6 9"/><path d="M10.2 20.5a2 2 0 0 0 3.6 0"/></svg>',
 qr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.6"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1.6"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1.6"/><path d="M14 14h2.5v2.5M20.5 14v.01M17 20.5h3.5V17M14 18.5v2"/></svg>',
 chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
 left:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>',
 right:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>',
 arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3.5 10.2 12 3.5l8.5 6.7V19a1.5 1.5 0 0 1-1.5 1.5h-4.2v-6.2H9.2v6.2H5A1.5 1.5 0 0 1 3.5 19z"/></svg>',
 cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 9.8h17M8 3v3.6M16 3v3.6"/><circle cx="8.2" cy="13.6" r=".4" fill="currentColor"/><circle cx="12" cy="13.6" r=".4" fill="currentColor"/><circle cx="15.8" cy="13.6" r=".4" fill="currentColor"/><circle cx="8.2" cy="17" r=".4" fill="currentColor"/><circle cx="12" cy="17" r=".4" fill="currentColor"/></svg>',
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 4.5v15M4.5 12h15"/></svg>',
 chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.8c4.8 0 8.6 3.4 8.6 7.6S16.8 19 12 19c-1 0-2-.1-2.9-.4L4.6 20.4l1.3-3.7C4.3 15.3 3.4 13.5 3.4 11.4c0-4.2 3.8-7.6 8.6-7.6Z"/><path d="M8 11.8c1.3-1.5 2.6-1.5 4 0s2.7 1.5 4 0"/></svg>',
 user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="8" r="4.2"/><path d="M4 20.5c1.3-3.8 4.3-5.6 8-5.6s6.7 1.8 8 5.6"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
 send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
 door:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M5 20.5V4.5A1 1 0 0 1 6 3.5h9a1 1 0 0 1 1 1v16M3 20.5h18M16 6.5h2.5a1 1 0 0 1 1 1v13"/><circle cx="12.5" cy="12.5" r=".6" fill="currentColor"/></svg>',
 card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M3 10h18M7 15h4"/></svg>',
 users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="9" cy="8" r="3.4"/><circle cx="17.2" cy="9.3" r="2.6"/><path d="M2.8 20c.9-3.6 3.3-5.3 6.2-5.3s5.3 1.7 6.2 5.3M15.6 14.9c2.6-.4 4.7 1 5.6 4.6"/></svg>',
 list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.5" cy="6.5" r=".9" fill="currentColor"/><circle cx="4.5" cy="12" r=".9" fill="currentColor"/><circle cx="4.5" cy="17.5" r=".9" fill="currentColor"/></svg>',
 sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/></svg>',
 reset:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/></svg>',
 hour:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.5h11M6.5 20.5h11M7.5 3.5c0 5 4.5 5.5 4.5 8.5s-4.5 3.5-4.5 8.5M16.5 3.5c0 5-4.5 5.5-4.5 8.5s4.5 3.5 4.5 8.5"/></svg>',
};

/* ---------- справочники: залы и прайс из приложения SÕL ---------- */
const ROOMS={
 MAT_1:{n:'MAT 1',img:'mat1',max:3,grp:'MAT',mat:1,p30:500},
 MAT_2:{n:'MAT 2',img:'mat2',max:5,grp:'MAT',mat:1,p30:500},
 REFORMER_1:{n:'REFORMER 1',img:'reformer1',max:1,grp:'REFORMER_1',p30:850},
 SPLIT_REFORMER:{n:'SPLIT REFORMER',img:'split_reformer',max:2,grp:'SPLIT_REFORMER',p30:1100},
};
const RK=Object.keys(ROOMS);
const price=(c,dur,cl)=>{const r=ROOMS[c];return (r.mat?r.p30+100*(cl-1):r.p30)*dur/60*2};
const clw=n=>n==1?'клиент':n<5?'клиента':'клиентов';
const capt=c=>{const r=ROOMS[c];return '1 тренер + '+(r.max==1?'1 клиент':'1–'+r.max+' '+clw(r.max))};
const GRP={MAT:{n:'MAT',cls:'dark',base:1,rooms:['MAT_1','MAT_2'],p:[[4,3900],[8,7500],[10,9000],[12,10700],[15,13300]]},
 REFORMER_1:{n:'REFORMER 1',cls:'light',base:1,rooms:['REFORMER_1'],p:[[4,6600],[8,12800],[10,15300],[12,18200],[15,22600]]},
 SPLIT_REFORMER:{n:'SPLIT REFORMER',cls:'burg',base:2,rooms:['SPLIT_REFORMER'],p:[[4,8500],[8,16500],[10,19800],[12,23500],[15,29300]]}};
const hw=h=>h==1?'час':h<5?'часа':'часов';
const DUR=[30,60,90,120];
const durT=m=>m<60?m+' мин':m%60?Math.floor(m/60)+' ч '+m%60+' мин':m/60+' ч';

/* ---------- время ---------- */
const MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const WD=['вс','пн','вт','ср','чт','пт','сб'],WDF=['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'];
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dk=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const hm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const hours=d=>{const w=d.getDay();return w==0||w==6?[9*60,21*60]:[10*60,22*60]};
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const dayW=k=>{const d=dk(k),t=today();const df=Math.round((d-t)/864e5);return df==0?'Сегодня':df==1?'Завтра':df==-1?'Вчера':WDF[d.getDay()][0].toUpperCase()+WDF[d.getDay()].slice(1)};
const dLong=k=>{const d=dk(k);return d.getDate()+' '+MON[d.getMonth()]};
const dYear=k=>dLong(k)+' '+dk(k).getFullYear()+' г.';
const at=b=>{const d=dk(b.d);d.setMinutes(b.s);return d};

/* ---------- состояние ---------- */
const SK='sol-demo-v1';
let S;
function seed(){
 const t=today(),k=n=>key(addD(t,n));
 let s0=Math.ceil((nowMin()+75)/30)*30,d0=0;const [o,c]=hours(t);if(s0<o)s0=o+4*60;if(s0+60>c){d0=1;s0=hours(addD(t,1))[0]+4*60}
 const sat=(6-t.getDay()+7)%7||7;
 const id=()=>Math.random().toString(16).slice(2,10)+'-'+Math.random().toString(16).slice(2,6)+'-4c5b-'+Math.random().toString(16).slice(2,6);
 const B=(room,d,s,dur,cl,pay,st='ok',paid=0,via='')=>({id:id(),room,d:k(d),s,dur,cl,pay,st,paid,via,clients:[],hist:[{t:Date.now()-864e5*3,x:'Бронь создана'}]});
 const P=price;
 return {v:1,name:'Алина',dep:3400,cb:120,rays:1240,notif:true,seen:[],
  subs:[{id:'s1',g:'MAT',h:10,left:240,until:k(38),st:'active'}],
  bk:[B('SPLIT_REFORMER',d0,s0,60,1,'unpaid'),
   B('MAT_1',1,19*60,60,1,'paid','ok',0,'sub'),
   B('REFORMER_1',3,12*60,90,1,'paid','ok',P('REFORMER_1',90,1),'dep'),
   B('MAT_2',5,11*60,60,3,'studio'),
   B('MAT_1',-2,18*60,60,1,'paid','ok',P('MAT_1',60,1),'online'),
   B('SPLIT_REFORMER',-4,15*60,60,2,'paid','ok',P('SPLIT_REFORMER',60,2),'dep'),
   B('REFORMER_1',-9,10*60,60,1,'paid','ok',P('REFORMER_1',60,1),'online'),
   B('MAT_2',-6,21*60,60,2,'paid','cancel')],
  wl:[{id:'w1',room:'SPLIT_REFORMER',d:k(sat),s:19*60,dur:60}],
  chat:[{me:0,t:Date.now()-36e5*20,x:'Алина, добрый день! Напоминаем: с декабря вход в залы — по QR у двери. Если что-то не получится, напишите сюда.'}],
  notifs:[{t:'Освободилось время',x:'MAT 2 завтра в 18:00 — можно забронировать',new:1},{t:'Напоминание',x:'Завтра в 19:00 · MAT 1',new:1},{t:'Абонемент',x:'Осталось 4 часа из 10',new:0}]};
}
function load(){try{S=JSON.parse(localStorage.getItem(SK))}catch(e){}if(!S||S.v!==1)S=seed()}
const save=()=>{try{localStorage.setItem(SK,JSON.stringify(S))}catch(e){}};
load();

/* занятость другими тренерами — детерминированная, чтобы календарь выглядел живым */
function busy(c,k){const d=dk(k),[o,cl]=hours(d),set=new Set(),ri=RK.indexOf(c);
 for(let m=o;m<cl;m+=30){const h=m/60,wk=d.getDay()%6!=0;
  const p=wk?(h>=18&&h<21?.7:h>=12&&h<14?.42:h<12?.2:.3):(h>=10&&h<15?.55:.28);
  const r=Math.abs(Math.sin((d.getDate()*31+d.getMonth()*7+ri*13)*9.7+m*.37)*1e4)%1;if(r<p)set.add(m)}
 return set}
const mine=(st)=>S.bk.filter(b=>st?b.st==st:true);
const upcoming=()=>S.bk.filter(b=>b.st=='ok'&&at(b).getTime()+b.dur*6e4>Date.now()).sort((a,b)=>at(a)-at(b));
const past=()=>S.bk.filter(b=>b.st=='ok'&&at(b).getTime()+b.dur*6e4<=Date.now()).sort((a,b)=>at(b)-at(a));
function isFree(c,k,s,dur,skip){const [o,cl]=hours(dk(k));if(s<o||s+dur>cl)return false;
 if(k==key(today())&&s<nowMin()+15)return false;const b=busy(c,k);
 for(let m=s;m<s+dur;m+=30)if(b.has(m))return false;
 return !S.bk.some(x=>x.id!==skip&&x.st=='ok'&&x.room==c&&x.d==k&&x.s<s+dur&&s<x.s+x.dur)}
function freeStarts(c,k,dur,skip){const [o,cl]=hours(dk(k)),out=[];for(let m=o;m+dur<=cl;m+=30)if(isFree(c,k,m,dur,skip))out.push(m);return out}
const activeSub=g=>S.subs.find(s=>s.g==g&&s.st=='active'&&s.left>0);
const remain=b=>Math.max(0,price(b.room,b.dur,b.cl)-b.paid-(b.via=='sub'?subCover(b):0));
const subCover=b=>price(b.room,b.dur,Math.min(b.cl,GRP[ROOMS[b.room].grp].base));
const payTxt=b=>b.st=='cancel'?['st-mute',ic.x,'Отменено']:b.pay=='paid'||remain(b)==0?['st-ok',ic.check,'Оплачено']:b.pay=='studio'?['st-wait',ic.clock,'Оплата в студии']:['st-wait',ic.clock,'Ожидает оплаты'];

/* ---------- интерфейс: страницы, переходы, шторки ---------- */
const app=$('#app'),view=$('#view'),nav=$('#nav');
let stack=[],tab='home',ignorePop=0;const sheets=[];
const head=(title,back)=>`<header class="hdr"><img class="logo" src="img/sol-logo.svg" alt="SÕL" width="94" height="48"><button class="addr" data-act="studio">Пятницкая, 46 <i>${ic.chev}</i></button><button class="ib" data-act="notifs" aria-label="Уведомления">${ic.bell}${S.notifs.some(n=>n.new)?'<b class="dot"></b>':''}</button><button class="ib" data-act="qr" aria-label="Вход по QR">${ic.qr}</button></header>`+(title?`<div class="ttl">${back?`<button class="back" data-act="back" aria-label="Назад">${ic.left}</button>`:''}<h1>${title}</h1></div>`:'');
const PAGES={};
function mk(name,p){const el=document.createElement('section');el.className='page';el.dataset.name=name;el._p=p||{};el.innerHTML=PAGES[name](el._p,stack.length>0);return el}
function rerender(){const top=stack[stack.length-1];if(!top)return;const y=top.scrollTop;top.innerHTML=PAGES[top.dataset.name](top._p,stack.length>1);top.scrollTop=y;after(top);if(sheets.length){const sh=sheets[sheets.length-1];sh._r&&sh._r()}}
function after(el){const f=PAGES[el.dataset.name].after;f&&f(el,el._p);$$('.seg',el).forEach(segInd)}
const DUR_T=420,EASE='cubic-bezier(.2,.8,.2,1)';
function go(name,p){vib();const el=mk(name,p);const prev=stack[stack.length-1];stack.push(el);view.appendChild(el);el.innerHTML=PAGES[name](el._p,true);after(el);
 history.pushState({d:stack.length},'');
 el.animate([{transform:'translateX(100%)'},{transform:'none'}],{duration:DUR_T,easing:EASE});
 if(prev){prev.classList.add('under');prev.animate([{transform:'none',filter:'brightness(1)'},{transform:'translateX(-28%)',filter:'brightness(.92)'}],{duration:DUR_T,easing:EASE,fill:'forwards'})}
 setNav()}
function back(fromPop){if(stack.length<2)return;if(!fromPop){ignorePop++;history.back()}vib();
 const el=stack.pop(),prev=stack[stack.length-1];prev.classList.remove('under');
 prev.getAnimations().forEach(a=>a.cancel());prev.animate([{transform:'translateX(-28%)',filter:'brightness(.92)'},{transform:'none',filter:'brightness(1)'}],{duration:DUR_T*.85,easing:EASE});
 const a=el.animate([{transform:el.style.transform||'none'},{transform:'translateX(100%)'}],{duration:DUR_T*.85,easing:EASE,fill:'forwards'});a.onfinish=()=>el.remove();
 rerender();setNav()}
function switchTab(t,p){if(t===tab&&stack.length==1){stack[0].scrollTo({top:0,behavior:'smooth'});return}vib();tab=t;
 const old=[...stack];stack=[];const el=mk(t,p);stack=[el];view.appendChild(el);el.innerHTML=PAGES[t](el._p,false);after(el);
 el.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:320,easing:EASE});
 old.forEach(o=>{const a=o.animate([{opacity:1},{opacity:0}],{duration:200,fill:'forwards'});a.onfinish=()=>o.remove()});
 setNav();nav.classList.remove('mini')}
function setNav(){const t=stack.length>1?stack[stack.length-1].dataset.name:tab;const map={home:'home',book:'book',chat:'chat',profile:'profile'};const cur=map[t]||(stack.length>1?null:tab);
 $$('.nav a').forEach(a=>a.classList.toggle('on',a.dataset.tab==(cur||tab)));const on=$('.nav a.on'),hl=$('.nav .hl');
 if(on){hl.style.opacity=1;hl.style.width=on.offsetWidth+'px';hl.style.transform=`translateX(${on.offsetLeft}px)`}
 $('.composer')&&$('.composer').remove();if(stack[stack.length-1]?.dataset.name=='chat')composer()}
function segInd(seg){const on=$('button.on',seg),ind=$('.ind',seg);if(on&&ind){ind.style.width=on.offsetWidth+'px';ind.style.transform=`translateX(${on.offsetLeft}px)`}}

/* шторки с перетаскиванием */
const veil=$('#veil');
function sheet(render,opt={}){vib();const el=document.createElement('div');el.className='sheet'+(opt.float?' float':'');
 el._r=()=>{const sc=$('.sc',el),y=sc?sc.scrollTop:0;el.innerHTML='<div class="grab"><i></i></div><div class="sc">'+render(el)+'</div>';$('.sc',el).scrollTop=y;opt.after&&opt.after(el)};
 el._r();app.appendChild(el);sheets.push(el);veil.classList.add('on');veil.style.zIndex=29+sheets.length*2;el.style.zIndex=30+sheets.length*2;
 history.pushState({s:sheets.length},'');
 el.animate([{transform:'translateY(105%)'},{transform:'none'}],{duration:480,easing:'cubic-bezier(.16,1,.3,1)',fill:'forwards'});
 drag(el);if(opt.plus)$('.nav .plus').classList.add('open');return el}
function close(fromPop,instant){const el=sheets.pop();if(!el)return;if(!fromPop){ignorePop++;history.back()}
 const cur=getComputedStyle(el).transform;el.getAnimations().forEach(a=>a.cancel());
 const a=el.animate([{transform:cur=='none'?'none':cur},{transform:'translateY(110%)'}],{duration:instant?1:320,easing:'cubic-bezier(.4,0,.8,.6)',fill:'forwards'});a.onfinish=()=>el.remove();
 if(!sheets.length){veil.classList.remove('on');$('.nav .plus').classList.remove('open')}else{veil.style.zIndex=29+sheets.length*2}}
const closeAll=()=>{while(sheets.length)close()};
function drag(el){let y0=null,t0=0,dy=0,active=false;
 el.addEventListener('pointerdown',e=>{const sc=$('.sc',el);if(e.target.closest('input,textarea'))return;if(!e.target.closest('.grab')&&sc&&sc.scrollTop>0)return;y0=e.clientY;t0=performance.now();dy=0;active=false},{passive:true});
 el.addEventListener('pointermove',e=>{if(y0==null)return;dy=e.clientY-y0;if(!active&&dy>8){active=true;el.getAnimations().forEach(a=>{a.commitStyles?.();a.cancel()});el.setPointerCapture?.(e.pointerId)}
  if(active){el.style.transform=`translateY(${Math.max(0,dy)}px)`;veil.style.opacity=Math.max(0,1-dy/400)}},{passive:true});
 const end=()=>{if(y0==null)return;const v=dy/(performance.now()-t0);y0=null;veil.style.opacity='';if(!active)return;
  if(dy>130||v>.55){close()}else{el.animate([{transform:`translateY(${dy}px)`},{transform:'none'}],{duration:380,easing:'cubic-bezier(.2,1.2,.3,1)',fill:'forwards'}).onfinish=()=>{el.style.transform=''}}};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)}
veil.addEventListener('click',()=>close());
window.addEventListener('popstate',()=>{if(ignorePop){ignorePop--;return}if($('#sv').classList.contains('on')){closeStory();return}if(sheets.length)close(true);else if(stack.length>1)back(true)});

/* свайп назад от левого края */
(function(){let x0=null,y0=0,el=null,prev=null,dx=0,t0=0;
 view.addEventListener('touchstart',e=>{const t=e.touches[0];if(stack.length<2||t.clientX-app.getBoundingClientRect().left>26)return;x0=t.clientX;y0=t.clientY;dx=0;t0=performance.now();el=stack[stack.length-1];prev=stack[stack.length-2];prev.getAnimations().forEach(a=>a.cancel());prev.style.transform='translateX(-28%)';prev.style.filter='brightness(.92)'},{passive:true});
 view.addEventListener('touchmove',e=>{if(x0==null)return;dx=Math.max(0,e.touches[0].clientX-x0);const w=app.offsetWidth,k=dx/w;el.style.transform=`translateX(${dx}px)`;prev.style.transform=`translateX(${-28*(1-k)}%)`;prev.style.filter=`brightness(${.92+.08*k})`},{passive:true});
 view.addEventListener('touchend',()=>{if(x0==null)return;const w=app.offsetWidth,v=dx/(performance.now()-t0);x0=null;
  if(dx>w*.33||v>.6){prev.style.transform='';prev.style.filter='';back()}else{el.animate([{transform:`translateX(${dx}px)`},{transform:'none'}],{duration:260,easing:EASE}).onfinish=()=>{el.style.transform=''};prev.style.transform='';prev.style.filter='';prev.animate([{transform:'translateX(-20%)'},{transform:'translateX(-28%)'}],{duration:260,fill:'forwards'})}});})();

/* меню сжимается при прокрутке вниз */
let lastY=0;document.addEventListener('scroll',e=>{const p=e.target;if(!p.classList||!p.classList.contains('page'))return;const y=p.scrollTop;if(Math.abs(y-lastY)<6)return;nav.classList.toggle('mini',y>lastY&&y>70);lastY=y;requestAnimationFrame(setNavHl)},true);
function setNavHl(){const on=$('.nav a.on'),hl=$('.nav .hl');if(on){hl.style.width=on.offsetWidth+'px';hl.style.transform=`translateX(${on.offsetLeft}px)`}}
nav.addEventListener('transitionend',setNavHl);

/* нажатия: лёгкое «проседание» */
app.addEventListener('pointerdown',e=>{const b=e.target.closest('button,.pressable,a');if(b){b.classList.add('pressed');const up=()=>{b.classList.remove('pressed');window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up)};window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up)}},{passive:true});

let toastT;function toast(t){const el=$('#toast');el.innerHTML=ic.check+'<span>'+t+'</span>';el.classList.add('on');vib(14);clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),2600)}

/* ---------- ГЛАВНАЯ ---------- */
const STORIES=[{t:'Вход по QR',img:'mat1',k:'Новое',h:'Вход в зал по QR',p:'Код висит у двери каждого зала. Отсканировали — отметка о входе стоит, звонить администратору не нужно.'},
 {t:'Отмена',img:'reformer1',k:'Правила',h:'Бесплатная отмена',p:'Не позднее чем за 1 час до начала. Позже удерживается 20 % стоимости. Перенести запись можно в её карточке.'},
 {t:'Утро в SÕL',img:'st-flowers',k:'Студия',h:'Свобода работать',p:'Тренер не работает на SÕL. Тренер работает на себя в SÕL — со своими клиентами, подходом и графиком.'},
 {t:'Для двоих',img:'split_reformer',k:'Залы',h:'SPLIT REFORMER',p:'Два реформера в одном зале — для парных тренировок. 1 100 руб. за 30 минут, один или два клиента.'},
 {t:'Ожидание',img:'st-door',k:'Сервис',h:'Лист ожидания',p:'Нужное время занято? Встаньте в лист ожидания — пришлём уведомление, как только зал освободится.'},
 {t:'Студия',img:'st-chair',k:'Пятницкая, 46',h:'Пространство для тренеров',p:'Время брони включает 5 минут на техническую проверку зала. Пожалуйста, освобождайте зал за 5 минут до конца.'}];
const TIPS=b=>b?[sameDay(b)?'Вот твоя запись':'Ближайшая — '+dayW(b.d).toLowerCase(),'Бесплатная отмена до '+hm(b.s-60),'QR висит у двери зала','Я напомню за час до начала']:['Запишемся?','Свободного много — выбирай'];
const sameDay=b=>b.d==key(today());
let homeDay=0,tipI=0;
PAGES.home=()=>{const up=upcoming(),b=up[0],wk=up.filter(x=>at(x)<addD(today(),7)).length,h=new Date().getHours();
 const sub=S.subs.find(s=>s.st=='active');
 return head('')+`<div class="stories">${STORIES.map((s,i)=>`<button class="st ${S.seen.includes(i)?'seen':''}" data-act="story" data-i="${i}"><i><b style="background-image:url(img/${s.img}.webp)"></b></i>${s.t}</button>`).join('')}</div>
 <section class="hello"><h1>${h<5?'Доброй ночи':h<12?'Доброе утро':h<18?'Добрый день':'Добрый вечер'},<br>${esc(S.name)}</h1>
 <img class="mascot" src="img/mascot.webp" alt="SÕLUMI" data-act="mascot" width="142" height="200"><div class="bubble" id="bubble">${TIPS(b)[tipI%TIPS(b).length]}</div></section>
 ${b?`<article class="card next pressable" data-act="bk" data-id="${b.id}"><div class="top"><div><div class="kick">Ближайшая аренда</div><h2>${ROOMS[b.room].n}</h2><div class="when">${dayW(b.d)} · ${hm(b.s)}–${hm(b.s+b.dur)}</div></div><i class="go">${ic.arrow}</i></div>
  <div class="meta"><span class="pill cd" id="cd">${cdTxt(b)}</span>${(()=>{const [c,i,t]=payTxt(b);return `<span class="pill ${c=='st-ok'?'ok':'acc'}">${i}${t}</span>`})()}</div>
  <div class="acts">${sameDay(b)?`<button class="btn sm pri" data-act="qr">${ic.qr.replace('<svg','<svg width=18 height=18')}Войти по QR</button>`:`<button class="btn sm" data-act="bk" data-id="${b.id}">Подробнее</button>`}${remain(b)>0&&b.pay!='studio'?`<button class="btn sm acc" data-act="pay" data-id="${b.id}">Оплатить</button>`:`<button class="btn sm" data-act="move" data-id="${b.id}">Перенести</button>`}</div></article>`
 :`<article class="card next"><div class="kick">Ближайшая аренда</div><h2>Пока пусто</h2><div class="when">Выберите время ниже — это пара касаний</div></article>`}
 ${sub?`<article class="card dark rays subc pressable" data-act="go" data-p="subs"><div style="position:relative;z-index:1"><div class="kick">Абонемент</div><h3>${GRP[sub.g].n}</h3><p>Осталось ${N(sub.left/60)} из ${sub.h} ${hw(sub.h)}</p></div>${ring(sub.left/(sub.h*60))}</article>`
 :`<article class="card dark rays subc pressable" data-act="go" data-p="subsBuy"><div style="position:relative;z-index:1"><div class="kick">Абонемент</div><p style="margin-top:10px">Действующих абонементов пока нет</p><span class="btn sm" style="margin-top:14px;display:inline-flex;color:var(--ink)">Подробнее ${ic.arrow.replace('<svg','<svg width=18 height=18')}</span></div></article>`}
 <section class="sec"><div class="sh"><h3>Свободно</h3><button data-act="tab" data-t="book">Вся запись ${ic.right}</button></div>
  <div class="days">${weekDays(7,homeDay,'hday')}</div>
  <div class="card free" id="freeBox">${freeBox()}</div></section>
 <section class="sec"><div class="sh"><h3>Мои записи${wk?` <span style="font:500 14px var(--sans);color:var(--ink2)">${wk} на неделе</span>`:''}</h3><button data-act="go" data-p="bookings">Все ${ic.right}</button></div>
  <div class="list">${up.slice(1,4).map(rowBk).join('')||'<div class="card note" style="color:var(--ink2)">Других записей пока нет</div>'}</div></section>`};
PAGES.home.after=el=>{};
function ring(k){const r=28,c=2*Math.PI*r;return `<svg class="ring" viewBox="0 0 66 66"><circle cx="33" cy="33" r="${r}" stroke="rgba(255,255,255,.18)"/><circle cx="33" cy="33" r="${r}" stroke="#fff" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-k)}" transform="rotate(-90 33 33)" style="transition:stroke-dashoffset 1s"/></svg>`}
function cdTxt(b){let m=Math.round((at(b)-Date.now())/6e4);if(m<=0)return 'идёт сейчас';const d=Math.floor(m/1440);m-=d*1440;return 'через '+(d?d+' дн. ':'')+(Math.floor(m/60)?Math.floor(m/60)+' ч ':'')+(d?'':m%60+' мин')}
function weekDays(n,sel,act,room,dur){let o='';for(let i=0;i<n;i++){const d=addD(today(),i),k=key(d);const rs=room?[room]:RK;const [a,b]=hours(d);const tot=rs.length*(b-a)/30;
  const fr=rs.reduce((s,r)=>s+freeStarts(r,k,dur||60).length,0);o+=`<button class="day ${i==sel?'on':''} ${fr?'':'off'}" data-act="${act}" data-i="${i}"><small>${i==0?'сег':WD[d.getDay()]}</small><b>${d.getDate()}</b><div class="bar"><i style="width:${Math.min(100,fr/tot*170)}%"></i></div></button>`}return o}
function freeBox(){const k=key(addD(today(),homeDay)),all=[];RK.forEach(c=>freeStarts(c,k,60).forEach(m=>all.push([m,c])));all.sort((a,b)=>a[0]-b[0]||RK.indexOf(a[1])-RK.indexOf(b[1]));
 const seen=new Set(),pick=all.filter(([m])=>!seen.has(m)&&seen.add(m)).slice(0,8);
 return `<div class="lbl"><span>${dayW(k)}, ${dLong(k)} · на 1 час</span><span>${all.length} окон</span></div><div class="slots">${pick.map(([m,c])=>{const n=all.filter(x=>x[0]==m).length;return `<button class="slot" data-act="quick" data-k="${k}" data-m="${m}">${hm(m)}<small>${n>1?n+' зала':ROOMS[c].n.replace(' REFORMER','')}</small></button>`}).join('')||'<div class="empty">Свободных окон нет — загляните в лист ожидания</div>'}</div>`}
const rowBk=b=>{const d=dk(b.d),[c,,t]=payTxt(b);return `<button class="card bkc pressable" data-act="bk" data-id="${b.id}" style="width:100%;text-align:left"><div class="d"><b>${d.getDate()}</b><small>${WD[d.getDay()]}</small></div><div class="m"><b>${ROOMS[b.room].n}</b><span>${hm(b.s)}–${hm(b.s+b.dur)} · ${b.cl} ${clw(b.cl)}</span></div><span class="pill ${c=='st-ok'?'ok':'acc'}">${t}</span></button>`};
setInterval(()=>{const el=$('#cd');const b=upcoming()[0];if(el&&b)el.textContent=cdTxt(b)},20000);

/* ---------- ЗАПИСЬ (календарь) ---------- */
let BK={room:'SPLIT_REFORMER',day:0,dur:60,cl:1,edit:null};
PAGES.book=(p,back)=>{if(p.room){BK.room=p.room;BK.dur=p.dur||60;BK.cl=p.cl||1;BK.day=p.day||0;BK.edit=p.edit||null;p.room=null}
 const r=ROOMS[BK.room];BK.cl=Math.min(BK.cl,r.max);const k=key(addD(today(),BK.day)),fs=freeStarts(BK.room,k,BK.dur,BK.edit);const e=BK.edit&&S.bk.find(x=>x.id==BK.edit);
 const [o,c]=hours(dk(k));const all=[];for(let m=o;m+BK.dur<=c;m+=30)all.push(m);
 const myDay=S.bk.filter(x=>x.st=='ok'&&x.d==k).sort((a,b)=>a.s-b.s);
 return head(e?'Перенос записи':'Календарь',back)+(e?`<div class="card banner"><div><b>${ROOMS[e.room].n} · ${dayW(e.d)}, ${hm(e.s)}</b>выберите новое время</div><button data-act="editoff">Отмена</button></div>`:'')+
 `<div class="chips">${RK.map(x=>`<button class="chip ${x==BK.room?'on':''}" data-act="broom" data-r="${x}"><img src="img/${ROOMS[x].img}.webp" alt="">${ROOMS[x].n}</button>`).join('')}</div>
 <div class="days" style="margin-bottom:14px">${weekDays(14,BK.day,'bday',BK.room,BK.dur)}</div>
 ${myDay.length&&!e?`<div class="sh" style="margin-top:4px"><h3 style="font-size:22px">Ваши записи · ${dayW(k).toLowerCase()}</h3></div><div class="list">${myDay.map(rowBk).join('')}</div><div class="sh" style="margin-top:18px"><h3 style="font-size:22px">Свободное время</h3></div>`:''}<div class="ctrl"><div class="chips">${DUR.map(d=>`<button class="chip ${d==BK.dur?'on':''}" data-act="bdur" data-d="${d}">${durT(d)}</button>`).join('')}</div></div>
 <div class="card" style="padding:6px 18px;margin-bottom:14px"><div class="kv" style="padding:0"><div><span>Клиентов</span><div class="stp"><button data-act="bcl" data-v="-1" ${BK.cl<=1?'disabled':''}>−</button><b>${BK.cl}</b><button data-act="bcl" data-v="1" ${BK.cl>=r.max?'disabled':''}>+</button></div></div><div><span>Стоимость</span><b>${R(price(BK.room,BK.dur,BK.cl))}</b></div></div></div>
 <div class="totline"><span>${dayW(k)}, ${dLong(k)} · ${hm(o)}–${hm(c)}</span><span>${fs.length} ${fs.length%10==1&&fs.length!=11?'окно':'окон'}</span></div>
 <div class="slots">${all.map(m=>`<button class="slot ${fs.includes(m)?'':'dis'}" data-act="pick" data-m="${m}">${hm(m)}<small>до ${hm(m+BK.dur)}</small></button>`).join('')}</div>
 ${fs.length?'':`<button class="btn w acc" style="margin-top:16px" data-act="wladd" data-k="${k}">${ic.hour.replace('<svg','<svg width=20 height=20')}Встать в лист ожидания</button>`}
 <ul class="bul"><li>Бесплатная отмена — не позднее чем за 1 ч до начала, позже удерживается 20 % стоимости.</li><li>Окончание аренды — не позже закрытия студии.</li></ul>`};
PAGES.book.after=el=>{const on=$('.days .day.on',el);on&&on.parentNode.scrollTo({left:on.offsetLeft-80});const ch=$('.chips .chip.on',el);ch&&ch.parentNode.scrollTo({left:ch.offsetLeft-30})};
function confirmSheet(c,k,m,dur,cl,edit){const st={dur,cl};const r=ROOMS[c];
 sheet(el=>{const ok=isFree(c,k,m,st.dur,edit),sub=activeSub(r.grp);return `<div class="sht"><h3>${edit?'Перенести запись':r.n}</h3><button class="x" data-act="close">${ic.x}</button></div><p class="sub2">${dayW(k)}, ${dLong(k)} · ${hm(m)}–${hm(m+st.dur)}</p>
  <div class="card kv"><div><span>Зал</span><b>${r.n}</b></div><div><span>Длительность</span><div class="stp"><button data-cs="dur" data-v="-30" ${st.dur<=30?'disabled':''}>−</button><b>${durT(st.dur)}</b><button data-cs="dur" data-v="30" ${st.dur>=120||!isFree(c,k,m,st.dur+30,edit)?'disabled':''}>+</button></div></div>
  <div><span>Клиентов</span><div class="stp"><button data-cs="cl" data-v="-1" ${st.cl<=1?'disabled':''}>−</button><b>${st.cl}</b><button data-cs="cl" data-v="1" ${st.cl>=r.max?'disabled':''}>+</button></div></div>
  <div><span>Бесплатная отмена</span><b>до ${hm(m-60)}</b></div><div class="big"><span>Стоимость</span><b>${R(price(c,st.dur,st.cl))}</b></div></div>
  ${sub&&!edit?`<p class="demo" style="text-align:left;margin:12px 4px 0">Можно списать с абонемента ${GRP[sub.g].n}: осталось ${N(sub.left/60)} ${hw(Math.round(sub.left/60))}</p>`:''}
  <div class="gap"></div><button class="btn w pri" data-cs="go" ${ok?'':'disabled'}>${edit?'Перенести':'Забронировать · '+R(price(c,st.dur,st.cl))}</button>`},
 {after:el=>{$$('[data-cs]',el).forEach(b=>b.onclick=()=>{vib();const f=b.dataset.cs;if(f=='go'){doBook(c,k,m,st.dur,st.cl,edit);return}st[f]+=+b.dataset.v;el._r()})}})}
function doBook(c,k,m,dur,cl,edit){if(edit){const b=S.bk.find(x=>x.id==edit);const was=`${ROOMS[b.room].n} ${dLong(b.d)} ${hm(b.s)}`;Object.assign(b,{room:c,d:k,s:m,dur,cl});b.hist.push({t:Date.now(),x:'Перенесено с '+was});BK.edit=null;save();closeAll();toast('Запись перенесена на '+dayW(k).toLowerCase()+', '+hm(m));setTimeout(()=>{if(stack.length>1)back();rerender()},150);return}
 const b={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),room:c,d:k,s:m,dur,cl,pay:'unpaid',st:'ok',paid:0,via:'',clients:[],hist:[{t:Date.now(),x:'Бронь создана'}]};S.bk.push(b);save();
 close();rerender();toast('Забронировано: '+ROOMS[c].n+', '+dayW(k).toLowerCase()+' '+hm(m));setTimeout(()=>payBooking(b.id),350)}

/* ---------- карточка брони ---------- */
function bkSheet(id){sheet(()=>{const b=S.bk.find(x=>x.id==id);if(!b)return '';const r=ROOMS[b.room],tot=price(b.room,b.dur,b.cl),rem=remain(b),[c,,t]=payTxt(b),fut=at(b)>Date.now(),canc=b.st=='cancel';
 return `<div class="sht"><h3>Ваша аренда</h3><button class="x r" data-act="close">${ic.x}</button></div>
 <div class="card light rays bkhead"><div class="kick">${r.n}</div><div style="margin-top:10px;font-size:16px">${dYear(b.d)}</div><div class="t">${hm(b.s)}–${hm(b.s+b.dur)}</div><div class="meta" style="display:flex;gap:8px;position:relative;z-index:1"><span class="pill" style="background:#fff">${canc?'Отменено':'Подтверждено'}</span>${canc?'':`<span class="pill ${c=='st-ok'?'ok':'acc'}" style="background:#fff">${t}</span>`}${b.checkin?'<span class="pill ok" style="background:#fff">Вход отмечен</span>':''}</div></div>
 <div class="card note">Время бронирования включает 5 минут на техническую проверку зала администратором. Пожалуйста, освобождайте зал за 5 минут до окончания бронирования.</div><div class="gap"></div>
 <div class="card kv"><div><span>Тренер</span><b>${esc(S.name)}</b></div><div><span>Длительность</span><b>${durT(b.dur)}</b></div><div><span>Клиентов</span><b>${b.cl}</b></div><div><span>Стоимость аренды</span><b>${R(tot)}</b></div>
  ${b.via=='sub'?`<div><span>Списано с абонемента</span><b>${durT(b.dur)}</b></div>`:''}<div><span>Получено с учётом возвратов</span><b>${R(b.paid)}</b></div>${canc?'':`<div class="big"><span>Осталось оплатить</span><b>${R(rem)}</b></div>`}</div><div class="gap"></div>
 ${canc?'':`<div class="card pad"><div style="font-size:16px">Клиенты на занятии · ${b.clients.length} из ${b.cl}</div>${b.clients.length?`<div style="margin:12px 0 0;color:var(--ink2)">${b.clients.map(esc).join(', ')}</div>`:''}<button class="btn sm acc" style="margin-top:14px" data-act="clients" data-id="${b.id}">${b.clients.length?'Изменить список':'Указать клиентов'}</button>${b.clients.length?'':'<p style="color:var(--ink2);margin:12px 0 0;font-size:14.5px">Клиенты не указаны.</p>'}</div>`}
 ${canc||!fut?'':`<div class="acts2"><button class="btn" data-act="move" data-id="${b.id}">Изменить</button><button class="btn acc" data-act="cancel" data-id="${b.id}">Отменить</button>${rem>0?`<button class="btn pri" data-act="pay" data-id="${b.id}">Оплатить ${R(rem)}</button>`:sameDay(b)?`<button class="btn pri" data-act="qr">Войти по QR</button>`:''}<button class="btn" data-act="write" data-id="${b.id}">Написать студии</button></div>`}
 <details class="hist"><summary>История изменений ${ic.chev}</summary><ul style="padding-left:18px">${b.hist.map(h=>`<li>${new Date(h.t).toLocaleString('ru-RU',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})} — ${esc(h.x)}</li>`).join('')}</ul></details>
 <div class="num">Номер ${b.id}</div>`},{float:true})}
function cancelSheet(id){const b=S.bk.find(x=>x.id==id),late=(at(b)-Date.now())/6e4<60,tot=price(b.room,b.dur,b.cl),pen=late?Math.round(tot*.2):0;
 sheet(()=>`<div class="sht"><h3>Отменить запись?</h3><button class="x" data-act="close">${ic.x}</button></div><p class="sub2">${ROOMS[b.room].n} · ${dayW(b.d)}, ${hm(b.s)}</p>
 <div class="card kv">${late?`<div><span>До начала меньше часа</span><b>штраф 20 %</b></div><div class="big"><span>Удержим</span><b>${R(pen)}</b></div>`:`<div><span>Штраф</span><b>нет</b></div>`}
 ${b.via=='sub'?`<div><span>Вернём на абонемент</span><b>${durT(b.dur)}</b></div>`:''}${b.paid?`<div><span>Вернём на депозит</span><b>${R(Math.max(0,b.paid-pen))}</b></div>`:''}</div>
 <div class="gap"></div><button class="btn w pri" data-act="docancel" data-id="${id}" data-pen="${pen}">Отменить запись</button><div class="gap" style="height:10px"></div><button class="btn w" data-act="move" data-id="${id}">Лучше перенести</button>`,{float:true})}
function clientsSheet(id){const b=S.bk.find(x=>x.id==id);sheet(()=>`<div class="sht"><h3>Клиенты</h3><button class="x" data-act="close">${ic.x}</button></div><p class="sub2">Имена видит только администратор студии</p>
 ${Array.from({length:b.cl},(_,i)=>`<input class="inp" data-cli placeholder="Клиент ${i+1}" value="${esc(b.clients[i]||'')}" autocomplete="off">`).join('')}<div class="gap"></div><button class="btn w pri" data-act="saveclients" data-id="${id}">Сохранить</button>`,{float:true})}

/* ---------- оплата: брони и абонемента ---------- */
function payBooking(id){const b=S.bk.find(x=>x.id==id);const sub=b.via?null:activeSub(ROOMS[b.room].grp);const canSub=sub&&sub.left>=b.dur;
 paySheet({title:'Оплата аренды',cardCls:'light',kick:ROOMS[b.room].n+' · '+durT(b.dur),amount:remain(b),sub:canSub?{s:sub,cover:subCover(b)}:null,onDone:(r)=>{
  if(r.sub){r.sub.s.left-=b.dur;b.via='sub'}b.paid+=r.dep+r.cb+r.online;S.dep-=r.dep;S.cb-=r.cb;
  b.pay=remain(b)==0?'paid':r.cash?'studio':'unpaid';b.hist.push({t:Date.now(),x:r.text});save();rerender();toast(b.pay=='paid'?'Оплачено':'Оплата в студии — администратор отметит')}})}
function paySheet(o){const sel={sub:!!o.sub,dep:false,cb:false,online:false,cash:false};let busyPay=false;
 sheet(el=>{const c=calc();return `<div class="sht"><h3>${o.title}</h3><button class="x" data-act="close">${ic.x}</button></div>
 <div class="card ${o.cardCls} rays" style="padding:22px 24px;margin-bottom:18px"><div class="kick" style="${o.cardCls=='light'?'color:var(--ink)':''}">${o.kick}</div><div style="font-size:36px;font-weight:500;margin-top:10px;font-variant-numeric:tabular-nums">${R(o.amount)}</div></div>
 <p style="margin:0 2px 16px;font-size:15px;line-height:1.55">Можно выбрать несколько способов. ${o.sub?'Абонемент, к':'К'}эшбэк и депозит спишутся первыми, остаток — онлайн или наличными.</p>
 ${o.sub?opt('sub','Абонемент '+GRP[o.sub.s.g].n,'Спишем '+durT(o.sub.cover?0:0)+''.replace('Спишем 0 мин','')+'осталось '+N(o.sub.s.left/60)+' ч · покроет '+R(Math.min(o.sub.cover,o.amount)),false):''}
 ${opt('online','Онлайн','Карта, СБП, SberPay',false)}${opt('dep','Депозит','Остаток · '+R(S.dep),S.dep<=0)}${opt('cb','Кэшбэк','Накоплено · '+R(S.cb),S.cb<=0)}${opt('cash','Наличными','Оплата администратору в студии',false)}
 <div class="card sum"><div class="l">${c.line}</div><div class="tot"><span>К оплате</span><b>${R(c.online+c.cash)}</b></div></div>
 <button class="btn w pri" data-p="go" ${c.left>0?'disabled':''}>${busyPay?'<i class="spin"></i>':'Оформить'}</button>
 <div class="demo">Деморежим · Деньги не списываются</div>`},{float:true,after:el=>{
  $$('[data-o]',el).forEach(b=>b.onclick=()=>{vib();const k=b.dataset.o;sel[k]=!sel[k];if(k=='online'&&sel.online)sel.cash=false;if(k=='cash'&&sel.cash)sel.online=false;el._r()});
  const go=$('[data-p=go]',el);go&&(go.onclick=()=>{const c=calc();busyPay=true;el._r();setTimeout(()=>{busyPay=false;close();o.onDone({...c,sub:sel.sub?o.sub:null,text:c.line})},c.online?1100:450)})}});
 function opt(k,t,s,dis){return `<button class="card opt ${sel[k]?'on':''} ${dis?'dis':''}" data-o="${k}"><span class="cb">${ic.check}</span><div><b>${t}</b><span>${s}</span></div></button>`}
 function calc(){let left=o.amount,parts=[];const r={sub:0,dep:0,cb:0,online:0,cash:0};
  if(sel.sub&&o.sub){r.sub=Math.min(o.sub.cover,left);left-=r.sub;parts.push('Абонемент · '+R(r.sub))}
  if(sel.cb){r.cb=Math.min(S.cb,left);left-=r.cb;r.cb&&parts.push('Кэшбэк · '+R(r.cb))}
  if(sel.dep){r.dep=Math.min(S.dep,left);left-=r.dep;r.dep&&parts.push('Депозит · '+R(r.dep))}
  if(sel.online&&left>0){r.online=left;parts.push('Онлайн · '+R(left));left=0}
  if(sel.cash&&left>0){r.cash=left;parts.push('Наличными · '+R(left));left=0}
  r.left=left;r.line=left>0?`Осталось оплатить ${R(left)} — выберите онлайн или наличными.`:parts.join(' + ')||'Ничего не выбрано';return r}}

/* ---------- ЗАЛЫ ---------- */
PAGES.rooms=(p,back)=>head('Залы и цены',back)+`<div class="card note" style="margin-bottom:12px"><p style="margin:0 0 10px">Время бронирования включает 5 минут на техническую проверку зала администратором.</p><p style="margin:0">Пожалуйста, освобождайте зал за 5 минут до окончания бронирования.</p></div>
 <p style="color:var(--ink2);font-size:14px;margin:0 4px 18px">Окончание аренды не позже закрытия студии.</p>
 ${RK.map(c=>`<button class="card roomc pressable" data-act="go" data-p="room" data-r="${c}"><img src="img/${ROOMS[c].img}.webp" alt="" loading="lazy"><div class="cap"><div><b>${ROOMS[c].n}</b><span>от ${N(ROOMS[c].p30)} руб. · 30 мин.</span></div><i>${ic.right.replace('<svg','<svg width=20 height=20')}</i></div></button>`).join('')}`;
PAGES.room=(p)=>{const c=p.r,r=ROOMS[c];p.dur=p.dur||30;p.cl=p.cl||1;const cols=r.max==1?[1]:Array.from({length:r.max},(_,i)=>i+1);
 const sameP=!r.mat&&r.max>1;const gt=cols.length>3?`80px repeat(${cols.length},1fr)`:`104px repeat(${cols.length},1fr)`;const dense=cols.length>3;
 return `<div class="hero"><img src="img/${r.img}.webp" alt="" id="heroImg"><button class="back" data-act="back">${ic.left}</button></div><h1 class="rname">${r.n}</h1><p class="rsub">${capt(c)}</p>
 <div class="card ptab ${dense?'dense':''}"><div class="th"><b>Стоимость аренды, руб.</b><span>${r.max>3?'Число клиентов':'Выберите тариф'}</span></div>
 <div class="prow h" style="grid-template-columns:${gt}"><span>Время</span>${cols.map(n=>`<div class="cell ${n==p.cl?'on':''}" style="color:${n==p.cl?'var(--acc)':''}">${r.max>3?n:n+' '+clw(n)}</div>`).join('')}</div>
 ${DUR.map(d=>`<div class="prow ${d==p.dur?'on':''}" style="grid-template-columns:${gt}"><span>${durT(d)}</span>${cols.map(n=>`<button class="cell ${d==p.dur&&n==p.cl?'on':''}" data-act="cell" data-d="${d}" data-n="${n}">${N(price(c,d,sameP?1:n))}</button>`).join('')}</div>`).join('')}</div>
 <ul class="bul"><li>После аренды 0 минут на подготовку зала.</li><li>Бесплатная отмена — не позднее чем за 1 ч до начала, позже удерживается 20% стоимости.</li><li>Оплата в студии, депозитом, кэшбэком или абонементом.</li></ul>
 <button class="btn w pri" data-act="roombook">Забронировать · ${R(price(c,p.dur,sameP?1:p.cl))}</button>`};
PAGES.room.after=el=>{const img=$('#heroImg',el);el.addEventListener('scroll',()=>{const y=el.scrollTop;img.style.transform=`translateY(${y*.35}px) scale(${1+Math.max(0,-y)/400})`},{passive:true})};

/* ---------- БРОНИРОВАНИЯ ---------- */
PAGES.bookings=(p,back)=>{p.t=p.t||'up';const L=p.t=='up'?upcoming():p.t=='past'?past():S.bk.filter(b=>b.st=='cancel').sort((a,b)=>at(b)-at(a));
 return head('Мои бронирования',back)+`<button class="card wlbtn pressable" data-act="go" data-p="waitlist"><img src="img/glass-b.webp" alt="" style="width:26px">Лист ожидания${S.wl.length?' · '+S.wl.length:''}</button>
 <div class="seg"><i class="ind"></i>${[['up','Предстоящие'],['past','Прошедшие'],['cancel','Отменённые']].map(([k,t])=>`<button class="${p.t==k?'on':''}" data-act="btab" data-t="${k}">${t}</button>`).join('')}</div>
 <div id="blist" class="fade-in">${L.map(b=>{const [c,i,t]=payTxt(b);return `<button class="card bkcard pressable" data-act="bk" data-id="${b.id}" style="width:100%;text-align:left"><div class="m"><h4>${ROOMS[b.room].n}</h4><p>${dYear(b.d)}<br>${hm(b.s)}–${hm(b.s+b.dur)}</p><div class="st2 ${c}">${i}${t}</div></div><img src="img/${ROOMS[b.room].img}.webp" alt="" loading="lazy"></button>`}).join('')||`<div class="card note" style="text-align:center;padding:36px 20px;color:var(--ink2)">${p.t=='up'?'Предстоящих бронирований нет.':p.t=='past'?'Прошедших бронирований пока нет.':'Отменённых бронирований пока нет.'}</div>`}</div>`};

/* ---------- ЛИСТ ОЖИДАНИЯ ---------- */
PAGES.waitlist=(p,back)=>head('Лист ожидания',back)+`<div class="card note" style="margin-bottom:16px;color:var(--ink2)">Как только нужное время освободится, придёт уведомление — забронировать можно в одно касание.</div>
 ${S.wl.map(w=>{const ok=isFree(w.room,w.d,w.s,w.dur);return `<div class="card bkcard"><div class="m"><h4>${ROOMS[w.room].n}</h4><p>${dYear(w.d)}<br>${hm(w.s)}–${hm(w.s+w.dur)}</p><div class="st2 ${ok?'st-ok':'st-wait'}">${ok?ic.check+'Освободилось':ic.clock+'Ждём'}</div>
 <div style="display:flex;gap:8px;margin-top:14px">${ok?`<button class="btn sm pri" data-act="wlbook" data-id="${w.id}">Забронировать</button>`:''}<button class="btn sm" data-act="wldel" data-id="${w.id}">Убрать</button></div></div><img src="img/${ROOMS[w.room].img}.webp" alt=""></div>`}).join('')||'<div class="card note" style="text-align:center;color:var(--ink2);padding:30px">Пока пусто</div>'}
 <button class="btn w acc" style="margin-top:6px" data-act="tab" data-t="book">Выбрать время</button>`;

/* ---------- АБОНЕМЕНТЫ ---------- */
PAGES.subs=(p,back)=>{const act=S.subs.filter(s=>s.st!='done');return head('Абонементы',back)+(act.length?act.map(s=>`<div class="card ${GRP[s.g].cls} rays subbig"><div class="kick" style="${GRP[s.g].cls=='light'?'color:var(--ink)':''}">Абонемент</div><h3>${GRP[s.g].n}</h3>
  <div class="prog"><span>Осталось ${N(s.left/60)} из ${s.h} ${hw(s.h)}</span><div class="b" style="${GRP[s.g].cls=='light'?'background:rgba(0,0,0,.1)':''}"><i style="width:${s.left/(s.h*60)*100}%;${GRP[s.g].cls=='light'?'background:var(--acc)':''}"></i></div></div>
  ${s.st=='active'?`<p style="margin:14px 0 0;opacity:.8;font-size:14px;position:relative;z-index:1">Действует до ${dLong(s.until)}</p>`:''}</div>
  ${s.st=='pending'?`<p style="margin:0 4px 14px;line-height:1.6">Ожидает оплаты в студии · ${R(s.price)}<br>Пользоваться можно после оплаты.</p><div class="row2" style="margin-bottom:22px"><button class="btn acc" data-act="subcancel" data-id="${s.id}">Отменить заявку</button><button class="btn" data-act="subhist" data-id="${s.id}">История</button></div>`
  :`<div class="row2" style="margin-bottom:22px"><button class="btn acc" data-act="subroom" data-g="${s.g}">Выбрать зал</button><button class="btn" data-act="subhist" data-id="${s.id}">История</button></div>`}`).join(''):`<div class="card empty-sub"><img src="img/icon.webp" alt="">У вас пока нет абонемента</div>`)+
 `<div class="card note" style="margin-bottom:18px">Стоимость абонемента рассчитана на занятия с 1 клиентом. Каждый дополнительный клиент оплачивается отдельно по действующему прайсу SÕL.</div><button class="btn w pri" data-act="go" data-p="subsBuy">Купить абонемент</button>`};
PAGES.subsBuy=(p,back)=>head('Купить абонемент',back)+Object.keys(GRP).map(g=>`<div class="card ${GRP[g].cls} rays subbig"><div class="kick" style="${GRP[g].cls=='light'?'color:var(--ink)':''}">Абонемент</div><h3>${GRP[g].n}</h3><button class="sel" data-act="hours" data-g="${g}">Выбрать ${GRP[g].n} ${ic.right}</button></div>${g=='MAT'?'<div class="card note" style="margin-bottom:16px">Стоимость абонемента рассчитана на занятия с 1 клиентом. Каждый дополнительный клиент оплачивается отдельно по действующему прайсу SÕL.</div>':''}`).join('')+
 `<div class="card pad cond"><h4>Условия использования абонемента</h4><b>Списание времени</b><p>Время аренды списывается в соответствии с длительностью бронирования. Последние 5 минут включены в аренду и предусмотрены для освобождения зала и технической проверки.</p><b>Срок действия — 60 дней</b><p>С момента первого посещения.</p><b>Заморозка — 7 дней</b><p>С продлением срока действия абонемента на период заморозки.</p></div>`;
function hoursSheet(g){sheet(()=>`<div class="sht"><h3>Абонемент ${GRP[g].n}</h3><button class="x" data-act="close">${ic.x}</button></div><p style="margin:-4px 2px 16px;font-size:16px">Выберите количество часов.</p>
 ${g=='MAT'?'<div class="card note" style="margin-bottom:16px">Стоимость абонемента рассчитана на занятия с 1 клиентом. Каждый дополнительный клиент оплачивается отдельно по действующему прайсу SÕL.</div>':''}
 <div class="hrs">${GRP[g].p.map(([h,pr])=>`<button class="card opt ${h==10?'pop':''}" data-act="buysub" data-g="${g}" data-h="${h}" data-p="${pr}"><div><b>${h} ${hw(h)}</b>${h==10?'<small>Самый популярный</small>':''}</div><b style="font-weight:500">${N(pr)} руб.</b></button>`).join('')}</div>`,{float:true})}
function buySub(g,h,pr){close();setTimeout(()=>paySheet({title:'Оплата абонемента',cardCls:GRP[g].cls,kick:GRP[g].n+' · '+h+' '+hw(h),amount:pr,onDone:r=>{
 const s={id:'s'+Date.now(),g,h,left:h*60,until:key(addD(today(),60)),price:pr,st:r.cash?'pending':'active'};S.dep-=r.dep;S.cb-=r.cb;S.subs.unshift(s);save();
 if(stack[stack.length-1].dataset.name=='subsBuy')back();setTimeout(()=>{rerender();toast(r.cash?'Заявка создана — оплатите в студии':'Абонемент '+GRP[g].n+' активирован')},120)}}),340)}

/* ---------- ЧАТ ---------- */
PAGES.chat=(p,back)=>head('Чат со студией',back)+`<div class="quick">${['Где ключ от зала?','Хочу перенести запись','Нужен счёт для ИП'].map(q=>`<button class="chip" data-act="q" data-x="${q}">${q}</button>`).join('')}</div><div class="chat" id="chatbox">${S.chat.map(m=>`<div class="msg ${m.me?'me':'them'}">${esc(m.x)}<small>${new Date(m.t).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</small></div>`).join('')}</div>`;
PAGES.chat.after=el=>{el.scrollTop=el.scrollHeight};
function composer(){const c=document.createElement('form');c.className='composer';c.innerHTML=`<input placeholder="Сообщение администратору" enterkeyhint="send" aria-label="Сообщение"><button aria-label="Отправить">${ic.send}</button>`;app.appendChild(c);
 c.onsubmit=e=>{e.preventDefault();const i=$('input',c);if(i.value.trim()){sendMsg(i.value.trim());i.value=''}}}
const REPLIES=[[/ключ|двер|qr|вход/i,'Ключ не нужен: у каждой двери висит QR, отсканируйте его в приложении — дверь откроется, вход отметится.'],[/перен/i,'Перенести можно самостоятельно: карточка записи → «Изменить». Если до начала меньше часа — напишите, поможем.'],[/сч[её]т|ип|чек/i,'Пришлём счёт на почту из профиля в течение дня.'],[/./,'Спасибо! Администратор ответит в течение 10 минут. (Это демо — ответ автоматический.)']];
function sendMsg(x){S.chat.push({me:1,t:Date.now(),x});save();const box=$('#chatbox');if(!box)return;box.insertAdjacentHTML('beforeend',`<div class="msg me">${esc(x)}<small>сейчас</small></div><div class="msg them" id="typing"><span class="typing"><i></i><i></i><i></i></span></div>`);const pg=box.closest('.page');pg.scrollTo({top:pg.scrollHeight,behavior:'smooth'});vib();
 setTimeout(()=>{const a=REPLIES.find(r=>r[0].test(x))[1];S.chat.push({me:0,t:Date.now(),x:a});save();const t=$('#typing');if(t){t.outerHTML=`<div class="msg them">${esc(a)}<small>сейчас</small></div>`;pg.scrollTo({top:pg.scrollHeight,behavior:'smooth'})}},1300)}

/* ---------- ПРОФИЛЬ ---------- */
PAGES.profile=(p,back)=>head('Профиль',back)+`<div class="card prof"><div class="ava">${esc(S.name[0])}</div><div><b>${esc(S.name)}</b><span>Тренер · Пятницкая, 46</span></div></div>
 <div class="bal"><div class="card"><span>Депозит</span><b>${N(S.dep)} ₽</b></div><div class="card"><span>Кэшбэк</span><b>${N(S.cb)} ₽</b></div></div>
 <div class="card menu">${[['bookings',ic.cal,'Мои бронирования',upcoming().length||''],['subs',ic.card,'Абонементы',S.subs.filter(s=>s.st=='active').length?'есть активный':''],['waitlist',ic.hour,'Лист ожидания',S.wl.length||''],['rooms',ic.door,'Залы и цены','']].map(([pg,i,t,e])=>`<button class="mi" data-act="go" data-p="${pg}">${i}${t}<em>${e}</em><i class="chev">${ic.right}</i></button>`).join('')}
 <button class="mi" data-act="rays">${ic.sun}Лучи SÕL<em>${N(S.rays)}</em><i class="chev">${ic.right}</i></button></div><div class="gap"></div>
 <div class="card menu"><button class="mi" data-act="tgl">${ic.bell}Напоминать за час до начала<span class="tg ${S.notif?'on':''}"></span></button><button class="mi" data-act="name">${ic.user}Имя в демо<em>${esc(S.name)}</em><i class="chev">${ic.right}</i></button><button class="mi" data-act="reset">${ic.reset}Сбросить демо-данные</button></div>
 <p class="demo" style="margin-top:20px">Демо-стенд SÕL · данные хранятся только на этом устройстве</p>`;

/* ---------- плюс ---------- */
function plusSheet(){sheet(()=>`<div class="sht"><h3>Что сделаем?</h3><button class="x" data-act="close">${ic.x}</button></div>
 <div class="tiles"><button class="card burg tile pressable" data-act="tab" data-t="book">${ic.cal}<div><b>Новая запись</b><span>свободное время</span></div></button><button class="card tile pressable" data-act="go" data-p="rooms">${ic.door}<div><b>Залы и цены</b><span>4 зала, прайс</span></div></button>
 <button class="card tile pressable" data-act="go" data-p="subs">${ic.card}<div><b>Абонементы</b><span>купить, остаток</span></div></button><button class="card tile pressable" data-act="go" data-p="waitlist">${ic.hour}<div><b>Лист ожидания</b><span>${S.wl.length?S.wl.length+' заявка':'пусто'}</span></div></button></div>
 <button class="card comm pressable" data-act="comm"><img src="img/mascot2.webp" alt=""><div><b>Сообщество SÕL</b><span>Встречи тренеров, мастер-классы, партнёры — скоро здесь</span></div></button>`,{plus:true})}

/* ---------- QR ---------- */
function qrSheet(){const b=upcoming().find(x=>sameDay(x)&&(at(x)-Date.now())/6e4<90);let done=false;
 sheet(()=>`<div class="sht"><h3>Вход по QR</h3><button class="x" data-act="close">${ic.x}</button></div><p class="sub2">${done?'Готово':'Наведите камеру на код у двери зала'}</p><div class="scan ${done?'done':''}"><div class="fr"></div><div class="ln"></div></div>
 ${done?`<div class="card kv"><div><span>Зал</span><b>${b?ROOMS[b.room].n:'MAT 1'}</b></div><div><span>Вход отмечен</span><b>${hm(nowMin())}</b></div></div><div class="gap"></div><button class="btn w pri" data-act="close">Хорошей тренировки</button>`
 :`<ul class="bul" style="margin-top:0"><li>Отметка о входе ставится сама — без звонка администратору.</li><li>Зал откроется за 5 минут до начала аренды.</li><li>Студия видит реальную загрузку залов — по ней планируем расписание.</li></ul><p class="demo">В демо камера не включается — скан сработает сам через пару секунд</p>`}`,
 {after:el=>{if(!done)setTimeout(()=>{if(!el.isConnected)return;done=true;if(b){b.checkin=1;b.hist.push({t:Date.now(),x:'Вход по QR'});save()}vib(30);el._r();rerender()},2200)}})}

/* ---------- истории ---------- */
let svI=0,svT;
function openStory(i){svI=i;$('#sv').classList.add('on');$('#svBars').innerHTML=STORIES.map(()=>'<i><b></b></i>').join('');history.pushState({sv:1},'');showStory()}
function showStory(){const s=STORIES[svI];if(!S.seen.includes(svI)){S.seen.push(svI);save()}$('#svPh').style.backgroundImage=`url(img/${s.img}.webp)`;$('#svK').textContent=s.k;$('#svH').textContent=s.h;$('#svP').textContent=s.p;
 [...$('#svBars').children].forEach((x,k)=>{const b=x.firstChild;b.getAnimations().forEach(a=>a.cancel());b.style.width=k<svI?'100%':'0'});
 const bar=$('#svBars').children[svI].firstChild;const a=bar.animate([{width:'0%'},{width:'100%'}],{duration:5200,fill:'forwards'});a.onfinish=nextStory;svT=a}
function nextStory(){if(svI<STORIES.length-1){svI++;showStory()}else closeStory(false)}
function closeStory(fromPop=true){svT&&svT.cancel();$('#sv').classList.remove('on');if(fromPop===false){ignorePop++;history.back()}$$('.st').forEach(e=>e.classList.toggle('seen',S.seen.includes(+e.dataset.i)))}
$('#sv').addEventListener('click',e=>{if(e.target.closest('.cl'))return closeStory(false);const x=e.clientX-$('#sv').getBoundingClientRect().left;if(x<$('#sv').offsetWidth/3){if(svI>0){svI--;showStory()}}else nextStory()});
(()=>{let y0=null;$('#sv').addEventListener('pointerdown',e=>{y0=e.clientY;svT&&svT.pause()});$('#sv').addEventListener('pointerup',e=>{svT&&svT.playState=='paused'&&svT.play();if(y0!=null&&e.clientY-y0>90)closeStory(false);y0=null})})();

/* ---------- действия ---------- */
const A={
 back:()=>back(),close:()=>close(),go:d=>{if(sheets.length)closeAll();go(d.p,{r:d.r})},tab:d=>{closeAll();switchTab(d.t)},
 story:d=>openStory(+d.i),
 mascot:(d,el)=>{el.classList.remove('hop');void el.offsetWidth;el.classList.add('hop');vib(12);const b=$('#bubble');b.classList.add('swap');setTimeout(()=>{tipI++;const t=TIPS(upcoming()[0]);b.textContent=t[tipI%t.length];b.classList.remove('swap')},220)},
 bk:d=>bkSheet(d.id),pay:d=>payBooking(d.id),cancel:d=>{close(false,true);cancelSheet(d.id)},clients:d=>clientsSheet(d.id),
 docancel:d=>{const b=S.bk.find(x=>x.id==d.id),pen=+d.pen;b.st='cancel';if(b.via=='sub'){const s=S.subs.find(s=>s.g==ROOMS[b.room].grp&&s.st=='active');s&&(s.left+=b.dur)}
  const ref=Math.max(0,b.paid-pen);S.dep+=ref;b.paid=pen;b.hist.push({t:Date.now(),x:'Отменено'+(pen?', удержано '+R(pen):'')});save();closeAll();rerender();toast('Запись отменена'+(ref?' · '+R(ref)+' на депозите':''))},
 saveclients:(d,el)=>{const b=S.bk.find(x=>x.id==d.id);b.clients=$$('[data-cli]',el.closest('.sheet')).map(i=>i.value.trim()).filter(Boolean);b.hist.push({t:Date.now(),x:'Указаны клиенты'});save();close();sheets.length&&sheets[sheets.length-1]._r();toast('Список клиентов сохранён')},
 move:d=>{const b=S.bk.find(x=>x.id==d.id);closeAll();const di=Math.max(0,Math.round((dk(b.d)-today())/864e5));go('book',{room:b.room,dur:b.dur,cl:b.cl,day:di,edit:b.id})},
 editoff:()=>{BK.edit=null;rerender()},
 write:d=>{const b=S.bk.find(x=>x.id==d.id);closeAll();switchTab('chat');setTimeout(()=>{const i=$('.composer input');i&&(i.value=`По записи ${ROOMS[b.room].n}, ${dLong(b.d)} ${hm(b.s)}: `,i.focus())},350)},
 hday:d=>{homeDay=+d.i;$$('.days .day').forEach((x,i)=>x.classList.toggle('on',i==homeDay));const fb=$('#freeBox');fb.innerHTML=freeBox();fb.firstElementChild.classList.add('fade-in');vib()},
 quick:d=>{const opts=RK.filter(c=>isFree(c,d.k,+d.m,60));if(opts.length==1)return confirmSheet(opts[0],d.k,+d.m,60,1);
  sheet(()=>`<div class="sht"><h3>${hm(+d.m)} · какой зал?</h3><button class="x" data-act="close">${ic.x}</button></div><p class="sub2">${dayW(d.k)}, ${dLong(d.k)}</p>${opts.map(c=>`<button class="card bkcard pressable" data-act="qroom" data-r="${c}" data-k="${d.k}" data-m="${d.m}" style="width:100%;text-align:left;align-items:center"><div class="m"><h4>${ROOMS[c].n}</h4><p style="font-size:14px">${capt(c)}<br>от ${R(price(c,60,1))} за час</p></div><img src="img/${ROOMS[c].img}.webp" alt="" style="width:84px;height:84px"></button>`).join('')}`,{float:true})},
 qroom:d=>{close();setTimeout(()=>confirmSheet(d.r,d.k,+d.m,60,1),260)},
 broom:d=>{BK.room=d.r;rerender();vib()},bday:d=>{BK.day=+d.i;rerender();vib()},bdur:d=>{BK.dur=+d.d;rerender();vib()},bcl:d=>{BK.cl+= +d.v;rerender();vib()},
 pick:d=>confirmSheet(BK.room,key(addD(today(),BK.day)),+d.m,BK.dur,BK.cl,BK.edit),
 wladd:d=>{S.wl.push({id:'w'+Date.now(),room:BK.room,d:d.k,s:hours(dk(d.k))[0]+8*60,dur:BK.dur});save();toast('Добавили в лист ожидания — сообщим, когда освободится');rerender()},
 wldel:d=>{S.wl=S.wl.filter(w=>w.id!=d.id);save();rerender();vib()},
 wlbook:d=>{const w=S.wl.find(x=>x.id==d.id);confirmSheet(w.room,w.d,w.s,w.dur,1);S.wl=S.wl.filter(x=>x.id!=d.id);save()},
 btab:(d,el)=>{const pg=stack[stack.length-1];pg._p.t=d.t;const seg=el.closest('.seg');$$('button',seg).forEach(b=>b.classList.toggle('on',b==el));segInd(seg);vib();
  setTimeout(()=>{const y=pg.scrollTop;pg.innerHTML=PAGES.bookings(pg._p,stack.length>1);after(pg);pg.scrollTop=y},180)},
 cell:(d)=>{const pg=stack[stack.length-1];pg._p.dur=+d.d;pg._p.cl=+d.n;vib();rerender()},
 roombook:()=>{const p=stack[stack.length-1]._p;go('book',{room:p.r,dur:p.dur,cl:p.cl})},
 hours:d=>hoursSheet(d.g),buysub:d=>buySub(d.g,+d.h,+d.p),
 subcancel:d=>{S.subs=S.subs.filter(s=>s.id!=d.id);save();rerender();toast('Заявка отменена')},
 subhist:d=>{const s=S.subs.find(x=>x.id==d.id);const used=S.bk.filter(b=>b.via=='sub'&&ROOMS[b.room].grp==s.g&&b.st=='ok');sheet(()=>`<div class="sht"><h3>История</h3><button class="x" data-act="close">${ic.x}</button></div><p class="sub2">Абонемент ${GRP[s.g].n} · ${s.h} ${hw(s.h)}</p><div class="card kv">${used.map(b=>`<div><span>${dLong(b.d)} · ${ROOMS[b.room].n}</span><b>−${durT(b.dur)}</b></div>`).join('')}<div><span>Куплен</span><b>${s.h} ${hw(s.h)}</b></div></div>`,{float:true})},
 subroom:d=>{const rs=GRP[d.g].rooms;if(rs.length==1)return go('book',{room:rs[0]});sheet(()=>`<div class="sht"><h3>Какой зал?</h3><button class="x" data-act="close">${ic.x}</button></div>${rs.map(c=>`<button class="card bkcard pressable" data-act="subgo" data-r="${c}" style="width:100%;text-align:left;align-items:center"><div class="m"><h4>${ROOMS[c].n}</h4><p style="font-size:14px">${capt(c)}</p></div><img src="img/${ROOMS[c].img}.webp" alt="" style="width:84px;height:84px"></button>`).join('')}`,{float:true})},
 subgo:d=>{closeAll();go('book',{room:d.r})},
 q:d=>sendMsg(d.x),
 notifs:()=>{sheet(()=>`<div class="sht"><h3>Уведомления</h3><button class="x" data-act="close">${ic.x}</button></div><div class="card kv">${S.notifs.map(n=>`<div style="display:block"><b style="display:flex;gap:8px;align-items:center">${n.new?'<i style="width:8px;height:8px;border-radius:50%;background:var(--acc)"></i>':''}${n.t}</b><span style="display:block;margin-top:2px">${n.x}</span></div>`).join('')}</div>`,{float:true});S.notifs.forEach(n=>n.new=0);save();setTimeout(rerender,400)},
 qr:()=>{closeAll();qrSheet()},
 studio:()=>sheet(()=>`<div class="sht"><h3>Студия</h3><button class="x" data-act="close">${ic.x}</button></div><button class="card opt on"><span class="cb">${ic.check}</span><div><b>Пятницкая, 46</b><span>Будни 10:00–22:00 · выходные 9:00–21:00</span></div></button><p class="demo" style="text-align:left;margin:6px 4px">Новые студии появятся здесь — переключение в одно касание.</p>`,{float:true}),
 comm:()=>toast('Сообщество SÕL — следующий этап'),
 rays:()=>sheet(()=>`<div class="sht"><h3>Лучи SÕL</h3><button class="x" data-act="close">${ic.x}</button></div><div style="display:flex;gap:16px;align-items:center"><img src="img/mascot.webp" alt="" style="width:110px"><p style="margin:0;line-height:1.6">SÕLUMI превращает энергию движения в Лучи SÕL. У вас <b>${N(S.rays)}</b>.<br><span style="color:var(--ink2)">Каталог подарков — в следующей версии.</span></p></div>`,{float:true}),
 tgl:()=>{S.notif=!S.notif;save();rerender();vib()},
 name:()=>{sheet(()=>`<div class="sht"><h3>Имя в демо</h3><button class="x" data-act="close">${ic.x}</button></div><input class="inp" id="nm" value="${esc(S.name)}" maxlength="20" autocomplete="off"><button class="btn w pri" data-act="savename">Сохранить</button>`,{float:true})},
 savename:()=>{const v=$('#nm').value.trim();if(v){S.name=v;save()}close();rerender()},
 reset:()=>{if(confirm('Вернуть демо-данные к началу?')){localStorage.removeItem(SK);load();closeAll();switchTab('home');toast('Демо-данные сброшены')}},
};
app.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t)return;e.preventDefault();const f=A[t.dataset.act];f&&f(t.dataset,t)});
nav.addEventListener('click',e=>{const a=e.target.closest('a');if(a){e.preventDefault();e.stopPropagation();closeAll();switchTab(a.dataset.tab)}});
$('.nav .plus').addEventListener('click',e=>{e.stopPropagation();if(sheets.length)return closeAll();plusSheet()});

/* старт */
history.replaceState({d:1},'');
(function start(){const el=mk('home');stack=[el];view.appendChild(el);el.innerHTML=PAGES.home({},false);after(el);setNav();
 el.querySelectorAll('.hello,.next,.subc,.sec,.stories').forEach((x,i)=>x.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:600,delay:80+i*70,easing:EASE,fill:'backwards'}))})();
window.addEventListener('resize',()=>{setNav();$$('.seg').forEach(segInd)});

