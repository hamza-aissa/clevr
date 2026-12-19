import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { timingSafeEqual } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { buildConfig, type Access, type CollectionConfig, type GlobalConfig, type Field, type PayloadRequest, type Where } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'

const here = path.dirname(fileURLToPath(import.meta.url))
const mediaDir = process.env.CMS_MEDIA_DIR || path.join(here, 'data', 'media')
mkdirSync(mediaDir, { recursive: true })
const staff: Access = ({ req }) => Boolean(req.user)
const service: Access = ({ req }) => {
  const expected = process.env.CMS_SERVICE_KEY
  const supplied = req.headers.get('x-clevr-service-key')
  if (!expected || !supplied) return false
  const a = Buffer.from(expected), b = Buffer.from(supplied)
  return a.length === b.length && timingSafeEqual(a, b)
}
const staffOrService: Access = args => Boolean(args.req.user) || service(args) === true
const editorialAccess = { read: staffOrService, create: staff, update: staff, delete: staff }
const text = (name: string, label: string, required = false): Field => ({ name, label, type: 'text', required, maxLength: 500 })
const textarea = (name: string, label: string, required = false): Field => ({ name, label, type: 'textarea', required, maxLength: 12000 })
const lines = (name: string, label: string): Field => ({ name, label, type: 'array', fields: [textarea('value', 'Texte', true)] })
const asset = (name: string, label: string): Field => ({ name, label, type: 'text', validate: (value: unknown) => !value || (typeof value === 'string' && /^\/content\/[A-Za-z0-9_./% -]+$/.test(value) && !value.includes('..')) || 'Chemin d’un média existant : /content/…' })
const upload = (name: string, label: string): Field => ({name, label, type:'upload', relationTo:'media'})
const status = (): Field => ({ name: 'status', label: 'Publication', type: 'select', required: true, defaultValue: 'draft', options: [{label:'Brouillon',value:'draft'},{label:'Publié',value:'published'}], index: true })
const slug = (): Field => ({name:'slug',label:'Identifiant URL',type:'text',required:true,unique:true,index:true,validate:(v:unknown)=>typeof v==='string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v) || 'Utilisez des lettres minuscules, chiffres et tirets.'})
const pathOrUpload = (pathName:string, uploadName:string,label:string): Field[] => [asset(pathName,label+' (chemin existant)'),upload(uploadName,label+' (nouveau média)')]
const mediaFields = (): Field[] => [
 {name:'type',label:'Type',type:'select',options:['image','video'],required:true,defaultValue:'image'},
 ...pathOrUpload('src','file','Fichier'), ...pathOrUpload('poster','posterFile','Affiche vidéo'),
 text('caption','Légende'),text('alt','Texte alternatif'),text('label','Libellé')
]
const Users: CollectionConfig = { slug:'users',labels:{singular:'Administrateur',plural:'Administrateurs'}, auth:true, admin:{useAsTitle:'email',group:'Administration'},access:{read:staff,create:staff,update:staff,delete:staff},fields:[text('name','Nom')] }
const Media: CollectionConfig = {slug:'media',labels:{singular:'Média',plural:'Médias'},admin:{group:'Contenu',useAsTitle:'filename'},access:{read:staffOrService,create:staff,update:staff,delete:staff},upload:{staticDir:mediaDir,mimeTypes:['image/jpeg','image/png','image/webp','image/avif','video/mp4','video/webm']},fields:[text('alt','Texte alternatif',true)]}
const Posts: CollectionConfig = {
 slug:'posts',labels:{singular:'Article',plural:'Articles'}, admin:{group:'Contenu',useAsTitle:'title',defaultColumns:['title','status','category','publishedAt']},access:editorialAccess,
 fields:[slug(),status(),text('title','Titre',true),text('category','Catégorie',true),textarea('excerpt','Résumé',true),
  {name:'publishedAt',label:'Date de publication',type:'date',required:true,defaultValue:()=>new Date().toISOString()},
  {name:'sortOrder',label:'Ordre à date égale',type:'number',defaultValue:100},
  lines('tags','Thèmes'), lines('serviceIds','Identifiants de services'),text('projectSlug','Identifiant du projet associé'),
  // Without a file, the site draws the Clevr cover itself (content/article-covers.js).
  asset('image','Couverture (chemin existant)'),
  {name:'coverUpload',label:'Couverture (nouveau média)',type:'upload',relationTo:'media',admin:{description:'Laissez vide : la couverture Clevr se crée toute seule (logo du client si un projet est associé, sinon un dessin selon le sujet).'}},
  {name:'imageAlt',label:'Texte alternatif',type:'text',required:true,maxLength:500,defaultValue:'Couverture de l’article'},
  {name:'imageCredit',label:'Crédit image',type:'group',fields:[text('name','Auteur'),text('url','Source'),text('licenseUrl','Licence')]},
  {name:'sources',label:'Références',type:'array',fields:[text('label','Nom',true),text('href','URL',true)]},
  {name:'sections',label:'Sections de l’article',type:'array',required:true,minRows:1,fields:[text('heading','Titre de section',true),lines('paragraphs','Paragraphes'),lines('items','Liste à puces')]},
  {name:'original',type:'json',admin:{hidden:true},access:{create:()=>false,update:()=>false}}
 ]
}
const Projects: CollectionConfig = {
 slug:'projects',labels:{singular:'Projet',plural:'Projets'},admin:{group:'Contenu',useAsTitle:'name',defaultColumns:['name','status','group','sortOrder']},access:editorialAccess,
 fields:[slug(),status(),text('name','Nom du projet',true),text('headline','Accroche',true),textarea('summary','Résumé',true),
  {name:'group',label:'Catégorie dans la liste',type:'select',required:true,defaultValue:'Contenus & campagnes', options:['Contenus & campagnes','Stratégie & projets en cours','Solutions digitales','Formation & événementiel','Partenariats & transmission','Non listé']},
  {name:'sector',label:'Secteurs (filtres de la page Projets)',type:'select',hasMany:true,admin:{description:'Le projet apparaît quand un visiteur choisit l’un de ces secteurs. Vide : le secteur prévu dans le site est utilisé.'},options:[{label:'Startups',value:'startups'},{label:'Cafés & restaurants',value:'cafes-restaurants'},{label:'Immobilier',value:'immobilier'},{label:'Mode',value:'mode'},{label:'Commerces & services',value:'commerces-services'},{label:'Événements',value:'evenements'},{label:'Formation & experts',value:'formation-experts'}]},
  {name:'sortOrder',label:'Ordre d’affichage',type:'number',defaultValue:100},lines('tags','Informations du projet'),
  text('listingDescription','Description de la carte'),text('listingStatus','Statut sur la carte'),
  ...pathOrUpload('cover','coverUpload','Couverture'),...pathOrUpload('logo','logoUpload','Logo'),text('logoAlt','Texte alternatif du logo'),
  text('seoTitle','Titre SEO'),textarea('seoDescription','Description SEO'),
  lines('paragraphs','Paragraphes de présentation'),
  {name:'sections',label:'Supports et contenu du projet',type:'array',fields:[
   {name:'type',type:'select',required:true,defaultValue:'deliverables',options:[{label:'Supports visuels',value:'deliverables'},{label:'Notes de résultat',value:'result'}]},text('heading','Titre',true),lines('paragraphs','Paragraphes'),
   {name:'items',label:'Médias',type:'array',fields:mediaFields()},
   {name:'more',label:'Médias supplémentaires',type:'group',fields:[text('label','Bouton'),{name:'items',type:'array',fields:mediaFields()}]}
  ]},
  {name:'story',label:'Étude de cas',type:'group',fields:[textarea('intro','Introduction'),text('challengeTitle','Titre du défi'),lines('challengeParagraphs','Le défi'),
   {name:'approachRows',type:'array',label:'Notre approche',fields:[text('title','Titre'),textarea('body','Description',true),textarea('note','Note')]},
   textarea('approachClosing','Conclusion de l’approche'),text('takeawayTitle','Titre du résultat'),textarea('takeawayDelivered','Livrables'),text('takeawayStatus','Statut'),textarea('takeawayNote','Note de résultat'),
   text('ctaTitle','Titre de l’invitation'),textarea('ctaBody','Texte de l’invitation'),text('ctaLabel','Libellé du bouton')]},
  {name:'original',type:'json',admin:{hidden:true},access:{create:()=>false,update:()=>false}}
 ]
}
const emailAddress = (value: unknown) => typeof value==='string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
// Message fields are written once: afterwards the record is the history of what was sent.
const emailField = (name:string,label:string,options:{type?:'text'|'textarea';required?:boolean;address?:boolean;description?:string;defaultValue?:string}={}): Field => ({
 name,label,type:options.type??'text',required:options.required??false,maxLength:options.type==='textarea'?12000:500,...(options.defaultValue?{defaultValue:()=>options.defaultValue}:{}),
 access:{update:()=>false},admin:{description:options.description},
 ...(options.address?{
  validate:(value:unknown)=>(!value&&!options.required)||emailAddress(value)||'Saisissez une seule adresse e-mail valide.',
  hooks:{beforeValidate:[({value}:{value?:unknown})=>typeof value==='string'?value.trim():value]}
 }:{})
} as Field)
const Emails: CollectionConfig = {slug:'emails',labels:{singular:'E-mail',plural:'E-mails'},
 admin:{group:'Activité',useAsTitle:'subject',defaultColumns:['subject','status','to','attempts','createdAt'],description:'Écrivez à n’importe quelle adresse et suivez les messages envoyés par le site.',components:{edit:{SaveButton:'./components/SendEmailButton#default'}}},
 access:{read:staff,create:staff,update:staff,delete:staff},disableDuplicate:true,
 hooks:{beforeChange:[({data,operation})=>operation==='create'?{...data,status:'pending',attempts:0,nextAttemptAt:null,sentAt:null,lastError:''}:data]},
 fields:[
 {name:'delivery',type:'ui',admin:{components:{Field:'./components/EmailDelivery#default'}}},
 emailField('to','Destinataire',{required:true,address:true,description:'Une seule adresse par e-mail.'}),
 emailField('subject','Objet',{required:true}),
 emailField('body','Message',{type:'textarea',required:true,description:'Texte simple. Le message part de l’adresse de l’agence, sans signature automatique.'}),
 emailField('replyTo','Répondre à',{address:true,defaultValue:'contact@clevr-agency.com',description:'Les réponses du destinataire arriveront à cette adresse.'}),
 // Delivery state is managed by the worker and shown by the EmailDelivery component. It is hidden with
 // CSS because an admin condition would make the column optional and require a migration.
 {name:'status',label:'Statut',type:'select',required:true,defaultValue:'pending',options:[{label:'En attente',value:'pending'},{label:'Envoi en cours',value:'sending'},{label:'Envoyé',value:'sent'},{label:'Échec',value:'failed'}],index:true,admin:{className:'clevr-internal'}},
 {name:'attempts',label:'Essais',type:'number',defaultValue:0,admin:{className:'clevr-internal'}}, {name:'nextAttemptAt',type:'date',admin:{className:'clevr-internal'}}, {name:'sentAt',label:'Envoyé le',type:'date',admin:{className:'clevr-internal'}},
 {name:'lastError',label:'Dernière erreur',type:'textarea',maxLength:12000,admin:{className:'clevr-internal'}}
]}
const ACK_SUBJECT = 'Votre demande a bien été reçue — Clevr'
// Anyone can type somebody else's address in the form: send at most one acknowledgement per
// address per day, and 30 per day overall, so the site cannot be used to flood third parties.
async function canAcknowledge(req: PayloadRequest, to: string) {
 const recent: Where[] = [{subject:{equals:ACK_SUBJECT}},{createdAt:{greater_than:new Date(Date.now()-86400000).toISOString()}}]
 const total=await req.payload.count({collection:'emails',req,where:{and:recent}})
 if(total.totalDocs>=30) return false
 const same=await req.payload.count({collection:'emails',req,where:{and:[...recent,{to:{equals:to}}]}})
 return same.totalDocs===0
}
// Eight digits are a Tunisian number.
const leadWhatsapp = (phone:string) => { const digits=phone.replace(/\D/g,'').replace(/^00/,''); return 'https://wa.me/'+(digits.length===8?'216'+digits:digits) }
const Leads: CollectionConfig = {slug:'leads',labels:{singular:'Demande',plural:'Demandes clients'},admin:{group:'Activité',useAsTitle:'name',defaultColumns:['name','phone','service','status','createdAt']},access:{read:staff,create:staffOrService,update:staff,delete:staff},fields:[
 text('name','Nom',true),text('phone','Téléphone / WhatsApp'),{name:'email',type:'email'},text('businessWebsite','Site ou réseaux sociaux'),text('service','Service'),text('source','Nous a connus par'),textarea('message','Projet',true),
 {name:'status',type:'select',defaultValue:'new',required:true,options:['new','contacted','discussion','converted','closed'],index:true},textarea('notes','Notes internes')
],hooks:{beforeChange:[({operation,data})=>operation==='create'?{...data,status:'new'}:data],afterChange:[async ({doc,operation,req})=>{
 if(operation!=='create') return doc
 const recipients = (process.env.CONTACT_TO_EMAILS || 'contact@clevr-agency.com').split(',').map(s=>s.trim()).filter(Boolean)
 await Promise.all(recipients.map(to=>req.payload.create({collection:'emails',req,data:{to,subject:'Nouvelle demande Clevr — '+doc.name,body:`Nom : ${doc.name}\nTéléphone : ${doc.phone||'—'}${doc.phone?`\nLui écrire sur WhatsApp : ${leadWhatsapp(doc.phone)}`:''}\nEmail : ${doc.email||'—'}\nService : ${doc.service||'À définir'}\nSite ou réseaux : ${doc.businessWebsite||'—'}\nNous a connus par : ${doc.source||'—'}\n\n${doc.message}`,replyTo:doc.email||undefined,status:'pending'}})))
 if(doc.email && process.env.CONTACT_ACKNOWLEDGEMENT==='true' && await canAcknowledge(req,doc.email)) await req.payload.create({collection:'emails',req,data:{to:doc.email,subject:ACK_SUBJECT,body:'Bonjour '+doc.name+',\n\nMerci pour votre message. Nous reviendrons vers vous prochainement.\n\nL’équipe Clevr',replyTo:'contact@clevr-agency.com',status:'pending'}})
 return doc
}]}}
const Comments: CollectionConfig = {slug:'comments',labels:{singular:'Commentaire',plural:'Commentaires'},admin:{group:'Activité',useAsTitle:'name',defaultColumns:['name','postSlug','status','createdAt']},access:{read:staffOrService,create:staffOrService,update:staff,delete:staff},fields:[
 text('postSlug','Article',true),text('name','Nom',true),{name:'message',type:'textarea',required:true,maxLength:2000},
 {name:'status',type:'select',required:true,defaultValue:'pending',options:['pending','approved','rejected'],index:true},textarea('reply','Réponse de l’équipe Clevr')
],hooks:{beforeChange:[({data,operation})=>operation==='create'?{...data,status:'pending',reply:''}:data]}}

const Homepage: GlobalConfig = {
 slug:'homepage',label:'Page d’accueil',admin:{group:'Contenu'},access:{read:staffOrService,update:staff},
 fields:[
  {name:'featuredArticles',label:'Actualités : les trois articles à la une',type:'group',admin:{description:'Choisissez trois articles publiés distincts, dans leur ordre d’affichage.'},fields:
   ['one','two','three'].map((name,index)=>({name,label:'Article '+(index+1),type:'relationship' as const,relationTo:'posts' as const,filterOptions:{status:{equals:'published'}}}))},
  {name:'reels',label:'Carrousel « Nos dernières réalisations »',type:'array',maxRows:24,
   admin:{initCollapsed:true,description:'Les vidéos verticales du carrousel, dans leur ordre d’affichage : la première apparaît à gauche au chargement de la page. Glissez les lignes pour changer l’ordre. Liste vide : la sélection par défaut du site est utilisée.'},
   fields:[text('label','Nom affiché sur la vidéo',true),
    asset('src','Vidéo (chemin existant /content/…)'),
    {name:'video',label:'Vidéo (nouveau fichier)',type:'upload',relationTo:'media',filterOptions:{mimeType:{contains:'video'}}},
    asset('poster','Image de couverture (chemin existant, facultatif)'),
    {name:'posterFile',label:'Image de couverture (nouveau fichier, facultatif)',type:'upload',relationTo:'media',filterOptions:{mimeType:{contains:'image'}}}]},
  {name:'creations',label:'Visuels de « Voir nos créations »',type:'array',maxRows:3,
   admin:{initCollapsed:true,description:'Les trois visuels en éventail, de gauche à droite : photos ou vidéos. Liste vide : les visuels par défaut du site sont utilisés.'},
   fields:[{name:'type',label:'Type',type:'select',required:true,defaultValue:'image',options:[{label:'Photo',value:'image'},{label:'Vidéo',value:'video'}]},
    asset('src','Fichier (chemin existant /content/…)'),upload('file','Fichier (nouveau)'),text('alt','Description')]},
  {name:'metrics',label:'Chiffres clés',type:'array',minRows:3,maxRows:3,fields:[text('value','Chiffre',true),text('label','Libellé',true)],defaultValue:[
   {value:'18',label:'Clients accompagnés'},
   {value:'+240 %',label:'Croissance obtenue avec nos clients'},
   {value:'18',label:'Projets réalisés'}
  ],admin:{description:'Valeurs provisoires à remplacer par vos chiffres validés avant publication.'},
   validate:(value:unknown)=>Array.isArray(value)&&value.length===3&&value.every(item=>typeof item?.value==='string'&&/^[+−-]?\d+(?:[.,]\d+)?(?:\s*[%kM+])?$/.test(item.value)&&typeof item?.label==='string'&&item.label.trim().length>0)||'Renseignez trois chiffres avec une valeur numérique et un libellé.'}
 ],hooks:{beforeValidate:[({data})=>{
  const picks=Object.values(data?.featuredArticles??{}).filter(Boolean).map(value=>typeof value==='object'&&value!==null&&'id' in value?value.id:value)
  if(new Set(picks).size!==picks.length)throw new Error('Choisissez trois articles distincts.')
  const missing=(rows:unknown,fileKey:string)=>Array.isArray(rows)?rows.findIndex(row=>!row?.src&&!row?.[fileKey]):-1
  const reel=missing(data?.reels,'video'),creation=missing(data?.creations,'file')
  if(reel>=0)throw new Error('Carrousel, ligne '+(reel+1)+' : choisissez une vidéo (chemin existant ou nouveau fichier).')
  if(creation>=0)throw new Error('Voir nos créations, ligne '+(creation+1)+' : choisissez un fichier.')
  return data
 }]}
}
const Subscribers: CollectionConfig = {
 slug:'subscribers',labels:{singular:'Abonné newsletter',plural:'Abonnés newsletter'},admin:{group:'Activité',useAsTitle:'email',defaultColumns:['email','status','consentedAt','createdAt']},
 access:{read:staffOrService,create:staffOrService,update:staffOrService,delete:staff},
 fields:[{name:'email',type:'email',required:true,unique:true,index:true},
  {name:'status',label:'Statut',type:'select',required:true,defaultValue:'subscribed',options:['subscribed','unsubscribed']},
  {name:'consentedAt',label:'Consentement reçu le',type:'date',required:true},text('source','Formulaire d’origine'),
  text('consentText','Texte du consentement',true)]
}

const secret = process.env.PAYLOAD_SECRET
if (!secret || secret.length < 32) throw new Error('PAYLOAD_SECRET must contain at least 32 characters.')
export default buildConfig({
 secret,
 serverURL: process.env.CMS_PUBLIC_URL || '',
 admin: { user:'users', importMap:{baseDir:here}, meta:{titleSuffix:' — Clevr'}, components:{beforeDashboard:['./components/Overview#default']} },
 collections: [Users,Media,Posts,Projects,Leads,Comments,Emails,Subscribers],
 globals:[Homepage],
 db: sqliteAdapter({ client:{url:process.env.DATABASE_URI || 'file:./data/clevr.db'},wal:true,push:process.env.CMS_SCHEMA_PUSH==='true' }),
 typescript:{outputFile:path.resolve(here,'payload-types.ts')},
 graphQL:{disable:true}
})
