export interface HistoryBulletItem {
  id: string;
  title: string;
  summary: string;
}

export interface TimelineMilestone {
  id: string;
  period: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface CoreValueItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'unity' | 'welfare' | 'dignity' | 'representation' | 'strength';
}

export interface GalleryPhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  featured?: boolean;
}

export const ABOUT_PAGE_HEADER = {
  title: 'About the Union',
  description:
    'Discover our history, organisational journey and commitment to the welfare and rights of banking employees.',
} as const;

export const ABOUT_INTRODUCTION = {
  heading: 'A Collective Voice for Bank Employees',
  paragraphs: [
    "Canara Bank Employees' Union (CBOU) stands as an institutional representative body dedicated to safeguarding the rights, service conditions, and professional dignity of banking employees.",
    'Rooted in democratic participation and collective solidarity, the union continues to support members through welfare initiatives, structured representation, and unified organisational action.',
  ],
  imageSrc: '/images/news/featured-news.jpg',
  imageAlt: 'Bank employees and union delegates gathered at an institutional conference hall',
} as const;

export const SKETCHES_FROM_PAST: HistoryBulletItem[] = [
  {
    id: 'sketch-1',
    title: 'Formation and Early Journey',
    summary:
      'Born out of the shared resolve of banking staff to establish a unified, organised forum for mutual protection and representation.',
  },
  {
    id: 'sketch-2',
    title: 'Expectations and Challenges of Employees',
    summary:
      'Addressed workplace pressures, operational demands, and the need for fair administrative treatment across branches and offices.',
  },
  {
    id: 'sketch-3',
    title: 'Job Security and Fair Wages',
    summary:
      'Anchored its foundational mission in defending employment stability, transparent service rules, and equitable remuneration.',
  },
  {
    id: 'sketch-4',
    title: 'Collective Employee Representation',
    summary:
      'Built structured dialogue channels enabling employees to voice concerns and negotiate welfare improvements collectively.',
  },
  {
    id: 'sketch-5',
    title: 'Struggles of Earlier Generations',
    summary:
      'Sustained through the dedication, discipline, and sacrifices of pioneering members who strengthened the union across regions.',
  },
  {
    id: 'sketch-6',
    title: 'Journey Through Conferences and Milestones',
    summary:
      'Consolidated organisational unity through periodic conferences, democratic elections, and coordinated regional committee work.',
  },
];

export const HISTORICAL_TIMELINE: TimelineMilestone[] = [
  {
    id: 'stage-1',
    period: 'Foundational Era',
    title: 'Uniting Bank Employees Under a Common Banner',
    description:
      'Early pioneers organised branch-level solidarity networks to protect employee dignity and establish collective representation.',
    imageSrc: '/images/posts/post-3.jpg',
    imageAlt: 'Gathering of bank employees at a commemorative union programme',
  },
  {
    id: 'stage-2',
    period: 'Organisational Growth',
    title: 'Strengthening Regional and State Committees',
    description:
      'Expanded structured representation across zones and circles to coordinate member support and administrative dialogue.',
    imageSrc: '/images/posts/post-2.jpg',
    imageAlt: 'Bank employee representatives in a regional committee meeting',
  },
  {
    id: 'stage-3',
    period: 'Institutional Consolidation',
    title: 'Advancing Service Conditions and Welfare',
    description:
      'Focused on bipartite settlements, medical insurance awareness, leave rules clarity, and member welfare schemes.',
    imageSrc: '/images/news/secondary-news-1.jpg',
    imageAlt: 'Union representatives discussing service conditions around a meeting table',
  },
  {
    id: 'stage-4',
    period: 'Continuing Journey',
    title: 'Conferences, Solidarity, and Future Readiness',
    description:
      'Carrying forward the legacy of collective strength with transparent communication, publications, and member engagement.',
    imageSrc: '/images/posts/post-1.jpg',
    imageAlt: 'Union delegates seated together during a conference session',
  },
];

export const UNION_CORE_VALUES: CoreValueItem[] = [
  {
    id: 'val-unity',
    title: 'Unity & Solidarity',
    description:
      'Standing together across branches and regions as one cohesive voice for every member.',
    iconKey: 'unity',
  },
  {
    id: 'val-welfare',
    title: 'Employee Welfare',
    description:
      'Prioritising medical security, family support schemes, and sustainable working conditions.',
    iconKey: 'welfare',
  },
  {
    id: 'val-dignity',
    title: 'Rights & Dignity',
    description:
      'Upholding fair treatment, workplace respect, and job security for all banking personnel.',
    iconKey: 'dignity',
  },
  {
    id: 'val-representation',
    title: 'Collective Representation',
    description:
      'Engaging constructively through democratic structures and recognised bipartite forums.',
    iconKey: 'representation',
  },
  {
    id: 'val-strength',
    title: 'Organisational Strength',
    description:
      'Nurturing active participation, transparent governance, and leadership at every unit.',
    iconKey: 'strength',
  },
];

export const UNION_GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: 'gal-1',
    src: '/images/posts/post-1.jpg',
    alt: 'Union delegates participating in a formal conference session',
    caption: 'Representatives Conference & Delegate Deliberations',
    featured: true,
  },
  {
    id: 'gal-2',
    src: '/images/posts/post-2.jpg',
    alt: 'Regional committee members in an institutional meeting',
    caption: 'Regional Committee Coordination Meeting',
  },
  {
    id: 'gal-3',
    src: '/images/posts/post-4.jpg',
    alt: 'Speaker addressing bank employees at an institutional hall',
    caption: 'Institutional Inauguration & Member Address',
  },
  {
    id: 'gal-4',
    src: '/images/posts/post-5.jpg',
    alt: 'Bank employees participating in a community outreach programme',
    caption: 'Employee Awareness & Social Welfare Outreach',
  },
  {
    id: 'gal-5',
    src: '/images/posts/post-6.jpg',
    alt: 'Union members standing together at a welfare centre',
    caption: 'State Committee Member Engagement',
  },
];

export const SOLIDARITY_STATEMENT = {
  heading: 'Together We Stand Stronger',
  body: 'The strength of our union lies in the unity of its members. Guided by our shared values and the sacrifices of earlier generations, we remain committed to defending employee rights, advancing welfare, and building a resilient future for every bank employee.',
} as const;
