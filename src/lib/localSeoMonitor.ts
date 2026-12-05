import { locationLandingsData } from '../data/locations';

export interface LocalCitationRecord {
  id: string;
  platform: string;
  officialUrl: string;
  napChecklist: string;
  cost: string;
  status: 'Active' | 'Pending Setup';
}

export interface LocalHubMonitorRow {
  city: string;
  state: string;
  url: string;
  targetKeyword: string;
  seoTitle: string;
}

export const LOCAL_CITATION_PLATFORMS: LocalCitationRecord[] = [
  {
    id: 'gbp-official',
    platform: 'Google Business Profile',
    officialUrl: 'https://business.google.com',
    napChecklist: 'Exact Name + Tamil Nadu Address / Service Area + Website + Mon–Fri 9–6 IST',
    cost: 'Free',
    status: 'Pending Setup',
  },
  {
    id: 'indiamart-sme',
    platform: 'IndiaMART',
    officialUrl: 'https://www.indiamart.com',
    napChecklist: 'Exact Name + Tamil Nadu India + Website + Custom Software & Website Tiers',
    cost: 'Free tier / optional paid plans',
    status: 'Pending Setup',
  },
  {
    id: 'justdial-in',
    platform: 'Justdial',
    officialUrl: 'https://www.justdial.com/Free-Listing',
    napChecklist: 'Exact Name + Verified Business Phone + Website + Category: Software Companies',
    cost: 'Free basic listing',
    status: 'Pending Setup',
  },
  {
    id: 'sulekha-in',
    platform: 'Sulekha Business',
    officialUrl: 'https://www.sulekha.com',
    napChecklist: 'Exact Name + Tamil Nadu Software & Website Design Service Area',
    cost: 'Free / optional lead credits',
    status: 'Pending Setup',
  },
  {
    id: 'clutch-local',
    platform: 'Clutch & GoodFirms',
    officialUrl: 'https://www.goodfirms.co/get-listed',
    napChecklist: 'Consistent bio, INR rates, Tamil Nadu HQ, GitHub & Open VSX work links',
    cost: 'Free basic / Paid verified tiers',
    status: 'Pending Setup',
  },
  {
    id: 'startup-india-local',
    platform: 'Startup India Portal',
    officialUrl: 'https://www.startupindia.gov.in',
    napChecklist: 'Official DPIIT / company registration profile when applicable',
    cost: 'Free',
    status: 'Pending Setup',
  },
];

export const LOCAL_HUB_CSV_HEADERS = [
  'City / Region',
  'State',
  'Canonical Landing URL',
  'Target Keyword',
  'SEO Title',
  'GSC Local Impressions (Import)',
  'GSC Local Clicks (Import)',
  'GBP Calls / Website Clicks (Import)',
  'Location Enquiries (GA4 generate_lead)',
] as const;

export function getLocalHubMonitorRows(): LocalHubMonitorRow[] {
  return locationLandingsData.map((loc) => ({
    city: loc.city,
    state: loc.state,
    url: `https://yazhven-f7ec8.web.app/${loc.slug}`,
    targetKeyword: loc.targetKeyword,
    seoTitle: loc.seoTitle,
  }));
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function serializeLocalSeoMonitorToCsv(): string {
  const header = LOCAL_HUB_CSV_HEADERS.map(escapeCsvCell).join(',');
  const rows = getLocalHubMonitorRows().map((row) =>
    [row.city, row.state, row.url, row.targetKeyword, row.seoTitle, '', '', '', '']
      .map(escapeCsvCell)
      .join(','),
  );
  return [header, ...rows, ''].join('\n');
}
