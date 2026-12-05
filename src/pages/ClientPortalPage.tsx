import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileText,
  FolderOpen,
  Layers,
  Link2,
  Lock,
  MessageSquare,
  Plus,
  Receipt,
  Ticket,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, ScrollRevealLine } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../lib/seoSchema';
import {
  computeTopicalAuthoritySummary,
  serializeContentAuthorityToCsv,
} from '../lib/contentAudit';
import {
  BACKLINK_CSV_HEADERS,
  computeBacklinkSummary,
  getTodayIsoDate,
  loadBacklinkRecords,
  saveBacklinkRecords,
  serializeBacklinksToCsv,
  type BacklinkRecord,
  type LinkStatus,
  type LinkType,
  type RelAttribute,
  type ResponseStatus,
} from '../lib/backlinkTracker';
import {
  LOCAL_CITATION_PLATFORMS,
  getLocalHubMonitorRows,
  serializeLocalSeoMonitorToCsv,
} from '../lib/localSeoMonitor';
import {
  SXO_EXPERIMENTS,
  evaluateExperimentStatus,
  getExperimentVariant,
} from '../lib/abTesting';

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

  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'invoices' | 'files' | 'tickets' | 'seo-links' | 'topical-seo' | 'local-seo' | 'sxo-ab'
  >('dashboard');
  const [email, setEmail] = useState('');
  const [previewUnlocked, setPreviewUnlocked] = useState(false);
  const [backlinks, setBacklinks] = useState<BacklinkRecord[]>(loadBacklinkRecords);
  const [linkFilter, setLinkFilter] = useState<'all' | LinkStatus>('all');
  const [newDomain, setNewDomain] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newTarget, setNewTarget] = useState('https://yazhven-f7ec8.web.app/');
  const [newAnchor, setNewAnchor] = useState('Yazhven Technologies');
  const [newType, setNewType] = useState<LinkType>('B2B Directory');
  const [newRel, setNewRel] = useState<RelAttribute>('nofollow');

  const contentSummary = computeTopicalAuthoritySummary();
  const localHubRows = getLocalHubMonitorRows();

  function handleExportLocalCsv() {
    const csv = serializeLocalSeoMonitorToCsv();
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'yazhven-local-seo-monitor.csv');
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function handleExportContentCsv() {
    const csv = serializeContentAuthorityToCsv(contentSummary.rows);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'yazhven-content-authority.csv');
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  const linkSummary = computeBacklinkSummary(backlinks);
  const filteredBacklinks = backlinks.filter(
    (row) => linkFilter === 'all' || row.linkStatus === linkFilter,
  );

  function updateAndSaveBacklinks(next: BacklinkRecord[]) {
    setBacklinks(next);
    saveBacklinkRecords(next);
  }

  function handleAddBacklink(e: React.FormEvent) {
    e.preventDefault();
    if (!newDomain.trim() || !newUrl.trim()) return;
    const today = getTodayIsoDate();
    const created: BacklinkRecord = {
      id: `${newDomain.trim().toLowerCase()}-${Date.now()}`,
      domainName: newDomain.trim(),
      websiteUrl: newUrl.trim(),
      contactDetails: 'Manual Outreach Target',
      outreachDate: today,
      responseStatus: 'Not Contacted',
      linkStatus: 'Pending Submission',
      linkType: newType,
      targetPage: newTarget.trim() || 'https://yazhven-f7ec8.web.app/',
      anchorText: newAnchor.trim() || 'Yazhven Technologies',
      relAttribute: newRel,
      lastCheckedDate: today,
      referralTraffic: 0,
      notes: 'Added in internal workspace tracker.',
    };
    updateAndSaveBacklinks([created, ...backlinks]);
    setNewDomain('');
    setNewUrl('');
  }

  function handleCycleStatus(id: string) {
    const today = getTodayIsoDate();
    updateAndSaveBacklinks(
      backlinks.map((item) => {
        if (item.id !== id) return item;
        const nextLinkStatus: LinkStatus =
          item.linkStatus === 'Pending Submission' ? 'Live' : 'Pending Submission';
        const nextResponse: ResponseStatus =
          nextLinkStatus === 'Live' ? 'Approved' : 'Outreach Sent';
        return {
          ...item,
          linkStatus: nextLinkStatus,
          responseStatus: nextResponse,
          lastCheckedDate: today,
        };
      }),
    );
  }

  function handleExportCsv() {
    const csv = serializeBacklinksToCsv(backlinks);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'yazhven-backlink-tracker.csv');
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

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
                  { id: 'seo-links', label: 'Backlink Tracker', icon: Link2 },
                  { id: 'topical-seo', label: 'Topical Authority', icon: Layers },
                  { id: 'local-seo', label: 'Local SEO & GBP', icon: FileText },
                  { id: 'sxo-ab', label: 'SXO & A/B Tests', icon: Plus },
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

              {activeTab === 'seo-links' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">
                        Internal Off-Page SEO &amp; Backlink Tracker (Noindex)
                      </h2>
                      <p className="text-xs text-slate-600">
                        Tracks verified profiles, B2B directories, guest articles, link status, rel attributes, and referral counts locally in browser storage.
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="cyan"
                      size="sm"
                      leftIcon={<Download className="w-3.5 h-3.5" />}
                      onClick={handleExportCsv}
                    >
                      Export CSV ({BACKLINK_CSV_HEADERS.length} Columns)
                    </Button>
                  </div>

                  {/* Summary Strip */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    {[
                      { label: 'Tracked Targets', value: linkSummary.total },
                      { label: 'Live Links', value: linkSummary.live },
                      { label: 'Pending Submissions', value: linkSummary.pending },
                      { label: 'Tracked Referrals', value: linkSummary.totalReferrals },
                    ].map((stat) => (
                      <div key={stat.label} className="rounded-md border border-slate-200 bg-slate-50 p-3">
                        <div className="text-lg font-extrabold text-violet-700">{stat.value}</div>
                        <div className="text-[11px] text-slate-600">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Filter Pills */}
                  <div className="flex flex-wrap gap-2">
                    {(['all', 'Live', 'Pending Submission'] as const).map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setLinkFilter(status)}
                        className={`rounded-sm px-3 py-1 text-xs font-semibold border ${
                          linkFilter === status
                            ? 'bg-[#1E1B4B] text-[#38BDF8] border-[#1E1B4B]'
                            : 'bg-white text-slate-600 border-slate-200'
                        }`}
                      >
                        {status === 'all' ? 'All Records' : status}
                      </button>
                    ))}
                  </div>

                  {/* Add Prospect Form */}
                  <form
                    onSubmit={handleAddBacklink}
                    className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 rounded-md border border-slate-200 bg-slate-50 p-3.5"
                  >
                    <input
                      type="text"
                      required
                      value={newDomain}
                      onChange={(e) => setNewDomain(e.target.value)}
                      placeholder="Domain (e.g. f6s.com)"
                      className="rounded border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                    />
                    <input
                      type="url"
                      required
                      value={newUrl}
                      onChange={(e) => setNewUrl(e.target.value)}
                      placeholder="https://source-url..."
                      className="rounded border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                    />
                    <input
                      type="text"
                      value={newTarget}
                      onChange={(e) => setNewTarget(e.target.value)}
                      placeholder="Target page URL"
                      className="rounded border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                    />
                    <input
                      type="text"
                      value={newAnchor}
                      onChange={(e) => setNewAnchor(e.target.value)}
                      placeholder="Anchor text"
                      className="rounded border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                    />
                    <select
                      aria-label="Link type"
                      value={newType}
                      onChange={(e) => setNewType(e.target.value as LinkType)}
                      className="rounded border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-900"
                    >
                      <option value="B2B Directory">B2B Directory</option>
                      <option value="Startup Directory">Startup Directory</option>
                      <option value="Guest Article">Guest Article</option>
                      <option value="Digital PR">Digital PR</option>
                      <option value="Developer Platform">Developer Platform</option>
                      <option value="Partner / Client Attribution">Partner Attribution</option>
                    </select>
                    <div className="flex gap-1.5">
                      <select
                        aria-label="Rel attribute"
                        value={newRel}
                        onChange={(e) => setNewRel(e.target.value as RelAttribute)}
                        className="rounded border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-900"
                      >
                        <option value="follow">follow</option>
                        <option value="nofollow">nofollow</option>
                        <option value="sponsored">sponsored</option>
                      </select>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-1 rounded bg-[#1E1B4B] px-3 py-1.5 text-xs font-semibold text-[#38BDF8] hover:bg-[#251E54]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </form>

                  {/* Records Table */}
                  <div className="overflow-x-auto rounded-md border border-slate-200">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                        <tr>
                          <th className="p-2.5 font-bold">Domain</th>
                          <th className="p-2.5 font-bold">Type</th>
                          <th className="p-2.5 font-bold">Status</th>
                          <th className="p-2.5 font-bold">Rel</th>
                          <th className="p-2.5 font-bold">Anchor Text</th>
                          <th className="p-2.5 font-bold">Last Checked</th>
                          <th className="p-2.5 font-bold">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredBacklinks.map((row) => (
                          <tr key={row.id} className="hover:bg-slate-50/70">
                            <td className="p-2.5 font-mono text-slate-900">{row.domainName}</td>
                            <td className="p-2.5 text-slate-600">{row.linkType}</td>
                            <td className="p-2.5">
                              <span
                                className={`inline-block rounded-sm px-2 py-0.5 text-[11px] font-semibold ${
                                  row.linkStatus === 'Live'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-amber-50 text-amber-700'
                                }`}
                              >
                                {row.linkStatus}
                              </span>
                            </td>
                            <td className="p-2.5 font-mono text-slate-600">{row.relAttribute}</td>
                            <td className="p-2.5 text-slate-700">{row.anchorText}</td>
                            <td className="p-2.5 font-mono text-slate-500">{row.lastCheckedDate}</td>
                            <td className="p-2.5">
                              <button
                                type="button"
                                onClick={() => handleCycleStatus(row.id)}
                                className="text-[11px] font-semibold text-violet-700 hover:underline"
                              >
                                Toggle Live
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'topical-seo' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">
                        Topical Authority &amp; Content Refresh Dashboard (Noindex)
                      </h2>
                      <p className="text-xs text-slate-600">
                        Audits live articles, 10-pillar coverage, internal links, and refresh hygiene; export CSV to merge Search Console clicks/impressions.
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="cyan"
                      size="sm"
                      leftIcon={<Download className="w-3.5 h-3.5" />}
                      onClick={handleExportContentCsv}
                    >
                      Export Content Matrix CSV
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    {[
                      { label: 'Published Guides', value: contentSummary.publishedCount },
                      {
                        label: 'Pillars Covered',
                        value: `${contentSummary.coveredPillarsCount}/${contentSummary.totalPillars}`,
                      },
                      { label: 'Internal Links Mapped', value: contentSummary.totalInternalLinks },
                      { label: 'Needs Refresh / Links', value: contentSummary.needsAttentionCount },
                    ].map((stat) => (
                      <div key={stat.label} className="rounded-md border border-slate-200 bg-slate-50 p-3">
                        <div className="text-lg font-extrabold text-violet-700">{stat.value}</div>
                        <div className="text-[11px] text-slate-600">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="overflow-x-auto rounded-md border border-slate-200">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                        <tr>
                          <th className="p-2.5 font-bold">Article</th>
                          <th className="p-2.5 font-bold">Pillar</th>
                          <th className="p-2.5 font-bold">Intent</th>
                          <th className="p-2.5 font-bold">Links</th>
                          <th className="p-2.5 font-bold">Updated</th>
                          <th className="p-2.5 font-bold">Health</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {contentSummary.rows.map((row) => (
                          <tr key={row.slug} className="hover:bg-slate-50/70">
                            <td className="p-2.5 font-semibold text-slate-900">{row.title}</td>
                            <td className="p-2.5 text-slate-600">{row.pillar}</td>
                            <td className="p-2.5 font-mono text-slate-600">{row.searchIntent}</td>
                            <td className="p-2.5 font-mono text-slate-700">{row.internalLinksCount}</td>
                            <td className="p-2.5 font-mono text-slate-500">{row.updatedAt}</td>
                            <td className="p-2.5">
                              <span
                                className={`inline-block rounded-sm px-2 py-0.5 text-[11px] font-semibold ${
                                  row.refreshStatus === 'Fresh'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-amber-50 text-amber-700'
                                }`}
                              >
                                {row.refreshStatus}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'local-seo' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">
                        Local SEO, Regional Hubs &amp; GBP Citation Monitor (Noindex)
                      </h2>
                      <p className="text-xs text-slate-600">
                        Tracks India regional landing URLs and Indian citation consistency (NAP); export CSV to merge Search Console &amp; GBP Insights.
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="cyan"
                      size="sm"
                      leftIcon={<Download className="w-3.5 h-3.5" />}
                      onClick={handleExportLocalCsv}
                    >
                      Export Local SEO CSV
                    </Button>
                  </div>

                  <div className="overflow-x-auto rounded-md border border-slate-200">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                        <tr>
                          <th className="p-2.5 font-bold">City / Region</th>
                          <th className="p-2.5 font-bold">State</th>
                          <th className="p-2.5 font-bold">Target Keyword</th>
                          <th className="p-2.5 font-bold">SEO Title (&lt;=60 chars)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {localHubRows.map((row) => (
                          <tr key={row.url} className="hover:bg-slate-50/70">
                            <td className="p-2.5 font-semibold text-slate-900">{row.city}</td>
                            <td className="p-2.5 text-slate-600">{row.state}</td>
                            <td className="p-2.5 font-mono text-sky-700">{row.targetKeyword}</td>
                            <td className="p-2.5 text-slate-700">{row.seoTitle}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-sm font-bold text-slate-900">
                      Indian Citation &amp; Google Business Profile Checklist
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {LOCAL_CITATION_PLATFORMS.map((cit) => (
                        <div
                          key={cit.id}
                          className="rounded-md border border-slate-200 bg-slate-50 p-3.5 space-y-1"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-900">{cit.platform}</span>
                            <span className="rounded bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                              {cit.status}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600">{cit.napChecklist}</p>
                          <p className="text-[11px] font-mono text-slate-500">
                            {cit.officialUrl} · {cit.cost}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'sxo-ab' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      SXO Conversion Experiments &amp; A/B Framework (Noindex)
                    </h2>
                    <p className="text-xs text-slate-600">
                      Configured CRO experiments tagged to consent-gated GA4 and Microsoft Clarity events. Winners are never declared until minimum baseline samples (n&gt;=100 per variant) are collected in GA4.
                    </p>
                  </div>
                  <div className="space-y-3">
                    {Object.values(SXO_EXPERIMENTS).map((exp) => {
                      const activeVar = getExperimentVariant(exp.id);
                      const baseline = evaluateExperimentStatus(0, 0, 0, 0, exp.minimumSampleSizePerVariant);
                      return (
                        <div
                          key={exp.id}
                          className="rounded-md border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-bold text-slate-900">
                              {exp.id} · {exp.targetSurface}
                            </span>
                            <span className="rounded bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                              {baseline.status}
                            </span>
                          </div>
                          <p className="text-slate-600">{exp.hypothesis}</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                            <div className="rounded border border-slate-200 bg-white p-2.5">
                              <span className="font-mono font-bold text-slate-700">Control A:</span>{' '}
                              <span className="text-slate-600">{exp.variants.A}</span>
                            </div>
                            <div className="rounded border border-slate-200 bg-white p-2.5">
                              <span className="font-mono font-bold text-violet-700">Variant B:</span>{' '}
                              <span className="text-slate-600">{exp.variants.B}</span>
                            </div>
                          </div>
                          <p className="text-[11px] font-mono text-slate-500">
                            Assigned Session Bucket: {activeVar} · Metric: {exp.primaryMetric}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </FadeUp>
        )}
      </div>
    </PageContainer>
  );
};

