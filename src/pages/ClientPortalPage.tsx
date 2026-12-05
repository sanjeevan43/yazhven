import React, { useState } from 'react';
import {
  CheckCircle2,
  FileText,
  FolderOpen,
  Lock,
  MessageSquare,
  Receipt,
  Ticket,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, ScrollRevealLine } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../lib/seoSchema';

export const ClientPortalPage: React.FC = () => {
  usePageMeta(
    'Client Portal (Preview)',
    'Upcoming Yazhven Technologies Client Portal for project dashboards, milestone tracking, invoices, files, and support tickets.',
    {
      robots: 'noindex, nofollow',
      structuredData: [
        buildBreadcrumbSchema([{ name: 'Client Portal', path: '/client-portal' }]),
        buildWebPageSchema({
          title: 'Client Portal (Preview) | Yazhven Technologies',
          description:
            'Upcoming Yazhven Technologies Client Portal for project dashboards, milestone tracking, invoices, files, and support tickets.',
          path: '/client-portal',
        }),
      ],
    },
  );

  const [activeTab, setActiveTab] = useState<'dashboard' | 'invoices' | 'files' | 'tickets'>(
    'dashboard',
  );
  const [email, setEmail] = useState('');
  const [previewUnlocked, setPreviewUnlocked] = useState(false);

  return (
    <PageContainer>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
        <PageHeroReveal className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="amber" dot size="md">
            Upcoming Feature · Client Portal
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Yazhven <span className="text-violet-600">Client Workspace</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Preview of our dedicated client portal for real-time project progress, milestone sign-offs, invoices, shared files, and direct support tickets.
          </p>
        </PageHeroReveal>

        <ScrollRevealLine />

        {!previewUnlocked ? (
          <FadeUp className="max-w-md mx-auto bg-white rounded-lg border border-slate-200 p-6 sm:p-8 shadow-subtle space-y-5">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
              <Lock className="w-4 h-4 text-violet-600" />
              <span>Client Portal Sign-In (Interactive Preview)</span>
            </div>
            <p className="text-xs text-slate-600">
              Active client accounts are provisioned during project onboarding. Enter any email below to explore the interactive portal preview.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setPreviewUnlocked(true);
              }}
              className="space-y-3"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="client@company.com"
                className="w-full rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-violet-500 focus:outline-none"
              />
              <Button
                type="submit"
                variant="cyan"
                size="md"
                className="w-full bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0F172A] border-[#38BDF8]"
              >
                Open Workspace Preview
              </Button>
            </form>
          </FadeUp>
        ) : (
          <FadeUp className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-subtle">
            <div className="bg-[#1E1B4B] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[#38BDF8]">DEMO CLIENT WORKSPACE</p>
                <p className="text-sm font-bold">{email || 'client@company.com'}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'dashboard', label: 'Project Progress', icon: CheckCircle2 },
                  { id: 'invoices', label: 'Invoices & Payments', icon: Receipt },
                  { id: 'files', label: 'File Sharing', icon: FolderOpen },
                  { id: 'tickets', label: 'Support & Chat', icon: Ticket },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id as typeof activeTab)}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                        activeTab === tab.id
                          ? 'bg-[#38BDF8] text-[#0F172A]'
                          : 'bg-[#251E54] text-slate-300 hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {activeTab === 'dashboard' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { stage: 'Milestone 01 · UI/UX Wireframes', status: 'Approved' },
                    { stage: 'Milestone 02 · Frontend & 3D Build', status: 'In Progress (75%)' },
                    { stage: 'Milestone 03 · QA & Production Launch', status: 'Scheduled' },
                  ].map((m) => (
                    <div key={m.stage} className="rounded-md border border-slate-200 bg-slate-50 p-4 space-y-1">
                      <p className="text-xs font-bold text-slate-900">{m.stage}</p>
                      <p className="text-xs font-mono text-sky-600">{m.status}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'invoices' && (
                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50 p-4">
                    <span className="font-bold text-slate-900">INV-2026-01 · Project Kickoff (50%)</span>
                    <span className="font-mono text-emerald-700 font-semibold">Paid</span>
                  </div>
                  <div className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50 p-4">
                    <span className="font-bold text-slate-900">INV-2026-02 · Pre-Launch Milestone (50%)</span>
                    <span className="font-mono text-amber-700 font-semibold">Upcoming</span>
                  </div>
                </div>
              )}

              {activeTab === 'files' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {['System-Architecture-v1.pdf', 'Figma-Design-Tokens.json', 'Staging-QA-Checklist.md'].map(
                    (f) => (
                      <div
                        key={f}
                        className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 p-3.5 text-slate-800 font-mono"
                      >
                        <FileText className="w-4 h-4 text-violet-600" />
                        <span>{f}</span>
                      </div>
                    ),
                  )}
                </div>
              )}

              {activeTab === 'tickets' && (
                <div className="rounded-md border border-slate-200 bg-slate-50 p-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 text-xs text-slate-700">
                    <MessageSquare className="w-4 h-4 text-violet-600" />
                    <span>Need immediate assistance on a milestone? Reach your engineering lead directly.</span>
                  </div>
                  <Button to="/contact" variant="outline" size="sm">
                    Open Support Request
                  </Button>
                </div>
              )}
            </div>
          </FadeUp>
        )}
      </div>
    </PageContainer>
  );
};

