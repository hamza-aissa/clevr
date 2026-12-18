import { getPayload } from 'payload'
import config from '../payload.config'
import nodemailer from 'nodemailer'

const payload=await getPayload({config})
const host=process.env.SMTP_HOST, user=process.env.SMTP_USER, pass=process.env.SMTP_PASSWORD
const sender=process.env.CONTACT_FROM_EMAIL
const apiKey=process.env.RESEND_API_KEY
const smtp=host && user && pass ? nodemailer.createTransport({host, port:Number(process.env.SMTP_PORT||587), secure:Number(process.env.SMTP_PORT||587)===465,requireTLS:Number(process.env.SMTP_PORT||587)!==465,auth:{user,pass},connectionTimeout:10000,socketTimeout:20000}) : null
// SQLite reuses the id of a deleted record: the creation date keeps every idempotency key unique.
async function send(job:any) {
 if(!sender) throw new Error('Sender not configured')
 const message={from:sender,to:job.to,subject:job.subject,text:job.body,replyTo:job.replyTo||undefined}
 if(smtp) { const info=await smtp.sendMail(message); if(!info.accepted?.length)throw new Error('Recipient not accepted');return }
 if(apiKey) {
   const result=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+apiKey,'Content-Type':'application/json','Idempotency-Key':'clevr-email-'+job.id+'-'+Date.parse(job.createdAt)},body:JSON.stringify({from:sender,to:[job.to],subject:job.subject,text:job.body,reply_to:job.replyTo||undefined}),signal:AbortSignal.timeout(15000)})
   if(!result.ok||!(await result.json()).id)throw new Error('Email provider rejected request')
   return
 }
 throw new Error('Email transport not configured')
}
const sleep=(ms:number)=>new Promise(resolve=>setTimeout(resolve,ms))
// A process interruption may have happened after the provider accepted a message.
 // Do not automatically resend ambiguous SMTP jobs; staff can review and retry.
const interrupted=await payload.find({collection:'emails',where:{status:{equals:'sending'}},pagination:false})
for(const job of interrupted.docs) await payload.update({collection:'emails',id:job.id,data:{status:'failed',lastError:'Worker interrupted during send. Verify delivery before retrying.'}})
let stopping=false
process.on('SIGTERM',()=>{stopping=true})
process.on('SIGINT',()=>{stopping=true})
while(!stopping) {
 try {
  if (!sender || (!smtp && !apiKey)) { await sleep(30000);continue }
  const now=new Date().toISOString()
  const jobs=await payload.find({collection:'emails',where:{and:[{status:{equals:'pending'}},{or:[{nextAttemptAt:{exists:false}},{nextAttemptAt:{less_than_equal:now}}]}]},limit:10,sort:'createdAt'})
  for(const job of jobs.docs) {
   if(stopping)break
   const attempts=(job.attempts||0)+1
   await payload.update({collection:'emails',id:job.id,data:{status:'sending',attempts}})
   try {await send(job);await payload.update({collection:'emails',id:job.id,data:{status:'sent',sentAt:new Date().toISOString(),lastError:''}})}
   catch {await payload.update({collection:'emails',id:job.id,data:{status:attempts>=5?'failed':'pending',nextAttemptAt:new Date(Date.now()+Math.min(3600000,30000*2**attempts)).toISOString(),lastError:'Email delivery failed — check SMTP/API configuration and retry.'}})}
  }
 } catch(error) {console.error('Email worker could not process queue:',error instanceof Error?error.message:'Unknown error')}
 await sleep(10000)
}
process.exit(0)
