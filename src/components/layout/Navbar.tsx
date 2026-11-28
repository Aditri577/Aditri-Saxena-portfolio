'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { nav, personal } from '@/lib/content';
import styles from './Navbar.module.scss';

export interface ThemeOption {
  id: string;
  name: string;
  label: string;
  icon: string;
  color: string;
  desc: string;
}

const THEMES: ThemeOption[] = [
  {
    id: 'beige',
    name: 'Warm Beige',
    label: 'Beige',
    icon: '🌾',
    color: '#a25f2d',
    desc: 'Warm linen & caramel aesthetic',
  },
  {
    id: 'original',
    name: 'Original Dark',
    label: 'Dark',
    icon: '🌙',
    color: '#438bff',
    desc: 'Cyber obsidian & electric blue',
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTheme, setCurrentTheme] = useState('beige');
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const nameRef = useRef<HTMLSpanElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Read saved theme from localStorage, default to beige
    const saved = localStorage.getItem('aditri-portfolio-theme');
    const initialTheme = saved === 'original' ? 'original' : 'beige';
    setCurrentTheme(initialTheme);
    document.documentElement.setAttribute('data-theme', initialTheme);

    // Click outside listener for dropdown
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setThemeDropdownOpen(false);
      }
    };
    window.addEventListener('mousedown', handleOutsideClick);

    if (nameRef.current) {
      gsap.to(nameRef.current, {
        opacity: 1,
        duration: 1,
        delay: 2.0,
        ease: 'power3.out',
      });
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h ? (window.scrollY / h) * 100 : 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const selectTheme = (themeId: string) => {
    setCurrentTheme(themeId);
    document.documentElement.setAttribute('data-theme', themeId);
    localStorage.setItem('aditri-portfolio-theme', themeId);
    setThemeDropdownOpen(false);
  };

  const handleLinkClick = () => {
    setMenuOpen(false);
    document.body.style.overflow = '';
  };

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    document.body.style.overflow = next ? 'hidden' : '';
  };

  const activeThemeObj = THEMES.find((t) => t.id === currentTheme) || THEMES[0];

  return (
    <>
      <div className={styles.progress} aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>

      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <span ref={nameRef} className={styles.name} aria-label="Aditri Saxena">
          Aditri Saxena
        </span>

        <nav
          className={`${styles.nav} ${menuOpen ? styles.open : ''}`}
          aria-label="Main navigation"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={styles.link}
              onClick={handleLinkClick}
            >
              {item.label}
            </a>
          ))}
          <a
            href={personal.resume}
            target="_blank"
            rel="noreferrer"
            className={styles.resumeBtn}
            onClick={handleLinkClick}
          >
            Resume 📄
          </a>
          <a
            href="mailto:aditrisaxena9a@gmail.com"
            className={styles.cta}
            onClick={handleLinkClick}
          >
            Say hello
          </a>

          {/* Desktop Mode Dropdown */}
          <div className={styles.themeContainer} ref={dropdownRef}>
            <button
              type="button"
              className={styles.themeToggleBtn}
              onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
              aria-label="Toggle mode dropdown"
              aria-expanded={themeDropdownOpen}
              title="Select Mode"
            >
              <span className={styles.modeIconText}>{activeThemeObj.icon}</span>
              <span className={styles.modeText}>Mode: <strong>{activeThemeObj.label}</strong></span>
              <svg
                className={`${styles.modeChevron} ${themeDropdownOpen ? styles.chevronOpen : ''}`}
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {themeDropdownOpen && (
              <div className={styles.themeDropdown} role="menu">
                <div className={styles.dropdownHeader}>Select Mode</div>
                {THEMES.map((theme) => {
                  const isActive = currentTheme === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      className={`${styles.themeOption} ${isActive ? styles.active : ''}`}
                      onClick={() => selectTheme(theme.id)}
                    >
                      <span className={styles.themeDualDot}>{theme.icon}</span>
                      <div className={styles.themeOptionText}>
                        <span className={styles.themeOptionName}>{theme.name}</span>
                        <span className={styles.themeOptionDesc}>{theme.desc}</span>
                      </div>
                      {isActive && <span className={styles.themeCheck}>✓</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Mobile Theme Selector inside drawer */}
          <div className={styles.mobileThemeSection}>
            <span className={styles.mobileThemeHeader}>Select Mode</span>
            <div className={styles.mobileThemeGrid}>
              {THEMES.map((theme) => {
                const isActive = currentTheme === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    className={`${styles.mobileThemeBtn} ${isActive ? styles.active : ''}`}
                    onClick={() => {
                      selectTheme(theme.id);
                      handleLinkClick();
                    }}
                  >
                    <span className={styles.mobileModeIcon}>{theme.icon}</span>
                    <span>{theme.name}</span>
                    {isActive && <span className={styles.themeCheck}>✓</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        <button
          className={`${styles.menuBtn} ${menuOpen ? styles.open : ''}`}
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </header>
    </>
  );
}
