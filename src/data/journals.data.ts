export interface BankFlagIssue {
  id: string;
  slug: string;
  category: 'Bank Flag';
  title: string;
  organisation: 'CBOU';
  publicationDate: string;
  archiveMonth: string;
  archiveOrder: number;
  summary: string;
  pdfPath?: string;
  fileName?: string;
  isPdfAvailable: boolean;
  isPlaceholder: boolean;
}

export const BANK_FLAG_HEADER = {
  title: 'Bank Flag',
  description:
    "Official journal archive of the Canara Bank Employees' Union (CBOU) — digital editions, editorial reflections, and member communications.",
} as const;

export const BANK_FLAG_DATA: BankFlagIssue[] = [
  {
    id: 'bf-nov-2026',
    slug: 'cbou-bank-flag-november-2026',
    category: 'Bank Flag',
    title: 'CBOU Bank Flag – November 2026 (Sample Placeholder)',
    organisation: 'CBOU',
    publicationDate: 'Sample Date — November 2026',
    archiveMonth: 'November 2026',
    archiveOrder: 202611,
    summary:
      'Sample placeholder entry for the November 2026 edition of Bank Flag. The official PDF edition will be linked here once uploaded.',
    isPdfAvailable: false,
    isPlaceholder: true,
  },
  {
    id: 'bf-oct-2026',
    slug: 'cbou-bank-flag-october-2026',
    category: 'Bank Flag',
    title: 'CBOU Bank Flag – October 2026 (Sample Placeholder)',
    organisation: 'CBOU',
    publicationDate: 'Sample Date — October 2026',
    archiveMonth: 'October 2026',
    archiveOrder: 202610,
    summary:
      'Sample placeholder entry for the October 2026 edition of Bank Flag. The official PDF edition will be linked here once uploaded.',
    isPdfAvailable: false,
    isPlaceholder: true,
  },
  {
    id: 'bf-sep-2026',
    slug: 'cbou-bank-flag-september-2026',
    category: 'Bank Flag',
    title: 'CBOU Bank Flag – September 2026 (Sample Placeholder)',
    organisation: 'CBOU',
    publicationDate: 'Sample Date — September 2026',
    archiveMonth: 'September 2026',
    archiveOrder: 202609,
    summary:
      'Sample placeholder entry for the September 2026 edition of Bank Flag. The official PDF edition will be linked here once uploaded.',
    isPdfAvailable: false,
    isPlaceholder: true,
  },
];
