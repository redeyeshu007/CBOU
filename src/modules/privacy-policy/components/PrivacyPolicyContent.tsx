import type { PrivacySectionData } from '@/data/privacy-policy.data';
import { PrivacyPolicySection } from './PrivacyPolicySection';

interface PrivacyPolicyContentProps {
  sections: PrivacySectionData[];
}

export function PrivacyPolicyContent({ sections }: PrivacyPolicyContentProps) {
  return (
    <div>
      {sections.map((section) => (
        <PrivacyPolicySection key={section.id} section={section} />
      ))}
    </div>
  );
}
