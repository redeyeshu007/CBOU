export type ServiceConditionCategory =
  | 'Medical Insurance'
  | 'Performance Linked Incentive'
  | 'Service Regulations';

export type DocumentPreviewLabel = 'CIRCULARS' | 'NEWS' | 'SERVICE CONDITIONS';

export interface ServiceConditionArticle {
  id: string;
  slug: string;
  title: string;
  organisation: string;
  publicationDate: string;
  circularNumber?: string;
  category: ServiceConditionCategory;
  previewLabel: DocumentPreviewLabel;
  excerpt: string;
  previewSrc?: string;
  previewAlt: string;
  previewAvailable: boolean;
  pdfPath?: string;
  fileName?: string;
  isPdfAvailable: boolean;
}

export const SERVICE_CONDITIONS_HEADER = {
  title: 'SERVICE CONDITIONS',
  description:
    'Explore important agreements, employee benefits, service regulations and policy updates concerning bank employees.',
} as const;

export const SERVICE_CONDITION_CATEGORIES: Array<'All' | ServiceConditionCategory> = [
  'All',
  'Medical Insurance',
  'Performance Linked Incentive',
  'Service Regulations',
];

export const SERVICE_CONDITIONS_ARTICLES: ServiceConditionArticle[] = [
  {
    id: 'sc-gmi-2024',
    slug: 'group-medical-insurance-policy-2024',
    title: 'Group Medical Insurance Policy for in-service employees/officers and retirees',
    organisation: 'CBOU',
    publicationDate: 'July 26, 2024',
    category: 'Medical Insurance',
    previewLabel: 'CIRCULARS',
    excerpt:
      'Official communication regarding Group Medical Insurance Policy provisions for in-service employees, officers, and retirees. Full circular document is pending official PDF upload.',
    previewAlt: 'Document preview placeholder for Group Medical Insurance Policy circular',
    previewAvailable: false,
    fileName: 'group-medical-insurance-policy-2024.pdf',
    isPdfAvailable: false,
  },
  {
    id: 'sc-pli-2024',
    slug: 'revised-norms-for-grant-of-pli-2024',
    title: 'Revised norms for grant of PLI',
    organisation: 'CBOU',
    publicationDate: 'July 17, 2024',
    category: 'Performance Linked Incentive',
    previewLabel: 'SERVICE CONDITIONS',
    excerpt:
      'Circular communication outlining revised norms for the grant of Performance Linked Incentive (PLI). Full official document is pending PDF upload.',
    previewAlt: 'Document preview placeholder for Revised norms for grant of PLI',
    previewAvailable: false,
    fileName: 'revised-norms-for-grant-of-pli-2024.pdf',
    isPdfAvailable: false,
  },
  {
    id: 'sc-leave-rules-sample',
    slug: 'leave-rules-service-conditions-reference',
    title: 'Sample Circular: Leave Rules & Service Conditions Reference Compilation',
    organisation: 'CBOU',
    publicationDate: 'Sample Date — Nov 2026',
    circularNumber: 'CBOU/SAMPLE/2026-02',
    category: 'Service Regulations',
    previewLabel: 'SERVICE CONDITIONS',
    excerpt:
      'Placeholder circular summarizing key leave entitlement categories, privilege leave encashment rules, and service condition documentation for member reference.',
    previewAlt: 'Document preview placeholder for Leave Rules and Service Conditions compilation',
    previewAvailable: false,
    pdfPath: '/documents/circulars/cbou-sample-2026-02-leave-rules.pdf',
    fileName: 'cbou-sample-2026-02-leave-rules.pdf',
    isPdfAvailable: false,
  },
  {
    id: 'sc-transfer-policy-sample',
    slug: 'service-conditions-transfer-policy-note',
    title: 'Sample Notice: Service Conditions & Transfer Policy Clarification Note',
    organisation: 'CBOU',
    publicationDate: 'Sample Date — Sep 2025',
    circularNumber: 'CBOU/SAMPLE/2025-11',
    category: 'Service Regulations',
    previewLabel: 'CIRCULARS',
    excerpt:
      'Placeholder reference circular covering general service conditions, transfer request timelines, and member representation channels.',
    previewAlt: 'Document preview placeholder for Service Conditions and Transfer Policy note',
    previewAvailable: false,
    pdfPath: '/documents/circulars/cbou-sample-2025-11-transfer-policy.pdf',
    fileName: 'cbou-sample-2025-11-transfer-policy.pdf',
    isPdfAvailable: false,
  },
];
