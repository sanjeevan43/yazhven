import React, { useState } from 'react';
import { Briefcase, CheckCircle2, Upload } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, ScrollRevealLine, StaggerGrid, StaggerItem } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { openPositionsData } from '../data/insightsAndFaq';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../lib/seoSchema';

export const CareersPage: React.FC = () => {
  usePageMeta(
    'Careers',
    'Join Yazhven Technologies—explore engineering culture, open roles, and submit your application.',
    {
      structuredData: [
        buildBreadcrumbSchema([{ name: 'Careers', path: '/careers' }]),
        buildWebPageSchema({
          title: 'Careers | Yazhven Technologies',
          description:
            'Join Yazhven Technologies—explore engineering culture, open roles, and submit your application.',
          path: '/careers',
        }),
      ],
    },
  );

  const [selectedRole, setSelectedRole] = useState(openPositionsData[0]?.title ?? '');
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [resumeName, setResumeName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleApply(e: React.FormEvent) {
    e.preventDefault();
    if (!applicantName.trim() || !applicantEmail.trim()) return;
    setSubmitted(true);
    setApplicantName('');
    setApplicantEmail('');
    setPortfolioUrl('');
    setResumeName('');
  }

  return (
    <PageContainer>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
        <PageHeroReveal className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="cyan" dot size="md">
            Careers
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Build Meaningful Software <span className="text-violet-600">With Us</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Work directly on TypeScript web platforms, 3D interactive sites, mobile telemetry, and privacy-first WebGPU AI systems.
          </p>
        </PageHeroReveal>

        <ScrollRevealLine />

        {/* Why Work With Us + Culture */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Direct Craft & Ownership',
              desc: 'Engineers own architecture, testing, and deployment end-to-end without bureaucratic bottlenecks.',
            },
            {
              title: 'Modern 3D & AI Stack',
              desc: 'Hands-on experience with React, TypeScript, Node.js, Three.js, Spline, and WebLLM/WebGPU.',
            },
            {
              title: 'Flexible Remote Culture',
              desc: 'Async-first written specs, transparent milestones, and deep uninterrupted focus time.',
            },
          ].map((perk) => (
            <StaggerItem key={perk.title} className="bg-white rounded-lg border border-slate-200 p-6 space-y-2 shadow-xs">
              <h2 className="text-base font-bold text-slate-900">{perk.title}</h2>
              <p className="text-xs text-slate-600 leading-relaxed">{perk.desc}</p>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Available Positions */}
        <div className="space-y-6">
          <FadeUp>
            <h2 className="text-2xl font-extrabold text-slate-900">Available Positions</h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {openPositionsData.map((role, idx) => (
              <FadeUp
                key={role.id}
                delay={idx * 0.05}
                className="flex flex-col justify-between bg-white rounded-lg border border-slate-200 p-6 space-y-4 shadow-xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-sky-600">
                    <span>{role.type}</span>
                    <span>{role.location}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Briefcase className="w-4 h-4 text-violet-600 mt-1 shrink-0" />
                    <h3 className="text-base font-bold text-slate-900">{role.title}</h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{role.summary}</p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {role.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-sm bg-slate-100 border border-slate-200 px-2 py-0.5 text-[11px] font-mono text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedRole(role.title)}
                >
                  Apply for Role
                </Button>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Application Form */}
        <FadeUp className="bg-white rounded-lg border border-slate-200 p-6 sm:p-10 max-w-2xl mx-auto space-y-6">
          <h2 className="text-xl font-bold text-slate-900">Submit Application</h2>

          {submitted ? (
            <div className="rounded-md bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-2.5 text-xs text-emerald-900">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                Application received! Our engineering team will review your profile and reach out via email.
              </span>
            </div>
          ) : (
            <form onSubmit={handleApply} className="space-y-4">
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                aria-label="Position"
                className="w-full rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-violet-500 focus:outline-none"
              >
                {openPositionsData.map((r) => (
                  <option key={r.id} value={r.title}>
                    {r.title}
                  </option>
                ))}
              </select>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="Full Name *"
                  className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-violet-500 focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={applicantEmail}
                  onChange={(e) => setApplicantEmail(e.target.value)}
                  placeholder="Email Address *"
                  className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-violet-500 focus:outline-none"
                />
              </div>

              <input
                type="url"
                value={portfolioUrl}
                onChange={(e) => setPortfolioUrl(e.target.value)}
                placeholder="GitHub / Portfolio URL"
                className="w-full rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-violet-500 focus:outline-none"
              />

              <label className="flex items-center justify-between rounded-md border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-xs text-slate-600 cursor-pointer hover:border-violet-400">
                <span className="flex items-center gap-2">
                  <Upload className="w-4 h-4 text-violet-600" />
                  <span>{resumeName || 'Attach Resume (PDF / DOCX)'}</span>
                </span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={(e) => setResumeName(e.target.files?.[0]?.name || '')}
                />
              </label>

              <Button
                type="submit"
                variant="cyan"
                size="md"
                className="bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0F172A] border-[#38BDF8]"
              >
                Submit Application
              </Button>
            </form>
          )}
        </FadeUp>
      </div>
    </PageContainer>
  );
};

