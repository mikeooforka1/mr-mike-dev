import type { Article } from '../../../types/content';
import React, { useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';

const ArticleReader = ({ article, articles, requestedSlug }: { article?: Article | undefined; articles: Article[]; requestedSlug: string }) => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!requestedSlug) return;
    titleRef.current?.focus({ preventScroll: true });
    titleRef.current?.scrollIntoView({ block: 'start' });
  }, [requestedSlug]);
  if (!requestedSlug) return null;
  if (!article) return (
    <section className="mb-12 rounded-lg border border-border bg-card p-6">
      <h1 ref={titleRef} tabIndex={-1} className="scroll-mt-28 text-2xl font-bold">Article not found</h1>
      <p className="my-4 text-muted-foreground">This article link is unavailable. Browse the articles below to keep reading.</p>
      <a href="#articles" className="text-primary underline">Back to all articles</a>
    </section>
  );
  const related = articles.filter(item => item.id !== article.id)
    .map(item => ({ ...item, score: (item.category === article.category ? 3 : 0) + item.tags.filter(tag => article.tags.includes(tag)).length }))
    .sort((a, b) => b.score - a.score).slice(0, 3);
  return (
    <article className="mb-12 rounded-lg border border-border bg-card p-5 md:p-10" aria-labelledby="article-title">
      <div className="mx-auto max-w-3xl">
        <a href="#articles" className="mb-6 inline-flex items-center gap-2 text-primary hover:underline"><Icon name="ArrowLeft" size={18} /> Back to articles</a>
        <p className="mb-3 text-sm text-primary">{article.category} · {article.readTime} min read</p>
        <h1 id="article-title" ref={titleRef} tabIndex={-1} className="scroll-mt-28 text-3xl font-bold leading-tight text-foreground md:text-4xl">{article.title}</h1>
        <p className="my-4 text-sm text-muted-foreground">{article.author} · {article.date}</p>
        {article.sections.map((section, index) => (
          <section key={section.heading} className="mb-8" aria-labelledby={`article-section-${index}`}>
            <h2 id={`article-section-${index}`} className="mb-4 text-xl font-bold text-foreground md:text-2xl">{section.heading}</h2>
            {section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex} className="mb-4 leading-relaxed text-muted-foreground">{paragraph}</p>)}
            {section.code && <pre className="my-5 max-w-full overflow-x-auto rounded-lg border border-border bg-muted p-4 text-sm leading-relaxed text-foreground"><code>{section.code}</code></pre>}
            {section.checklist && <ul className="list-disc space-y-2 pl-6 text-muted-foreground">{section.checklist.map(item => <li key={item}>{item}</li>)}</ul>}
          </section>
        ))}
        <section className="border-t border-border pt-6">
          <h2 className="mb-3 text-xl font-bold">Documentation and further reading</h2>
          <ul className="list-disc space-y-2 pl-6">{article.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="break-words text-primary underline">{source.title} (opens in a new tab)</a></li>)}</ul>
        </section>
        <section className="mt-8 border-t border-border pt-6">
          <h2 className="mb-4 text-xl font-bold">Continue reading</h2>
          <ul className="space-y-3">{related.map(item => <li key={item.id}><a href={`#article=${encodeURIComponent(item.slug)}`} className="text-primary hover:underline">{item.title} →</a></li>)}</ul>
        </section>
      </div>
    </article>
  );
};
export default ArticleReader;
