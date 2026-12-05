import React from 'react';
import { ArrowRight, Cpu } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { PageHeroReveal, ScrollDepthReveal, ScrollRevealLine, StaggerGrid, StaggerItem } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { technologyCategoriesData } from '../data/companyPages';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../lib/seoSchema';

export const TechnologiesPage: React.FC = () => {
  usePageMeta(
    'Technologies',
    'Verified frontend, backend, mobile, database, 3D, WebGPU AI, and cloud technologies supported by Yazhven Technologies.',
    {
      structuredData: [
        buildBreadcrumbSchema([{ name: 'Technologies', path: '/technologies' }]),
        buildWebPageSchema({
          title: 'Technologies | Yazhven Technologies',
          description:
            'Verified frontend, backend, mobile, database, 3D, WebGPU AI, and cloud technologies supported by Yazhven Technologies.',
          path: '/technologies',
        }),
      ],
    },
  );

  return (
    <PageContainer>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
        <PageHeroReveal className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="cyan" dot size="md">
            Technologies
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our Verified <span className="text-violet-600">Technology Stack</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Every technology listed below is actively used, tested, and supported in production by our engineering team.
          </p>
        </PageHeroReveal>

        <ScrollRevealLine />

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {technologyCategoriesData.map((category) => (
            <StaggerItem
              key={category.id}
              className="bg-white rounded-lg border border-slate-200 p-6 sm:p-7 space-y-4 shadow-xs hover:border-violet-400/70 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-md bg-[#1E1B4B] text-[#38BDF8] flex items-center justify-center">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{category.title}</h2>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{category.summary}</p>
              <div className="space-y-2 pt-2 border-t border-slate-100">
                {category.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex items-center justify-between gap-3 rounded-sm bg-slate-50 border border-slate-200 px-3 py-2 text-xs"
                  >
                    <span className="font-mono font-bold text-slate-900">{tech.name}</span>
                    <span className="text-slate-600 text-right">{tech.role}</span>
                  </div>
                ))}
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <ScrollDepthReveal>
          <div className="bg-[#1E1B4B] rounded-lg border border-violet-500/30 p-8 sm:p-12 text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Need help choosing the right stack?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
              We recommend pragmatic, maintainable stacks tailored to your budget and team.
            </p>
            <Button
              to="/contact"
              variant="cyan"
              size="lg"
              className="bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0F172A] border-[#38BDF8]"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Request Architecture Consultation
            </Button>
          </div>
        </ScrollDepthReveal>
      </div>
    </PageContainer>
  );
};

