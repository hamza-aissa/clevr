export default function ArticleHeader({ post }) {
  return (
    <header className="blog-article-header max-w-[900px] mb-[55px] [&_h1]:text-[clamp(48px,8vw,112px)] [&_h1]:font-semibold [&_h1]:leading-[.94] [&_h1]:tracking-[-.07em] [&_h1]:my-[18px] [&_h1]:mx-[0] narrow:[&_h1]:text-[14vw] [&>p]:max-w-[650px] [&>p]:text-muted [&>p]:text-[length:var(--copy-size)] [&>p]:leading-[1.65] narrow:[&>p]:text-[length:var(--copy-size)]">
      <span className="blog-category text-green text-[10px] font-bold tracking-[.12em] uppercase">{post.category}</span>
      <h1>{post.title}</h1>
      <p>{post.excerpt}</p>
    </header>
  );
}
