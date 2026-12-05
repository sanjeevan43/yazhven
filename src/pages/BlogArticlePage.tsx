import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  Layers,
  ListOrdered,
  Share2,
  User,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, ScrollRevealLine } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { getCategorySlug } from '../data/contentClusters';
import { blogArticlesData } from '../data/insightsAndFaq';
import { usePageMeta, SITE_ORIGIN } from '../hooks/usePageMeta';
import { buildBlogArticleSchemas } from '../lib/seoSchema';
import { NotFoundPage } from './NotFoundPage';

export const BlogArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = blogArticlesData.find(
    (item) => item.slug === slug && (item.status ?? 'published') === 'published',
  );
  const [copied, setCopied] = useState(false);

  usePageMeta(
    article ? article.seoTitle ?? article.title : 'Article Not Found',
    article
      ? article.metaDescription ?? article.excerpt
      : 'The requested article could not be found in Yazhven Engineering Insights.',
    article
      ? {
          ogType: 'article',
          ogImage: article.featuredImage,
          ogImageAlt: article.featuredImageAlt ?? `${article.title} editorial visual`,
          keywords: [article.targetKeyword, ...(article.secondaryKeywords ?? [])]
            .filter(Boolean)
            .join(', '),
          structuredData: buildBlogArticleSchemas(article),
        }
      : { robots: 'noindex, nofollow' },
  );

  if (!article) {
    return <NotFoundPage />;
  }

  const authorName = article.author?.name ?? 'Sanjeeva Moorthy M';
  const authorRole = article.author?.role ?? 'Founder & Lead Software Architect';
  const authorProfile = article.author?.profilePath ?? '/team';
  const updatedAt = article.updatedAt ?? article.publishedAt;
  const categorySlug = getCategorySlug(article.category);
  const articleUrl = `${SITE_ORIGIN}/blog/${article.slug}`;

  const relatedArticles = blogArticlesData
    .filter((candidate) => candidate.slug !== article.slug && (candidate.status ?? 'published') === 'published')
    .sort((a, b) => {
      const aPreferred = article.relatedSlugs?.includes(a.slug) ? 2 : a.category === article.category ? 1 : 0;
      const bPreferred = article.relatedSlugs?.includes(b.slug) ? 2 : b.category === article.category ? 1 : 0;
      return bPreferred - aPreferred;
    })
    .slice(0, 3);

  function handleCopyLink() {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(articleUrl).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <PageContainer>
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <Link to="/" className="hover:text-violet-700 font-medium">
            Home
          </Link>
          <span>/</span>
          <Link to="/blog" className="hover:text-violet-700 font-medium">
            Blog &amp; Insights
          </Link>
          <span>/</span>
          <Link to={`/blog/category/${categorySlug}`} className="hover:text-violet-700 font-medium">
            {article.category}
          </Link>
        </nav>

        {/* Article Header */}
        <PageHeroReveal className="space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="cyan" dot size="md">
              {article.pillar ?? article.category}
            </Badge>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 bg-slate-100 px-2.5 py-1 rounded-sm">
              <Clock className="w-3.5 h-3.5 text-violet-600" />
              {article.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">{article.excerpt}</p>

          {/* Author & Dates Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-slate-200 py-4 text-xs text-slate-600">
            <Link to={authorProfile} className="inline-flex items-center gap-2.5 group">
              <div className="h-9 w-9 rounded-full bg-[#1E1B4B] text-[#38BDF8] flex items-center justify-center">
                <User className="w-4 h-4" />
              </div>
              <div>
                <span className="block font-bold text-slate-900 group-hover:text-violet-700">
                  {authorName}
                </span>
                <span className="text-[11px] text-slate-500">{authorRole}</span>
              </div>
            </Link>

            <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-sky-600" />
                Published: {article.publishedAt}
              </span>
              <span>Updated: {updatedAt}</span>
            </div>
          </div>
        </PageHeroReveal>

        {article.featuredImage && (
          <FadeUp className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-xs">
            <img
              src={article.featuredImage}
              alt={article.featuredImageAlt ?? article.title}
              width={800}
              height={448}
              loading="eager"
              decoding="async"
              className="w-full aspect-video object-cover"
            />
          </FadeUp>
        )}

        <ScrollRevealLine />

        {/* Table of Contents */}
        <FadeUp className="rounded-xl border border-slate-200 bg-[#F8FAFF] p-6 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
            <ListOrdered className="w-4 h-4" />
            <span>In This Guide</span>
          </div>
          <ul className="space-y-1.5">
            {article.sections.map((sec, idx) => (
              <li key={sec.heading}>
                <a
                  href={`#section-${idx + 1}`}
                  className="text-xs sm:text-sm font-medium text-slate-700 hover:text-violet-700 hover:underline"
                >
                  {idx + 1}. {sec.heading}
                </a>
              </li>
            ))}
          </ul>
        </FadeUp>

        {/* Main Sections */}
        <div className="space-y-8">
          {article.sections.map((sec, idx) => (
            <section
              key={sec.heading}
              id={`section-${idx + 1}`}
              className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-3 shadow-xs scroll-mt-28"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{sec.heading}</h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>

        {/* Credible External References */}
        {article.references && article.references.length > 0 && (
          <FadeUp className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Technical References &amp; Standards
            </h2>
            <ul className="space-y-1.5">
              {article.references.map((ref) => (
                <li key={ref.url}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:underline"
                  >
                    <span>{ref.label}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </FadeUp>
        )}

        {/* Contextual Service Conversion CTA */}
        <FadeUp className="bg-[#1E1B4B] text-white rounded-xl border border-violet-500/30 p-7 sm:p-9 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#38BDF8]">
              <Layers className="w-4 h-4" />
              <span>Recommended Engineering Path</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              Planning a project in {article.pillar ?? article.category}?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Explore transparent INR pricing tiers or discuss your architecture directly with our Tamil Nadu engineering team.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              to={`/contact?service=${encodeURIComponent(article.pillar ?? article.category)}`}
              variant="cyan"
              size="md"
              className="bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0F172A] border-[#38BDF8]"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Discuss Your Software Project
            </Button>
            {article.relatedLinks?.map((rel) => (
              <Link
                key={rel.to}
                to={rel.to}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:border-[#38BDF8] transition-colors"
              >
                <span>{rel.label}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </FadeUp>

        {/* Share Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Articles</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-violet-400"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link Copied' : 'Copy Article Link'}</span>
            </button>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-violet-400"
            >
              Share on LinkedIn
            </a>
          </div>
        </div>

        {/* Related Articles Cluster */}
        {relatedArticles.length > 0 && (
          <FadeUp className="space-y-5 pt-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Related Guides in This Topic Cluster
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/blog/${rel.slug}`}
                  className="group bg-white rounded-lg border border-slate-200 p-5 space-y-2.5 shadow-xs hover:border-violet-400/70 transition-colors"
                >
                  <Badge variant="neutral" size="sm">
                    {rel.category}
                  </Badge>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-violet-700">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2">{rel.excerpt}</p>
                </Link>
              ))}
            </div>
          </FadeUp>
        )}
      </article>
    </PageContainer>
  );
};
