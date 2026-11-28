'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { leadership } from '@/lib/content';
import styles from './Experience.module.scss';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current!.children, {
        opacity: 0, y: 32, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: headerRef.current, start: 'top 85%', once: true },
      });
      gsap.from(listRef.current!.children, {
        opacity: 0, x: -40, duration: 0.9, stagger: 0.15, ease: 'expo.out',
        scrollTrigger: { trigger: listRef.current, start: 'top 85%', once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.experience} id="experience" aria-labelledby="exp-heading">
      <div className="container">
        <div ref={headerRef} className={styles.header}>
          <p className="eyebrow">04 <span style={{ color: '#438BFF', marginLeft: '0.5em' }}>Beyond the Screen</span></p>
          <h2 id="exp-heading">
            Technology grows stronger<br />
            <em>when people grow together.</em>
          </h2>
        </div>

        <div className={styles.inner}>
          <div className={styles.orbit} aria-hidden="true">
            <span /><span /><span />
            <i /><i /><i />
          </div>

          <ol ref={listRef} className={styles.list}>
            {leadership.map((role) => (
              <li key={role.number} className={styles.item}>
                <span className={styles.num}>{role.number}</span>
                <div className={styles.body}>
                  <h3 className={styles.title}>
                    {role.title} <em className={styles.org}>— {role.org}</em>
                  </h3>
                  <p className={styles.desc}>{role.description}</p>
                </div>
                <small className={styles.year}>{role.year}</small>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
