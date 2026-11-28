'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personal, education } from '@/lib/content';
import styles from './About.module.scss';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(imageRef.current, {
        opacity: 0,
        x: -60,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from(textRef.current!.children, {
        opacity: 0,
        y: 40,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.about} id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className={styles.inner}>

          {/* Portrait side */}
          <div ref={imageRef} className={styles.imageSide}>
            <div className={styles.imageWrap}>
              <Image
                src={personal.portrait}
                alt="Aditri Saxena"
                width={1086}
                height={1448}
                className={styles.image}
                quality={85}
              />
              <div className={styles.imageOverlay} aria-hidden="true" />
              <div className={styles.imageBadge}>
                <span>IMS Engineering College</span>
                <strong>Ghaziabad, India</strong>
              </div>
            </div>
            <div className={styles.imageDecor} aria-hidden="true">
              <div className={styles.decorLine} />
              <div className={styles.decorDot} />
            </div>
          </div>

          {/* Text side */}
          <div ref={textRef} className={styles.textSide}>
            <p className="eyebrow">02 — The Curiosity</p>
            <h2 id="about-heading">
              Curious by nature.<br />
              <em>Analytical by approach.</em>
            </h2>
            <p>
              I&apos;m Aditri Saxena, a Computer Science undergraduate at IMS Engineering College,
              Ghaziabad, specializing in Data Science and Machine Learning. My journey into technology
              began with a simple question: what can data tell us that we can&apos;t see on the surface?
            </p>
            <p>
              That curiosity has driven me to build projects that turn raw data into meaningful stories —
              from analysing Netflix&apos;s global catalogue to building a machine-learning tool that
              explores student wellbeing patterns. Every project is a chance to follow the signal.
            </p>
            <p>
              Beyond the code, I lead as Vice President of Technology at Tech Triumphs and serve as a
              Google Student Ambassador — because I believe technology grows stronger when communities
              grow together.
            </p>

            {/* Education card */}
            {education.map((edu) => (
              <div key={edu.degree} className={styles.eduCard}>
                <div className={styles.eduTop}>
                  <span className={styles.eduLabel}>Education</span>
                  <span className={styles.eduPeriod}>{edu.period}</span>
                </div>
                <strong className={styles.eduDegree}>{edu.degree}</strong>
                <span className={styles.eduSpec}>{edu.specialization}</span>
                <span className={styles.eduInstitution}>{edu.institution}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
