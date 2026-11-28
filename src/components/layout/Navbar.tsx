'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { nav, personal } from '@/lib/content';
import styles from './Navbar.module.scss';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const nameRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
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
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
    document.body.style.overflow = '';
  };

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    document.body.style.overflow = next ? 'hidden' : '';
  };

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
