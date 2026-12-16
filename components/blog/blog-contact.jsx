import PageCta from '../ui/page-cta.jsx';

export default function BlogContact() {
  return <PageCta id="blog-contact-title" variant="editorial" title="Une idée à mettre en pratique ?"
    body="Les réflexions prennent leur sens dans votre activité. Parlons des contenus et des messages qui pourraient vous être utiles."
    href="/contact" action="Parlons de votre projet" secondary={{ href: '/#services', label: 'Explorer nos services' }} />;
}
