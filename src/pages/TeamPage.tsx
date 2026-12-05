import React from 'react';
import { ArrowRight, CheckCircle2, Github, Linkedin, Users } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, ScrollRevealLine } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { founderProfile, teamDisciplines } from '../data/companyPages';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBreadcrumbSchema, buildPersonSchema, buildWebPageSchema } from '../lib/seoSchema';

export const TeamPage: React.FC = () => {
  usePageMeta(
    'Our Team',
    'Meet the founder and engineering, architecture, and 3D design disciplines behind Yazhven Technologies.',
    {
      ogType: 'profile',
      structuredData: [
        buildBreadcrumbSchema([{ name: 'Team', path: '/team' }]),
        buildWebPageSchema({
          title: 'Our Team | Yazhven Technologies',
          description:
            'Meet the founder and engineering, architecture, and 3D design disciplines behind Yazhven Technologies.',
          path: '/team',
          type: 'ProfilePage',
        }),
        buildPersonSchema({
          name: founderProfile.name,
          jobTitle: founderProfile.role,
          description: founderProfile.bio,
          sameAs: [founderProfile.linkedin, founderProfile.github],
          path: '/team',
        }),
      ],
    },
  );

  return (
    <PageContainer>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
        <PageHeroReveal className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="cyan" dot size="md">
            Our Team
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            The Engineers Behind <span className="text-violet-600">Yazhven</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            A focused studio where clients collaborate directly with architects, full-stack developers, and 3D UI designers.
          </p>
        </PageHeroReveal>

        <ScrollRevealLine />

        {/* Founder Profile */}
        <FadeUp className="bg-[#1E1B4B] text-white rounded-lg border border-violet-500/30 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <Badge variant="cyan" size="sm" dot className="bg-white/10 text-[#38BDF8] border-white/20">
              Founder Profile
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{founderProfile.name}</h2>
            <p className="text-sm font-semibold text-[#38BDF8]">
              {founderProfile.role} · {founderProfile.location}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">{founderProfile.bio}</p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={founderProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-violet-500/30 bg-[#251E54] px-3.5 py-2 text-xs font-semibold text-white hover:border-[#38BDF8] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#38BDF8]" />
                LinkedIn
              </a>
              <a
                href={founderProfile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-violet-500/30 bg-[#251E54] px-3.5 py-2 text-xs font-semibold text-white hover:border-[#38BDF8] transition-colors"
              >
                <Github className="w-4 h-4 text-[#38BDF8]" />
                GitHub
              </a>
            </div>
          </div>
          <div className="lg:col-span-4 flex justify-center">
            <div className="h-40 w-40 rounded-2xl border border-violet-500/30 bg-[#251E54] flex items-center justify-center p-6">
              <img
                src="/logo/yazhven-sculpture.png"
                alt="Yazhven Crest"
                width={1015}
                height={536}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </FadeUp>

        {/* Core Disciplines (Leadership, Development, Design) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {teamDisciplines.map((disc, idx) => (
            <FadeUp
              key={disc.role}
              delay={idx * 0.06}
              className="bg-white rounded-lg border border-slate-200 p-6 space-y-4 shadow-xs"
            >
              <div className="h-9 w-9 rounded-md bg-slate-100 text-sky-600 flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{disc.role}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{disc.focus}</p>
              <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                {disc.capabilities.map((cap) => (
                  <li key={cap} className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 shrink-0" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </FadeUp>
          ))}
        </div>

        {/* Working Culture & Join CTA */}
        <FadeUp className="bg-white rounded-lg border border-slate-200 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Our Working Culture</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We value deep engineering ownership, strict TypeScript hygiene, async-first documentation, and zero unnecessary bureaucracy.
            </p>
          </div>
          <Button
            to="/careers"
            variant="cyan"
            size="md"
            className="bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0F172A] border-[#38BDF8]"
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Join Our Team
          </Button>
        </FadeUp>
      </div>
    </PageContainer>
  );
};

