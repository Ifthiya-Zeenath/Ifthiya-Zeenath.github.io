import { Container } from '../components';
import { ArrowDownIcon, ArrowUpRightIcon } from '../components/Icons';
import { heroContent } from '../data/profile';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-heading">
      <Container>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            <span>{heroContent.eyebrow}</span>
          </p>

          <h1 id="hero-heading" className={styles.headline}>
            {heroContent.headlinePrefix}
            <span className={styles.emphasis}>{heroContent.headlineEmphasis}</span>
            {heroContent.headlineSuffix.replace('problem-solving.', '')}
            <span className={styles.noBreak}>problem-solving.</span>
          </h1>

          <p className={styles.supporting}>{heroContent.supportingText}</p>

          <div className={styles.actions}>
            <a href={heroContent.primaryCtaHref} className={styles.primaryCta}>
              <span>{heroContent.primaryCtaLabel}</span>
              <ArrowDownIcon className={styles.ctaIcon} />
            </a>

            <a
              href={heroContent.secondaryCtaHref}
              className={styles.secondaryCta}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{heroContent.secondaryCtaLabel}</span>
              <ArrowUpRightIcon />
            </a>
          </div>

          <div className={styles.metaBar}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Availability</span>
              <p className={styles.metaValue}>
                <span className={styles.statusDot} aria-hidden="true" />
                <span>{heroContent.availabilityLabel}</span>
              </p>
            </div>

            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Academic Profile</span>
              <p className={styles.metaValue}>{heroContent.affiliationLabel}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
