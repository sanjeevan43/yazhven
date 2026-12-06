import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { PageHeroReveal, Reveal, ScrollRevealLine, SplitText, StaggerGrid, StaggerItem } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ourProcessStages } from '../data/companyPages';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ensureScrollTriggerRegistered, isTestEnvironment } from '../lib/scroll';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../lib/seoSchema';

export const ProcessPage: React.FC = () => {
  const [activeStage, setActiveStage] = useState<number>(0);
  const timelineScopeRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReduced || isTestEnvironment() || !timelineScopeRef.current) return;
      ensureScrollTriggerRegistered();

      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineScopeRef.current,
              start: 'top 65%',
              end: 'bottom 45%',
              scrub: 0.6,
            },
          },
        );
      }

      const stageEls = timelineScopeRef.current.querySelectorAll('[data-process-stage]');
      stageEls.forEach((stageEl, idx) => {
        ScrollTrigger.create({
          trigger: stageEl,
          start: 'top 62%',
          end: 'bottom 38%',
          onEnter: () => setActiveStage(idx),
          onEnterBack: () => setActiveStage(idx),
        });
      });
    },
    { scope: timelineScopeRef, dependencies: [prefersReduced] },
  );
  usePageMeta(
    'Our Process',
    'How clients collaborate with Yazhven Technologies across 9 structured stages from requirements discovery to launch and maintenance.',
    {
      structuredData: [
        buildBreadcrumbSchema([{ name: 'Our Process', path: '/process' }]),
        buildWebPageSchema({
          title: 'Our Process | Yazhven Technologies',
          description:
            'How clients collaborate with Yazhven Technologies across 9 structured stages from requirements discovery to launch and maintenance.',
          path: '/process',
        }),
      ],
    },
  );

  return (
    <PageContainer>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
        <PageHeroReveal className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="cyan" dot size="md">
            Our Process
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Transparent Delivery from <span className="text-violet-600">Idea to Launch</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Nine structured milestones designed to keep scope, design quality, testing, and deployment timelines completely predictable.
          </p>
        </PageHeroReveal>

        <ScrollRevealLine />

        <div ref={timelineScopeRef} className="relative pl-5 md:pl-0">
          <div
            aria-hidden="true"
            className="md:hidden absolute left-1.5 top-2 bottom-2 w-[2px] rounded-full bg-slate-200 overflow-hidden"
          >
            <div
              ref={progressLineRef}
              className="h-full w-full origin-top bg-gradient-to-b from-[#0EA5E9] to-[#7C3AED] will-change-transform"
            />
          </div>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ourProcessStages.map((stage, idx) => {
              const isLit = !prefersReduced && activeStage === idx;
              return (
                <StaggerItem
                  key={stage.step}
                  className={`bg-white rounded-lg border p-6 space-y-4 transition-all duration-300 hover:-translate-y-1.5 ${
                    isLit
                      ? 'border-sky-400/90 shadow-lg ring-1 ring-sky-300/60'
                      : 'border-slate-200 shadow-xs hover:border-violet-400/70 hover:shadow-md'
                  }`}
                >
                  <div data-process-stage="" className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#1E1B4B] font-mono text-sm font-bold text-[#38BDF8] transition-transform duration-300 ${
                          isLit ? 'scale-110' : ''
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 uppercase">
                        Stage {stage.step}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-900">{stage.title}</h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{stage.summary}</p>
                    <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-sky-600">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>Deliverable: {stage.deliverable}</span>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>

        <Reveal scale={0.9} y={24}>
          <div className="bg-[#1E1B4B] rounded-lg border border-violet-500/30 p-8 sm:p-12 text-center space-y-4">
            <SplitText as="h2" className="text-2xl sm:text-3xl font-extrabold text-white">
              Ready to start Stage 01?
            </SplitText>
            <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
              Book a technical discovery session and receive a clear roadmap and estimate.
            </p>
            <Button
              to="/contact"
              variant="cyan"
              size="lg"
              className="bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0F172A] border-[#38BDF8]"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Schedule Discovery Call
            </Button>
          </div>
        </Reveal>
      </div>
    </PageContainer>
  );
};

