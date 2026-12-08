import { ROUTES } from '@/constants/routes.constants';
import type { LatestPost } from '@/types/post.types';

export const LATEST_POSTS_DATA: LatestPost[] = [
  {
    id: 'post-1',
    slug: 'union-conference-representatives-meeting',
    date: 'Sample Date — Nov 21',
    title: 'Annual Representatives Conference and Joint Consultative Meeting Update',
    description:
      'Placeholder summary for future editorial coverage of union conference proceedings and delegate discussions.',
    imageSrc: '/images/posts/post-1.jpg',
    imageAlt: 'Bank employee union delegates seated at a conference meeting hall',
    href: `${ROUTES.BANKING_NEWS}#union-conference-representatives-meeting`,
  },
  {
    id: 'post-2',
    slug: 'regional-committee-organisational-review',
    date: 'Sample Date — Nov 16',
    title: 'Regional Committee Meeting and Organisational Coordination Review',
    description:
      'Placeholder summary for future regional committee updates, branch coordination, and member outreach notes.',
    imageSrc: '/images/posts/post-2.jpg',
    imageAlt: 'Bank employee representatives participating in a formal committee meeting',
    href: `${ROUTES.BANKING_NEWS}#regional-committee-organisational-review`,
  },
  {
    id: 'post-3',
    slug: 'employee-welfare-remembrance-programme',
    date: 'Sample Date — Nov 04',
    title: 'Employee Welfare Convention and Annual Union Remembrance Programme',
    description:
      'Placeholder summary for future coverage of commemorative member gatherings and employee solidarity programmes.',
    imageSrc: '/images/posts/post-3.jpg',
    imageAlt: 'Gathering of Indian bank employees during a commemorative programme',
    href: `${ROUTES.BANKING_NEWS}#employee-welfare-remembrance-programme`,
  },
  {
    id: 'post-4',
    slug: 'union-office-inauguration-development',
    date: 'Sample Date — Oct 15',
    title: 'Union Office Inauguration and Institutional Facility Development Update',
    description:
      'Placeholder summary for future announcements on union office infrastructure and member service facilities.',
    imageSrc: '/images/posts/post-4.jpg',
    imageAlt: 'Speaker addressing bank employees at an institutional office inauguration',
    href: `${ROUTES.BANKING_NEWS}#union-office-inauguration-development`,
  },
  {
    id: 'post-5',
    slug: 'employee-awareness-social-welfare-drive',
    date: 'Sample Date — Oct 11',
    title: 'Employee Awareness Workshop and Community Social Welfare Initiative',
    description:
      'Placeholder summary for future documentation of social welfare outreach and employee awareness drives.',
    imageSrc: '/images/posts/post-5.jpg',
    imageAlt: 'Indian bank employees gathered outdoors for a social welfare outreach programme',
    href: `${ROUTES.BANKING_NEWS}#employee-awareness-social-welfare-drive`,
  },
  {
    id: 'post-6',
    slug: 'state-committee-member-engagement',
    date: 'Sample Date — Oct 04',
    title: 'State Committee Activities and Regional Member Engagement Programme',
    description:
      'Placeholder summary for future state-level member engagement updates and community support initiatives.',
    imageSrc: '/images/posts/post-6.jpg',
    imageAlt: 'State-level bank employees union group at a member engagement centre',
    href: `${ROUTES.BANKING_NEWS}#state-committee-member-engagement`,
  },
];
