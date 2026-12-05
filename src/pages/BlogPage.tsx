import React, { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Layers, Mail, Search } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, ScrollRevealLine } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { contentPillarsData, getCategorySlug } from '../data/contentClusters';
import { blogArticlesData } from '../data/insightsAndFaq';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBlogSchemas } from '../lib/seoSchema';

const CATEGORIES = [
  'All',
  'Web Development',
  'Mobile App Development',
  'AI and Technology',
  'Business Digitalization',
  'Software Solutions',
  'Tutorials and Guides',
] as const;

const ARTICLES_PER_PAGE = 6;

export const BlogPage: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const publishedArticles = blogArticlesData.filter(
    (a) => (a.status ?? 'published') === 'published',
  );

  const matchedCategory =
    categorySlug
      ? CATEGORIES.find((c) => c !== 'All' && getCategorySlug(c) === categorySlug) ?? 'All'
      : 'All';

  const [selectedCategory, setSelectedCategory] = useState<string>(matchedCategory);
  const [searchTerm, setSearchTerm] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const activeCategory = categorySlug ? matchedCategory : selectedCategory;

  const filtered = publishedArticles.filter((article) => {
    const matchesCategory = activeCategory === 'All' || article.category === activeCategory;
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      (article.targetKeyword ?? '').toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const isSearching = searchTerm.trim().length > 0;
  const pageParam = Math.max(1, Number.parseInt(searchParams.get('page') || '1', 10) || 1);
  const totalPages = Math.max(1, Math.ceil(filtered.length / ARTICLES_PER_PAGE));
  const currentPage = Math.min(pageParam, totalPages);

  const displayedArticles = isSearching
    ? filtered
    : filtered.slice((currentPage - 1) * ARTICLES_PER_PAGE, currentPage * ARTICLES_PER_PAGE);

  const basePath = categorySlug ? `/blog/category/${categorySlug}` : '/blog';

  usePageMeta(
    categorySlug && activeCategory !== 'All' ? `${activeCategory} Articles` : 'Blog & Insights',
    categorySlug && activeCategory !== 'All'
      ? `Original ${activeCategory.toLowerCase()} guides, pricing breakdowns, and engineering articles from Yazhven Technologies.`
      : 'Engineering guides, website & app pricing in India, WebGPU AI tutorials, and software consulting insights from Yazhven Technologies.',
    {
      canonicalPath: currentPage > 1 ? `${basePath}?page=${currentPage}` : basePath,
      pagination: {
        prev: currentPage > 1 ? (currentPage === 2 ? basePath : `${basePath}?page=${currentPage - 1}`) : undefined,
        next: currentPage < totalPages ? `${basePath}?page=${currentPage + 1}` : undefined,
      },
      structuredData: buildBlogSchemas(displayedArticles),
    },
  );

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  }

  return (
    <PageContainer>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-14">
        <PageHeroReveal className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="cyan" dot size="md">
            {categorySlug && activeCategory !== 'All'
              ? `Category · ${activeCategory}`
              : 'Blog & Insights'}
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            {categorySlug && activeCategory !== 'All' ? (
              activeCategory.endsWith('Guides') ? (
                <>
                  {activeCategory.replace(/\s+Guides$/, '')}{' '}
                  <span className="text-violet-600">Guides</span>
                </>
              ) : (
                <>
                  {activeCategory} <span className="text-violet-600">Guides</span>
                </>
              )
            ) : (
              <>
                Engineering <span className="text-violet-600">Articles &amp; Guides</span>
              </>
            )}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Practical guides covering website &amp; app development costs in India, SaaS architecture, WebGPU AI, mobile telemetry, and custom business software.
          </p>
        </PageHeroReveal>

        <ScrollRevealLine />

        {/* Search & Crawl-Friendly Category Navigation */}
        <FadeUp className="space-y-4">
          <div className="relative max-w-xl mx-auto">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                if (searchParams.get('page')) {
                  setSearchParams({});
                }
              }}
              placeholder="Search articles, cost guides, or tech topics..."
              className="w-full rounded-md border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat;
              const targetHref = cat === 'All' ? '/blog' : `/blog/category/${getCategorySlug(cat)}`;
              return (
                <Link
                  key={cat}
                  to={targetHref}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition ${
                    isSelected
                      ? 'bg-[#1E1B4B] text-[#38BDF8]'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-violet-400'
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </div>
        </FadeUp>

        {/* Articles Grid Linking to Dedicated /blog/:slug Pages */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedArticles.map((article, idx) => (
            <FadeUp
              key={article.slug}
              delay={idx * 0.04}
              className="bg-white rounded-lg border border-slate-200 p-6 sm:p-7 space-y-4 shadow-xs flex flex-col justify-between hover:border-violet-400/70 transition-colors"
            >
              <div className="space-y-3">
                <div id={article.slug} className="flex items-center justify-between gap-2">
                  <Badge variant="cyan" size="sm">
                    {article.pillar ?? article.category}
                  </Badge>
                  <span className="text-[11px] font-mono text-slate-500">
                    {article.updatedAt ?? article.publishedAt} · {article.readTime}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                  <Link to={`/blog/${article.slug}`} className="hover:text-violet-700 transition-colors">
                    {article.title}
                  </Link>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{article.excerpt}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <Link
                  to={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-violet-900"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-[11px] text-slate-500">
                  By {article.author?.name ?? 'Sanjeeva Moorthy M'}
                </span>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Pagination Controls */}
        {!isSearching && totalPages > 1 && (
          <nav aria-label="Blog pagination" className="flex flex-wrap items-center justify-center gap-2">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => setSearchParams(pageNum === 1 ? {} : { page: String(pageNum) })}
                aria-current={pageNum === currentPage ? 'page' : undefined}
                className={`rounded-md px-3.5 py-1.5 text-xs font-bold border transition ${
                  pageNum === currentPage
                    ? 'bg-[#1E1B4B] text-[#38BDF8] border-[#1E1B4B]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-violet-400'
                }`}
              >
                Page {pageNum}
              </button>
            ))}
          </nav>
        )}

        {/* 10-Pillar Topical Authority Cluster Directory */}
        <FadeUp className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                <Layers className="w-4 h-4" />
                <span>Topic Cluster Architecture</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                10 Core Engineering &amp; Consulting Content Pillars
              </h2>
            </div>
            <Link to="/services" className="text-xs font-bold text-violet-700 hover:underline">
              Explore All Service Pillars →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {contentPillarsData.map((cluster) => (
              <div
                key={cluster.id}
                className="rounded-lg border border-slate-200 bg-[#F8FAFF] p-4 space-y-2"
              >
                <Link
                  to={cluster.pillarPath}
                  className="text-sm font-bold text-slate-900 hover:text-violet-700 inline-flex items-center gap-1"
                >
                  <span>{cluster.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-sky-600" />
                </Link>
                <p className="text-xs text-slate-600 leading-relaxed">{cluster.summary}</p>
                <ul className="space-y-1 pt-1 border-t border-slate-200/70">
                  {cluster.clusterTopics.map((topic) => (
                    <li key={topic} className="text-[11px] text-slate-700">
                      • {topic}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* Newsletter Subscription */}
        <FadeUp className="bg-[#1E1B4B] text-white rounded-lg border border-violet-500/30 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-lg">
            <div className="flex items-center gap-2 text-[#38BDF8] text-xs font-mono font-bold uppercase">
              <Mail className="w-4 h-4" />
              <span>Engineering Newsletter</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white">Stay ahead of practical web &amp; AI patterns</h2>
            <p className="text-xs text-slate-300">Occasional technical notes—no spam, unsubscribe anytime.</p>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 rounded-md border border-violet-400/40 bg-[#251E54] px-4 py-2.5 text-xs font-semibold text-[#38BDF8]">
              <CheckCircle2 className="w-4 h-4" />
              <span>Subscribed to Yazhven Insights!</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-wrap gap-2 w-full md:w-auto">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="you@company.com"
                className="min-w-0 flex-1 md:w-64 rounded-md border border-violet-500/30 bg-[#251E54] px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none"
              />
              <Button
                type="submit"
                variant="cyan"
                size="sm"
                className="bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] border-[#38BDF8]"
              >
                Subscribe
              </Button>
            </form>
          )}
        </FadeUp>
      </div>
    </PageContainer>
  );
};
