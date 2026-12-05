import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { PageHeroReveal, ScrollDepthReveal, ScrollRevealLine, StaggerGrid, StaggerItem } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ourProcessStages } from '../data/companyPages';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../lib/seoSchema';

export const ProcessPage: React.FC = () => {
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

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ourProcessStages.map((stage) => (
            <StaggerItem
              key={stage.step}
              className="bg-white rounded-lg border border-slate-200 p-6 space-y-4 shadow-xs hover:border-violet-400/70 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#1E1B4B] font-mono text-sm font-bold text-[#38BDF8]">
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
            </StaggerItem>
          ))}
        </StaggerGrid>

        <ScrollDepthReveal>
          <div className="bg-[#1E1B4B] rounded-lg border border-violet-500/30 p-8 sm:p-12 text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Ready to start Stage 01?
            </h2>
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
        </ScrollDepthReveal>
      </div>
    </PageContainer>
  );
};

