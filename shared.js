const places = {
  east:['东会场','Moon Gallery & Studio','东京都台东区北上野 2-3-13'],
  west:['西会场','未命名.pdf','东京都中野区大和町 1-67-6 207'],
  art:['特别会场','ART FRONT GALLERY','12 月 20 日开场特别分享']
};
const $=id=>document.getElementById(id);
const dates=[...new Set(events.map(e=>e.date))];
let status=null, overrides={};
const weekday=date=>new Intl.DateTimeFormat('zh-CN',{weekday:'long',timeZone:'Asia/Tokyo'}).format(new Date(date+'T12:00:00+09:00'));
const short=date=>date.slice(5).replace('-','.');
const escapeText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function badge(e){return '<span class="badge '+(!status||status[e.id]?'full':'')+'">'+(!status?'名额待确认':status[e.id]?'已满员':'可报名')+'</span>'}
const api='https://kongfangzi-event-service.cho-eki0915.chatgpt.site';
async function loadState(){
 const read=async url=>{const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw Error('读取失败');return r.json()};
 const [base,cloud]=await Promise.all([read('status.json'),read(api+'/state')]);
 status=base;overrides=cloud;
 for(const [id,value] of Object.entries(cloud))status[id]=value.full==='yes';
}
function cloudImage(id){return api+'/media/'+encodeURIComponent(id)}
