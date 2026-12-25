import { ROUTES } from './routes.constants';
import type { NavItem } from '@/types/navigation.types';

export const UNION_IDENTITY = {
  name: 'CANARA BANK EMPLOYEES’ UNION',
  registration: 'REGD.',
  logoSrc: '/images/cbou-logo.png',
  logoAlt: 'Canara Bank Employees’ Union (CBOU) Official Emblem',
  bannerSrc: '/images/banners/union-banner.png',
  bannerAlt: 'Canara Bank Employees’ Union members gathered at an institutional conference',
  contactLabel: 'CONTACT UNION',
  contactHref: '/about-union#contact',
} as const;

export const MAIN_NAVIGATION_ITEMS: NavItem[] = [
  {
    key: 'home',
    label: 'Home',
    href: ROUTES.HOME,
  },
  {
    key: 'about',
    label: 'About',
    href: ROUTES.ABOUT_UNION,
  },
  {
    key: 'leaders',
    label: 'Leaders',
    href: ROUTES.LEADERS,
  },
  {
    key: 'office-bearers',
    label: 'Office Bearers',
    href: ROUTES.OFFICE_BEARERS,
  },
  {
    key: 'circulars',
    label: 'Circulars',
    href: ROUTES.CIRCULARS,
  },
  {
    key: 'service-conditions',
    label: 'Service Conditions',
    href: ROUTES.SERVICE_CONDITIONS,
  },
  {
    key: 'news',
    label: 'News',
    href: ROUTES.BANKING_NEWS,
    children: [
      { key: 'banking-news', label: 'Banking News', href: ROUTES.BANKING_NEWS },
      { key: 'legal-news', label: 'Legal News', href: ROUTES.LEGAL_NEWS },
    ],
  },
  {
    key: 'videos-and-photos',
    label: 'Videos & Photos',
    href: ROUTES.VIDEOS_AND_PHOTOS,
  },
  {
    key: 'journals',
    label: 'Journals',
    href: ROUTES.JOURNALS_BANK_FLAG,
    children: [
      { key: 'bank-flag', label: 'Bank Flag', href: ROUTES.JOURNALS_BANK_FLAG },
    ],
  },
  {
    key: 'privacy-policy',
    label: 'Privacy Policy',
    href: ROUTES.PRIVACY_POLICY,
  },
];
