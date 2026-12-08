import type { MasonryItem } from '@/modules/videos-and-photos/components/Masonry';

export interface VideoHighlightItem {
  id: string;
  title: string;
  category: string;
  date: string;
  durationLabel: string;
  thumbnailSrc: string;
  thumbnailAlt: string;
  videoUrl?: string;
  isVideoAvailable: boolean;
}

export const VIDEOS_AND_PHOTOS_HEADER = {
  eyebrow: 'MEDIA GALLERY',
  title: 'Videos & Photos',
  description:
    "Browse photographs and event highlights from Canara Bank Employees' Union (CBOU) conferences, committee meetings, and member programmes.",
} as const;

export const MASONRY_PHOTOS_DATA: MasonryItem[] = [
  {
    id: 'photo-1',
    img: '/images/news/featured-news.jpg',
    width: 1376,
    height: 768,
    title: 'Union Conference & Delegate Gathering',
    description: 'Institutional Hall Session',
  },
  {
    id: 'photo-2',
    img: '/images/posts/post-1.jpg',
    width: 1024,
    height: 1024,
    title: 'Representatives Consultative Meeting',
    description: 'Conference Table Discussion',
  },
  {
    id: 'photo-3',
    img: '/images/posts/post-3.jpg',
    width: 1024,
    height: 1024,
    title: 'Commemorative Member Gathering',
    description: 'Outdoor Solidarity Programme',
  },
  {
    id: 'photo-4',
    img: '/images/news/secondary-news-1.jpg',
    width: 1024,
    height: 768,
    title: 'Committee Deliberations',
    description: 'Regional Representatives',
  },
  {
    id: 'photo-5',
    img: '/images/posts/post-4.jpg',
    width: 1024,
    height: 1024,
    title: 'Office Inauguration & Address',
    description: 'Institutional Auditorium',
  },
  {
    id: 'photo-6',
    img: '/images/posts/post-2.jpg',
    width: 1024,
    height: 1024,
    title: 'Regional Committee Session',
    description: 'Organisational Coordination',
  },
  {
    id: 'photo-7',
    img: '/images/posts/post-5.jpg',
    width: 1024,
    height: 1024,
    title: 'Employee Welfare Outreach',
    description: 'Community Awareness Drive',
  },
  {
    id: 'photo-8',
    img: '/images/posts/post-6.jpg',
    width: 1024,
    height: 1024,
    title: 'State Committee Engagement',
    description: 'Member Solidarity Group',
  },
  {
    id: 'photo-9',
    img: '/images/news/secondary-news-2.jpg',
    width: 1024,
    height: 768,
    title: 'Public Meeting Address',
    description: 'Union Courtyard Gathering',
  },
];

export const VIDEO_HIGHLIGHTS_DATA: VideoHighlightItem[] = [
  {
    id: 'vid-1',
    title: 'Sample Video: Union Conference & Delegate Address',
    category: 'Conferences',
    date: 'Sample Date — Pending Upload',
    durationLabel: 'Recording Pending',
    thumbnailSrc: '/images/banners/union-banner.png',
    thumbnailAlt: 'Video thumbnail showing union gathering',
    isVideoAvailable: false,
  },
  {
    id: 'vid-2',
    title: 'Sample Video: Regional Committee & Welfare Highlights',
    category: 'Welfare Programmes',
    date: 'Sample Date — Pending Upload',
    durationLabel: 'Recording Pending',
    thumbnailSrc: '/images/news/featured-news.jpg',
    thumbnailAlt: 'Video thumbnail showing union conference hall',
    isVideoAvailable: false,
  },
  {
    id: 'vid-3',
    title: 'Sample Video: Employee Awareness & Solidarity Meet',
    category: 'Member Engagement',
    date: 'Sample Date — Pending Upload',
    durationLabel: 'Recording Pending',
    thumbnailSrc: '/images/posts/post-3.jpg',
    thumbnailAlt: 'Video thumbnail showing employee gathering',
    isVideoAvailable: false,
  },
];
