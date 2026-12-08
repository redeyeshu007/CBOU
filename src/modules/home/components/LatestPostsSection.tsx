import { LATEST_POSTS_DATA } from '@/data/latest-posts.data';
import type { LatestPost } from '@/types/post.types';
import { PostItem } from './PostItem';
import styles from './LatestPostsSection.module.css';

interface LatestPostsSectionProps {
  posts?: LatestPost[];
}

export function LatestPostsSection({ posts = LATEST_POSTS_DATA }: LatestPostsSectionProps) {
  return (
    <section className={styles.section} aria-labelledby="latest-posts-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 id="latest-posts-heading" className={styles.heading}>
            Latest Post
          </h2>
          <span className={styles.accentBar} aria-hidden="true" />
        </div>

        <div className={styles.grid}>
          {posts.map((post) => (
            <PostItem key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
