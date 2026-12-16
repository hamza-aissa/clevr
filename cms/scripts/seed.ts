import { getPayload } from 'payload'
import config from '../payload.config'
import data from '../seed.json'
const payload=await getPayload({config})
for(const collection of ['posts','projects'] as const) {
 for(const document of data[collection]) {
   const existing=await payload.find({collection,where:{slug:{equals:document.slug}},limit:1})
   if(existing.docs.length) continue
   await payload.create({collection,data:document as never})
   console.log('Imported', collection, document.slug)
 }
}
process.exit(0)
