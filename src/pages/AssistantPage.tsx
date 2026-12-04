import React from 'react';
import { PageContainer } from '../components/layout/PageContainer';
import { PageHeroReveal } from '../components/animation';
import { EmbeddedAssistant } from '../features/ai/components/EmbeddedAssistant';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../lib/seoSchema';

export const AssistantPage: React.FC = () => {
  usePageMeta(
    'Yazhven AI Studio Assistant',
    'Ask our 100% browser-local WebGPU / WebLLM AI assistant about Yazhven Technologies services, website packages, and architecture.',
    {
      structuredData: [
        buildBreadcrumbSchema([{ name: 'AI Assistant', path: '/assistant' }]),
        buildWebPageSchema({
          title: 'Yazhven AI Studio Assistant | Yazhven Technologies',
          description:
            'Ask our 100% browser-local WebGPU / WebLLM AI assistant about Yazhven Technologies services, website packages, and architecture.',
          path: '/assistant',
        }),
      ],
    },
  );

  return (
    <PageContainer>
      <PageHeroReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <EmbeddedAssistant />
      </PageHeroReveal>
    </PageContainer>
  );
};
