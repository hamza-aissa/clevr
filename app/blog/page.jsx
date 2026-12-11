import { withBasePath } from '../../lib/paths.js';
import SiteHeader from '../../components/layout/site-header.jsx';
import SiteFooter from '../../components/layout/site-footer.jsx';
import BlogHero from '../../components/blog/blog-hero.jsx';
import BlogPostLayout from '../../components/blog/blog-post-layout.jsx';
import PageCta from '../../components/ui/page-cta.jsx';
import { blogPosts } from '../../lib/blog.js';

export const metadata = {
  title: 'Actualités | Stratégie, contenu et projets — Clevr',
  description: 'Des réflexions de Clevr Agency sur la stratégie, la création de contenu et les projets.'
};

export default function BlogPage() {
  return (
    <main className="page-frame inner-page blog-page z-[1] min-h-[100svh] [transform-origin:center_top] [background:var(--surface)] text-black [&.is-previous-page]:z-0 [&.is-next-page]:top-0 [&.is-next-page]:right-0 [&.is-next-page]:bottom-0 [&.is-next-page]:left-0 [&.is-next-page]:z-[40] [.page-frame&]:[background:var(--surface)] [.page-frame&]:text-foreground">
      <SiteHeader />
      <BlogHero />
      <BlogPostLayout posts={blogPosts} />
      <PageCta prompt="Une réflexion à partager ?" href={withBasePath("/contact")} title="Ouvrons la conversation" action="Nous écrire" />
      <SiteFooter variant="news" />
    </main>
  );
}
