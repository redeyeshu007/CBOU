export interface DemandItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface DemandGroup {
  id: string;
  code: string;
  title: string;
  surface: 'white' | 'muted';
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
  demands: DemandItem[];
}

export interface PriorityThemeItem {
  id: string;
  title: string;
  subtitle: string;
  iconKey: 'ownership' | 'access' | 'strength' | 'investment';
}

export const DEMANDS_PAGE_INTRO = {
  eyebrow: 'OUR DEMANDS',
  title: 'What We Demand',
  description:
    'The union’s structured policy agenda for strengthening public sector banking, expanding rural financial access, and safeguarding employee and public interests.',
} as const;

export const FEATURED_DEMAND_STATEMENT = {
  eyebrow: 'ACTION AGENDA',
  title: 'A Stronger Future for Public Sector Banking',
  statement:
    'Strong, publicly owned banks with adequate capital, wide branch reach, and prudent investment safeguards are essential for equitable national development and secure banking employment.',
} as const;

export const DEMAND_GROUPS: DemandGroup[] = [
  {
    id: 'public-banking-ownership',
    code: 'SECTION A',
    title: 'Public Banking Ownership',
    surface: 'white',
    imageSrc: '/images/news/featured-news.jpg',
    imageAlt: 'Bank employees gathered at an institutional union conference',
    imageCaption: 'Institutional Deliberations on Public Sector Banking',
    demands: [
      {
        id: 'demand-01',
        number: '01',
        title: 'Strengthening of Public Sector Banks and Restoration of 100% Ownership by Government',
        description:
          'Advocating full public ownership and institutional strengthening of Public Sector Banks so banking remains accountable to public welfare and national priorities.',
      },
      {
        id: 'demand-02',
        number: '02',
        title: 'Government Contribution to Equity in Public Sector Banks',
        description:
          'Calling for direct government equity support to reinforce the capital base of Public Sector Banks without diluting public shareholding.',
      },
    ],
  },
  {
    id: 'banking-expansion-accessibility',
    code: 'SECTION B',
    title: 'Banking Expansion & Accessibility',
    surface: 'muted',
    imageSrc: '/images/posts/post-5.jpg',
    imageAlt: 'Bank employees participating in a community outreach programme',
    imageCaption: 'Expanding Banking Reach & Community Access',
    demands: [
      {
        id: 'demand-03',
        number: '03',
        title: 'Expansion of Public Sector Banks',
        description:
          'Supporting the growth and operational reach of Public Sector Banks to serve expanding economic and regional banking needs.',
      },
      {
        id: 'demand-04',
        number: '04',
        title: 'Delinking Associate Banks from SBI and Making Them Independent',
        description:
          'Demanding independent institutional status for Associate Banks, preserving regional banking identity and service continuity.',
      },
      {
        id: 'demand-05',
        number: '05',
        title: 'Opening of More Bank Branches in Unbanked Rural Areas',
        description:
          'Urging the expansion of physical bank branches into unbanked rural areas to ensure accessible financial services for all citizens.',
      },
    ],
  },
  {
    id: 'banking-investment-regulation',
    code: 'SECTION C',
    title: 'Banking Investment & Regulation',
    surface: 'white',
    imageSrc: '/images/posts/post-2.jpg',
    imageAlt: 'Bank employee representatives in a formal regional committee meeting',
    imageCaption: 'Committee Review on Regulatory Safeguards',
    demands: [
      {
        id: 'demand-06',
        number: '06',
        title: 'More Control on FDI / Private Investments in the Banking Sector',
        description:
          'Seeking stricter regulatory oversight over foreign direct investment and private capital inflows to protect banking stability and public governance.',
      },
    ],
  },
];

export const PRIORITY_THEMES: PriorityThemeItem[] = [
  {
    id: 'theme-ownership',
    title: 'Public Ownership',
    subtitle: '100% government ownership and public equity support',
    iconKey: 'ownership',
  },
  {
    id: 'theme-access',
    title: 'Wider Banking Access',
    subtitle: 'Rural branch expansion and regional banking reach',
    iconKey: 'access',
  },
  {
    id: 'theme-strength',
    title: 'Stronger PSBs',
    subtitle: 'Institutional growth and independent associate banks',
    iconKey: 'strength',
  },
  {
    id: 'theme-investment',
    title: 'Responsible Investment',
    subtitle: 'Firm regulatory control on FDI and private capital',
    iconKey: 'investment',
  },
];
