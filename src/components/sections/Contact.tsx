'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GitBranch, Link2, Mail } from 'lucide-react';
import { personal } from '@/lib/content';
import styles from './Contact.module.scss';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current!.children, {
        opacity: 0, y: 40, duration: 0.9, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: contentRef.current, start: 'top 85%', once: true },
      });
      gsap.from(linksRef.current!.children, {
        opacity: 0, y: 24, duration: 0.8, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: linksRef.current, start: 'top 90%', once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.contact} id="contact" aria-labelledby="contact-heading">
      {/* Signal decoration */}
      <div className={styles.signal} aria-hidden="true">
        <i /><i /><i /><b />
      </div>

      <div className="container">
        <div ref={contentRef} className={styles.content}>
          <p className="eyebrow">07 — Let&apos;s Connect</p>
          <h2 id="contact-heading">
            Have a problem<br />
            <em>worth exploring?</em>
          </h2>
          <p className={styles.body}>
            I&apos;m open to meaningful connections, internship opportunities, collaborations and
            conversations around data, AI and technology.
          </p>
        </div>

        <div ref={linksRef} className={styles.links}>
          <a href={`mailto:${personal.email}`} className={styles.link}>
            <span className={styles.linkIcon}><Mail size={16} /></span>
            <span className={styles.linkText}>
              <span className={styles.linkLabel}>Email</span>
              <span className={styles.linkValue}>{personal.email}</span>
            </span>
            <span className={styles.arrow}>↗</span>
          </a>
          <a href={personal.linkedin} target="_blank" rel="noreferrer" className={styles.link}>
            <span className={styles.linkIcon}><Link2 size={16} /></span>
            <span className={styles.linkText}>
              <span className={styles.linkLabel}>LinkedIn</span>
              <span className={styles.linkValue}>Aditri Saxena</span>
            </span>
            <span className={styles.arrow}>↗</span>
          </a>
          <a href={personal.github} target="_blank" rel="noreferrer" className={styles.link}>
            <span className={styles.linkIcon}><GitBranch size={16} /></span>
            <span className={styles.linkText}>
              <span className={styles.linkLabel}>GitHub</span>
              <span className={styles.linkValue}>@Aditri577</span>
            </span>
            <span className={styles.arrow}>↗</span>
          </a>
        </div>

        <footer className={styles.footer}>
          <span>© 2026 Aditri Saxena</span>
          <strong>Curious by nature. Analytical by approach. Always building.</strong>
          <a href="#top" className={styles.backTop}>Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}
