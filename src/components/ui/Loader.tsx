'use client';

import { useEffect, useState } from 'react';
import styles from './Loader.module.scss';

export default function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`${styles.loader} ${done ? styles.done : ''}`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className={styles.signal} aria-hidden="true">
        <span /><span /><span /><span /><span />
      </div>
      <span className={styles.text}>Detecting signal</span>
      <div className={styles.bar} aria-hidden="true" />
    </div>
  );
}
