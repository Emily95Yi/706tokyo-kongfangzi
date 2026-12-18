let venue='';
function followLegacyLink(){if(events.some(e=>'#'+e.id===location.hash))location.replace('event.html?id='+location.hash.slice(1))}
followLegacyLink();window.addEventListener('hashchange',followLegacyLink);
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
 return '<section class="day"><h3>'+short(date)+'<span>'+weekday(date)+'</span></h3><div class="rows">'+day.map(e=>'<a class="row" href="event.html?id='+e.id+'"><span class="time">'+escapeText(e.time)+'</span><span class="info"><strong>'+escapeText(e.title)+'</strong><span class="venue">'+places[e.venue][1]+'</span></span>'+badge(e)+'<span class="chev" aria-hidden="true">›</span></a>').join('')+'</div></section>';
 }).join('')||'<p class="empty">这个日期在所选会场没有活动。</p>';
}
$('dates').onchange=render;
async function refresh(){try{await loadState()}catch{status=null}render()}
render();refresh();window.addEventListener('pageshow',refresh);
