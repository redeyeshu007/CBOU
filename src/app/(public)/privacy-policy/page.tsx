import type { Metadata } from 'next';
import { PRIVACY_POLICY_HEADER } from '@/data/privacy-policy.data';
import { PrivacyPolicyPage } from '@/modules/privacy-policy';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: PRIVACY_POLICY_HEADER.description,
};

export default function PrivacyPolicyRoute() {
  return <PrivacyPolicyPage />;
}
