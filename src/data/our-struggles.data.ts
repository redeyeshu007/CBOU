import { ROUTES } from '@/constants/routes.constants';

export interface StruggleTimelineEntry {
  id: string;
  dateLabel: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export interface StruggleThemeHighlight {
  id: string;
  title: string;
  description: string;
  iconKey: 'wages' | 'psb' | 'privatisation' | 'rights';
}

export interface StruggleArchiveLink {
  id: string;
  title: string;
  category: string;
  description: string;
  href: string;
}

export const STRUGGLES_PAGE_INTRO = {
  eyebrow: 'OUR HISTORY',
  title: 'Our Struggles',
  description:
    'A journey of unity, determination and collective action in defence of bank employees and public sector banking.',
} as const;

export const HISTORICAL_INTRO_DATA = {
  heading: 'Standing Together. Fighting for Justice.',
  paragraphs: [
    {
      id: 'intro-1',
      lead: 'Fight for Better Wages & Service Conditions:',
      text: 'The banking employees’ movement led by CBOU has consistently stood up for fair wages, dignified service conditions, and job security across generations.',
    },
    {
      id: 'intro-2',
      lead: 'Struggle for Bank Nationalisation (1960s):',
      text: 'During the 1960s, employees waged a sustained campaign against private banking monopolies, culminating in the historic struggle for the nationalisation of banks.',
    },
    {
      id: 'intro-3',
      lead: 'Opposition to Anti-People & Neoliberal Policies:',
      text: 'Since 1991, the movement has confronted neoliberal economic policies, opposed anti-people banking measures, and resisted every move toward the privatisation of Public Sector Banks through united strikes and collective action.',
    },
  ],
} as const;

export const STRUGGLE_TIMELINE_ENTRIES: StruggleTimelineEntry[] = [
  {
    id: 'struggle-1991',
    dateLabel: '29.11.1991',
    title: 'Strike Against Price Rise, Economic Policies & Threats of Privatisation',
    description:
      'All-India strike action against rising prices, the government’s neoliberal economic policies, and emerging threats of privatisation in the banking sector.',
    imageSrc: '/images/posts/post-3.jpg',
    imageAlt: 'Bank employees gathered outdoors in solidarity during a union programme',
    imageCaption: 'Collective Employee Gathering & Solidarity (Editorial Context)',
  },
  {
    id: 'struggle-1960s',
    dateLabel: '1960s Era',
    title: 'The Historic Struggle for Nationalisation of Banks',
    description:
      'Sustained agitation and public mobilisation by CBOU demanding public ownership of major banks so credit could serve national development and common citizens.',
    imageSrc: '/images/news/featured-news.jpg',
    imageAlt: 'Bank employees seated in an institutional union conference hall',
    imageCaption: 'Institutional Conference & Collective Deliberation (Editorial Context)',
  },
  {
    id: 'struggle-neoliberal',
    dateLabel: 'Post-1991',
    title: 'Resistance Against Neoliberal Banking Reforms & Privatisation',
    description:
      'Continuing catalogue of united strikes and protests opposing equity dilution, forced bank consolidation, branch closures, and corporate entry into banking.',
    imageSrc: '/images/news/secondary-news-2.jpg',
    imageAlt: 'Union speaker addressing assembled bank employees',
    imageCaption: 'Employee Mobilisation & Leadership Address (Editorial Context)',
  },
  {
    id: 'struggle-ongoing',
    dateLabel: 'Continuing',
    title: 'Defence of Public Sector Banks, Wages & Employee Rights',
    description:
      'Ongoing collective action safeguarding bipartite settlements, pension and welfare protections, and the public-purpose character of Indian banking.',
    imageSrc: '/images/posts/post-1.jpg',
    imageAlt: 'Union delegates seated together at a formal meeting',
    imageCaption: 'Representative Forum & Organisational Continuity (Editorial Context)',
  },
];

export const FEATURED_HISTORICAL_MOMENT = {
  eyebrow: 'COLLECTIVE RESOLVE',
  title: 'Unity Was Our Greatest Strength',
  statement:
    'Every advance in wages, service conditions, and public-sector banking protection was won through disciplined unity. Standing together across branches and regions remains our enduring shield for employee dignity and rights.',
  imageSrc: '/images/banners/union-banner.png',
  imageAlt: 'Large gathering of Indian bank employees at an institutional union meeting',
} as const;

export const STRUGGLE_HIGHLIGHTS: StruggleThemeHighlight[] = [
  {
    id: 'hl-wages',
    title: 'Wage and Service Condition Improvements',
    description:
      'Sustained collective bargaining to secure fair remuneration, structured leave rules, and dignified working standards.',
    iconKey: 'wages',
  },
  {
    id: 'hl-psb',
    title: 'Protection of Public Sector Banks',
    description:
      'Defending public ownership and branch accessibility as vital pillars of national economic stability.',
    iconKey: 'psb',
  },
  {
    id: 'hl-priv',
    title: 'Opposition to Privatisation',
    description:
      'Consistent resistance against equity dilution, forced mergers, and policies favouring private corporate banking.',
    iconKey: 'privatisation',
  },
  {
    id: 'hl-rights',
    title: "Workers' Rights and Collective Action",
    description:
      'Upholding democratic trade union rights, solidarity across regions, and united action in defence of employees.',
    iconKey: 'rights',
  },
];

export const STRUGGLE_ARCHIVE_LINKS: StruggleArchiveLink[] = [
  {
    id: 'arch-achievements',
    title: 'Achievements of the Union Movement',
    category: 'Historical Milestones',
    description: 'Review landmark awards, the 1954 strike, 1966 bipartite settlement, and 1969 bank nationalisation.',
    href: ROUTES.ACHIEVEMENTS,
  },
  {
    id: 'arch-oppose',
    title: 'What We Oppose — Union Standpoint',
    category: 'Policy Positions',
    description: 'Read our nine core positions opposing privatisation, equity dilution, and branch closures.',
    href: ROUTES.WHAT_WE_OPPOSE,
  },
  {
    id: 'arch-demand',
    title: 'What We Demand — Action Agenda',
    category: 'Policy Demands',
    description: 'Explore our six-point demand charter for strengthening Public Sector Banks and rural access.',
    href: ROUTES.WHAT_WE_DEMAND,
  },
  {
    id: 'arch-circulars',
    title: 'Important Circulars & Official Notices',
    category: 'Document Archive',
    description: 'Access current union circulars, welfare notices, and service condition references.',
    href: ROUTES.CIRCULARS,
  },
];
