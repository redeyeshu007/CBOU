export interface LegalNewsArticle {
  id: string;
  slug: string;
  category: 'Legal News';
  title: string;
  author: string;
  publicationDate: string;
  archiveMonth: string;
  archiveOrder: number;
  pdfPath?: string;
  isPdfAvailable: boolean;
  isContentPending: boolean;
}

export const LEGAL_NEWS_HEADER = {
  title: 'Legal News',
  description:
    'Quarterly legal digests, tribunal updates, and labour-law communications.',
} as const;

export const LEGAL_NEWS_DATA: LegalNewsArticle[] = [
  {
    id: 'ln-q3-2026',
    slug: 'legal-news-from-cbou-q3-july-to-sept-2026',
    category: 'Legal News',
    title: 'LEGAL NEWS FROM CBOU – Q3 JULY TO SEPT 2026',
    author: 'CBOU',
    publicationDate: 'November 17, 2026',
    archiveMonth: 'November 2026',
    archiveOrder: 202611,
    isPdfAvailable: false,
    isContentPending: true,
  },
  {
    id: 'ln-q2-2026',
    slug: 'legal-news-from-cbou-q2-apr-to-jun-2026',
    category: 'Legal News',
    title: 'LEGAL NEWS FROM CBOU – Q2 APR TO JUN 2026',
    author: 'CBOU',
    publicationDate: 'November 17, 2026',
    archiveMonth: 'November 2026',
    archiveOrder: 202611,
    isPdfAvailable: false,
    isContentPending: true,
  },
  {
    id: 'ln-q1-2026',
    slug: 'legal-news-from-cbou-q1-jan-to-mar-2026',
    category: 'Legal News',
    title: 'LEGAL NEWS FROM CBOU – Q1 JAN TO MAR 2026',
    author: 'CBOU',
    publicationDate: 'November 17, 2026',
    archiveMonth: 'November 2026',
    archiveOrder: 202611,
    isPdfAvailable: false,
    isContentPending: true,
  },
];
