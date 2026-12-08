export interface PrivacySectionData {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: Array<{
    label?: string;
    text: string;
  }>;
  note?: string;
}

export const PRIVACY_POLICY_HEADER = {
  title: 'PRIVACY POLICY',
  description:
    "Your privacy matters to Canara Bank Employees' Union. This page explains how information may be collected, used and protected when you access our website.",
  statusLabel: 'Draft Policy Structure — Pending Official Legal Confirmation',
} as const;

export const PRIVACY_POLICY_SECTIONS: PrivacySectionData[] = [
  {
    id: 'introduction',
    number: '01',
    title: 'Introduction',
    paragraphs: [
      "This Privacy Policy outlines how Canara Bank Employees' Union (CBOU) approaches visitor privacy on its official informational website.",
      'By accessing this website, visitors can browse union news, circulars, service condition references, and publications. Any formal legal commitments remain subject to official union confirmation.',
    ],
  },
  {
    id: 'information-we-collect',
    number: '02',
    title: 'Information We Collect',
    paragraphs: [
      'Currently, this website operates as a frontend informational portal without user registration, login accounts, or active backend enquiry submission forms.',
    ],
    bullets: [
      {
        label: 'Voluntarily Submitted Information:',
        text: 'If contact or member enquiry forms are introduced in a future phase, only the details voluntarily entered by the visitor will be collected.',
      },
      {
        label: 'Technical Information:',
        text: 'Standard web server or hosting logs may record basic technical request metadata such as browser type, device viewport, and requested page paths.',
      },
      {
        label: 'Website Usage Information:',
        text: 'No third-party behavioural analytics or user-profiling tools are currently implemented on this website.',
      },
    ],
  },
  {
    id: 'how-we-use-information',
    number: '03',
    title: 'How We Use Information',
    paragraphs: [
      'Where information is provided through future union communication channels, it is intended solely for legitimate organisational purposes:',
    ],
    bullets: [
      { text: 'Responding to member or visitor enquiries.' },
      { text: 'Providing requested union circulars, notices, or reference materials.' },
      { text: 'Maintaining reliable website delivery and accessibility.' },
    ],
  },
  {
    id: 'cookies-and-tracking',
    number: '04',
    title: 'Cookies and Tracking Technologies',
    paragraphs: [
      'At present, this website does not deploy advertising cookies, cross-site trackers, or third-party analytics scripts.',
      'Only essential browser storage or technical session mechanisms required by the underlying web framework for page rendering may operate.',
    ],
    note: 'If analytics or preference cookies are introduced in the future, this section will be updated prior to activation.',
  },
  {
    id: 'sharing-of-information',
    number: '05',
    title: 'Sharing of Information',
    paragraphs: [
      'Canara Bank Employees’ Union does not sell, rent, or trade visitor information to commercial third parties.',
      'No third-party data-sharing integrations are currently configured in the website frontend. Any disclosure required under applicable law would follow official union governance procedures.',
    ],
  },
  {
    id: 'data-security',
    number: '06',
    title: 'Data Security',
    paragraphs: [
      'We aim to follow reasonable technical and organisational safeguards to protect website integrity and any information handled through official channels.',
      'However, no internet transmission or electronic storage system can guarantee absolute security, and visitors are encouraged to exercise caution when sharing sensitive personal details online.',
    ],
  },
  {
    id: 'external-links',
    number: '07',
    title: 'External Links',
    paragraphs: [
      'This website may include links to external institutional resources or third-party websites for member convenience.',
      'Once you leave the CBOU website, any external site you visit is governed by its own privacy policy and practices, for which CBOU is not responsible.',
    ],
  },
  {
    id: 'data-retention',
    number: '08',
    title: 'Data Retention',
    paragraphs: [
      'Because no active user accounts or backend form databases are currently enabled on this website, personal visitor submissions are not stored by the frontend application.',
      'When future communication workflows are introduced, retention periods will be governed by official union record-keeping policies and applicable legal requirements.',
    ],
  },
  {
    id: 'user-rights-and-choices',
    number: '09',
    title: 'User Rights and Choices',
    paragraphs: [
      'Visitors who submit personal information through future official channels may request access to, correction of, or removal of their submitted details, subject to applicable law and official organisational verification.',
    ],
  },
  {
    id: 'childrens-privacy',
    number: '10',
    title: "Children's Privacy",
    paragraphs: [
      'This institutional website is intended for banking employees, union members, and adult visitors. It does not knowingly collect personal information from children.',
    ],
  },
  {
    id: 'changes-to-policy',
    number: '11',
    title: 'Changes to This Privacy Policy',
    paragraphs: [
      'Canara Bank Employees’ Union may update this Privacy Policy as website features, backend integrations, or applicable legal requirements evolve.',
      'Any revised version will be published on this page with an updated confirmation date.',
    ],
  },
  {
    id: 'contact-information',
    number: '12',
    title: 'Contact Information',
    paragraphs: [
      'For questions or requests regarding this Privacy Policy, please reach out through the officially published communication channels of Canara Bank Employees’ Union (CBOU).',
    ],
    note: 'Official union email address and central office postal details are currently pending official update in the website configuration.',
  },
];

export const PRIVACY_CONTACT_PANEL = {
  heading: 'QUESTIONS ABOUT YOUR PRIVACY?',
  description:
    "For privacy-related enquiries, please contact Canara Bank Employees' Union through its officially published contact channels.",
  pendingNotice:
    'Official union email and central office contact details will be displayed here once confirmed.',
} as const;
