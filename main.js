(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function el(t,cls,txt){var e=document.createElement(t);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
var P=[],S={},basket=[],cat='all',cur=null;
try{basket=JSON.parse(store('cng_basket')||'[]');if(!Array.isArray(basket))basket=[]}catch(e){basket=[]}

// theme
var th=store('cng_theme')||(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
document.documentElement.dataset.theme=th;
$('#theme').addEventListener('click',function(){th=th==='dark'?'light':'dark';document.documentElement.dataset.theme=th;store('cng_theme',th)});

// nav
$('#yr').textContent=new Date().getFullYear();
var burger=$('.burger'),menu=$('#menu');
burger.addEventListener('click',function(){burger.setAttribute('aria-expanded',menu.classList.toggle('open'))});
$$('#menu a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open')})});
var secs=$$('main section[id]');
addEventListener('scroll',function(){
  var h=document.documentElement,p=h.scrollTop/(h.scrollHeight-h.clientHeight)*100;$('#progress').style.width=p+'%';
  var y=scrollY+120,id='';secs.forEach(function(s){if(s.offsetTop<=y)id=s.id});
  $$('#menu a').forEach(function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+id)});
},{passive:true});

// typed headline
var words=['delivered worldwide.','fully documented.','batch traceable.','quoted in 24 hours.'],wi=0,t=$('#typed');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(function(){wi=(wi+1)%words.length;t.textContent=words[wi]},3200);

// tabs
$$('.tab').forEach(function(b){b.addEventListener('click',function(){
  $$('.tab').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-selected','false')});b.classList.add('on');b.setAttribute('aria-selected','true');
  $$('.panel').forEach(function(p){p.classList.toggle('on',p.dataset.p===b.dataset.t)})})});

// regions
var R={
 'Africa':['Pharmaceutical imports for hospitals, distributors and government tenders.','Documents often needed: COA, free-sale certificate, registration support per country.'],
 'Middle East':['Supply to licensed importers and pharmacy chains.','Typical needs: legalised invoices, COA, shelf-life of 80%+ on arrival.'],
 'South-East Asia':['Regular supply to distributors and clinics.','Typical needs: product registration status, GMP certificates of the manufacturer.'],
 'CIS':['Oncology, injectables and chronic-care lines for importers.','Typical needs: translated documents, sea and air freight options.'],
 'Latin America':['Generic formulations for registered importers.','Typical needs: local registration and importer of record.'],
 'South Asia':['Neighbouring-market supply with short transit times.','Typical needs: import permits where applicable.']};
var rc=$('#regionCard');
function showRegion(n){$$('#regions .chip').forEach(function(c){c.classList.toggle('on',c.textContent===n)});rc.textContent='';rc.appendChild(el('h3',null,n));rc.appendChild(el('p',null,R[n][0]));var u=el('ul');u.appendChild(el('li',null,R[n][1]));u.appendChild(el('li',null,'Ask us about lead times and freight to your port.'));rc.appendChild(u)}
Object.keys(R).forEach(function(n){var b=el('button','chip',n);b.addEventListener('click',function(){showRegion(n)});$('#regions').appendChild(b)});
showRegion('Africa');

// data
Promise.all([fetch('products.json',{cache:'no-cache'}).then(function(r){return r.json()}),fetch('site.json',{cache:'no-cache'}).then(function(r){return r.json()}).catch(function(){return {}})])
.then(function(d){P=(d[0].products||[]).slice();S=d[1]||{};init()})
.catch(function(){$('#result').textContent='Catalogue could not load. Please contact us for the product list.'});

function init(){
  // company info
  var tb=$('#trustbar');
  [['Drug Licence No.',S.drug_licence],['GSTIN',S.gstin],['IEC',S.iec],['',S.certifications]].forEach(function(x){
    if(x[1])tb.appendChild(el('span',null,(x[0]?x[0]+': ':'')+x[1]));});
  if(!tb.children.length)tb.appendChild(el('span',null,'Licensed & verified supply chain · Batch traceability · Export documentation'));
  var info=$('#info');
  function row(k,v,href){var li=el('li');li.appendChild(el('b',null,k));if(v){if(href){var a=el('a',null,v);a.href=href;li.appendChild(a)}else li.appendChild(document.createTextNode(v))}info.appendChild(li)}
  row('Email',S.email||'info@curenestglobal.in','mailto:'+(S.email||'info@curenestglobal.in'));
  if(S.phone)row('Phone',S.phone,'tel:'+S.phone.replace(/[^\d+]/g,''));
  if(S.address)row('Address',S.address);
  if(S.hours)row('Hours',S.hours);
  if(S.whatsapp&&/^\d{8,15}$/.test(S.whatsapp)){var w=$('#waBtn');w.hidden=false}
  // stats
  var cats=[];P.forEach(function(p){if(cats.indexOf(p.category)<0)cats.push(p.category)});
  var sc=$$('[data-count]');sc[0].dataset.count=P.length;sc[1].dataset.count=cats.length;
  counters();
  // chips
  var chips=$('#chips');
  function chip(label,val,n){var b=el('button','chip'+(val==='all'?' on':''));b.dataset.c=val;b.appendChild(document.createTextNode(label));b.appendChild(el('small',null,n));b.addEventListener('click',function(){cat=val;$$('#chips .chip').forEach(function(x){x.classList.toggle('on',x===b)});render()});chips.appendChild(b)}
  chip('All','all',P.length);cats.forEach(function(c){chip(c,c,P.filter(function(p){return p.category===c}).length)});
  ['q','sort','rxonly'].forEach(function(id){$('#'+id).addEventListener(id==='q'?'input':'change',render)});
  render();drawBasket();
}

function inBasket(id){return basket.some(function(b){return b.id===id})}
function render(){
  var q=$('#q').value.trim().toLowerCase(),rx=$('#rxonly').checked,sort=$('#sort').value;
  var L=P.filter(function(p){
    if(cat!=='all'&&p.category!==cat)return false;if(rx&&!p.rx)return false;
    return !q||[p.name,p.generic,p.category,p.description,p.form].join(' ').toLowerCase().indexOf(q)>-1});
  L.sort(function(a,b){
    if(sort==='cat')return a.category.localeCompare(b.category)||a.name.localeCompare(b.name);
    if(sort==='feat')return (b.featured?1:0)-(a.featured?1:0)||a.name.localeCompare(b.name);
    return a.name.localeCompare(b.name)});
  var g=$('#pgrid');g.textContent='';
  L.forEach(function(p){
    var c=el('article','pcard');
    if(p.image){var im=el('img','pimg');im.src=p.image;im.alt=p.name;im.loading='lazy';c.appendChild(im)}
    if(p.featured)c.appendChild(el('span','star','★'));
    c.appendChild(el('span','cat',p.category));c.appendChild(el('h3',null,p.name));
    if(p.generic&&p.generic!==p.name)c.appendChild(el('p','gen',p.generic));
    c.appendChild(el('p','meta',p.form+' · '+(p.strengths||'On request')));
    if(p.rx)c.appendChild(el('span','rx','Rx only'));
    var a=el('div','acts'),v=el('button','b-view','Details'),ad=el('button','b-add'+(inBasket(p.id)?' in':''),inBasket(p.id)?'✓ Added':'+ Enquiry');
    v.addEventListener('click',function(){openModal(p)});
    ad.addEventListener('click',function(){toggle(p)});
    a.appendChild(v);a.appendChild(ad);c.appendChild(a);g.appendChild(c)});
  $('#result').textContent=L.length+' of '+P.length+' products';$('#empty').hidden=L.length>0;
}

// basket
function save(){store('cng_basket',JSON.stringify(basket))}
function toggle(p){var i=basket.findIndex(function(b){return b.id===p.id});if(i<0)basket.push({id:p.id,name:p.name,generic:p.generic||'',qty:''});else basket.splice(i,1);save();drawBasket();render();if(cur&&cur.id===p.id)modalBtn()}
function summary(){return basket.map(function(b,i){return (i+1)+'. '+b.name+(b.generic?' ('+b.generic+')':'')+(b.qty?' - Qty: '+b.qty:'')}).join('\n')}
function drawBasket(){
  $('#count').textContent=basket.length;
  var body=$('#dBody');body.textContent='';
  if(!basket.length)body.appendChild(el('p','empty','Your list is empty. Add products from the catalogue.'));
  basket.forEach(function(b){
    var it=el('div','item'),n=el('div','n',b.name);if(b.generic&&b.generic!==b.name)n.appendChild(el('small',null,b.generic));
    var q=el('div','qty'),inp=el('input');inp.type='text';inp.placeholder='Qty';inp.maxLength=20;inp.value=b.qty;inp.setAttribute('aria-label','Quantity for '+b.name);
    inp.addEventListener('input',function(){b.qty=inp.value;save();sync()});
    var rm=el('button','rm','×');rm.setAttribute('aria-label','Remove '+b.name);rm.addEventListener('click',function(){basket=basket.filter(function(x){return x.id!==b.id});save();drawBasket();render()});
    q.appendChild(inp);it.appendChild(n);it.appendChild(q);it.appendChild(rm);body.appendChild(it)});
  sync();
}
function sync(){$('#pfield').value=summary();var w=$('#waBtn');if(S.whatsapp&&/^\d{8,15}$/.test(S.whatsapp)){w.href='https://wa.me/'+S.whatsapp+'?text='+encodeURIComponent('Hello Cure Nest Global, I would like a quote for:\n'+summary())}}
$('#clearAll').addEventListener('click',function(){basket=[];save();drawBasket();render()});
$('#basketBtn').addEventListener('click',function(){$('#drawer').hidden=false;$('#scrim').hidden=false});
$('#toForm').addEventListener('click',closeAll);

// modal
function modalBtn(){var b=$('#mAdd');b.textContent=inBasket(cur.id)?'✓ In your enquiry (remove)':'Add to enquiry'}
function openModal(p){cur=p;
  $('#mCat').textContent=p.category;$('#mTitle').textContent=p.name;$('#mGen').textContent=p.generic||'';
  $('#mRx').hidden=!p.rx;$('#mDesc').textContent=p.description||'';$('#mForm').textContent=p.form||'-';$('#mStr').textContent=p.strengths||'On request';
  var im=$('#mImg');if(p.image){im.src=p.image;im.alt=p.name;im.hidden=false}else im.hidden=true;
  modalBtn();$('#modal').hidden=false;$('#scrim').hidden=false;$('#mAdd').focus()}
$('#mAdd').addEventListener('click',function(){toggle(cur)});
function closeAll(){$('#modal').hidden=true;$('#drawer').hidden=true;$('#scrim').hidden=true;cur=null}
$$('[data-close]').forEach(function(b){b.addEventListener('click',closeAll)});
$('#scrim').addEventListener('click',closeAll);
$('#modal').addEventListener('click',function(e){if(e.target===this)closeAll()});
addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});

// counters / reveal
function counters(){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;io.unobserve(e.target);var n=e.target;
    if(n.dataset.count){var tt=+n.dataset.count,s=n.dataset.suffix||'',v=0,st=Math.max(1,Math.ceil(tt/40));
      var iv=setInterval(function(){v=Math.min(tt,v+st);n.textContent=v+s;if(v>=tt)clearInterval(iv)},30)}
    else n.classList.add('in')})},{threshold:.15});
  $$('[data-count]').forEach(function(n){io.observe(n)});
  $$('.q,.steps li,details,.panel.on,.region-card').forEach(function(n){n.classList.add('reveal');io.observe(n)});
}

// form
$('#qform').addEventListener('submit',function(e){
  e.preventDefault();var f=e.target,m=$('#fmsg'),d=new FormData(f);if(d.get('website'))return;
  var name=(d.get('name')||'').trim(),email=(d.get('email')||'').trim(),country=(d.get('country')||'').trim();
  m.className='fmsg';
  if(!name||!country||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){m.className='fmsg err';m.textContent='Please enter your name, a valid email and country.';return}
  if(!d.get('licensed')){m.className='fmsg err';m.textContent='Please confirm you are a licensed business buyer.';return}
  var body=['Name: '+name,'Company: '+(d.get('company')||''),'Email: '+email,'Country: '+country,'','Products:',(d.get('products')||'')].join('\n');
  location.href='mailto:'+(S.email||'info@curenestglobal.in')+'?subject='+encodeURIComponent('Quote request from '+name)+'&body='+encodeURIComponent(body);
  m.textContent='Opening your email app. If nothing opens, email '+(S.email||'info@curenestglobal.in')+' directly.';
});
})();
