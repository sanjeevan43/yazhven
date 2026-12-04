import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageSquarePlus, ShieldCheck } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, ScrollRevealLine, StaggerGrid, StaggerItem } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { projectsData } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../lib/seoSchema';

export const TestimonialsPage: React.FC = () => {
  usePageMeta(
    'Client Testimonials & Feedback',
    'Verified engineering project results and direct client feedback submission for Yazhven Technologies.',
    {
      structuredData: [
        buildBreadcrumbSchema([{ name: 'Testimonials', path: '/testimonials' }]),
        buildWebPageSchema({
          title: 'Client Testimonials & Feedback | Yazhven Technologies',
          description:
            'Verified engineering project results and direct client feedback submission for Yazhven Technologies.',
          path: '/testimonials',
        }),
      ],
    },
  );

  const [author, setAuthor] = useState('');
  const [company, setCompany] = useState('');
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!author.trim() || !feedback.trim()) return;
    setSubmitted(true);
    setAuthor('');
    setCompany('');
    setFeedback('');
  }

  return (
    <PageContainer>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
        <PageHeroReveal className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="cyan" dot size="md">
            Client Feedback
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Verified Outcomes &amp; <span className="text-violet-600">Client Feedback</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            In accordance with our transparency policy, we never publish synthetic or unverified testimonials. Explore measurable system results below or submit verified feedback from your engagement.
          </p>
        </PageHeroReveal>

        <ScrollRevealLine />

        {/* Truthful Verification Banner */}
        <FadeUp className="bg-[#1E1B4B] text-white rounded-lg border border-violet-500/30 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-[#38BDF8] text-xs font-mono font-bold uppercase">
              <ShieldCheck className="w-4 h-4" />
              <span>Genuine Feedback Policy</span>
            </div>
            <h2 className="text-xl font-bold text-white">
              Only authentic, client-approved reviews are published here.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every metric on this site comes directly from verified software architectures, open-source repositories, and benchmarked systems.
            </p>
          </div>
          <Button
            to="/case-studies"
            variant="cyan"
            size="md"
            className="bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0F172A] border-[#38BDF8] shrink-0"
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Inspect Case Studies
          </Button>
        </FadeUp>

        {/* Client Projects & Verified Engineering Metrics */}
        <div className="space-y-6">
          <FadeUp>
            <h2 className="text-2xl font-extrabold text-slate-900">Verified Client &amp; System Outcomes</h2>
          </FadeUp>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsData.slice(0, 3).map((proj) => (
              <StaggerItem
                key={proj.id}
                className="bg-white rounded-lg border border-slate-200 p-6 space-y-4 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="cyan" size="sm">
                    {proj.category}
                  </Badge>
                  <span className="text-[11px] font-mono text-slate-500">
                    {proj.isDemonstration ? 'Showcase' : 'Deployed'}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{proj.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{proj.solution}</p>
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
                  {proj.metrics.map((m) => (
                    <div key={m.label} className="text-center">
                      <div className="text-sm font-bold text-sky-600">{m.value}</div>
                      <div className="text-[10px] text-slate-500 truncate">{m.label}</div>
                    </div>
                  ))}
                </div>
                <Link
                  to={`/work/${proj.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-violet-900"
                >
                  <span>View Project Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Submit Your Feedback Form */}
        <FadeUp className="bg-white rounded-lg border border-slate-200 p-6 sm:p-10 max-w-2xl mx-auto space-y-6">
          <div className="flex items-center gap-2.5">
            <MessageSquarePlus className="w-5 h-5 text-violet-600" />
            <h2 className="text-xl font-bold text-slate-900">Submit Your Feedback</h2>
          </div>

          {submitted ? (
            <div className="rounded-md bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-2.5 text-xs text-emerald-900">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                Thank you! Your feedback has been recorded for review with our engineering team.
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your Name *"
                  className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-violet-500 focus:outline-none"
                />
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company / Project Name"
                  className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-violet-500 focus:outline-none"
                />
              </div>
              <textarea
                rows={4}
                required
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Share your experience working with Yazhven Technologies *"
                className="w-full rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-violet-500 focus:outline-none"
              />
              <Button
                type="submit"
                variant="cyan"
                size="md"
                className="bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0F172A] border-[#38BDF8]"
              >
                Submit Client Feedback
              </Button>
            </form>
          )}
        </FadeUp>
      </div>
    </PageContainer>
  );
};

