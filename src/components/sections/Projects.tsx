'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, GitBranch } from 'lucide-react';
import { projects } from '@/lib/content';
import styles from './Projects.module.scss';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current!.children, {
        opacity: 0, y: 32, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: headerRef.current, start: 'top 85%', once: true },
      });
      Array.from(listRef.current!.children).forEach((card, i) => {
        gsap.from(card, {
          opacity: 0, y: 60, duration: 1.0, ease: 'expo.out', delay: i * 0.08,
          scrollTrigger: { trigger: card, start: 'top 88%', once: true },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.projects} id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <div ref={headerRef} className={styles.header}>
          <p className="eyebrow">03 <span style={{ color: 'var(--blue, #438BFF)', marginLeft: '0.5em' }}>Build Intelligence</span></p>
          <h2 id="projects-heading">
            Ideas become real<br />
            <em>when you build them.</em>
          </h2>
          <p className={styles.subtitle}>Selected work / 2024–26</p>
        </div>

        <div ref={listRef} className={styles.list}>
          {projects.map((project) => (
            <article key={project.id} className={`${styles.card} ${styles[`card-${project.type}`]}`}>
              {/* Visual accent */}
              <div className={styles.visual} aria-hidden="true">
                {project.type === 'data-analysis' && (
                  <div className={styles.chartBars}>
                    {[65, 85, 55, 95, 70, 80].map((h, i) => (
                      <span key={i} style={{ height: `${h}%` }} />
                    ))}
                  </div>
                )}
                {project.type === 'ml' && (
                  <div className={styles.signalWave}>
                    {Array.from({ length: 8 }).map((_, i) => (
                      <span key={i} />
                    ))}
                    <small>SIGNAL DETECTED</small>
                  </div>
                )}
                {project.type === 'fullstack' && (
                  <div className={styles.matchGrid}>
                    {Array.from({ length: 9 }).map((_, i) => (
                      <span key={i} />
                    ))}
                    <div className={styles.matchLine} />
                  </div>
                )}
              </div>

              {/* Content */}
              <div className={styles.content}>
                <div className={styles.meta}>
                  <span className={styles.number}>{project.number}</span>
                  <span className={styles.category}>{project.category}</span>
                </div>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.desc}>{project.description}</p>
                {project.note && (
                  <p className={styles.note}>{project.note}</p>
                )}
                <div className={styles.tech}>
                  {project.tech.map((t) => (
                    <span key={t} className={styles.techTag}>{t}</span>
                  ))}
                </div>
                <div className={styles.links}>
                  <a href={project.github} target="_blank" rel="noreferrer" className={styles.link}>
                    <GitBranch size={12} /> View repository
                  </a>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" className={styles.link}>
                      <ExternalLink size={12} /> Live project
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
