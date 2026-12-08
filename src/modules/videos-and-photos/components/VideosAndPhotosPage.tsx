'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Button, Modal } from 'antd';
import {
  AppstoreOutlined,
  PictureOutlined,
  PlayCircleFilled,
  VideoCameraOutlined,
} from '@ant-design/icons';
import {
  MASONRY_PHOTOS_DATA,
  VIDEOS_AND_PHOTOS_HEADER,
  VIDEO_HIGHLIGHTS_DATA,
  type VideoHighlightItem,
} from '@/data/videos-and-photos.data';
import { Masonry } from './Masonry';
import styles from './VideosAndPhotosPage.module.css';

type MediaTab = 'all' | 'photos' | 'videos';

export function VideosAndPhotosPage() {
  const [activeTab, setActiveTab] = useState<MediaTab>('all');
  const [selectedVideo, setSelectedVideo] = useState<VideoHighlightItem | null>(null);

  const showPhotos = activeTab === 'all' || activeTab === 'photos';
  const showVideos = activeTab === 'all' || activeTab === 'videos';

  return (
    <main className={styles.pageWrapper}>
      <div className={styles.container}>
        <header className={styles.pageHeader}>
          <div className={styles.headerTextGroup}>
            <span className={styles.eyebrow}>{VIDEOS_AND_PHOTOS_HEADER.eyebrow}</span>
            <h1 className={styles.pageTitle}>{VIDEOS_AND_PHOTOS_HEADER.title}</h1>
            <p className={styles.pageDescription}>{VIDEOS_AND_PHOTOS_HEADER.description}</p>
          </div>

          <div className={styles.filterTabs} role="group" aria-label="Filter media gallery">
            <button
              type="button"
              className={
                activeTab === 'all'
                  ? `${styles.filterBtn} ${styles.filterBtnActive}`
                  : styles.filterBtn
              }
              aria-pressed={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
            >
              <AppstoreOutlined aria-hidden="true" />
              <span>All Media</span>
            </button>

            <button
              type="button"
              className={
                activeTab === 'photos'
                  ? `${styles.filterBtn} ${styles.filterBtnActive}`
                  : styles.filterBtn
              }
              aria-pressed={activeTab === 'photos'}
              onClick={() => setActiveTab('photos')}
            >
              <PictureOutlined aria-hidden="true" />
              <span>Photos</span>
            </button>

            <button
              type="button"
              className={
                activeTab === 'videos'
                  ? `${styles.filterBtn} ${styles.filterBtnActive}`
                  : styles.filterBtn
              }
              aria-pressed={activeTab === 'videos'}
              onClick={() => setActiveTab('videos')}
            >
              <VideoCameraOutlined aria-hidden="true" />
              <span>Videos</span>
            </button>
          </div>

          <span className={styles.accentBar} aria-hidden="true" />
        </header>

        {showPhotos ? (
          <section className={styles.sectionBlock} aria-labelledby="photos-gallery-heading">
            <div className={styles.sectionHeader}>
              <h2 id="photos-gallery-heading" className={styles.sectionHeading}>
                Photo Gallery
              </h2>
              <span className={styles.sectionHint}>
                Click any photo to view in lightbox • Drag to reorder
              </span>
              <span className={styles.sectionAccent} aria-hidden="true" />
            </div>

            <Masonry
              items={MASONRY_PHOTOS_DATA}
              columnWidth={240}
              gap={12}
              radius={12}
              animateFrom="bottom"
              hoverEffect="zoom"
              captions="hover"
              lightbox
              draggable
              columns="auto"
              stagger={0.05}
              duration={0.6}
              bounce={0.15}
              blurToFocus
              focusOnHover={false}
              parallax={0}
              revealOnScroll
            />
          </section>
        ) : null}

        {showVideos ? (
          <section className={styles.sectionBlock} aria-labelledby="videos-gallery-heading">
            <div className={styles.sectionHeader}>
              <h2 id="videos-gallery-heading" className={styles.sectionHeading}>
                Video Highlights
              </h2>
              <span className={styles.sectionHint}>Event recordings &amp; conference clips</span>
              <span className={styles.sectionAccent} aria-hidden="true" />
            </div>

            <div className={styles.videosGrid}>
              {VIDEO_HIGHLIGHTS_DATA.map((video) => (
                <article key={video.id} className={styles.videoCard}>
                  <button
                    type="button"
                    className={styles.videoThumbBtn}
                    onClick={() => setSelectedVideo(video)}
                    aria-label={`Play ${video.title}`}
                  >
                    <Image
                      src={video.thumbnailSrc}
                      alt={video.thumbnailAlt}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1199px) 48vw, 32vw"
                      className={styles.videoThumbImage}
                    />
                    <span className={styles.videoScrim}>
                      <PlayCircleFilled className={styles.playIcon} aria-hidden="true" />
                    </span>
                    <span className={styles.durationBadge}>{video.durationLabel}</span>
                  </button>

                  <div className={styles.videoBody}>
                    <span className={styles.videoCategory}>{video.category}</span>
                    <h3 className={styles.videoTitle}>{video.title}</h3>
                    <time className={styles.videoDate}>{video.date}</time>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        <Modal
          open={Boolean(selectedVideo)}
          onCancel={() => setSelectedVideo(null)}
          title={selectedVideo ? selectedVideo.title : 'Video Highlight'}
          footer={[
            <Button key="close" onClick={() => setSelectedVideo(null)}>
              Close
            </Button>,
          ]}
        >
          {selectedVideo ? (
            <div className={styles.modalNotice}>
              Video Placeholder: The official recording for{' '}
              <strong>{selectedVideo.title}</strong> has not yet been uploaded. Once supplied, the
              video player will appear directly inside this modal.
            </div>
          ) : null}
        </Modal>
      </div>
    </main>
  );
}
