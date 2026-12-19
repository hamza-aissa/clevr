import SiteHeader from '../../components/layout/site-header.jsx';
import SiteFooter from '../../components/layout/site-footer.jsx';
import styles from './confidentialite.module.css';

export const metadata = {
  title: 'Confidentialité | Clevr Agency',
  description: 'Ce que Clevr Agency fait des informations que vous envoyez sur ce site, et comment les faire corriger ou supprimer.',
  alternates: { canonical: '/confidentialite' },
};

// Describes what the site really does: update it with the forms, the hosting or any audience tool.
const sections = [
  { title: 'Ce que vous nous envoyez', items: [
    'Formulaire de contact : votre nom, votre email et votre message. Le téléphone, votre site ou vos réseaux, votre besoin et la façon dont vous nous avez connus sont facultatifs.',
    'Newsletter : votre email, la date et le texte de votre accord.',
    'Commentaires : votre nom et votre message, visibles par tous après validation.',
  ] },
  { title: 'À quoi ça sert', paragraphs: ['À vous répondre, à préparer votre devis et, si vous l’avez demandé, à vous envoyer nos conseils par email. On ne vend pas vos informations.'] },
  { title: 'Où elles sont gardées', paragraphs: [
    'Sur le serveur de Clevr, en Tunisie. Des copies de sauvegarde chiffrées sont aussi gardées chez Google.',
    'Trois services techniques interviennent : Cloudflare fait passer les visites du site, Resend envoie les emails et Google fournit les polices de caractères. Ils reçoivent les données techniques nécessaires, comme votre adresse IP, et peuvent les traiter hors de Tunisie.',
  ] },
  { title: 'Cookies et mesure d’audience', paragraphs: ['Ce site ne dépose pas de cookie publicitaire et n’utilise aucun outil de mesure d’audience. Votre navigateur retient seulement que l’animation d’ouverture a déjà été jouée, et les articles que vous choisissez d’enregistrer.'] },
  { title: 'Vos droits', paragraphs: ['Vous pouvez demander à voir, corriger ou supprimer vos informations, ou vous désabonner, à tout moment.'], contact: true },
];

export default function PrivacyPage() {
  return <>
    <SiteHeader />
    <main id="main-content" className={`page-frame ${styles.page}`} data-page="privacy">
      <article className={styles.wrap}>
        <h1>Confidentialité.</h1>
        <p className={styles.lead}>Ce qu’on fait des informations que vous nous envoyez sur ce site.</p>
        {sections.map(section => <section key={section.title}>
          <h2>{section.title}</h2>
          {section.paragraphs?.map(text => <p key={text}>{text}</p>)}
          {section.items && <ul>{section.items.map(text => <li key={text}>{text}</li>)}</ul>}
          {section.contact && <p>Écrivez à <a href="mailto:contact@clevr-agency.com">contact@clevr-agency.com</a>.</p>}
        </section>)}
        <p className={styles.date}>Mise à jour : 19 décembre 2026.</p>
      </article>
      <SiteFooter />
    </main>
  </>;
}
