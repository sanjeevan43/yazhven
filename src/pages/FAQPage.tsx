import React, { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, ScrollRevealLine } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { faqCategoriesData } from '../data/insightsAndFaq';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBreadcrumbSchema, buildFaqSchema } from '../lib/seoSchema';

export const FAQPage: React.FC = () => {
  usePageMeta(
    'Frequently Asked Questions (FAQ)',
    'Answers to common questions about Yazhven Technologies, websites, mobile apps, custom software, pricing, hosting, and support.',
    {
      structuredData: [
        buildBreadcrumbSchema([{ name: 'FAQ', path: '/faq' }]),
        buildFaqSchema(faqCategoriesData.flatMap((cat) => cat.items)),
      ],
    },
  );

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();
  const visibleCategories = faqCategoriesData
    .filter((cat) => activeCategory === 'all' || cat.id === activeCategory)
    .map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (item) =>
          !normalizedQuery ||
          item.question.toLowerCase().includes(normalizedQuery) ||
          item.answer.toLowerCase().includes(normalizedQuery),
      ),
    }))
    .filter((cat) => cat.items.length > 0);

  return (
    <PageContainer>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
        <PageHeroReveal className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="cyan" dot size="md">
            FAQ
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked <span className="text-violet-600">Questions</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Clear answers covering websites, mobile apps, custom software, pricing, hosting, maintenance, and contracts.
          </p>
        </PageHeroReveal>

        <ScrollRevealLine />

        {/* Search + Category Pills */}
        <FadeUp className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (e.g., hosting, WebGPU, revisions, timeline)..."
              className="w-full rounded-md border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition ${
                activeCategory === 'all'
                  ? 'bg-[#1E1B4B] text-[#38BDF8]'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-violet-400'
              }`}
            >
              All Categories (9)
            </button>
            {faqCategoriesData.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition ${
                  activeCategory === cat.id
                    ? 'bg-[#1E1B4B] text-[#38BDF8]'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-violet-400'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </FadeUp>

        {/* FAQ Categories */}
        <div className="space-y-8">
          {visibleCategories.map((cat, idx) => (
            <FadeUp
              key={cat.id}
              delay={Math.min(idx * 0.04, 0.2)}
              className="bg-white rounded-lg border border-slate-200 p-6 sm:p-8 space-y-4"
            >
              <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
                {cat.title}
              </h2>
              <div className="space-y-4">
                {cat.items.map((item) => (
                  <div key={item.question} className="space-y-1">
                    <h3 className="text-sm font-bold text-slate-900">{item.question}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.answer}</p>
                  </div>
                ))}
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp className="bg-[#1E1B4B] rounded-lg border border-violet-500/30 p-8 text-center space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">Still have a question?</h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Ask our in-browser AI assistant or send your technical question directly to our team.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              to="/contact"
              variant="cyan"
              size="md"
              className="bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0F172A] border-[#38BDF8]"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Contact Support
            </Button>
            <Button to="/assistant" variant="outline" size="md">
              Ask Yazhven AI
            </Button>
          </div>
        </FadeUp>
      </div>
    </PageContainer>
  );
};

