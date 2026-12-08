import { ROUTES, type AppRoute } from './routes.constants';
import { UNION_IDENTITY } from './navigation.constants';

export interface FooterNavLink {
  label: string;
  href: AppRoute;
}

export interface FooterNavColumn {
  id: string;
  title: string;
  links: FooterNavLink[];
}

export const FOOTER_IDENTITY = {
  logoSrc: UNION_IDENTITY.logoSrc,
  logoAlt: UNION_IDENTITY.logoAlt,
  organizationName: "CANARA BANK EMPLOYEES' UNION",
  registration: '(Regd.)',
  description:
    'Representing bank employees, protecting their rights and strengthening collective solidarity.',
  statementTitle: 'UNITY. SOLIDARITY. STRENGTH.',
  statementSubtitle: 'Together for the rights, dignity and welfare of banking employees.',
} as const;

export const FOOTER_NAV_COLUMNS: FooterNavColumn[] = [
  {
    id: 'about-the-union',
    title: 'ABOUT THE UNION',
    links: [
      { label: 'About the Union', href: ROUTES.ABOUT_UNION },
      { label: 'Achievements', href: ROUTES.ACHIEVEMENTS },
      { label: 'What We Oppose', href: ROUTES.WHAT_WE_OPPOSE },
      { label: 'What We Demand', href: ROUTES.WHAT_WE_DEMAND },
      { label: 'Our Struggles', href: ROUTES.OUR_STRUGGLES },
    ],
  },
  {
    id: 'organisation',
    title: 'ORGANISATION',
    links: [
      { label: 'Leaders', href: ROUTES.LEADERS },
      { label: 'Office Bearers', href: ROUTES.OFFICE_BEARERS },
    ],
  },
  {
    id: 'resources',
    title: 'RESOURCES',
    links: [
      { label: 'Circulars', href: ROUTES.CIRCULARS },
      { label: 'Service Conditions', href: ROUTES.SERVICE_CONDITIONS },
      { label: 'Banking News', href: ROUTES.BANKING_NEWS },
      { label: 'Legal News', href: ROUTES.LEGAL_NEWS },
    ],
  },
  {
    id: 'media-and-publications',
    title: 'MEDIA & PUBLICATIONS',
    links: [
      { label: 'Videos & Photos', href: ROUTES.VIDEOS_AND_PHOTOS },
      { label: 'Journals', href: ROUTES.JOURNALS_BANK_FLAG },
      { label: 'Bank Flag', href: ROUTES.JOURNALS_BANK_FLAG },
      { label: 'Privacy Policy', href: ROUTES.PRIVACY_POLICY },
    ],
  },
];

export const FOOTER_UNION_STATEMENT = {
  headline: 'UNITY. SOLIDARITY. STRENGTH.',
  supportingLine: 'Standing together for employee rights, welfare and dignity.',
} as const;

export const FOOTER_CONTACT = {
  heading: 'CONTACT & COMMUNICATION',
  emailPlaceholder: 'Official Union Email — Pending Official Update',
  addressPlaceholder: 'Official Central Office Address — Pending Official Update',
  ctaLabel: 'Contact the Union',
  ctaHref: UNION_IDENTITY.contactHref,
} as const;
