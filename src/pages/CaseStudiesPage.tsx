import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, ParallaxPanel, ScrollRevealLine } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ProjectInterfacePreview } from '../components/work/ProjectInterfacePreview';
import { projectsData } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../lib/seoSchema';

export const CaseStudiesPage: React.FC = () => {
  usePageMeta(
    'Case Studies',
    'Technical case studies detailing client challenges, engineering strategy, architecture, and measurable results by Yazhven Technologies.',
    {
      structuredData: [
        buildBreadcrumbSchema([{ name: 'Case Studies', path: '/case-studies' }]),
        buildWebPageSchema({
          title: 'Case Studies | Yazhven Technologies',
          description:
            'Technical case studies detailing client challenges, engineering strategy, architecture, and measurable results by Yazhven Technologies.',
          path: '/case-studies',
          type: 'CollectionPage',
        }),
      ],
    },
  );

  return (
    <PageContainer>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
        <PageHeroReveal className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="cyan" dot size="md">
            Case Studies
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            How We Solve <span className="text-violet-600">Real Business Problems</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            In-depth breakdowns covering client background, business challenges, technical strategy, implementation, and verified results.
          </p>
        </PageHeroReveal>

        <ScrollRevealLine />

        <div className="space-y-10">
          {projectsData.map((study, idx) => (
            <FadeUp
              key={study.id}
              delay={idx * 0.05}
              className="bg-white rounded-lg border border-slate-200 p-6 sm:p-10 shadow-subtle space-y-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="neutral" size="sm">
                    Case Study 0{idx + 1}
                  </Badge>
                  <Badge variant="cyan" size="sm" dot>
                    {study.category}
                  </Badge>
                </div>
                <span className="text-xs font-mono text-slate-500">
                  {study.isDemonstration ? 'Technical Architecture Showcase' : 'Production System'}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {study.title}
                    </h2>
                    <p className="text-sm font-semibold text-sky-600 mt-1">{study.tagline}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-md bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                        Business Challenges
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{study.problem}</p>
                    </div>
                    <div className="rounded-md bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                        Proposed Solution &amp; Strategy
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{study.solution}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                      Implementation &amp; Architecture Highlights
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {study.architectureHighlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {study.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-sm bg-slate-100 border border-slate-200 px-2.5 py-1 text-[11px] font-mono text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      to={`/work/${study.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-violet-900"
                    >
                      <span>Open Full Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    {study.liveUrl && (
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <ParallaxPanel offset={14} className="lg:col-span-5 space-y-4">
                  <ProjectInterfacePreview projectId={study.id} />
                  <div className="grid grid-cols-3 gap-2">
                    {study.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-sm border border-slate-200 bg-slate-50 p-2.5 text-center"
                      >
                        <div className="text-sm font-bold text-sky-600">{metric.value}</div>
                        <div className="text-[10px] text-slate-600 truncate">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </ParallaxPanel>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp className="bg-[#1E1B4B] rounded-lg border border-violet-500/30 p-8 sm:p-12 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Want results like these for your organization?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Let&apos;s review your requirements and propose a focused engineering strategy.
          </p>
          <Button
            to="/contact"
            variant="cyan"
            size="lg"
            className="bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0F172A] border-[#38BDF8]"
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Start a Similar Project
          </Button>
        </FadeUp>
      </div>
    </PageContainer>
  );
};

