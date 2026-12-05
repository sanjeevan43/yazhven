import React from 'react';
import { ArrowRight, Building2, CheckCircle2 } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { PageHeroReveal, ScrollDepthReveal, ScrollRevealLine, StaggerGrid, StaggerItem } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { industriesData } from '../data/companyPages';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../lib/seoSchema';

export const IndustriesPage: React.FC = () => {
  usePageMeta(
    'Industries We Serve',
    'Custom websites, software, mobile apps, and AI solutions for Healthcare, Education, Retail, Automotive, Hospitality, Real Estate, Manufacturing, Startups, and SMBs.',
    {
      structuredData: [
        buildBreadcrumbSchema([{ name: 'Industries', path: '/industries' }]),
        buildWebPageSchema({
          title: 'Industries We Serve | Yazhven Technologies',
          description:
            'Custom websites, software, mobile apps, and AI solutions for Healthcare, Education, Retail, Automotive, Hospitality, Real Estate, Manufacturing, Startups, and SMBs.',
          path: '/industries',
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
            Industries We Serve
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Domain-Focused <span className="text-violet-600">Digital Solutions</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Tailored websites, operational dashboards, booking engines, and privacy-first AI built around real industry workflows.
          </p>
        </PageHeroReveal>

        <ScrollRevealLine />

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industriesData.map((industry) => (
            <StaggerItem
              key={industry.id}
              className="bg-white rounded-lg border border-slate-200 p-6 space-y-4 shadow-xs hover:border-violet-400/70 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-md bg-[#1E1B4B] text-[#38BDF8] flex items-center justify-center">
                  <Building2 className="w-4 h-4" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">{industry.name}</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{industry.summary}</p>
              <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                {industry.solutions.map((sol) => (
                  <li key={sol} className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 shrink-0" />
                    <span>{sol}</span>
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <ScrollDepthReveal>
          <div className="bg-[#1E1B4B] rounded-lg border border-violet-500/30 p-8 sm:p-12 text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Discuss Your Business Requirements
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
              Tell us about your industry workflow and we will map a custom software solution.
            </p>
            <Button
              to="/contact"
              variant="cyan"
              size="lg"
              className="bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0F172A] border-[#38BDF8]"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Discuss Requirements
            </Button>
          </div>
        </ScrollDepthReveal>
      </div>
    </PageContainer>
  );
};

