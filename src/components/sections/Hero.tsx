'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ChevronDown, GitBranch, Link2, Mail } from 'lucide-react';
import { personal } from '@/lib/content';
import styles from './Hero.module.scss';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLAnchorElement>(null);

  // Subtle interactive background particles (maintaining technical sophistication)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d')!;
    let particles: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    let w = 0, h = 0;
    const pointer = { x: -9999, y: -9999 };
    let raf: number;

    const setSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      w = rect.width;
      h = rect.height;
      const count = Math.min(60, Math.floor(rect.width / 22));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        r: Math.random() * 1.2 + 0.4,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let a = 0; a < particles.length; a++) {
        const p = particles[a];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const d = Math.hypot(p.x - pointer.x, p.y - pointer.y);
        if (d < 160) {
          p.x += (pointer.x - p.x) * 0.002;
          p.y += (pointer.y - p.y) * 0.002;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(199,232,255,0.4)';
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    const heroEl = containerRef.current;
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    if (heroEl) {
      heroEl.addEventListener('pointermove', onMove, { passive: true });
      heroEl.addEventListener('pointerleave', onLeave, { passive: true });
    }

    setSize();
    draw();
    window.addEventListener('resize', setSize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', setSize);
      if (heroEl) {
        heroEl.removeEventListener('pointermove', onMove);
        heroEl.removeEventListener('pointerleave', onLeave);
      }
    };
  }, []);

  // GSAP entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 1.2 });

      if (leftColRef.current) {
        tl.from(leftColRef.current.children, {
          opacity: 0,
          y: 35,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
        }, 0);
      }

      if (rightColRef.current) {
        tl.from(rightColRef.current, {
          opacity: 0,
          scale: 0.92,
          duration: 1.1,
          ease: 'back.out(1.2)',
        }, 0.2);
      }

      if (scrollCueRef.current) {
        tl.from(scrollCueRef.current, {
          opacity: 0,
          y: -15,
          duration: 0.8,
          ease: 'power2.out',
        }, 0.8);
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className={styles.hero} id="top" aria-labelledby="hero-name">
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.layout}>
          
          {/* Left Column: Typography & Content */}
          <div ref={leftColRef} className={styles.leftCol}>
            <div className={styles.badgeWrapper}>
              <span className={styles.badge}>
                <span className={styles.pulseDot} />
                BEYOND THE SIGNAL
              </span>
            </div>

            <h1 id="hero-name" className={styles.nameTitle}>
              <span className={styles.nameFirst}>ADITRI</span>
              <span className={styles.nameHighlight}>SAXENA</span>
            </h1>

            <p className={styles.tagline}>
              I help uncover <span className={styles.accentWord}>insights</span> through{' '}
              <span className={styles.accentWord}>data</span> &amp; intelligent systems.
            </p>

            <div className={styles.socialGroup}>
              <a
                href={personal.resume}
                target="_blank"
                rel="noreferrer"
                className={styles.resumeHighlightBtn}
                aria-label="Download Resume"
              >
                <span>Download CV 📄</span>
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className={styles.socialBtn}
                aria-label="GitHub profile"
              >
                <GitBranch size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className={styles.socialBtn}
                aria-label="LinkedIn profile"
              >
                <Link2 size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href={personal.leetcode}
                target="_blank"
                rel="noreferrer"
                className={styles.socialBtn}
                aria-label="LeetCode profile"
              >
                <span>LeetCode</span>
              </a>
              <a
                href={`mailto:${personal.email}`}
                className={styles.socialBtn}
                aria-label="Send email"
              >
                <Mail size={16} />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Right Column: Circular Portrait Visual */}
          <div ref={rightColRef} className={styles.rightCol}>
            <div className={styles.avatarContainer}>
              <div className={styles.avatarGlow} aria-hidden="true" />
              <div className={styles.avatarBorderRing} aria-hidden="true" />
              <div className={styles.avatarInner}>
                <Image
                  src={personal.portrait}
                  alt="Aditri Saxena"
                  fill
                  sizes="(max-width: 768px) 300px, 440px"
                  priority
                  className={styles.avatarImg}
                  quality={95}
                />
              </div>
            </div>
          </div>

        </div>

        {/* Scroll Indicator at bottom center */}
        <a ref={scrollCueRef} href="#about" className={styles.scrollDown} aria-label="Scroll to About section">
          <span className={styles.scrollIconWrap}>
            <ChevronDown size={20} className={styles.scrollIcon} />
            <ChevronDown size={20} className={styles.scrollIcon} />
          </span>
        </a>
      </div>
    </section>
  );
}
