export type ResponseStatus =
  | 'Not Contacted'
  | 'Outreach Sent'
  | 'In Discussion'
  | 'Approved'
  | 'Declined'
  | 'Verified Profile';

export type LinkStatus = 'Live' | 'Pending Submission' | 'Removed' | 'Broken';

export type LinkType =
  | 'Developer Platform'
  | 'B2B Directory'
  | 'Startup Directory'
  | 'Guest Article'
  | 'Digital PR'
  | 'Partner / Client Attribution'
  | 'Social / Community';

export type RelAttribute = 'follow' | 'nofollow' | 'sponsored' | 'ugc';

export interface BacklinkRecord {
  id: string;
  domainName: string;
  websiteUrl: string;
  contactDetails: string;
  outreachDate: string;
  responseStatus: ResponseStatus;
  linkStatus: LinkStatus;
  linkType: LinkType;
  targetPage: string;
  anchorText: string;
  relAttribute: RelAttribute;
  lastCheckedDate: string;
  referralTraffic: number;
  notes: string;
}

const STORAGE_KEY = 'yazhven.backlink-tracker-v1';

export const BACKLINK_CSV_HEADERS = [
  'Domain Name',
  'Website URL',
  'Contact Details',
  'Outreach Date',
  'Response Status',
  'Link Status',
  'Link Type',
  'Target Page',
  'Anchor Text',
  'Follow / Nofollow / Sponsored',
  'Last Checked Date',
  'Referral Traffic',
  'Notes',
] as const;

export const INITIAL_BACKLINK_RECORDS: BacklinkRecord[] = [
  {
    id: 'github-yazhven',
    domainName: 'github.com',
    websiteUrl: 'https://github.com/sanjeevan43/yazhven',
    contactDetails: 'Official Yazhven Repository',
    outreachDate: '2026-12-04',
    responseStatus: 'Verified Profile',
    linkStatus: 'Live',
    linkType: 'Developer Platform',
    targetPage: 'https://yazhven-f7ec8.web.app/',
    anchorText: 'Yazhven Technologies Website',
    relAttribute: 'nofollow',
    lastCheckedDate: '2026-12-05',
    referralTraffic: 0,
    notes: 'Public portfolio & WebGPU AI repository; keep README updated with clean live links.',
  },
  {
    id: 'open-vsx-apexon',
    domainName: 'open-vsx.org',
    websiteUrl: 'https://open-vsx.org/extension/sanjeevan43/apexon',
    contactDetails: 'Published VS Code Extension Registry',
    outreachDate: '2026-12-04',
    responseStatus: 'Verified Profile',
    linkStatus: 'Live',
    linkType: 'Developer Platform',
    targetPage: 'https://yazhven-f7ec8.web.app/products/apexon-sentinel',
    anchorText: 'Apexon API Sentinel Homepage',
    relAttribute: 'nofollow',
    lastCheckedDate: '2026-12-05',
    referralTraffic: 0,
    notes: 'Official extension listing attributing Yazhven Technologies as publisher.',
  },
  {
    id: 'linkedin-founder',
    domainName: 'linkedin.com',
    websiteUrl: 'https://www.linkedin.com/in/sanjeeva-moorthy-m-845917379',
    contactDetails: 'Founder Profile (Sanjeeva Moorthy M)',
    outreachDate: '2026-12-04',
    responseStatus: 'Verified Profile',
    linkStatus: 'Live',
    linkType: 'Social / Community',
    targetPage: 'https://yazhven-f7ec8.web.app/team',
    anchorText: 'Yazhven Technologies',
    relAttribute: 'nofollow',
    lastCheckedDate: '2026-12-05',
    referralTraffic: 0,
    notes: 'Verify linked company page matches NAP and site origin cleanly.',
  },
  {
    id: 'clutch-co',
    domainName: 'clutch.co',
    websiteUrl: 'https://clutch.co/get-listed',
    contactDetails: 'Clutch Agency Registration Portal',
    outreachDate: '',
    responseStatus: 'Not Contacted',
    linkStatus: 'Pending Submission',
    linkType: 'B2B Directory',
    targetPage: 'https://yazhven-f7ec8.web.app/services/custom-software-development',
    anchorText: 'Yazhven Technologies',
    relAttribute: 'nofollow',
    lastCheckedDate: '2026-12-05',
    referralTraffic: 0,
    notes: 'Free profile available (direct directory website URL requires Verified tier). Submit manually after approval.',
  },
  {
    id: 'goodfirms-co',
    domainName: 'goodfirms.co',
    websiteUrl: 'https://www.goodfirms.co/get-listed',
    contactDetails: 'GoodFirms Vendor Listing Portal',
    outreachDate: '',
    responseStatus: 'Not Contacted',
    linkStatus: 'Pending Submission',
    linkType: 'B2B Directory',
    targetPage: 'https://yazhven-f7ec8.web.app/services/website-development',
    anchorText: 'Yazhven Technologies',
    relAttribute: 'nofollow',
    lastCheckedDate: '2026-12-05',
    referralTraffic: 0,
    notes: 'Free Forever listing tier available; align company description & real portfolio links.',
  },
  {
    id: 'startupindia-gov',
    domainName: 'startupindia.gov.in',
    websiteUrl: 'https://www.startupindia.gov.in',
    contactDetails: 'Official Startup India / NSWS Portal',
    outreachDate: '',
    responseStatus: 'Not Contacted',
    linkStatus: 'Pending Submission',
    linkType: 'Startup Directory',
    targetPage: 'https://yazhven-f7ec8.web.app/',
    anchorText: 'Yazhven Technologies',
    relAttribute: 'follow',
    lastCheckedDate: '2026-12-05',
    referralTraffic: 0,
    notes: 'Free government recognition portal when eligible DPIIT entity registration applies.',
  },
  {
    id: 'producthunt-launch',
    domainName: 'producthunt.com',
    websiteUrl: 'https://www.producthunt.com/posts/new',
    contactDetails: 'Maker Submission Queue',
    outreachDate: '',
    responseStatus: 'Not Contacted',
    linkStatus: 'Pending Submission',
    linkType: 'Startup Directory',
    targetPage: 'https://yazhven-f7ec8.web.app/products/web-ai-engine',
    anchorText: 'Yazhven Web-AI Engine',
    relAttribute: 'nofollow',
    lastCheckedDate: '2026-12-05',
    referralTraffic: 0,
    notes: 'High-value launch channel for WebGPU in-browser AI & OmniFlow product showcase.',
  },
];

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function serializeBacklinksToCsv(records: BacklinkRecord[]): string {
  const headerLine = BACKLINK_CSV_HEADERS.map(escapeCsvCell).join(',');
  const rows = records.map((r) =>
    [
      r.domainName,
      r.websiteUrl,
      r.contactDetails,
      r.outreachDate,
      r.responseStatus,
      r.linkStatus,
      r.linkType,
      r.targetPage,
      r.anchorText,
      r.relAttribute,
      r.lastCheckedDate,
      r.referralTraffic,
      r.notes,
    ]
      .map(escapeCsvCell)
      .join(','),
  );
  return [headerLine, ...rows, ''].join('\n');
}

export function computeBacklinkSummary(records: BacklinkRecord[]) {
  return {
    total: records.length,
    live: records.filter((r) => r.linkStatus === 'Live').length,
    pending: records.filter((r) => r.linkStatus === 'Pending Submission').length,
    followLinks: records.filter((r) => r.linkStatus === 'Live' && r.relAttribute === 'follow').length,
    totalReferrals: records.reduce((sum, r) => sum + (Number(r.referralTraffic) || 0), 0),
  };
}

export function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function loadBacklinkRecords(): BacklinkRecord[] {
  if (typeof window === 'undefined') return INITIAL_BACKLINK_RECORDS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_BACKLINK_RECORDS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_BACKLINK_RECORDS;
  } catch {
    return INITIAL_BACKLINK_RECORDS;
  }
}

export function saveBacklinkRecords(records: BacklinkRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota restrictions gracefully
  }
}
