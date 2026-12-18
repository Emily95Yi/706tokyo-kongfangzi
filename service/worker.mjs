const keyHash = "d6c64ed80870a5cb15c29a07efe44c4c6a4f859814ee073cb0f3065ce3f4dc33";
const origin = 'https://emily95yi.github.io';
const headers = {'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Authorization, Content-Type','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const json=(data,status=200)=>Response.json(data,{status,headers});
async function authorized(req){
 const token=req.headers.get('Authorization')||'';
 if(!/^Bearer [\w-]{43}$/.test(token))return false;
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token.slice(7)));
 return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')===keyHash;
}
const max=3*1024*1024;
async function imageData(file){
 if(!file||!file.size)return null;
 if(file.size>max)throw Error('图片需小于 3 MB');
 const bytes=new Uint8Array(await file.arrayBuffer());
 const starts=s=>s.every((v,i)=>bytes[i]===v);
 const type=starts([0xff,0xd8,0xff])?'image/jpeg':starts([137,80,78,71,13,10,26,10])?'image/png':'';
 if(!type)throw Error('请选择 JPG 或 PNG 图片');
 return {bytes,type};
}
export default {async fetch(req,env){
 const path=new URL(req.url).pathname, bucket=env.BUCKET;
 if(req.method==='OPTIONS')return new Response(null,{headers,status:204});
 if(req.method==='GET'&&path==='/state'){
  const list=await bucket.list({prefix:'event/',include:['customMetadata']});
  return json(Object.fromEntries(list.objects.map(o=>[o.key.slice(6),{...o.customMetadata,version:o.etag}])));
 }
 if(req.method==='GET'&&/^\/media\/[\da-f-]{36}$/.test(path)){
  const obj=await bucket.get(path.slice(1));
  return obj?new Response(obj.body,{headers:{...headers,'Content-Type':obj.httpMetadata.contentType,'Cache-Control':'public,max-age=31536000,immutable'}}):json({},404);
 }
 if(req.method!=='POST'||!/^\/event\/e(0[1-9]|1\d|2[0-7])$/.test(path))return json({},404);
 if(!await authorized(req))return json({error:'管理链接无效'},403);
 if(Number(req.headers.get('Content-Length'))>2*max+64000)return json({error:'文件过大'},413);
 const key=path.slice(1),prev=await bucket.head(key);
 let form,qr,poster;
 try{form=await req.formData();qr=await imageData(form.get('qr'));poster=await imageData(form.get('poster'))}catch(e){return json({error:e.message},400)}
 if(form.get('version')!==(prev?.etag||''))return json({error:'此活动刚被更新，请刷新页面后再保存'},409);
 const full=form.get('full');
 if(!['yes','no'].includes(full))return json({error:'请选择报名状态'},400);
 const meta={...prev?.customMetadata,full};
 for(const [name,img] of Object.entries({qr,poster})){
  if(!img)continue;
  const id=crypto.randomUUID();
  await bucket.put('media/'+id,img.bytes,{httpMetadata:{contentType:img.type}});
  meta[name]=id;
 }
 const saved=await bucket.put(key,crypto.randomUUID(),{customMetadata:meta,onlyIf:prev?{etagMatches:prev.etag}:{etagDoesNotMatch:'*'}});
 return saved?json({...meta,version:saved.etag}):json({error:'此活动刚被更新，请刷新后重试'},409);
}};
