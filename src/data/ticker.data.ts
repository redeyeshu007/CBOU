import { ROUTES } from '@/constants/routes.constants';

export interface TickerItem {
  id: string;
  text: string;
  href?: string;
}

export const NEWS_TICKER_ITEMS: TickerItem[] = [
  {
    id: 'ticker-1',
    text: 'Updated member reference index for service conditions and leave rules is available under Service Conditions',
    href: ROUTES.SERVICE_CONDITIONS,
  },
  {
    id: 'ticker-2',
    text: 'Group Medical Insurance Policy documentation and renewal guidelines published for member review',
    href: ROUTES.GROUP_MEDICAL_INSURANCE,
  },
  {
    id: 'ticker-3',
    text: 'Latest digital archive of Bank Flag union journal issues accessible in the Journals section',
    href: ROUTES.JOURNALS_BANK_FLAG,
  },
  {
    id: 'ticker-4',
    text: 'Banking and legal news digests are regularly compiled for employee awareness and reference',
    href: ROUTES.BANKING_NEWS,
  },
];
