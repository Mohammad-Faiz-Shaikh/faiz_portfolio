import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Top gradient line */}
      <div className={styles.divider} />

      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.bracket}>&lt;</span>
          <span className={styles.name}>Faiz</span>
          <span className={styles.bracket}>/&gt;</span>
        </div>

        <p className={styles.tagline}>Full Stack Developer · Lucknow, India</p>

        <div className={styles.socials}>
          {[
            { icon: <FaGithub />,   href: 'https://github.com/Mohammad-Faiz-Shaikh',        label: 'GitHub' },
            { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/mohammadfaizshaikh', label: 'LinkedIn' },
            { icon: <FaEnvelope />, href: 'mailto:faizshaikh66300@gmail.com',               label: 'Email' },
          ].map(s => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank" rel="noopener noreferrer"
              aria-label={s.label}
              className={styles.socialBtn}
              whileHover={{ y: -3, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              {s.icon}
            </motion.a>
          ))}
        </div>

        <p className={styles.copy}>
          © 2025 Mohammad Faiz · Built with{' '}
          <FaHeart className={styles.heart} />{' '}
          using React & Framer Motion
        </p>
      </div>
    </footer>
  );
}
