import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Navbar.module.css';

const links = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Certifications', 'Contact'];

export default function Navbar({ dark = true, onToggle }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]   = useState('');
  const [open, setOpen]       = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = links.map(l => document.getElementById(l.toLowerCase())).filter(Boolean);
      const current = sections.find(s => {
        const { top, bottom } = s.getBoundingClientRect();
        return top <= 120 && bottom > 120;
      });
      setActive(current?.id || '');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <a href="#hero" className={styles.logo} onClick={e => go(e, 'hero')}>
        <span className={styles.bracket}>&lt;</span>
        <span className={styles.logoName}>Faiz</span>
        <span className={styles.bracket}>/&gt;</span>
      </a>

      <nav className={styles.desktop}>
        {links.map(l => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className={`${styles.link} ${active === l.toLowerCase() ? styles.linkActive : ''}`}
            onClick={e => go(e, l)}
          >
            {l}
            {active === l.toLowerCase() && (
              <motion.span className={styles.dot} layoutId="navdot" />
            )}
          </a>
        ))}
      </nav>

      <div className={styles.navRight}>
        <button className={styles.themeBtn} onClick={onToggle} aria-label="Toggle theme">
          {dark ? '☀️' : '🌙'}
        </button>

        <a
          href="/images/Mohammad_Faiz_Resume%202026.pdf"
          target="_blank" rel="noopener noreferrer"
          className={styles.resumeBtn}
        >
          Resume ↗
        </a>

        <button className={styles.burger} onClick={() => setOpen(o => !o)} aria-label="Menu">
        <span className={`${styles.bLine} ${open ? styles.bLine1o : ''}`} />
          <span className={`${styles.bLine} ${open ? styles.bLine2o : ''}`} />
          <span className={`${styles.bLine} ${open ? styles.bLine3o : ''}`} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.drawer}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
          >
            {links.map((l, i) => (
              <motion.a
                key={l}
                href={`#${l.toLowerCase()}`}
                className={styles.drawerLink}
                onClick={e => go(e, l)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <span className={styles.drawerNum}>0{i + 1}.</span> {l}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
