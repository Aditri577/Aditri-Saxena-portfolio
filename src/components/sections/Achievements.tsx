'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { achievements } from '@/lib/content';
import styles from './Achievements.module.scss';

gsap.registerPlugin(ScrollTrigger);

export default function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current!.children, {
        opacity: 0, y: 32, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: headerRef.current, start: 'top 85%', once: true },
      });
      gsap.from(gridRef.current!.children, {
        opacity: 0, y: 50, duration: 0.9, stagger: 0.1, ease: 'expo.out',
        scrollTrigger: { trigger: gridRef.current, start: 'top 85%', once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.achievements} id="achievements" aria-labelledby="ach-heading">
      <div className="container">
        <div ref={headerRef} className={styles.header}>
          <p className="eyebrow">05 <span style={{ color: '#438BFF', marginLeft: '0.5em' }}>Progress &amp; Recognition</span></p>
          <h2 id="ach-heading">
            Small milestones.<br />
            <em>Continuous progress.</em>
          </h2>
          <p className={styles.sub}>A record of keeping going.</p>
        </div>

        <div ref={gridRef} className={styles.grid}>
          {achievements.map((a) => (
            <div key={a.number} className={styles.card}>
              <b className={styles.num}>{a.number}</b>
              <p className={styles.title}>{a.title}</p>
              <span className={styles.org}>{a.org}</span>
              <div className={styles.glow} aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
