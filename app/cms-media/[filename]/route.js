import { cmsEnabled } from '../../../lib/cms.js';
export async function GET(request,{params}) {
 const {filename}=await params;
 if(!cmsEnabled()||typeof filename!=='string'||!filename||filename.includes('..')||/[\/\\]/.test(filename)||! /\.(png|jpe?g|webp|avif|mp4|webm)$/i.test(filename))return new Response(null,{status:404});
 try{
  const headers={'x-clevr-service-key':process.env.CMS_SERVICE_KEY};
  if(request.headers.get('range'))headers.range=request.headers.get('range');
  const upstream=await fetch(new URL('/api/media/file/'+encodeURIComponent(filename),process.env.CMS_INTERNAL_URL),{headers,cache:'no-store',signal:AbortSignal.timeout(30000)});
  if(!upstream.ok)return new Response(null,{status:upstream.status===404?404:502});
  const contentType=upstream.headers.get('content-type')||'';
  if(!/^(image\/(jpeg|png|webp|avif)|video\/(mp4|webm))\b/i.test(contentType))return new Response(null,{status:415});
  const resultHeaders={'Content-Type':contentType,'X-Content-Type-Options':'nosniff','Cache-Control':'public, max-age=3600'};
  for(const name of ['content-length','content-range','accept-ranges','etag','last-modified'])if(upstream.headers.has(name))resultHeaders[name]=upstream.headers.get(name);
  return new Response(upstream.body,{status:upstream.status,headers:resultHeaders});
 }catch{return new Response(null,{status:502})}
}
