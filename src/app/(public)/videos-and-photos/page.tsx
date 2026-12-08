import type { Metadata } from 'next';
import { VIDEOS_AND_PHOTOS_HEADER } from '@/data/videos-and-photos.data';
import { VideosAndPhotosPage } from '@/modules/videos-and-photos';

export const metadata: Metadata = {
  title: VIDEOS_AND_PHOTOS_HEADER.title,
  description: VIDEOS_AND_PHOTOS_HEADER.description,
};

export default function VideosAndPhotosRoute() {
  return <VideosAndPhotosPage />;
}
