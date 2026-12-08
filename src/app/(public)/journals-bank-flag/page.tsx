import type { Metadata } from 'next';
import { BANK_FLAG_HEADER } from '@/data/journals.data';
import { BankFlagPage } from '@/modules/journals-bank-flag';

export const metadata: Metadata = {
  title: BANK_FLAG_HEADER.title,
  description: BANK_FLAG_HEADER.description,
};

export default function BankFlagRoute() {
  return <BankFlagPage />;
}
