import assert from 'node:assert/strict';
import { test } from 'node:test';
import { blogPosts } from '../lib/blog.js';
import { projects, projectGroups } from '../lib/projects.js';
import { getCaseStudy } from '../lib/case-studies.js';
import { seedPost,articleFromCMS,seedProject,projectFromCMS } from '../lib/cms-model.js';
import { createContactHandler } from '../lib/contact.js';

test('existing article content and SEO-relevant data survive Payload round trip',()=>{
 for(const post of blogPosts){
  const result=articleFromCMS(seedPost(post));
  for(const key of ['slug','title','publishedAt','category','excerpt','image','imageAlt','readingMinutes'])assert.deepEqual(result[key],post[key],key+' '+post.slug);
  assert.deepEqual(result.tags,post.tags);
  assert.equal(result.sections.length,post.sections.length);
  for(let i=0;i<post.sections.length;i++){assert.equal(result.sections[i].heading,post.sections[i].heading);assert.deepEqual(result.sections[i].paragraphs,post.sections[i].paragraphs);assert.deepEqual(result.sections[i].items,post.sections[i].items??[])}
 }
});
test('all current project stories and media retain content after import',()=>{
 for(const project of projects){
  const story=getCaseStudy(project);
  const group=projectGroups.find(g=>g.slugs.includes(project.slug))?.title??'Non listé';
  const res=projectFromCMS(seedProject(project,story,group,0));
  assert.equal(res.name,project.name);assert.equal(res.slug,project.slug);assert.equal(res.headline,project.headline);assert.deepEqual(res.tags,project.tags);
  const paths=p=>p.sections.flatMap(s=>[...(s.items??[]),...(s.more?.items??[])].map(i=>i.src));
  assert.deepEqual(paths(res),paths(project));
  assert.equal(getCaseStudy(res).intro,story.intro);
  assert.equal(getCaseStudy(res).challenge.title,story.challenge.title);
  assert.deepEqual(getCaseStudy(res).approachRows.map(r=>r.body),story.approachRows.map(r=>r.body));
 }
});
test('new CMS project does not require a hard-coded result dataset',()=>{
 const project=projectFromCMS({slug:'new-project',name:'New project',headline:'New',summary:'A new project',group:'Contenus & campagnes',tags:[],paragraphs:[],sections:[],story:{}});
 assert.equal(getCaseStudy(project).resultEvidence,null);
 assert.equal(project.brand.placeholder.name,'New project');
});
test('contact persists before confirming and never calls the legacy transport in CMS mode',async()=>{
 let saved;
 const env={CMS_INTERNAL_URL:'http://cms',CMS_SERVICE_KEY:'service',SITE_URL:'https://clevr-agency.com'};
 const create=(persist)=>createContactHandler({env,persist,send:()=>{throw new Error('must not be called')}});
 const request=()=>new Request('http://localhost:3000/api/contact',{method:'POST',headers:{Origin:'https://clevr-agency.com','Content-Type':'application/json'},body:JSON.stringify({name:'Test',email:'test@example.com',phone:'+216 20 000 000',message:'Test message'})});
 assert.equal((await create(async details=>{saved=details})(request())).status,202);assert.equal(saved.email,'test@example.com');
 assert.equal((await create(async()=>{throw Error('db failure')})(request())).status,503);
});
