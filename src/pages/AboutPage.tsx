import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Compass, Target } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, ScrollRevealLine, StaggerGrid, StaggerItem } from '../components/animation';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { yazhvenKnowledge } from '../features/ai/knowledge/yazhvenKnowledge';
import { founderProfile } from '../data/companyPages';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../lib/seoSchema';

export const AboutPage: React.FC = () => {
  usePageMeta(
    'About Us',
    'Learn about Yazhven Technologies—our story, founder, vision, mission, core values, engineering differentiators, and future goals.',
    {
      structuredData: [
        buildBreadcrumbSchema([{ name: 'About Us', path: '/about' }]),
        buildWebPageSchema({
          title: 'About Us | Yazhven Technologies',
          description:
            'Learn about Yazhven Technologies—our story, founder, vision, mission, core values, engineering differentiators, and future goals.',
          path: '/about',
          type: 'AboutPage',
        }),
      ],
    },
  );

  return (
    <PageContainer>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-20">
        {/* Page Hero */}
        <PageHeroReveal className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="cyan" dot size="md">
            Company Overview
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Engineering Precision. <br />
            <span className="text-violet-600">Intelligent Foundations.</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Yazhven Technologies is a modern software engineering and AI technology studio dedicated to building resilient web platforms, mobile systems, and client-side AI architectures.
          </p>
        </PageHeroReveal>

        <ScrollRevealLine />

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FadeUp direction="right" className="bg-white p-8 sm:p-10 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <div className="h-10 w-10 rounded-md bg-[#1E1B4B] flex items-center justify-center text-[#38BDF8] shadow-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Our Mission</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {yazhvenKnowledge.company.mission}
            </p>
          </FadeUp>

          <FadeUp direction="left" delay={0.08} className="bg-white p-8 sm:p-10 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <div className="h-10 w-10 rounded-md bg-[#1E1B4B] flex items-center justify-center text-[#38BDF8] shadow-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {yazhvenKnowledge.company.vision}
            </p>
          </FadeUp>
        </div>

        {/* Engineering Philosophy */}
        <FadeUp className="bg-[#1E1B4B] text-white rounded-xl p-8 sm:p-12 border border-violet-500/30 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Badge variant="cyan" dot size="sm" className="bg-white/10 text-[#38BDF8] border-white/20">
              Principles
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Our Engineering Philosophy
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Guiding standards embedded into every line of code we ship.
            </p>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {yazhvenKnowledge.company.values.map((val, idx) => {
              const [title, desc] = val.split(': ');
              return (
                <StaggerItem key={idx} className="bg-[#251E54] p-6 rounded-lg border border-violet-500/30 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#38BDF8]">
                    <CheckCircle2 className="w-4 h-4 text-[#38BDF8]" />
                    <span>{title}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {desc}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </FadeUp>

        {/* 5-Step Development Process */}
        <div className="space-y-10">
          <SectionHeading
            badge="Methodology"
            badgeVariant="cyan"
            title="Our Structured"
            gradientWord="Development Process."
            description="A disciplined 5-stage lifecycle ensuring clarity, rapid iteration, and flawless production deployments."
          />

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {yazhvenKnowledge.developmentProcess.map((step) => (
              <StaggerItem
                key={step.step}
                className="bg-white p-6 rounded-lg border border-slate-200 space-y-3 shadow-xs hover:border-violet-400/70 transition-colors h-full"
              >
                <div className="text-xs font-mono font-bold text-[#38BDF8] bg-[#1E1B4B] px-2.5 py-1 rounded-sm inline-block">
                  {step.step}
                </div>
                <h4 className="text-sm font-bold text-slate-900">{step.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Technology Capabilities Breakdown */}
        <FadeUp className="bg-white rounded-xl p-8 sm:p-12 border border-slate-200 shadow-xs space-y-8">
          <h2 className="text-2xl font-bold text-slate-900 text-center">
            Core Technology Capabilities
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                Frontend Ecosystem
              </h4>
              <ul className="text-xs text-slate-600 space-y-1.5">
                {yazhvenKnowledge.technologies.frontend.map((t, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                Mobile Platforms
              </h4>
              <ul className="text-xs text-slate-600 space-y-1.5">
                {yazhvenKnowledge.technologies.mobile.map((t, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                AI &amp; 3D Graphics
              </h4>
              <ul className="text-xs text-slate-600 space-y-1.5">
                {yazhvenKnowledge.technologies.aiAnd3D.map((t, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                Backend &amp; Cloud
              </h4>
              <ul className="text-xs text-slate-600 space-y-1.5">
                {yazhvenKnowledge.technologies.backendAndCloud.map((t, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeUp>

        {/* Our Story + What Makes Us Different */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FadeUp direction="right" className="bg-white p-8 rounded-lg border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-sky-600 text-xs font-mono font-bold uppercase">
              <Compass className="w-4 h-4" />
              <span>Our Story</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">Why Yazhven Started</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Yazhven Technologies started in Tamil Nadu, India with a clear engineering belief: modern businesses deserve clean, maintainable custom software, interactive 3D web experiences, and private in-browser AI—without bloated agency layers or recurring AI token lock-in.
            </p>
          </FadeUp>

          <FadeUp direction="left" delay={0.08} className="bg-white p-8 rounded-lg border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-sky-600 text-xs font-mono font-bold uppercase">
              <Target className="w-4 h-4" />
              <span>What Makes Us Different</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">Direct Engineering Craft</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every project is architected with strict TypeScript, automated Vitest verification, and direct collaboration with the engineers writing your code—paired with optional self-hosted WebGPU AI capabilities.
            </p>
          </FadeUp>
        </div>

        {/* Founder Introduction & Future Goals */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <FadeUp direction="up" className="lg:col-span-7 bg-[#1E1B4B] text-white p-8 rounded-lg border border-violet-500/30 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#38BDF8]">
              Founder Introduction
            </span>
            <h2 className="text-2xl font-extrabold text-white">{founderProfile.name}</h2>
            <p className="text-xs font-semibold text-[#38BDF8]">
              {founderProfile.role} · {founderProfile.location}
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{founderProfile.bio}</p>
            <div className="pt-2">
              <Button to="/team" variant="outline" size="sm">
                Meet the Team &amp; Disciplines
              </Button>
            </div>
          </FadeUp>

          <FadeUp direction="up" delay={0.1} className="lg:col-span-5 bg-white p-8 rounded-lg border border-slate-200 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
              Our Future Goals
            </span>
            <h2 className="text-xl font-bold text-slate-900">Roadmap Ahead</h2>
            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 mt-0.5 shrink-0" />
                <span>Expand zero-API-cost WebGPU/WebLLM business assistants for SMBs.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 mt-0.5 shrink-0" />
                <span>Launch our unified Client Portal for live milestones, invoices, and files.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 mt-0.5 shrink-0" />
                <span>Advance device-adaptive 3D spatial websites across mobile and desktop.</span>
              </li>
            </ul>
          </FadeUp>
        </div>

        {/* CTA */}
        <FadeUp className="text-center max-w-xl mx-auto space-y-4 pt-4">
          <h3 className="text-2xl font-bold text-slate-900">
            Work with engineers who care about craft.
          </h3>
          <p className="text-sm text-slate-600">
            Schedule an introductory technical consultation for your project.
          </p>
          <div className="pt-2">
            <Button
              to="/contact"
              variant="cyan"
              size="lg"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Contact Our Team
            </Button>
          </div>
        </FadeUp>
      </div>
    </PageContainer>
  );
};
