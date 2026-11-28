'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aspirations } from '@/lib/content';
import styles from './Aspirations.module.scss';

gsap.registerPlugin(ScrollTrigger);

export default function Aspirations() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const horizonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current!.children, {
        opacity: 0, y: 40, duration: 0.9, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: textRef.current, start: 'top 85%', once: true },
      });
      gsap.from(horizonRef.current!.children, {
        opacity: 0, y: 30, scale: 0.92, duration: 0.9, stagger: 0.1, ease: 'back.out(1.4)',
        scrollTrigger: { trigger: horizonRef.current, start: 'top 85%', once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.aspirations} id="aspirations" aria-labelledby="asp-heading">
      <div className="container">
        <div className={styles.inner}>
          <div ref={textRef} className={styles.text}>
            <p className="eyebrow">06 <span style={{ color: '#438BFF', marginLeft: '0.5em' }}>The Next Horizon</span></p>
            <h2 id="asp-heading">
              {aspirations.headline}
            </h2>
            {aspirations.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <a href="#contact" className={styles.cta}>
              Start a conversation <span>↘</span>
            </a>
          </div>

          <div ref={horizonRef} className={styles.horizon} aria-hidden="true">
            {aspirations.domains.map((domain) => (
              <span key={domain} className={styles.domainTag}>
                {domain}
              </span>
            ))}
            <div className={styles.horizonOrb} />
          </div>
        </div>
      </div>
    </section>
  );
}
