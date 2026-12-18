const token=location.hash.slice(1);
const form=$('editor'), select=$('activity'), save=$('save'), message=$('message');
let ready=false;
for(const e of events)select.add(new Option(e.date.slice(5)+' · '+e.title,e.id));
function selectActivity(){
 const id=select.value;
 $('full').value=status?.[id]?'yes':'no';
 $('qr').value='';$('poster').value='';
 $('view').href='event.html?id='+id;
}
select.onchange=()=>{selectActivity();message.textContent=''};
async function init(){
 try{await loadState();ready=/^[\w-]{43}$/.test(token);selectActivity();save.disabled=!ready;
 if(!ready)message.textContent='请使用完整的专属管理链接打开此页面。'}
 catch{message.textContent='活动状态读取失败，请刷新页面重试。'}
}
form.onsubmit=async ev=>{
 ev.preventDefault();if(!ready||save.disabled)return;
 const id=select.value,data=new FormData();data.set('full',$('full').value);data.set('version',overrides[id]?.version||'');
 for(const key of ['qr','poster']){const file=$(key).files[0];if(file){if(file.size>3*1024*1024){message.textContent='每张图片最多 3 MB。';return}data.set(key,file)}}
 for(const el of form.elements)el.disabled=true;
 message.textContent='正在保存…';
 try{
  const res=await fetch(api+'/event/'+id,{method:'POST',headers:{Authorization:'Bearer '+token},body:data});
  const updated=await res.json();if(!res.ok)throw Error(updated.error||'无法保存，请刷新重试。');
  overrides[id]=updated;status[id]=updated.full==='yes';selectActivity();message.textContent='已保存，公开详情页已更新。';
 }catch(err){message.textContent=err.message}
 finally{for(const el of form.elements)el.disabled=false}
};
init();
