import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Mail, Search } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, ScrollRevealLine } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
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

export const BlogPage: React.FC = () => {
  usePageMeta(
    'Blog & Insights',
    'Engineering guides, WebGPU AI tutorials, responsive 3D web techniques, and business digitalization insights from Yazhven Technologies.',
    { structuredData: buildBlogSchemas(blogArticlesData) },
  );

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedSlug, setExpandedSlug] = useState<string | null>(blogArticlesData[0]?.slug ?? null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const filtered = blogArticlesData.filter((article) => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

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
            Blog &amp; Insights
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Engineering <span className="text-violet-600">Articles &amp; Guides</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Practical architecture notes covering WebGPU AI, responsive 3D websites, mobile telemetry, and custom business software.
          </p>
        </PageHeroReveal>

        <ScrollRevealLine />

        {/* Search & Filter */}
        <FadeUp className="space-y-4">
          <div className="relative max-w-xl mx-auto">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-md border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? 'bg-[#1E1B4B] text-[#38BDF8]'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-violet-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeUp>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((article, idx) => {
            const isOpen = expandedSlug === article.slug;
            return (
              <FadeUp
                key={article.slug}
                delay={idx * 0.04}
                className="bg-white rounded-lg border border-slate-200 p-6 sm:p-7 space-y-4 shadow-xs"
              >
                <div id={article.slug} className="flex items-center justify-between gap-2">
                  <Badge variant="cyan" size="sm">
                    {article.category}
                  </Badge>
                  <span className="text-[11px] font-mono text-slate-500">
                    {article.publishedAt} · {article.readTime}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900">{article.title}</h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{article.excerpt}</p>

                {isOpen && (
                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    {article.sections.map((sec) => (
                      <div key={sec.heading} className="space-y-1">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-sky-600">
                          {sec.heading}
                        </h3>
                        <p className="text-xs text-slate-700 leading-relaxed">{sec.body}</p>
                      </div>
                    ))}
                    {article.relatedLinks && article.relatedLinks.length > 0 && (
                      <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-3">
                        {article.relatedLinks.map((rel) => (
                          <Link
                            key={rel.to}
                            to={rel.to}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:underline"
                          >
                            <span>{rel.label}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setExpandedSlug(isOpen ? null : article.slug)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-violet-900"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{isOpen ? 'Collapse Article' : 'Read Full Article'}</span>
                </button>
              </FadeUp>
            );
          })}
        </div>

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

