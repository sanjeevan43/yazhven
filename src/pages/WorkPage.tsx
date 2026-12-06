import React, { useState } from 'react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, ScrollRevealLine, StaggerCards } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { ProjectCard } from '../components/ui/ProjectCard';
import { projectsData } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../lib/seoSchema';

export const WorkPage: React.FC = () => {
  usePageMeta(
    'Selected Engineering Portfolio',
    'Verified production deployments and engineering case studies by Yazhven Technologies including OmniFlow, Apexon API Sentinel, and PitchMap.',
    {
      structuredData: [
        buildBreadcrumbSchema([{ name: 'Work', path: '/work' }]),
        buildWebPageSchema({
          title: 'Selected Engineering Portfolio | Yazhven Technologies',
          description:
            'Verified production deployments and engineering case studies by Yazhven Technologies including OmniFlow, Apexon API Sentinel, and PitchMap.',
          path: '/work',
          type: 'CollectionPage',
        }),
      ],
    },
  );

  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Developer Tools', 'Web Applications', 'Mobile & IoT', 'AI & Data'];

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <PageContainer>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
        {/* Page Header */}
        <PageHeroReveal className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="cyan" dot size="md">
            Case Studies &amp; Systems
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Selected Engineering <span className="text-violet-600">Portfolio</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Real software systems engineered for scale, telemetry synchronization, transactional concurrency, and developer workflows.
          </p>
        </PageHeroReveal>

        <ScrollRevealLine />

        {/* Category Filter Tabs */}
        <FadeUp className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-sm text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#1E1B4B] text-[#38BDF8] shadow-xs'
                  : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 hover:border-violet-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </FadeUp>

        {/* Projects Grid */}
        <h2 className="sr-only">Featured Systems &amp; Case Studies</h2>
        <StaggerCards className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} data-stagger-card="">
              <ProjectCard project={project} />
            </div>
          ))}
        </StaggerCards>

        {/* Verification & Transparency Label */}
        <FadeUp className="bg-[#1E1B4B] text-slate-300 p-6 rounded-xl border border-violet-500/30 text-xs text-center max-w-3xl mx-auto leading-relaxed">
          <strong className="text-[#38BDF8]">Verification Standard:</strong> All projects listed represent real software architectures, open-source repositories, or live production deployments. Sample items are explicitly flagged as technical demonstrations.
        </FadeUp>
      </div>
    </PageContainer>
  );
};
