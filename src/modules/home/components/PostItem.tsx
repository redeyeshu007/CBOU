import Image from 'next/image';
import Link from 'next/link';
import type { LatestPost } from '@/types/post.types';
import styles from './LatestPostsSection.module.css';

interface PostItemProps {
  post: LatestPost;
}

export function PostItem({ post }: PostItemProps) {
  return (
    <article className={styles.postItem}>
      <div className={styles.thumbWrapper}>
        <Image
          src={post.imageSrc}
          alt={post.imageAlt}
          fill
          sizes="(max-width: 767px) 112px, (max-width: 1360px) 156px, 180px"
          className={styles.thumb}
        />
      </div>

      <div className={styles.content}>
        <time className={styles.date}>{post.date}</time>
        <h3 className={styles.title}>{post.title}</h3>
        <Link href={post.href} className={styles.readMore}>
          Read More ...
        </Link>
      </div>
    </article>
  );
}
