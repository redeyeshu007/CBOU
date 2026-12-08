import type { OfficeBearer, OfficeBearerCategory } from '@/types/member.types';

export interface LeadershipOverviewItem {
  id: string;
  title: string;
  subtitle: string;
  iconKey: 'principal' | 'executive' | 'secretariat' | 'finance';
}

export const OFFICE_BEARERS_PAGE_HEADER = {
  title: 'OFFICE BEARERS',
  description:
    'Meet the dedicated representatives and office bearers working together to strengthen our union and represent bank employees.',
} as const;

export const LEADERSHIP_OVERVIEW_ITEMS: LeadershipOverviewItem[] = [
  {
    id: 'ov-principal',
    title: 'Principal Office Bearers',
    subtitle: 'President & General Secretary guiding institutional policy',
    iconKey: 'principal',
  },
  {
    id: 'ov-executive',
    title: 'Vice Presidents',
    subtitle: 'Senior leadership supporting organisational coordination',
    iconKey: 'executive',
  },
  {
    id: 'ov-secretariat',
    title: 'Secretariat',
    subtitle: 'Deputy General Secretaries & Secretaries across units',
    iconKey: 'secretariat',
  },
  {
    id: 'ov-finance',
    title: 'Finance & Administration',
    subtitle: 'Transparent stewardship of union records and funds',
    iconKey: 'finance',
  },
];

export const OFFICE_BEARERS_FILTER_TABS: Array<'All' | OfficeBearerCategory> = [
  'All',
  'Principal',
  'Vice Presidents',
  'Secretaries',
  'Finance & Admin',
];

export const OFFICE_BEARERS_DATA: OfficeBearer[] = [
  {
    id: 'ob-president',
    name: 'Official Name — Pending Update',
    designation: 'President',
    category: 'Principal',
    isPrincipal: true,
    unitOrCommittee: 'Central Office Bearers (Placeholder)',
    portraitSrc: '/images/office-bearers/president.jpg',
    portraitAlt: 'Office Bearer portrait placeholder for President',
    portraitAvailable: false,
    isPlaceholder: true,
  },
  {
    id: 'ob-general-secretary',
    name: 'Official Name — Pending Update',
    designation: 'General Secretary',
    category: 'Principal',
    isPrincipal: true,
    unitOrCommittee: 'Central Office Bearers (Placeholder)',
    portraitSrc: '/images/office-bearers/general-secretary.jpg',
    portraitAlt: 'Office Bearer portrait placeholder for General Secretary',
    portraitAvailable: false,
    isPlaceholder: true,
  },
  {
    id: 'ob-vp-1',
    name: 'Official Name — Pending Update',
    designation: 'Vice President',
    category: 'Vice Presidents',
    unitOrCommittee: 'Central Committee (Placeholder)',
    portraitSrc: '/images/office-bearers/vice-president-1.jpg',
    portraitAlt: 'Office Bearer portrait placeholder for Vice President',
    portraitAvailable: false,
    isPlaceholder: true,
  },
  {
    id: 'ob-dgs-1',
    name: 'Official Name — Pending Update',
    designation: 'Deputy General Secretary',
    category: 'Secretaries',
    unitOrCommittee: 'Central Secretariat (Placeholder)',
    portraitSrc: '/images/office-bearers/deputy-general-secretary-1.jpg',
    portraitAlt: 'Office Bearer portrait placeholder for Deputy General Secretary',
    portraitAvailable: false,
    isPlaceholder: true,
  },
  {
    id: 'ob-sec-1',
    name: 'Official Name — Pending Update',
    designation: 'Secretary',
    category: 'Secretaries',
    unitOrCommittee: 'Organisational Secretariat (Placeholder)',
    portraitSrc: '/images/office-bearers/secretary-1.jpg',
    portraitAlt: 'Office Bearer portrait placeholder for Secretary',
    portraitAvailable: false,
    isPlaceholder: true,
  },
  {
    id: 'ob-treasurer',
    name: 'Official Name — Pending Update',
    designation: 'Treasurer',
    category: 'Finance & Admin',
    unitOrCommittee: 'Finance & Accounts (Placeholder)',
    portraitSrc: '/images/office-bearers/treasurer.jpg',
    portraitAlt: 'Office Bearer portrait placeholder for Treasurer',
    portraitAvailable: false,
    isPlaceholder: true,
  },
];
