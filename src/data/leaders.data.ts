import type { UnionLeader } from '@/types/member.types';

export const LEADERS_PAGE_HEADER = {
  title: 'LEADERS',
  description:
    "Discover the distinguished leaders who shaped the history, unity and progress of the bank employees' movement.",
} as const;

export const LEADERS_DATA: UnionLeader[] = [
  {
    id: 'leader-prabhat-kar',
    slug: 'com-prabhat-kar',
    name: 'Com Prabhat Kar',
    organisation: 'CBOU',
    publicationDate: 'December 23, 2020',
    excerpt:
      'It is but a few who acquire the status of the mythical Prometheus, who is fabled to have brought fire to humanity. Full archival biographical text is pending official upload.',
    portraitSrc: '/images/leaders/com-prabhat-kar.jpg',
    portraitAlt: 'Archival portrait of Com Prabhat Kar',
    portraitAvailable: false,
  },
  {
    id: 'leader-h-l-parvana',
    slug: 'com-h-l-parvana',
    name: 'Com H L Parvana',
    organisation: 'CBOU',
    excerpt:
      'Distinguished leader of the bank employees’ movement. Official biographical profile and archival notes are pending upload.',
    portraitSrc: '/images/leaders/com-h-l-parvana.jpg',
    portraitAlt: 'Archival portrait of Com H L Parvana',
    portraitAvailable: false,
  },
  {
    id: 'leader-tarakeswar-chakraborti',
    slug: 'com-tarakeswar-chakraborti',
    name: 'Com Tarakeswar Chakraborti',
    organisation: 'CBOU',
    excerpt:
      'Distinguished leader of the bank employees’ movement. Official biographical profile and archival notes are pending upload.',
    portraitSrc: '/images/leaders/com-tarakeswar-chakraborti.jpg',
    portraitAlt: 'Archival portrait of Com Tarakeswar Chakraborti',
    portraitAvailable: false,
  },
  {
    id: 'leader-k-k-mundul',
    slug: 'com-k-k-mundul',
    name: 'Com K K Mundul',
    organisation: 'CBOU',
    excerpt:
      'Distinguished leader of the bank employees’ movement. Official biographical profile and archival notes are pending upload.',
    portraitSrc: '/images/leaders/com-k-k-mundul.jpg',
    portraitAlt: 'Archival portrait of Com K K Mundul',
    portraitAvailable: false,
  },
  {
    id: 'leader-d-p-chadha',
    slug: 'com-d-p-chadha',
    name: 'Com D P Chadha',
    organisation: 'CBOU',
    excerpt:
      'Distinguished leader of the bank employees’ movement. Official biographical profile and archival notes are pending upload.',
    portraitSrc: '/images/leaders/com-d-p-chadha.jpg',
    portraitAlt: 'Archival portrait of Com D P Chadha',
    portraitAvailable: false,
  },
];
