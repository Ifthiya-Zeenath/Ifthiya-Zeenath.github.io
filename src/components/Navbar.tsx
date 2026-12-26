import { useEffect, useState } from 'react';
import { Container } from './Container';
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from './Icons';
import type { NavItem } from '../types/portfolio';
import styles from './Navbar.module.css';

interface NavbarProps {
  items: NavItem[];
}

export function Navbar({ items }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.inner}>
          <a
            href="#home"
            className={styles.brand}
            aria-label="IZ. — Ifthiya Zeenath home"
            onClick={closeMenu}
          >
            IZ<span className={styles.brandDot}>.</span>
          </a>

          <nav className={styles.desktopNav} aria-label="Primary navigation">
            <ul className={styles.navList}>
              {items.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={styles.navLink}
                    {...(item.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    <span>{item.label}</span>
                    {item.external ? (
                      <ArrowUpRightIcon className={styles.externalIcon} />
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </Container>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`${styles.mobileNav} ${isMenuOpen ? styles.mobileNavOpen : ''}`}
      >
        <Container>
          <ul className={styles.mobileNavList}>
            {items.map((item) => (
              <li key={item.label} className={styles.mobileNavItem}>
                <a
                  href={item.href}
                  className={styles.mobileNavLink}
                  onClick={closeMenu}
                  {...(item.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  <span>{item.label}</span>
                  {item.external ? <ArrowUpRightIcon /> : null}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </header>
  );
}
