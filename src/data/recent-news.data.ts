import { ROUTES } from '@/constants/routes.constants';
import type {
  FeaturedNewsItem,
  PromoBannerConfig,
  RecentNewsItem,
  SecondaryNewsItem,
} from '@/types/news.types';

export const RECENT_NEWS_LIST: RecentNewsItem[] = [
  {
    id: 'recent-1',
    headline: 'Bank Employees’ Union Representatives Meet for Organisational Discussions',
    sourceLabel: 'By CBOU Editorial',
    date: 'Sample Date 1',
    href: `${ROUTES.BANKING_NEWS}#representatives-meet`,
  },
  {
    id: 'recent-2',
    headline: 'Regional Committee Reviews Employee Welfare and Branch Coordination Initiatives',
    sourceLabel: 'By CBOU Editorial',
    date: 'Sample Date 2',
    href: `${ROUTES.BANKING_NEWS}#regional-committee-review`,
  },
  {
    id: 'recent-3',
    headline: 'Union Conference Highlights Unity and Collective Representation Across Circles',
    sourceLabel: 'By CBOU Editorial',
    date: 'Sample Date 3',
    href: `${ROUTES.BANKING_NEWS}#union-conference-unity`,
  },
  {
    id: 'recent-4',
    headline: 'Employee Awareness and Welfare Programme Held for Member Support',
    sourceLabel: 'By CBOU Editorial',
    date: 'Sample Date 4',
    href: `${ROUTES.BANKING_NEWS}#employee-awareness-programme`,
  },
  {
    id: 'recent-5',
    headline: 'State-Level Committee Meeting and Organisational Development Updates',
    sourceLabel: 'By CBOU Editorial',
    date: 'Sample Date 5',
    href: `${ROUTES.BANKING_NEWS}#state-committee-updates`,
  },
  {
    id: 'recent-6',
    headline: 'Employee Solidarity and Regional Member Engagement Activities Review',
    sourceLabel: 'By CBOU Editorial',
    date: 'Sample Date 6',
    href: `${ROUTES.BANKING_NEWS}#member-engagement-activities`,
  },
  {
    id: 'recent-7',
    headline: 'Service Conditions and Group Medical Insurance Reference Updates Published',
    sourceLabel: 'By CBOU Editorial',
    date: 'Sample Date 7',
    href: ROUTES.GROUP_MEDICAL_INSURANCE,
  },
];

export const FEATURED_NEWS_DATA: FeaturedNewsItem = {
  id: 'featured-1',
  category: 'CBOU UPDATES',
  headline: 'Union Conference Highlights Unity and Collective Representation for Bank Employees',
  description:
    'Placeholder editorial summary for featured union conference coverage, delegate deliberations, and institutional updates.',
  date: 'Sample Date — Featured Update',
  imageSrc: '/images/news/featured-news.jpg',
  imageAlt: 'Indian bank employees and union members gathered at an institutional conference hall',
  href: `${ROUTES.BANKING_NEWS}#featured-union-conference`,
};

export const SECONDARY_NEWS_DATA: SecondaryNewsItem[] = [
  {
    id: 'secondary-1',
    headline: 'Regional Committee Reviews Employee Welfare and Organisational Initiatives',
    date: 'Sample Date — Regional Update',
    imageSrc: '/images/news/secondary-news-1.jpg',
    imageAlt: 'Bank employee union representatives seated around a committee meeting table',
    href: `${ROUTES.BANKING_NEWS}#regional-committee-welfare`,
  },
  {
    id: 'secondary-2',
    headline: 'State-Level Employee Awareness Seminar and Member Engagement Programme',
    date: 'Sample Date — State Update',
    imageSrc: '/images/news/secondary-news-2.jpg',
    imageAlt: 'Speaker addressing Indian bank employees at a welfare programme seminar',
    href: `${ROUTES.BANKING_NEWS}#state-awareness-seminar`,
  },
];

export const CBOU_PROMO_BANNER_DATA: PromoBannerConfig = {
  organizationName: "CANARA BANK EMPLOYEES' UNION",
  registrationLabel: '(Regd.)',
  lineOne: 'UNITY',
  lineTwo: 'STARTS WITH',
  lineThree: 'YOU',
  logoSrc: '/images/cbou-logo.png',
  logoAlt: "Canara Bank Employees' Union (CBOU) Official Emblem",
  visualSrc: '/images/banners/cbou-unity-visual.png',
  visualAlt: 'Illustration symbolizing employee solidarity and collective strength',
  href: ROUTES.ABOUT_UNION,
};
