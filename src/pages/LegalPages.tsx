import React, { useState } from 'react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, StaggerGrid, StaggerItem } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../lib/seoSchema';
import { hasAnalyticsConsent, setAnalyticsConsent } from '../lib/analyticsConsent';

const LegalShell: React.FC<{
  badge: string;
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
}> = ({ badge, title, updated, sections }) => (
  <PageContainer>
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      <PageHeroReveal className="space-y-3 border-b border-slate-200 pb-6">
        <Badge variant="cyan" dot size="md">
          {badge}
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">{title}</h1>
        <p className="text-xs font-mono text-slate-500">Effective Date: {updated}</p>
      </PageHeroReveal>

      <StaggerGrid className="space-y-6">
        {sections.map((sec) => (
          <StaggerItem key={sec.heading}>
            <section className="bg-white rounded-lg border border-slate-200 p-6 space-y-2">
              <h2 className="text-base font-bold text-slate-900">{sec.heading}</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{sec.body}</p>
            </section>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </div>
  </PageContainer>
);

export const PrivacyPolicyPage: React.FC = () => {
  usePageMeta(
    'Privacy Policy',
    'Privacy Policy detailing how Yazhven Technologies collects, uses, and protects enquiry and local AI data.',
    {
      structuredData: [
        buildBreadcrumbSchema([{ name: 'Privacy Policy', path: '/privacy-policy' }]),
        buildWebPageSchema({
          title: 'Privacy Policy | Yazhven Technologies',
          description:
            'Privacy Policy detailing how Yazhven Technologies collects, uses, and protects enquiry and local AI data.',
          path: '/privacy-policy',
        }),
      ],
    },
  );

  return (
    <LegalShell
      badge="Legal · Privacy"
      title="Privacy Policy"
      updated="2026-12-01"
      sections={[
        {
          heading: '1. Introduction',
          body: 'Yazhven Technologies respects your privacy and handles personal enquiry details responsibly and transparently.',
        },
        {
          heading: '2. Information We Collect',
          body: 'We collect contact details you voluntarily submit through our enquiry or feedback forms (name, email, company, project type, budget range, and project description).',
        },
        {
          heading: '3. How We Use Information',
          body: 'Submitted details are used solely to evaluate your technical requirements, respond with estimates, and deliver contracted engineering services.',
        },
        {
          heading: '4. Local In-Browser AI & Storage',
          body: 'Our WebLLM / WebGPU AI assistant executes locally on your device. Conversation history and cached model weights stay in your browser IndexedDB/localStorage and are never transmitted to third-party AI APIs.',
        },
        {
          heading: '5. Cookies and Tracking',
          body: 'We minimize tracking cookies and use essential browser storage strictly for interface preferences and local AI state.',
        },
        {
          heading: '6. Data Protection & Third-Party Services',
          body: 'Enquiry emails may be routed via transactional mail providers (such as Resend) over encrypted TLS connections.',
        },
        {
          heading: '7. Data Retention & User Rights',
          body: 'You may request access, correction, or deletion of your submitted enquiry records at any time by emailing contact@yazhven.com.',
        },
      ]}
    />
  );
};

export const TermsPage: React.FC = () => {
  usePageMeta(
    'Terms & Conditions',
    'Terms and conditions governing website usage, project scope, payments, revisions, and intellectual property at Yazhven Technologies.',
    {
      structuredData: [
        buildBreadcrumbSchema([{ name: 'Terms & Conditions', path: '/terms-and-conditions' }]),
        buildWebPageSchema({
          title: 'Terms & Conditions | Yazhven Technologies',
          description:
            'Terms and conditions governing website usage, project scope, payments, revisions, and intellectual property at Yazhven Technologies.',
          path: '/terms-and-conditions',
        }),
      ],
    },
  );

  return (
    <LegalShell
      badge="Legal · Terms"
      title="Terms & Conditions"
      updated="2026-12-01"
      sections={[
        {
          heading: '1. Website Usage',
          body: 'Content, case study previews, and interactive 3D/AI demos on this site are provided for informational and evaluation purposes.',
        },
        {
          heading: '2. Service Agreements & Project Scope',
          body: 'All paid software, website, mobile, and design engagements are governed by a mutually signed Statement of Work specifying deliverables, timelines, and milestones.',
        },
        {
          heading: '3. Payments & Revisions',
          body: 'Projects follow agreed milestone billing schedules and include the revision rounds specified in the proposal; out-of-scope additions are quoted separately.',
        },
        {
          heading: '4. Intellectual Property',
          body: 'Upon full settlement of agreed project invoices, custom project code and deliverables transfer to the client per contract terms, excluding pre-existing open-source libraries.',
        },
        {
          heading: '5. Delivery, Cancellation & Liability',
          body: 'Timelines depend on timely client feedback and asset handoff. Neither party is liable for indirect or consequential damages beyond fees paid under the applicable agreement.',
        },
        {
          heading: '6. Contact Information',
          body: 'Questions regarding these terms may be directed to contact@yazhven.com.',
        },
      ]}
    />
  );
};

export const CookiePolicyPage: React.FC = () => {
  usePageMeta(
    'Cookie Policy',
    'Details on cookies, local browser storage, and user preference controls at Yazhven Technologies.',
    {
      structuredData: [
        buildBreadcrumbSchema([{ name: 'Cookie Policy', path: '/cookie-policy' }]),
        buildWebPageSchema({
          title: 'Cookie Policy | Yazhven Technologies',
          description:
            'Details on cookies, local browser storage, and user preference controls at Yazhven Technologies.',
          path: '/cookie-policy',
        }),
      ],
    },
  );

  const [analyticsEnabled, setAnalyticsEnabled] = useState(hasAnalyticsConsent);

  return (
    <PageContainer>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
        <PageHeroReveal className="space-y-3 border-b border-slate-200 pb-6">
          <Badge variant="cyan" dot size="md">
            Legal · Cookies
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Cookie Policy</h1>
          <p className="text-xs sm:text-sm text-slate-600">
            How Yazhven Technologies uses essential browser storage and how to manage your preferences.
          </p>
        </PageHeroReveal>

        <StaggerGrid className="space-y-4">
          {[
            {
              heading: 'What Are Cookies & Local Storage?',
              body: 'Cookies and browser storage (localStorage / IndexedDB) are small data entries stored on your device to preserve state across page loads.',
            },
            {
              heading: 'Types & How We Use Them',
              body: 'Essential local storage supports your in-browser AI conversation history and IndexedDB caches local WebGPU model weights. Optional Firebase Analytics and Microsoft Clarity telemetry load only after you enable analytics in your preferences.',
            },
            {
              heading: 'Third-Party Services & Managing Cookies',
              body: 'You can enable or disable optional analytics here at any time. Your choice is stored in this browser; clearing local storage resets it to disabled.',
            },
          ].map((sec) => (
            <StaggerItem key={sec.heading}>
              <section className="bg-white rounded-lg border border-slate-200 p-6 space-y-2">
                <h2 className="text-base font-bold text-slate-900">{sec.heading}</h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{sec.body}</p>
              </section>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <FadeUp className="bg-white rounded-lg border border-slate-200 p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Cookie &amp; Telemetry Preferences</h2>
            <p className="text-xs text-slate-600">
              Essential local storage is always active; optional analytics is currently{' '}
              {analyticsEnabled ? 'enabled' : 'disabled'}.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setAnalyticsEnabled((previous) => {
                const next = !previous;
                setAnalyticsConsent(next);
                return next;
              })
            }
          >
            {analyticsEnabled ? 'Disable Optional Telemetry' : 'Enable Optional Telemetry'}
          </Button>
        </FadeUp>
      </div>
    </PageContainer>
  );
};

