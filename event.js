const e=events.find(x=>x.id===new URLSearchParams(location.search).get('id'));
function render(){
 if(!e){$('content').textContent='没有找到这场活动，请返回日程选择。';return}
 document.title=e.title+'｜706 东京空房子';
 const p=places[e.venue], rows=[['时间',e.date+' '+weekday(e.date)+' · '+e.time],['会场',p[1]+(e.venue==='art'?'':' · '+p[2])],['发起人',e.host],['费用',e.fee],['名额',e.capacity]].filter(r=>r[1]);
 const description=e.description.split('\n\n').map(paragraph=>'<p>'+escapeText(paragraph)+'</p>').join('');
 const excerpt=e.id==='e01'?'':'<details class="excerpt"><summary>对照本场海报原文</summary><img src="assets/excerpts/'+e.id+'.jpg" alt="本场活动在详情海报中的原文" loading="lazy"></details>';
 const note=e.note?'<p>'+escapeText(e.note)+'</p>':'';
 const change=overrides[e.id]||{};
 const qr=change.qr?cloudImage(change.qr):e.qr?'assets/qr-'+e.qr+'.png':'';
 const posters=[...(change.poster?[[cloudImage(change.poster),'本场活动海报']]:[]),['assets/program.jpg','活动总日程'],['assets/details.jpg','活动介绍原图']];
 const join=!status?'正在确认报名状态，请稍后查看。':status[e.id]?'这场活动已满员，报名已关闭。':(qr?'<p>使用微信扫描或保存群码入群。</p><img class="qr" src="'+qr+'" alt="本场活动微信群二维码">':'')+'<p>添加微信 <b>samukayu</b>，发送「活动名 + 昵称」报名或咨询。</p>';
 $('content').innerHTML=badge(e)+'<h1>'+escapeText(e.title)+'</h1><dl>'+rows.map(([k,v])=>'<dt>'+k+'</dt><dd>'+escapeText(v)+'</dd>').join('')+'</dl>'+note+'<h2>活动介绍</h2>'+description+excerpt+'<h2>报名入群</h2><section>'+join+'</section><h2>活动海报</h2><div class="posters">'+posters.map(([url,label])=>'<a href="'+url+'" target="_blank" rel="noopener"><img src="'+url+'" alt="'+label+'">'+label+' ↗</a>').join('')+'</div>';
}
async function refresh(){try{await loadState()}catch{status=null}render()}
render();window.addEventListener('pageshow',refresh);window.addEventListener('focus',refresh);
