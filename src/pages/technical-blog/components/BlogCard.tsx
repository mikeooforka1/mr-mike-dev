import type { Article } from '../../../types/content';
import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const BlogCard = ({ article, featured = false }: { article: Article; featured?: boolean }) => {
  const [imageFailed, setImageFailed] = useState(false);
  if (!article) return null;
  const href = `#article=${encodeURIComponent(article.slug)}`;
  return (
    <article className={`flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card ${featured ? 'md:grid md:grid-cols-2' : ''}`}>
      <a href={href} tabIndex={-1} aria-hidden="true" className="block bg-muted">
        {!imageFailed && article.image ? (
          <img src={article.image} alt="" loading="lazy" onError={() => setImageFailed(true)} className="h-52 w-full object-cover md:h-full md:min-h-52" />
        ) : <div className="flex h-52 items-center justify-center"><Icon name="BookOpen" size={48} /></div>}
      </a>
      <div className="flex min-w-0 flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="font-medium text-primary">{article.category}</span>
          <span>{article.readTime} min read</span>
          <span>{article.difficulty}</span>
        </div>
        <h2 className={`${featured ? 'text-2xl md:text-3xl' : 'text-xl'} mb-3 font-bold font-heading`}>
          <a href={href} className="text-foreground hover:text-primary focus-visible:underline">{article.title}</a>
        </h2>
        <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
        <div className="mb-4 flex flex-wrap gap-2">
          {article.tags.map(tag => <span key={tag} className="rounded bg-muted px-2 py-1 text-xs text-muted-foreground">{tag}</span>)}
        </div>
        <p className="mb-4 text-xs text-muted-foreground">{article.author} · {article.date}</p>
        <a href={href} aria-label={`Read full article: ${article.title}`} className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
          Read full article <Icon name="ArrowRight" size={18} />
        </a>
      </div>
    </article>
  );
};
export default BlogCard;
