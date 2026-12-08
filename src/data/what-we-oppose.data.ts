export interface PolicyPosition {
  id: string;
  number: string;
  title: string;
  explanation: string;
  categoryLabel: string;
  iconKey:
    | 'privatisation'
    | 'equity'
    | 'consolidation'
    | 'merger'
    | 'closure'
    | 'regulation'
    | 'foreign'
    | 'corporate'
    | 'credit';
}

export interface PolicyCategory {
  id: string;
  code: string;
  title: string;
  positions: PolicyPosition[];
}

export const WHAT_WE_OPPOSE_HERO = {
  eyebrow: 'OUR STANDPOINT',
  title: 'What We Oppose',
  description:
    'Our principled opposition to policies and structural measures that weaken public sector banking, branch reach, regulatory safeguards, and equitable credit distribution.',
  summaryCount: '09',
  summaryLabel: 'Core Policy Positions',
} as const;

export const POLICY_CATEGORIES: PolicyCategory[] = [
  {
    id: 'ownership-public-sector',
    code: 'CATEGORY A',
    title: 'Banking Ownership & Public Sector',
    positions: [
      {
        id: 'pos-01',
        number: '01',
        title: 'Privatisation of Public Sector Banks',
        explanation:
          'Opposing the transfer of public sector bank ownership to private hands, preserving public accountability and national banking priorities.',
        categoryLabel: 'Banking Ownership',
        iconKey: 'privatisation',
      },
      {
        id: 'pos-02',
        number: '02',
        title: 'Dilution of Government Equity Capital in PSBs',
        explanation:
          'Standing against measures that reduce majority government shareholding and weaken public control over Public Sector Banks.',
        categoryLabel: 'Banking Ownership',
        iconKey: 'equity',
      },
      {
        id: 'pos-03',
        number: '03',
        title: 'Consolidation of Public Sector Banks',
        explanation:
          'Opposing forced bank consolidation that reduces institutional diversity, regional presence, and employee job security.',
        categoryLabel: 'Banking Ownership',
        iconKey: 'consolidation',
      },
    ],
  },
  {
    id: 'structure-branch-network',
    code: 'CATEGORY B',
    title: 'Banking Structure & Branch Network',
    positions: [
      {
        id: 'pos-04',
        number: '04',
        title: 'Merger of Associate Banks with SBI',
        explanation:
          'Opposing the merger of Associate Banks with the State Bank of India and the resulting loss of distinct regional banking entities.',
        categoryLabel: 'Branch Network',
        iconKey: 'merger',
      },
      {
        id: 'pos-05',
        number: '05',
        title: 'Closure of Bank Branches in the Name of Merger',
        explanation:
          'Rejecting branch rationalisation and closures carried out under the pretext of mergers, which restrict public access to banking.',
        categoryLabel: 'Branch Network',
        iconKey: 'closure',
      },
    ],
  },
  {
    id: 'regulation-voting-rights',
    code: 'CATEGORY C',
    title: 'Banking Regulation & Ownership Rights',
    positions: [
      {
        id: 'pos-06',
        number: '06',
        title:
          'Deletion of Section 12(2) of the Banking Regulation Act Providing for Removal of the 10% Ceiling on Voting Rights of Investors',
        explanation:
          'Opposing the removal of the statutory 10% voting-rights ceiling, which safeguards banks against concentrated private investor control.',
        categoryLabel: 'Banking Regulation',
        iconKey: 'regulation',
      },
    ],
  },
  {
    id: 'policy-credit-distribution',
    code: 'CATEGORY D',
    title: 'Banking Sector Policy & Credit Distribution',
    positions: [
      {
        id: 'pos-07',
        number: '07',
        title: 'Unbridled Encouragement to Private Sector / Foreign Banks',
        explanation:
          'Opposing policy tilt that disproportionately favours private sector and foreign banks over public sector banking institutions.',
        categoryLabel: 'Sector Policy',
        iconKey: 'foreign',
      },
      {
        id: 'pos-08',
        number: '08',
        title: 'Efforts to Give Licences to Corporate Industrial Houses to Start Banks',
        explanation:
          'Standing against licensing corporate industrial houses to own banks, preventing conflicts of interest and connected lending risks.',
        categoryLabel: 'Sector Policy',
        iconKey: 'corporate',
      },
      {
        id: 'pos-09',
        number: '09',
        title: 'Disproportionate Flow of Bank Credit to Big Businesses',
        explanation:
          'Opposing the concentration of bank credit toward large corporate borrowers at the expense of priority sectors and common citizens.',
        categoryLabel: 'Credit Distribution',
        iconKey: 'credit',
      },
    ],
  },
];

export const FEATURED_POSITION = {
  eyebrow: 'CORE PRINCIPLE',
  title: 'Protecting the Public Banking System',
  description:
    'Public sector banks serve as the backbone of financial inclusion, priority-sector lending, and national economic stability. Our union remains committed to defending public ownership, preserving branch networks, and upholding sound banking regulation.',
} as const;
