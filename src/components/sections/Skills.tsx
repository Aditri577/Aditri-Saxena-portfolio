'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skillGroups } from '@/lib/content';
import styles from './Skills.module.scss';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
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
        opacity: 0, y: 50, duration: 0.9, stagger: 0.12, ease: 'expo.out',
        scrollTrigger: { trigger: gridRef.current, start: 'top 85%', once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.skills} id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <div ref={headerRef} className={styles.header}>
          <p className="eyebrow section-index">02 <span>Find the Signal</span></p>
          <h2 id="skills-heading">
            Tools I use to<br />
            <em>read the data.</em>
          </h2>
          <p className={styles.subtitle}>
            A focused toolkit built around data analysis, predictive modelling and full-stack delivery.
          </p>
        </div>

        <div ref={gridRef} className={styles.grid}>
          {skillGroups.map((group) => (
            <article key={group.id} className={styles.card}>
              <span className={styles.cardNum}>{group.id}</span>
              <h3 className={styles.cardTitle}>{group.title}</h3>
              <p className={styles.cardDesc}>{group.description}</p>
              <div className={styles.tags}>
                {group.skills.map((skill) => (
                  <span key={skill} className={styles.tag}>{skill}</span>
                ))}
              </div>
              <div className={styles.cardGlow} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
