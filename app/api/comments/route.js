import { cmsEnabled, cmsRequest, getPublishedBlogPost } from '../../../lib/cms.js';
import { createFormGuard } from '../../../lib/form-guard.js';
import { getSiteOrigin } from '../../../lib/site-url.js';
const reply=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
const guard=createFormGuard('comments');
const validSlug=s=>typeof s==='string'&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)&&s.length<=160;
export async function GET(request) {
  const slug=new URL(request.url).searchParams.get('postSlug');
  if(!validSlug(slug))return reply({error:'Invalid article'},400);
  if(!cmsEnabled())return reply({comments:[],enabled:false});
  try {
    if(!await getPublishedBlogPost(slug))return reply({error:'Unknown article'},404);
    const params=new URLSearchParams({'where[postSlug][equals]':slug,'where[status][equals]':'approved',limit:'100',sort:'createdAt',depth:'0'});
    const data=await cmsRequest('/api/comments?'+params);
    return reply({enabled:true,comments:data.docs.map(({id,name,message,createdAt,reply})=>({id,name,message,createdAt,reply}))});
  } catch{return reply({error:'Comments unavailable'},503);}
}
export async function POST(request) {
  if(!cmsEnabled())return reply({error:'Comments unavailable'},503);
  if(request.headers.get('origin')!==(getSiteOrigin()??new URL(request.url).origin))return reply({error:'Forbidden'},403);
  if(!request.headers.get('content-type')?.startsWith('application/json'))return reply({error:'JSON required'},415);
  try {
    const reader=request.body?.getReader();if(!reader)return reply({error:'Empty request'},400);
    const decoder=new TextDecoder();let raw='',bytes=0;
    while(true){const {value,done}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>16000){await reader.cancel();return reply({error:'Too large'},413)}raw+=decoder.decode(value,{stream:true})}
    raw+=decoder.decode();const data=JSON.parse(raw);
    const {postSlug,name,message,website}=data??{};
    if(website||!validSlug(postSlug)||typeof name!=='string'||!name.trim()||name.length>80||typeof message!=='string'||!message.trim()||message.length>2000)return reply({error:'Invalid fields'},400);
    const refused=guard(request,data);if(refused)return refused;
    if(!await getPublishedBlogPost(postSlug))return reply({error:'Unknown article'},404);
    await cmsRequest('/api/comments',{method:'POST',body:JSON.stringify({postSlug,name:name.trim(),message:message.trim()})});
    return reply({ok:true,status:'pending'},202);
  }catch{return reply({error:'Unable to submit comment'},503);}
}
