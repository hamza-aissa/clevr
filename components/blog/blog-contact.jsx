import PageCta from '../ui/page-cta.jsx';

export default function BlogContact() {
  return <PageCta id="blog-contact-title" variant="editorial" title="Une idée à mettre en vidéo ?"
    body="Devis gratuit, réponse en moins de 24 h."
    href="/contact" action="Demander un devis gratuit" secondary={{ href: '/#services', label: 'Nos services' }} />;
}
