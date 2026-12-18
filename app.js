const places = {
  east:['东会场','Moon Gallery & Studio','东京都台东区北上野 2-3-13'],
  west:['西会场','未命名.pdf','东京都中野区大和町 1-67-6 207'],
  art:['特别会场','ART FRONT GALLERY','12 月 20 日开场特别分享']
};
const $=id=>document.getElementById(id);
const dates=[...new Set(events.map(e=>e.date))];
let venue='', status=null;
const weekday=date=>new Intl.DateTimeFormat('zh-CN',{weekday:'long',timeZone:'Asia/Tokyo'}).format(new Date(date+'T12:00:00+09:00'));
const short=date=>date.slice(5).replace('-','.');
const escapeText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function badge(e){return '<span class="badge '+(!status||status[e.id]?'full':'')+'">'+(!status?'名额待确认':status[e.id]?'已满员':'可报名')+'</span>'}
$('addresses').innerHTML=Object.values(places).map(p=>'<div><small>'+p[0]+'</small><br><b>'+p[1]+'</b><p>'+p[2]+'</p></div>').join('');
for(const date of dates)$('dates').add(new Option(short(date)+' '+weekday(date),date));
for(const [key,label] of [['','全部会场'],...Object.entries(places).map(([k,v])=>[k,v[0]])]){
 const b=document.createElement('button');b.textContent=label;b.dataset.key=key;b.onclick=()=>{venue=key;render()};$('filters').append(b)
}
function render(){
 for(const b of $('filters').children)b.setAttribute('aria-pressed',String(b.dataset.key===venue));
 const selected=events.filter(e=>(!venue||e.venue===venue)&&(!$('dates').value||e.date===$('dates').value));
 $('count').textContent=selected.length+' 场活动';
 $('list').innerHTML=dates.map(date=>{
 const day=selected.filter(e=>e.date===date);
 if(!day.length)return '';
 return '<section class="day"><h3>'+short(date)+'<span>'+weekday(date)+'</span></h3><div class="rows">'+day.map(e=>'<a class="row" href="#'+e.id+'"><span class="time">'+escapeText(e.time)+'</span><span class="info"><strong>'+escapeText(e.title)+'</strong><span class="venue">'+places[e.venue][1]+'</span></span>'+badge(e)+'<span class="chev" aria-hidden="true">›</span></a>').join('')+'</div></section>';
 }).join('')||'<p class="empty">这个日期在所选会场没有活动。</p>';
}
$('dates').onchange=render;
function detail(){
 const e=events.find(e=>'#'+e.id===location.hash),d=$('detail');
 if(!e){if(d.open)d.close();return}
 const p=places[e.venue], rows=[['时间',e.date+' '+weekday(e.date)+' · '+e.time],['会场',p[1]+(e.venue==='art'?'':' · '+p[2])],['发起人',e.host],['费用',e.fee],['名额',e.capacity]].filter(r=>r[1]);
 $('content').innerHTML=badge(e)+'<h2>'+escapeText(e.title)+'</h2><dl>'+rows.map(r=>'<dt>'+r[0]+'</dt><dd>'+escapeText(r[1])+'</dd>').join('')+'</dl><h3>活动介绍</h3><p>'+escapeText(e.description)+'</p><h3>报名入群</h3>'+(!status?'<p>报名状态暂未取得，请稍后刷新。</p>':status[e.id]?'<p>这场活动已满员，报名已关闭。</p>':(e.qr?'<p>使用微信扫描或保存群码入群。</p><img class="qr" src="assets/qr-'+e.qr+'.png" alt="'+escapeText(e.title)+' 微信群二维码">':'')+'<p>添加微信 <b>samukayu</b>，发送「活动名 + 昵称」'+(e.qr?'也可咨询报名。':'报名。')+'</p>')+'<h3>活动海报</h3><div class="posters">'+[['program','活动总日程'],['details','活动介绍原图']].map(([f,t])=>'<a href="assets/'+f+'.jpg" target="_blank"><img src="assets/'+f+'.jpg" alt="'+t+'">'+t+' ↗</a>').join('')+'</div>';
 if(!d.open){d.showModal();d.scrollTop=0}
}
function closeDetail(){if(history.state?.eventEntry)history.back();else{history.replaceState(null,'','#schedule');detail()}}
$('list').onclick=ev=>{const a=ev.target.closest('a.row');if(a&&!ev.ctrlKey&&!ev.metaKey&&!ev.shiftKey){ev.preventDefault();history.pushState({eventEntry:true},'',a.hash);detail()}};
$('close').onclick=closeDetail;$('detail').oncancel=ev=>{ev.preventDefault();closeDetail()};$('detail').onclick=ev=>{if(ev.target===$('detail')){const r=$('detail').getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)closeDetail()}};
window.addEventListener('hashchange',detail);
async function refresh(){try{const res=await fetch('status.json',{cache:'no-store'});if(!res.ok)throw Error();status=await res.json()}catch{status=null}render();detail()}
render();detail();refresh();window.addEventListener('focus',refresh);
