import React from 'react';
import { Sparkles, Home, Briefcase, Mail } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { PageHeroReveal } from '../components/animation';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { usePageMeta } from '../hooks/usePageMeta';

export const NotFoundPage: React.FC = () => {
  usePageMeta(
    'Page Not Found (404)',
    'The requested page could not be found on Yazhven Technologies.',
    { robots: 'noindex, nofollow' },
  );

  return (
    <PageContainer>
      <PageHeroReveal className="max-w-2xl mx-auto px-4 py-24 sm:py-32 text-center space-y-6">
        <Badge variant="amber" dot size="md">
          Error 404
        </Badge>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight">
          Page Not Found
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md mx-auto">
          The route or document you are trying to access does not exist or has been moved.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <Button
            to="/"
            variant="cyan"
            size="md"
            className="bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0F172A] border-[#38BDF8]"
            leftIcon={<Home className="w-4 h-4" />}
          >
            Return to Home
          </Button>
          <Button
            to="/services"
            variant="outline"
            size="md"
            leftIcon={<Briefcase className="w-4 h-4" />}
          >
            Explore Services
          </Button>
          <Button
            to="/contact"
            variant="secondary"
            size="md"
            leftIcon={<Mail className="w-4 h-4" />}
          >
            Contact Support
          </Button>
          <Button
            to="/assistant"
            variant="ghost"
            size="md"
            leftIcon={<Sparkles className="w-4 h-4 text-violet-600" />}
          >
            Ask Yazhven AI
          </Button>
        </div>
      </PageHeroReveal>
    </PageContainer>
  );
};
