export interface BankingNewsArticle {
  id: string;
  slug: string;
  category: 'BANKING NEWS';
  title: string;
  organisation: string;
  publicationDate: string;
  archiveMonth: string;
  archiveOrder: number;
  content: string[];
  isPlaceholderContent: boolean;
}

export const BANKING_NEWS_HEADER = {
  title: 'BANKING NEWS',
  description:
    'Official banking industry updates, union announcements, and sector news digests.',
} as const;

export const BANKING_NEWS_DATA: BankingNewsArticle[] = [
  {
    id: 'bn-nov-07-2026',
    slug: 'cbou-banking-news-7th-november-2026',
    category: 'BANKING NEWS',
    title: 'CBOU BANKING NEWS 7th November 2026',
    organisation: 'CBOU',
    publicationDate: 'November 18, 2026',
    archiveMonth: 'November 2026',
    archiveOrder: 202611,
    content: [
      'Banking news bulletin dated 7th November 2026 (published November 18, 2026).',
      'Full editorial text and supporting attachments for this bulletin are pending official upload.',
    ],
    isPlaceholderContent: true,
  },
  {
    id: 'bn-sep-07-2026',
    slug: 'cbou-banking-news-7th-september-2026',
    category: 'BANKING NEWS',
    title: 'CBOU BANKING NEWS 7th September 2026',
    organisation: 'CBOU',
    publicationDate: 'November 18, 2026',
    archiveMonth: 'September 2026',
    archiveOrder: 202609,
    content: [
      'Banking news bulletin dated 7th September 2026 (published November 18, 2026).',
      'Full editorial text and supporting attachments for this bulletin are pending official upload.',
    ],
    isPlaceholderContent: true,
  },
  {
    id: 'bn-sep-02-2026',
    slug: 'cbou-banking-news-2nd-september-2026',
    category: 'BANKING NEWS',
    title: 'CBOU BANKING NEWS 2nd September 2026',
    organisation: 'CBOU',
    publicationDate: 'November 18, 2026',
    archiveMonth: 'September 2026',
    archiveOrder: 202609,
    content: [
      'Banking news bulletin dated 2nd September 2026 (published November 18, 2026).',
      'Full editorial text and supporting attachments for this bulletin are pending official upload.',
    ],
    isPlaceholderContent: true,
  },
  {
    id: 'bn-sample-conference',
    slug: 'union-conference-representatives-meeting',
    category: 'BANKING NEWS',
    title: 'Annual Representatives Conference and Joint Consultative Meeting Update',
    organisation: 'CBOU Editorial',
    publicationDate: 'Sample Date — Nov 2026',
    archiveMonth: 'November 2026',
    archiveOrder: 202611,
    content: [
      'Placeholder summary for future editorial coverage of union conference proceedings and delegate discussions.',
    ],
    isPlaceholderContent: true,
  },
  {
    id: 'bn-sample-regional',
    slug: 'regional-committee-organisational-review',
    category: 'BANKING NEWS',
    title: 'Regional Committee Meeting and Organisational Coordination Review',
    organisation: 'CBOU Editorial',
    publicationDate: 'Sample Date — Nov 2026',
    archiveMonth: 'November 2026',
    archiveOrder: 202611,
    content: [
      'Placeholder summary for future regional committee updates, branch coordination, and member outreach notes.',
    ],
    isPlaceholderContent: true,
  },
  {
    id: 'bn-sample-welfare',
    slug: 'employee-awareness-social-welfare-drive',
    category: 'BANKING NEWS',
    title: 'Employee Awareness Workshop and Community Social Welfare Initiative',
    organisation: 'CBOU Editorial',
    publicationDate: 'Sample Date — Oct 2026',
    archiveMonth: 'October 2026',
    archiveOrder: 202610,
    content: [
      'Placeholder summary for future documentation of social welfare outreach and employee awareness drives.',
    ],
    isPlaceholderContent: true,
  },
];
