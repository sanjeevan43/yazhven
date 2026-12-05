import { contentPillarsData } from '../data/contentClusters';
import { blogArticlesData, type InsightArticle } from '../data/insightsAndFaq';

export interface ContentAuthorityRow {
  slug: string;
  url: string;
  title: string;
  pillar: string;
  category: string;
  targetKeyword: string;
  searchIntent: string;
  status: string;
  publishedAt: string;
  updatedAt: string;
  internalLinksCount: number;
  refreshStatus: 'Fresh' | 'Needs Refresh' | 'Add Internal Links';
}

export const CONTENT_CSV_HEADERS = [
  'Title',
  'URL',
  'Content Pillar',
  'Category',
  'Target Keyword',
  'Search Intent',
  'Editorial Status',
  'Published Date',
  'Updated Date',
  'Internal Links Count',
  'Refresh Status',
  'GSC Organic Clicks (Import)',
  'GSC Impressions (Import)',
  'GSC Avg Position (Import)',
] as const;

export function evaluateArticleRefreshStatus(
  article: InsightArticle,
  referenceDateIso: string,
): 'Fresh' | 'Needs Refresh' | 'Add Internal Links' {
  const internalCount = (article.relatedLinks?.length ?? 0) + (article.relatedSlugs?.length ?? 0);
  if (internalCount === 0) return 'Add Internal Links';

  const updated = new Date(article.updatedAt ?? article.publishedAt).getTime();
  const refTime = new Date(referenceDateIso).getTime();
  const ageDays = (refTime - updated) / (1000 * 60 * 60 * 24);
  if (ageDays > 180) return 'Needs Refresh';

  return 'Fresh';
}

export function buildContentAuthorityInventory(referenceDateIso = '2026-12-05'): ContentAuthorityRow[] {
  return blogArticlesData.map((article) => {
    const internalLinksCount =
      (article.relatedLinks?.length ?? 0) + (article.relatedSlugs?.length ?? 0);
    return {
      slug: article.slug,
      url: `https://yazhven-f7ec8.web.app/blog/${article.slug}`,
      title: article.title,
      pillar: article.pillar ?? article.category,
      category: article.category,
      targetKeyword: article.targetKeyword ?? article.title,
      searchIntent: article.searchIntent ?? 'Informational',
      status: article.status ?? 'published',
      publishedAt: article.publishedAt,
      updatedAt: article.updatedAt ?? article.publishedAt,
      internalLinksCount,
      refreshStatus: evaluateArticleRefreshStatus(article, referenceDateIso),
    };
  });
}

export function computeTopicalAuthoritySummary(referenceDateIso = '2026-12-05') {
  const rows = buildContentAuthorityInventory(referenceDateIso);
  const published = rows.filter((r) => r.status === 'published');
  const needsRefresh = rows.filter((r) => r.refreshStatus !== 'Fresh').length;
  const coveredPillars = new Set(published.map((r) => r.pillar.toLowerCase()));

  return {
    totalArticles: rows.length,
    publishedCount: published.length,
    totalPillars: contentPillarsData.length,
    coveredPillarsCount: contentPillarsData.filter((p) =>
      coveredPillars.has(p.name.toLowerCase()),
    ).length,
    needsAttentionCount: needsRefresh,
    totalInternalLinks: rows.reduce((sum, r) => sum + r.internalLinksCount, 0),
    rows,
  };
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function serializeContentAuthorityToCsv(rows: ContentAuthorityRow[]): string {
  const header = CONTENT_CSV_HEADERS.map(escapeCsvCell).join(',');
  const lines = rows.map((row) =>
    [
      row.title,
      row.url,
      row.pillar,
      row.category,
      row.targetKeyword,
      row.searchIntent,
      row.status,
      row.publishedAt,
      row.updatedAt,
      row.internalLinksCount,
      row.refreshStatus,
      '',
      '',
      '',
    ]
      .map(escapeCsvCell)
      .join(','),
  );
  return [header, ...lines, ''].join('\n');
}
