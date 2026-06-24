import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import styles from './Nav.module.css';

const LINKS = [
  { to: '/products',     label: 'Products' },
  { to: '/siem-demo',    label: 'SIEM Demo' },
  { to: '/mission',      label: 'Mission' },
  { to: '/architecture', label: 'Architecture' },
  { to: '/team',         label: 'Team' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''} ${isOpen ? styles.open : ''}`}>
      <Link to="/" className={styles.brand}>
        <img src="/assets/hive-logo.png" alt="HIVE logo" />
        <span>HIVE</span>
      </Link>

      <button 
        className={styles.hamburger} 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        <span className={styles.hamburgerLine}></span>
        <span className={styles.hamburgerLine}></span>
        <span className={styles.hamburgerLine}></span>
      </button>

      <ul className={`${styles.links} ${isOpen ? styles.linksOpen : ''}`}>
        {LINKS.map((l) => (
          <li key={l.to}>
            <NavLink
              to={l.to}
              className={({ isActive }) => (isActive ? styles.active : '')}
            >
              {l.label}
            </NavLink>
          </li>
        ))}
        <li className={styles.mobileStatus}>
          <span className="pdot" />
          System Online
        </li>
      </ul>

      <div className={styles.status}>
        <span className="pdot" />
        System Online
      </div>
    </nav>
  );
}

