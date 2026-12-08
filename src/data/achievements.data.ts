import { ROUTES } from '@/constants/routes.constants';

export interface AchievementCardItem {
  id: string;
  year: string;
  title: string;
  description: string;
  attribution: string;
  iconKey: 'formation' | 'award' | 'strike' | 'bipartite' | 'nationalisation' | 'welfare';
}

export interface DifferenceMilestone {
  id: string;
  year: string;
  title: string;
  summary: string;
}

export interface ChronologicalMilestone {
  id: string;
  period: string;
  title: string;
  attribution: string;
  description: string;
}

export interface HistoricalGalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface ArchiveEntry {
  id: string;
  label: string;
  href: string;
}

export const ACHIEVEMENTS_PAGE_HEADER = {
  title: 'Achievements of the Union',
  description:
    'Exploring the historical milestones, collective bargaining landmarks, and enduring contributions of the banking employees’ movement.',
} as const;

export const ACHIEVEMENTS_INTRODUCTION = {
  heading: 'Collective Representation and Landmark Gains',
  paragraphs: [
    'The progress of bank employees in India has been shaped by decades of organised representation, disciplined collective action, and sustained dialogue across industry forums.',
    'Key historical milestones—from the formation of CBOU in 1946 to industry-wide bipartite settlements and the nationalisation of banks in 1969—established foundational rights in wages, service conditions, and job security across the banking sector.',
  ],
} as const;

export const ACHIEVEMENT_HIGHLIGHT_CARDS: AchievementCardItem[] = [
  {
    id: 'card-1946',
    year: '1946',
    title: 'Formation of CBOU',
    description:
      'Laid the organised national foundation for bank employees to unite and pursue collective representation.',
    attribution: 'Canara Bank Employees’ Union (CBOU)',
    iconKey: 'formation',
  },
  {
    id: 'card-1948',
    year: '1948',
    title: 'Sen Award',
    description:
      'Marked an early institutional adjudication addressing bank employees’ service conditions and wage structures.',
    attribution: 'Banking Industry Tribunal Milestone',
    iconKey: 'award',
  },
  {
    id: 'card-1954',
    year: '23 Sept 1954',
    title: 'First All India Strike',
    description:
      'Historic nationwide action led by CBOU in defence of employee rights and fair tribunal relief.',
    attribution: 'Canara Bank Employees’ Union (CBOU)',
    iconKey: 'strike',
  },
  {
    id: 'card-1966',
    year: '1966',
    title: 'First Bipartite Settlement',
    description:
      'Established direct industry-wide collective bargaining between bank managements and employee unions.',
    attribution: 'Industry-Wide Collective Bargaining',
    iconKey: 'bipartite',
  },
  {
    id: 'card-1969',
    year: '1969',
    title: 'Nationalisation of Banks',
    description:
      'Transformed banking into a public-purpose institution, expanding branch networks and workforce stability.',
    attribution: 'National Banking Movement Milestone',
    iconKey: 'nationalisation',
  },
  {
    id: 'card-welfare',
    year: 'Ongoing',
    title: 'Service Conditions & Welfare',
    description:
      'Continued focus on structured leave rules, medical insurance protection, and dignified working standards.',
    attribution: 'Union Representation & Welfare',
    iconKey: 'welfare',
  },
];

export const MILESTONES_THAT_MADE_A_DIFFERENCE: DifferenceMilestone[] = [
  {
    id: 'diff-1946',
    year: '1946',
    title: 'Organised Beginning of the Movement',
    summary:
      'The formation of CBOU united bank workers across regions to pursue dignity, security, and structured demands.',
  },
  {
    id: 'diff-1954',
    year: '1954',
    title: 'Nationwide Solidarity in Action',
    summary:
      'On 23 September 1954, the first All India Strike by CBOU demonstrated collective resolve for fair adjudication.',
  },
  {
    id: 'diff-1966',
    year: '1966',
    title: 'Dawn of Bipartite Bargaining',
    summary:
      'The first industry-wide bipartite settlement replaced unilateral terms with negotiated agreements.',
  },
  {
    id: 'diff-1969',
    year: '1969',
    title: 'Public-Sector Banking Era',
    summary:
      'Bank nationalisation aligned the banking system with national development and strengthened employee protections.',
  },
];

export const HISTORICAL_ACHIEVEMENTS_TIMELINE: ChronologicalMilestone[] = [
  {
    id: 'hist-1946',
    period: '1946',
    title: 'Formation of CBOU',
    attribution: 'Banking Employees’ Movement',
    description:
      'Canara Bank Employees’ Union (CBOU) was founded in 1946, creating a unified national platform to articulate employee demands and oppose arbitrary service conditions.',
  },
  {
    id: 'hist-early',
    period: 'Late 1940s',
    title: 'Early Struggles & Pursuit of Employee Demands',
    attribution: 'Banking Employees’ Movement',
    description:
      'Bank employees organised across institutions to press for standardised pay scales, reasonable working hours, leave entitlements, and protection against arbitrary dismissals.',
  },
  {
    id: 'hist-1948',
    period: '1948',
    title: 'Sen Award',
    attribution: 'Industrial Adjudication',
    description:
      'The Sen Award in 1948 examined banking sector disputes and laid initial groundwork toward structured wage and service-condition standards.',
  },
  {
    id: 'hist-divatia',
    period: 'Tribunal Phase',
    title: 'Divatia Tribunal & Subsequent Developments',
    attribution: 'Industrial Adjudication',
    description:
      'Following the Sen Award, the Divatia Tribunal proceedings and related developments kept employee demands at the forefront of industrial adjudication.',
  },
  {
    id: 'hist-sastry',
    period: 'Tribunal Phase',
    title: 'Sastry Award & Wage-Related Developments',
    attribution: 'Industrial Adjudication',
    description:
      'The Sastry Award became a landmark reference in banking industrial relations, establishing structured wage classifications and service condition norms.',
  },
  {
    id: 'hist-lat',
    period: 'Appellate Phase',
    title: 'LAT Award & Employee Relief',
    attribution: 'Labour Appellate Tribunal',
    description:
      'The Labour Appellate Tribunal (LAT) Award addressed appeals on banking service conditions and provided vital relief to employees.',
  },
  {
    id: 'hist-1954',
    period: '23 September 1954',
    title: 'First All India Strike by CBOU',
    attribution: 'Canara Bank Employees’ Union (CBOU)',
    description:
      'CBOU led the first All India Strike on 23 September 1954, marking a defining moment of nationwide unity in defence of fair tribunal awards and employee rights.',
  },
  {
    id: 'hist-bipartite',
    period: 'Negotiated Era',
    title: 'Bipartite Negotiations & Collective Bargaining',
    attribution: 'Industry-Wide Union Representation',
    description:
      'Sustained union strength enabled the transition from prolonged tribunal litigation toward direct bipartite negotiations with bank managements.',
  },
  {
    id: 'hist-1966',
    period: '1966',
    title: 'First Industry-Wide Bipartite Settlement',
    attribution: 'Collective Bargaining Milestone',
    description:
      'Signed in 1966, the first industry-wide bipartite settlement institutionalised negotiated wage revisions and uniform service conditions across participating banks.',
  },
  {
    id: 'hist-1969',
    period: '1969',
    title: 'Nationalisation of Banks',
    attribution: 'Historic Sector Milestone',
    description:
      'The nationalisation of major banks in 1969—championed by the banking employees’ movement—brought banking into public ownership and expanded social and employee welfare.',
  },
];

export const HISTORICAL_GALLERY_ITEMS: HistoricalGalleryItem[] = [
  {
    id: 'arch-1',
    src: '/images/news/featured-news.jpg',
    alt: 'Bank employees gathered at an institutional union conference',
    caption: 'Organisational Conference & Member Participation (Editorial Context)',
  },
  {
    id: 'arch-2',
    src: '/images/posts/post-1.jpg',
    alt: 'Union delegates in formal discussion at a conference hall',
    caption: 'Bipartite & Delegate Deliberation Forum (Editorial Context)',
  },
  {
    id: 'arch-3',
    src: '/images/posts/post-3.jpg',
    alt: 'Large gathering of bank employees during a commemorative programme',
    caption: 'Collective Solidarity & Remembrance Gathering (Editorial Context)',
  },
];

export const ACHIEVEMENTS_ARCHIVES: ArchiveEntry[] = [
  { id: 'arc-1', label: 'November 2026', href: ROUTES.CIRCULARS },
  { id: 'arc-2', label: 'October 2026', href: ROUTES.CIRCULARS },
  { id: 'arc-3', label: 'December 2025', href: ROUTES.CIRCULARS },
  { id: 'arc-4', label: 'September 2025', href: ROUTES.CIRCULARS },
  { id: 'arc-5', label: 'August 2024', href: ROUTES.CIRCULARS },
];
