import type { SocialLink } from '../types/portfolio';
import { Container } from './Container';
import { ArrowUpRightIcon } from './Icons';
import styles from './Footer.module.css';

interface FooterProps {
  name: string;
  socialLinks: SocialLink[];
}

export function Footer({ name, socialLinks }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.inner}>
          <div className={styles.identity}>
            <p className={styles.name}>{name}</p>
            <p className={styles.copyright}>
              © {currentYear} {name}
            </p>
          </div>

          <ul className={styles.links} aria-label="Social links">
            {socialLinks.map((social) => (
              <li key={social.id}>
                <a
                  href={social.href}
                  className={styles.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{social.label}</span>
                  <ArrowUpRightIcon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
