import Image from 'next/image';
import Link from 'next/link';
import {
  FileTextOutlined,
  FlagOutlined,
  RiseOutlined,
  StopOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { ROUTES } from '@/constants/routes.constants';
import styles from './AboutPaletteBanner.module.css';

const ABOUT_PALETTE_TILES = [
  {
    key: 'about-union',
    label: 'About the Union',
    href: ROUTES.ABOUT_UNION,
    colorClass: styles.tileAbout,
    icon: <TeamOutlined aria-hidden="true" />,
  },
  {
    key: 'achievements',
    label: 'Achievements',
    href: ROUTES.ACHIEVEMENTS,
    colorClass: styles.tileAchievements,
    icon: <RiseOutlined aria-hidden="true" />,
  },
  {
    key: 'what-we-oppose',
    label: 'What We Oppose',
    href: ROUTES.WHAT_WE_OPPOSE,
    colorClass: styles.tileOppose,
    icon: <StopOutlined aria-hidden="true" />,
  },
  {
    key: 'what-we-demand',
    label: 'What We Demand',
    href: ROUTES.WHAT_WE_DEMAND,
    colorClass: styles.tileDemand,
    icon: <FileTextOutlined aria-hidden="true" />,
  },
  {
    key: 'our-struggles',
    label: 'Our Struggles',
    href: ROUTES.OUR_STRUGGLES,
    colorClass: styles.tileStruggles,
    icon: <FlagOutlined aria-hidden="true" />,
  },
] as const;

export function AboutPaletteBanner() {
  return (
    <section className={styles.wrapper} aria-label="Canara Bank Employees' Union Overview">
      <div className={styles.heroBanner}>
        <Image
          src="/images/news/featured-news.jpg"
          alt="Canara Bank Employees' Union members gathered at an institutional conference"
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} aria-hidden="true" />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>CBOU (CANARA BANK EMPLOYEES&apos; UNION)</h1>
        </div>
      </div>

      <nav className={styles.paletteStrip} aria-label="About the Union Quick Navigation">
        {ABOUT_PALETTE_TILES.map((tile) => (
          <Link
            key={tile.key}
            href={tile.href}
            className={`${styles.paletteTile} ${tile.colorClass}`}
          >
            <span className={styles.iconCircle}>{tile.icon}</span>
            <span className={styles.tileLabel}>{tile.label}</span>
          </Link>
        ))}
      </nav>
    </section>
  );
}
