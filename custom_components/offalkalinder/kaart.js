/* Ôffalkalinder 2.1 – standalone Home Assistant dashboard card. */
const DAY = 86400000;
const iso = ms => new Date(ms).toISOString().slice(0, 10);
const stamp = date => Date.parse(date + "T00:00:00Z");
const shift = (date, n) => iso(stamp(date) + n * DAY);
const days = (a,b) => Math.round((stamp(b)-stamp(a))/DAY);
const format = (day, opts) => new Date(stamp(day)).toLocaleDateString("nl-NL",{timeZone:"UTC", ...opts});
const full = d => format(d,{weekday:"long", day:"numeric", month:"long", year:"numeric"});
const monthName = d => format(d,{month:"long",year:"numeric"});
const cap = t => t[0].toUpperCase()+t.slice(1);
const countdown = n => n===0 ? "Vandaag" : n===1 ? "Morgen" : "Over "+n+" dagen";
const firstOf = day => day.slice(0,7)+"-01";
const monthStep = (d,n) => iso(Date.UTC(+d.slice(0,4), +d.slice(5,7)-1+n, 1));
const escape = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const streams = {
 paper: ["Oud papier","#1965c7","#e1efff","#1158ac","#5da9ff","#11488e","Papier"],
 green: ["Groene container","#188452","#dff6e9","#09683d","#50ba7d","#105a40","GFT"],
 grey: ["Grijze container","#52647a","#e9edf3","#394d65","#91a3ba","#28374b","Restafval"],
 tree: ["Kerstbomen","#c46d11","#fff0d6","#915209","#ffb33f","#89521d","Kerstbomen"],
 other: ["Overig","#8b49ac","#f6e8ff","#71318f","#bb82da","#522674","Overig"]
};
function kind(title) {
 if (/papier|karton/i.test(title)) return 'paper';
 if (/groene container|biobak|\bgft\b/i.test(title)) return 'green';
 if (/grijze container|sortibak|restafval/i.test(title)) return 'grey';
 if (/kerstbo/i.test(title)) return 'tree';
 return 'other';
}
function normalize(events) {
 const map = new Map();
 for (const e of events) {
   const date = String(e.start).slice(0,10), title=String(e.summary || '').trim();
   if (!title || !/^\d{4}-\d\d-\d\d$/.test(date) || !Number.isFinite(stamp(date))) continue;
   const key=kind(title), name=key==='other'?title:streams[key][0];
   map.set(date+"|"+name,{date,key,name});
 }
 return [...map.values()].sort((a,b)=>a.date.localeCompare(b.date) || a.name.localeCompare(b.name,"nl"));
}
const tone = key => `--accent:${streams[key][1]};--tint:${streams[key][2]};--ink:${streams[key][3]}`;
function bin(key, id) {
 const [,mid,,,light,deep] = streams[key];
 if (key==="tree") return `<svg aria-hidden="true" viewBox="0 0 110 132">
 <ellipse cx="55" cy="122" rx="38" ry="6" fill="#204332" opacity=".14"/>
 <rect x="49" y="95" width="13" height="27" rx="2" fill="#935b32"/>
 <path d="M55 8 25 54h14L14 86h15L5 109q50 11 100 0L82 86h14L71 54h14Z" fill="#128461"/>
 <path d="M55 8v105q31 1 50-4L82 86h14L71 54h14L55 8" fill="#0c644e"/>
 <path fill="#ed921b" d="m55 0 5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1Z"/>
 <g fill="#ffc056"><circle cx="45" cy="49" r="5"/><circle cx="66" cy="68" r="5"/><circle cx="41" cy="86" r="5"/><circle cx="76" cy="99" r="5"/></g></svg>`;
 const symbol={
 paper:'<path d="M33 53h29v34H33z" opacity=".68"/><path d="M39 47h21l9 9v26H39z"/><path d="M60 47v10h9M46 64h16M46 71h12"/>',
 green:'<path d="M38 78C28 52 62 57 68 45q5 38-25 34M34 87l22-22"/>',
 grey:'<path d="M36 56h30M45 55v-5h12v5M40 56l2 25h18l2-25M48 62v12m7-12v12"/>',
 other:'<path d="M34 57h34v23H34zM40 57v-6h22v6"/>'
 }[key];
 return `<svg viewBox="0 0 110 132" aria-hidden="true">
 <defs><linearGradient id="${id}" x2="1" y2=".3"><stop stop-color="${light}"/><stop offset=".46" stop-color="${mid}"/><stop offset="1" stop-color="${deep}"/></linearGradient></defs>
 <ellipse cx="55" cy="122" rx="48" ry="7" fill="#153753" opacity=".16"/>
 <path d="M19 19V9q0-5 5-5h58q6 0 6 6v11" fill="none" stroke="${deep}" stroke-width="6"/>
 <path d="M22 30h68v82H22z" fill="#192d3c"/><circle cx="28" cy="113" r="11" fill="#202c39"/>
 <path d="m12 26 86-5-8 87-17 11-50-3Z" fill="${deep}"/>
 <path d="m12 25 69 3-8 91-50-3Z" fill="url(#${id})"/>
 <path d="m18 29 60 2-7 82-47-2Z" fill="${mid}" opacity=".72"/>
 <path d="m20 34 6 74" stroke="#fff" opacity=".31" stroke-width="2.5" stroke-linecap="round"/>
 <path d="M88 33l-6 69" stroke="${mid}" stroke-width="4" stroke-linecap="round"/>
 <circle cx="86" cy="114" r="12" fill="#172533"/><ellipse cx="89" cy="114" rx="9" ry="11" fill="#364b60"/><ellipse cx="90" cy="114" rx="4" ry="5" fill="#a5bbcc"/>
 <path d="m8 17 20-7h57l18 9-21 7-74-2Z" fill="${light}"/>
 <path d="m7 18 76 3 20-4v9l-21 5-75-3Z" fill="${deep}"/>
 <path d="m7 19 75 3v6L7 25z" fill="${mid}"/>
 <path d="M33 15h34" stroke="${mid}" stroke-width="3" stroke-linecap="round"/>
 <g transform="translate(-1 0) skewX(-4)" fill="none" stroke="white" stroke-width="3.7" stroke-linejoin="round" stroke-linecap="round">${symbol}</g></svg>`;
}
function landscape(){
 return `<svg class="land" aria-hidden="true" viewBox="0 0 480 188" preserveAspectRatio="xMaxYMax slice">
 <circle cx="403" cy="62" r="40" fill="#fdf1c7"/>
 <g fill="#fff" opacity=".84"><path d="M238 65a12 12 0 0 1 12-11 20 20 0 0 1 38 3q14-3 15 8Z"/><path d="M361 48q1-12 16-11 14-27 31-4 18-3 22 15Z"/></g>
 <path d="M100 188Q312 107 480 124V188" fill="#a5d6be"/>
 <path d="M140 188Q330 116 480 141V188" fill="#71b792"/>
 <g transform="translate(294 93)"><path d="M-5 3h10l4 38H-10Z" fill="#fff8e6"/><path d="M0-10 10 2h-20Z" fill="#3c6873"/><g stroke="#517b85" stroke-width="2" transform="rotate(32)"><path d="M-29 0h58M0-29v58"/><path stroke-width="4.5" d="M-28 2h21M28-2H7M-2-28v21M2 28V7"/></g><circle r="3" fill="#264e54"/><path d="M-2 40v-8h4v8" fill="#507078"/></g>
 <g fill="#388366"><ellipse cx="452" cy="120" rx="15" ry="36"/><ellipse cx="475" cy="130" rx="13" ry="26"/><ellipse cx="264" cy="131" rx="8" ry="20"/></g>
 <path d="M235 163Q395 111 500 161V188H215Z" fill="#42977b"/>
 <path d="M0 171Q219 144 480 161V188H0Z" fill="#b9d6d7"/>
 <path d="M0 173Q239 147 480 164" fill="none" stroke="white" opacity=".64" stroke-width="3"/>
 <path d="M253 32q5-2 9 4 3-6 9-6M291 22q4-1 7 3 3-5 7-4" fill="none" stroke="#5a93a9" stroke-width="1.8" stroke-linecap="round"/></svg>`;
}
const style = `
:host{display:block;container-type:inline-size;color:var(--primary-text-color);font-family:var(--ha-font-family-body,Roboto,sans-serif);--soft:var(--secondary-text-color);--edge:var(--divider-color,#dce3e8);--panel:var(--ha-card-background,var(--card-background-color,#fff));font-size:15px;line-height:1.35}
*{box-sizing:border-box}button{font:inherit;color:inherit;background:none;border:none;cursor:pointer;padding:0}button:focus-visible{outline:2px solid var(--primary-color,#037fba);outline-offset:1px}
.wrap{max-width:1130px;margin:auto;padding:6px 0 12px}
header,.status,.title,.row,.month,.nav,.legend,.legend span,.detail,.dots,.tile,.bubble{display:flex;align-items:center}
header,.month{justify-content:space-between;gap:8px}header{margin-bottom:18px}
h1,h2,p{margin:0}h1{font-size:26px;letter-spacing:-.7px;line-height:1.2;font-weight:650}h2{font-size:19px;letter-spacing:-.35px;font-weight:600}
.status{color:var(--soft);font-size:13px;gap:7px}.status i{width:8px;height:8px;border-radius:100%;background:#20a576}.status.warn i{background:#e2a020}
.layout,.left{display:grid;gap:16px;min-width:0}.layout{grid-template-columns:1fr}.left{grid-template-rows:auto 1fr}
section,.hero{border-radius:18px;background:var(--panel);border:1px solid var(--edge);overflow:hidden;box-shadow:0 2px 6px #112c4710}
.hero{background:linear-gradient(120deg,var(--tint),#c2e7fa);position:relative;isolation:isolate;display:flex;min-height:188px;align-items:center;border-color:#153e6520;color:#113354}
.hero .land{position:absolute;height:100%;width:100%;right:0;bottom:0;z-index:-3}
.hero:after{content:"";position:absolute;inset:0;z-index:-2;background:linear-gradient(90deg,var(--tint) 5%,color-mix(in srgb,var(--tint) 88%,transparent) 34%,transparent 69%)}
.art{position:absolute;right:5%;width:29%;height:84%;bottom:3%;z-index:-1;display:grid;align-items:end;justify-items:center}.art svg{width:100%;max-height:100%;height:100%;filter:drop-shadow(2px 5px 3px #162b4626)}
.copy{padding:21px 0 21px 24px;width:66%;overflow-wrap:anywhere}
.kicker{font-size:11px;font-weight:700;letter-spacing:1.4px;color:var(--ink);text-transform:uppercase}
.when{font-size:42px;font-weight:700;line-height:1.13;letter-spacing:-1.6px;margin:6px 0 8px;color:var(--ink)}
.what{font-size:21px;font-weight:650;letter-spacing:-.5px}
.date{font-size:14px;color:#294a60;margin-top:3px}
.list{padding:18px 22px 6px;display:flex;flex-direction:column}.title{margin-bottom:7px}
.row{width:100%;text-align:left;gap:12px;padding:10px 0;flex:1;min-height:66px}
.row+.row{border-top:1px solid var(--edge)}
.row:hover b,.row:focus-visible b{color:var(--primary-color)}
.tile{width:43px;min-width:43px;height:45px;justify-content:center}.tile svg{width:37px;height:44px}
.desc{flex:1;overflow-wrap:anywhere}.desc b{display:block;font-weight:600;font-size:16px}.desc small{color:var(--soft);font-size:13px;display:block;margin-top:3px}
.pill{margin-left:auto;background:var(--tint);color:var(--ink);border-radius:20px;font-size:12px;padding:6px 11px;font-weight:600;white-space:nowrap}
.cal{display:flex;flex-direction:column;padding:17px 20px 20px;gap:15px;min-width:0}
.nav{gap:4px}.nav button{display:grid;place-items:center;min-height:34px;min-width:34px;border-radius:10px}.nav button:hover,.days button:hover{background:color-mix(in srgb,var(--primary-text-color) 7%,transparent)}
.nav .today{font-size:13px;font-weight:500;padding:0 11px;border:1px solid var(--edge);border-radius:10px}
.nav svg{width:19px;height:19px}
.grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;text-align:center}
.wd{font-weight:550;color:var(--soft);font-size:13px}
.days{flex:1;grid-auto-rows:minmax(43px,1fr);margin-top:-6px}
.days button{display:flex;flex-direction:column;justify-content:center;align-items:center;position:relative;gap:4px;border-radius:12px;line-height:18px;font-size:15px;font-variant-numeric:tabular-nums;padding-top:5px}
.days .outside{color:var(--soft);opacity:.56}.days .has{color:var(--ink);background:var(--tint);font-weight:650;opacity:1}.days .has:hover{background:color-mix(in srgb,var(--accent) 15%,var(--tint))}
.days .now{box-shadow:inset 0 0 0 1.5px var(--primary-color,#009edf);font-weight:700;opacity:1;color:var(--primary-text-color)}
.days .chosen{background:var(--accent,#286ec3)!important;opacity:1;color:white}
.dots{height:6px;gap:3px;justify-content:center}.dots i,.legend i{border-radius:100%;background:var(--accent);height:6px;width:6px}.chosen .dots i{background:white}
.days .now.has:not(.chosen){color:var(--ink)}
.days .chosen.has{background:var(--ink)!important}
:host([dark]) .legend i{background:color-mix(in srgb,var(--accent) 64%,white)}
:host([dark]) .pill,:host([dark]) .days .has:not(.chosen),:host([dark]) .bubble{background:color-mix(in srgb,var(--accent) 30%,#222);color:var(--tint)}
:host([dark]) .days .has:not(.chosen) i{background:color-mix(in srgb,var(--accent) 55%,white)}
@container(max-width:350px){.status{max-width:107px;text-align:right}.status i{flex-shrink:0}.hero .date{max-width:168px}}
.legend{gap:8px 15px;justify-content:center;flex-wrap:wrap;font-size:12px;color:var(--soft);padding:3px 0 2px}.legend span{gap:6px}.legend i{width:9px;height:9px}
.detail{min-height:68px;border-top:1px solid var(--edge);padding-top:15px;gap:12px}.detail .bubble{border-radius:12px;width:47px;height:49px;justify-content:center;background:var(--tint);flex-shrink:0}.bubble svg{height:36px;width:32px}.empty,.warning{font-size:14px;padding:12px 0;color:var(--soft)}.warning{color:#8e4803;background:#fff0d6;padding:12px 16px;border-radius:12px;margin:0 0 12px}
@container(min-width:850px){.layout{grid-template-columns:1fr 1.08fr}.wrap{padding:24px 24px 20px}.cal{padding:20px 22px 22px}.days{grid-auto-rows:minmax(45px,1fr)}}
@container(max-width:849px){.wrap{max-width:585px;padding:10px 8px}h1{font-size:22px}.cal{gap:12px}}
@container(max-width:470px){header{margin-bottom:13px}.layout,.left{gap:12px}.status{font-size:12px}h1{font-size:20px}.hero{min-height:162px}.hero .land{width:90%}.hero:after{background:linear-gradient(90deg,var(--tint) 18%,color-mix(in srgb,var(--tint) 84%,transparent) 42%,transparent 80%)}.art{height:75%;width:28%;bottom:5%;right:4%}.kicker{font-size:10px;letter-spacing:1px}.copy{padding:18px 0 18px 16px;width:68%}.when{font-size:clamp(25px,8.5cqw,38px)}.what{font-size:18px}.date,.desc small{font-size:12px}.list{padding:16px 13px 4px}.cal{padding:14px 12px}.desc b{font-size:14px}.row{gap:7px}.pill{font-size:11px;padding:5px 8px}.tile{min-width:35px;width:35px}h2{font-size:17px}.grid{gap:3px}.days{grid-auto-rows:minmax(39px,1fr)}.days button{font-size:14px;border-radius:9px}.legend{gap:7px 10px;font-size:11px}.nav{gap:1px}.nav .today{padding:0 7px}.status .at{display:none}}
@container(max-width:345px){header,.month{flex-wrap:wrap}.row{flex-wrap:wrap}.pill{font-size:10px;padding:4px}.desc small{font-size:11px}.art{width:24%}.hero .copy{width:74%}.kicker{letter-spacing:.5px}.list{padding:12px 8px}.desc b{font-size:13px}.tile{width:29px;min-width:29px}.tile svg{width:29px}.cal{padding:12px 8px}}
`;
class OffalCard extends HTMLElement {
 constructor(){
  super();this.attachShadow({mode:'open'}); this.seq=0;
  this.shadowRoot.addEventListener('click',e=>{
   const el=e.target.closest('button');
   if (!el) return;
   const {action,day}=el.dataset;
   if(day){this.selected=day;this.month=firstOf(day)}
   else if(action==='today'){this.selected=this.today;this.month=firstOf(this.today)}
   else {this.month=monthStep(this.month,action==='next'?1:-1);this.selected=null}
   this.render();
   if(el.classList.contains('row') && this.getBoundingClientRect().width<850) this.shadowRoot.querySelector('.cal')?.scrollIntoView({block:'nearest'});
   const target=day?(el.classList.contains('row')?'.row':'.days ')+'[data-day="'+day+'"]':'[data-action="'+action+'"]';
   if(e.detail===0) this.shadowRoot.querySelector(target)?.focus({preventScroll:true});
  });
 }
 static getStubConfig(){return {entity:'calendar.afval_kalender',status:'sensor.afval_status',update:'sensor.afval_laatste_update'}}
 setConfig(c){
  if (!/^calendar\.[a-z0-9_]+$/.test(c.entity||'')) throw Error('Vul de entiteits-ID van de afvalagenda in.');
  this.cfg=c;this.month=null;this.items=null;this.selected=null;this.key=null;this.seq++;this.err=false;
  this.refresh();
 }
 getCardSize(){return 11}
 getGridOptions(){return {columns:12,rows:"auto",min_columns:6}}
 set hass(h){this.h=h;this.toggleAttribute('dark',Boolean(h.themes?.darkMode));this.refresh()}
 connectedCallback(){this.refresh();this.timer=setInterval(()=>this.refresh(),60000)}
 disconnectedCallback(){clearInterval(this.timer);this.seq++;this.key=null}
 async refresh(){
   if(!this.isConnected || !this.h || !this.cfg)return;
   const {entity,status,update}=this.cfg, h=this.h;
   const tz=h.config.time_zone || 'Europe/Amsterdam';
   const day=new Intl.DateTimeFormat('sv-SE',{timeZone:tz}).format(new Date());
   const cal=h.states[entity], st=h.states[status], up=h.states[update];
   const key=[entity,cal?.last_updated,st?.last_updated,up?.state,day,Math.floor(Date.now()/900000)].join('|');
   if(key===this.key)return;
   this.key=key;
   const seq=++this.seq;
   if (!this.month || (this.today && day!==this.today)) {this.month=firstOf(day);this.selected=null}
   this.today=day;
   this.code=st?.state;
   this.time=up && Number.isFinite(Date.parse(up.state)) ? new Date(up.state).toLocaleTimeString('nl-NL',{timeZone:tz,hour:'2-digit',minute:'2-digit'}):'';
   if(!cal || cal.state==='unavailable'){
     this.err=true;this.render();return;
   }
   if(!this.items)this.render();
   try{
    const reply=await h.callWS({type:"call_service",domain:"calendar",service:"get_events",
       target:{entity_id:entity},service_data:{start_date_time:shift(day,-45)+'T00:00:00',end_date_time:shift(day,400)+'T00:00:00'},return_response:true});
    if(seq!==this.seq)return;
    const rows=reply?.response?.[entity]?.events;
    if(!Array.isArray(rows))throw Error('Geen agendagegevens');
    this.items=normalize(rows);this.err=false;
   }catch{
    if(seq!==this.seq)return;
    this.err=true;
   }
   this.render();
 }
 calendar(){
  const month=this.month, start=shift(month,-((new Date(stamp(month)).getUTCDay()+6)%7));
  const size=Math.max(35,Math.ceil(days(start,monthStep(month,1))/7)*7);
  const eventDays=new Map();
  for(const item of this.items||[]){
   if(!eventDays.has(item.date))eventDays.set(item.date,[]);
   eventDays.get(item.date).push(item);
  }
  const picked=this.selected || (this.items||[]).find(e=>e.date>=this.today && firstOf(e.date)===month)?.date;
  let cells='';
  for(let i=0;i<size;i++){
    const d=shift(start,i), rows=eventDays.get(d)||[], active=d===picked;
    const label=full(d)+(rows.length?', '+rows.map(t=>t.name).join(', '):'');
    cells+=`<button data-day="${d}" style="${rows.length?tone(rows[0].key):''}" aria-label="${escape(label)}" aria-pressed="${active}" title="${escape(label)}" class="${firstOf(d)!==month?'outside':''} ${rows.length?'has':''} ${this.today===d?'now':''} ${active?'chosen':''}">${Number(d.slice(8))}<span class="dots">${rows.map(e=>`<i style="${tone(e.key)}"></i>`).join('')}</span></button>`;
  }
  const chosen=eventDays.get(picked)||[];
  const labels=[...new Set(['paper','green','grey','tree',...(this.items||[]).map(t=>t.key)])];
  return `<section class="cal" aria-label="Maandkalender">
  <div class="month"><h2 aria-live="polite">${cap(monthName(month))}</h2><div class="nav">
  <button class="today" data-action="today">Vandaag</button>
  <button data-action="prev" aria-label="Vorige maand"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>
  <button data-action="next" aria-label="Volgende maand"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2"/></svg></button></div></div>
  <div class="grid wd">${['ma','di','wo','do','vr','za','zo'].map(d=>'<span>'+d+'</span>').join('')}</div>
  <div class="grid days">${cells}</div>
  <div class="legend">${labels.map(k=>`<span style="${tone(k)}"><i></i>${streams[k][6]}</span>`).join('')}</div>
  <div class="detail" aria-live="polite">${chosen.length?`<div class="bubble" style="${tone(chosen[0].key)}">${bin(chosen[0].key,'picked')}</div>`:''}
  <div class="desc"><b>${picked?cap(full(picked)):'Geen ophaaldagen bekend'}</b><small>${chosen.length?escape(chosen.map(t=>t.name).join(' · ')):picked?'Geen inzameling in de kalender voor deze dag.':'Voor deze maand zijn geen nieuwe datums beschikbaar.'}</small></div></div></section>`;
 }
 render(){
  const upcoming=(this.items||[]).filter(t=>t.date>=this.today);
  const first=upcoming[0], same=first?upcoming.filter(t=>t.date===first.date):[];
  const rows=upcoming.filter((entry,i)=>upcoming.findIndex(t=>t.name===entry.name)===i);
  const warning=this.err?'Kalender niet bereikbaar. Controleer de entiteits-ID en de verbinding.':
    this.code==='unavailable'?'Synchronisatiestatus niet beschikbaar. Controleer de verbinding.':
    this.code==='cache'?'De live kalender is niet bereikbaar. Dit is de laatst bewaarde planning.':
    this.code==='expired'?'De bewaarde planning is verlopen. Controleer de verbinding.':'';
  const info=warning?'Controle nodig':!this.items?'Laden…':!first?'Geen datums':this.time?'Bijgewerkt om '+this.time:'Kalender geladen';
  const hero=first?`<section class="hero" style="${tone(first.key)}">${landscape()}
  <div class="art">${bin(first.key,'main')}</div>
  <div class="copy"><div class="kicker">Volgende inzameling</div>
  <div class="when">${countdown(days(this.today,first.date))}</div>
  <div class="what">${escape(same.map(t=>t.name).join(' + '))}</div>
  <div class="date">${cap(full(first.date))}</div></div></section>`:'';
  const list=rows.map(({name,key,date},i)=>`<button class="row" data-day="${date}" style="${tone(key)}">
  <span class="tile">${bin(key,'row'+i)}</span>
  <span class="desc"><b>${escape(name)}</b><small>${cap(full(date))}</small></span>
  <span class="pill">${countdown(days(this.today,date))}</span></button>`).join('');
  this.shadowRoot.innerHTML=`<style>${style}</style><div class="wrap"><header><h1>Ôffalkalinder</h1>
   <div class="status ${warning||!first?'warn':''}"><i></i>${info}</div></header>
   ${warning?`<div class="warning" role="status">${warning}</div>`:''}
   ${!this.items?this.err?'':'<p class="empty">Agenda ophalen…</p>':`<div class="layout"><div class="left">${hero}
   <section class="list"><div class="title"><h2>Per afvalsoort</h2></div>${list||'<p class="empty">Er zijn geen komende ophaaldagen bekend.</p>'}</section>
   </div>${this.calendar()}</div>`}</div>`;
 }
}
if(!customElements.get("offalkalinder-kaart")){
 customElements.define("offalkalinder-kaart", OffalCard);
 window.customCards=window.customCards||[];
 window.customCards.push({type:"offalkalinder-kaart",name:"Ôffalkalinder",description:"Eerstvolgende inzameling en afvalkalender in het Nederlands."});
}
