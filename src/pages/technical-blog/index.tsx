import React, { useState, useMemo, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Icon from '../../components/AppIcon';
import BlogCard from './components/BlogCard';
import FeaturedArticle from './components/FeaturedArticle';
import CategoryFilter from './components/CategoryFilter';
import SearchBar from './components/SearchBar';
import NewsletterSection from './components/NewsletterSection';
import ResourcesSection from './components/ResourcesSection';
import ArticleReader from './components/ArticleReader';
import articles from './data/articles';

const TechnicalBlog = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [visibleCount, setVisibleCount] = useState(6);
  const [requestedSlug, setRequestedSlug] = useState(() => {
    if (typeof window === 'undefined') return '';
    try { return new URLSearchParams(window.location.hash.slice(1)).get('article') || ''; }
    catch { return ''; }
  });
  useEffect(() => {
    const syncArticle = () => {
      try { setRequestedSlug(new URLSearchParams(window.location.hash.slice(1)).get('article') || ''); }
      catch { setRequestedSlug(''); }
    };
    window.addEventListener('hashchange', syncArticle);
    return () => window.removeEventListener('hashchange', syncArticle);
  }, []);
  useEffect(() => { setVisibleCount(6); }, [activeCategory, searchQuery]);
  const selectedArticle = articles.find(article => article.slug === requestedSlug);
  const normalizedSearch = searchQuery.trim().toLowerCase();
  const showFeatured = !normalizedSearch && activeCategory === 'All';

  const IntroHeading = requestedSlug ? 'h2' : 'h1';

  const categories = ['All', 'Full-Stack', 'Performance', 'Architecture', 'DevOps', 'Frontend', 'Backend'];

  const filteredArticles = useMemo(() => {
    return articles?.filter((article) => {
      const matchesCategory = activeCategory === 'All' || article?.category === activeCategory;
      const matchesSearch = normalizedSearch === '' ||
      article?.title?.toLowerCase()?.includes(normalizedSearch) ||
      article?.excerpt?.toLowerCase()?.includes(normalizedSearch) ||
      article?.tags?.some((tag) => tag?.toLowerCase()?.includes(normalizedSearch));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, normalizedSearch]);

  const featuredArticle = articles?.find((article) => article?.featured);
  const regularArticles = filteredArticles.filter(article => !showFeatured || !article.featured);

  return (
    <>
      <Helmet>
        <title>{selectedArticle ? `${selectedArticle.title} | Mr Mike Technologies` : 'Technical Blog | Mr Mike Technologies'}</title>
        <meta name="description" content="Expert insights on React, Node.js, system architecture, and production-grade development. Learn from real-world implementations and industry best practices." />
        <meta name="keywords" content="React tutorials, Node.js guides, web development, system architecture, performance optimization, technical blog" />
        <meta name="author" content="Oforka Michael Chinonso" />
        <meta property="og:site_name" content="Mr Mike Technologies" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={selectedArticle ? `${selectedArticle.title} | Mr Mike Technologies` : 'Technical Blog | Mr Mike Technologies'} />
        <meta property="og:description" content="Practical articles on React, Node.js, web development, system architecture, and software performance." />
        <meta property="og:url" content="https://mr-mike-dev.vercel.app/technical-blog" />
        <meta property="og:image" content="https://mr-mike-dev.vercel.app/assets/images/my-pic6.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://mr-mike-dev.vercel.app/technical-blog" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-20 pb-12">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <Breadcrumbs />

            <ArticleReader article={selectedArticle} articles={articles} requestedSlug={requestedSlug} />

            <section className="mb-12 md:mb-16">
              <div className="text-center mb-8 md:mb-12">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/10">
                    <Icon name="BookOpen" size={32} color="var(--color-primary)" />
                  </div>
                </div>
                <IntroHeading className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-foreground mb-4">
                  Technical Insights & Industry Perspectives
                </IntroHeading>
                <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
                  Production-proven strategies, architectural patterns, and real-world solutions from building scalable applications. Learn from implementations that matter.
                </p>
              </div>

              <div className="flex flex-col lg:flex-row gap-4 md:gap-6 mb-8">
                <div className="flex-1">
                  <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
                </div>
              </div>

              <CategoryFilter
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory} />

            </section>

            {featuredArticle && showFeatured &&
            <section className="mb-12 md:mb-16">
                <FeaturedArticle article={featuredArticle} />
              </section>
            }

            <section id="articles" className="mb-12 md:mb-16 scroll-mt-28">
              <div className="flex items-center justify-between mb-6 md:mb-8">
                <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground">
                  {searchQuery ? 'Search Results' : activeCategory === 'All' ? 'Latest Articles' : `${activeCategory} Articles`}
                </h2>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon name="FileText" size={16} />
                  <span>{regularArticles?.length} {regularArticles?.length === 1 ? 'article' : 'articles'}</span>
                </div>
              </div>

              {regularArticles?.length > 0 ?
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {regularArticles.slice(0, visibleCount).map((article) =>
                <BlogCard key={article?.id} article={article} />
                )}
                </div> :

              <div className="text-center py-12 md:py-16">
                  <div className="flex justify-center mb-4">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-muted">
                      <Icon name="Search" size={32} className="text-muted-foreground" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold font-heading text-foreground mb-2">
                    No articles found
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your search or filter criteria
                  </p>
                  <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('All');
                  }}
                  className="px-6 py-3 rounded-lg font-medium bg-primary text-primary-foreground hover:shadow-lg transition-all duration-300">

                    Clear Filters
                  </button>
                </div>
              }
            </section>

            {visibleCount < regularArticles.length && (
              <div className="mb-12 text-center">
                <p className="mb-3 text-sm text-muted-foreground" role="status">Showing {Math.min(visibleCount, regularArticles.length)} of {regularArticles.length} articles</p>
                <button type="button" onClick={() => setVisibleCount(count => count + 6)} className="rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground">Load more articles</button>
              </div>
            )}

            <section className="mb-12 md:mb-16">
              <ResourcesSection />
            </section>

            <section>
              <NewsletterSection />
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </>);

};

export default TechnicalBlog;