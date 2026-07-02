import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaFileAlt, FaChevronDown } from 'react-icons/fa';
import styles from './Hero.module.css';

const roles = [
  'Backend Developer',
  'Java Spring Boot Engineer',
  'Microservices Architect',
  'REST API Specialist',
  'Full Stack Developer',
];

const floatingBadges = [
  { text: 'Spring Boot',    x: '6%',  y: '20%', delay: 1.2 },
  { text: 'Microservices',  x: '78%', y: '16%', delay: 1.5 },
  { text: 'React.js',       x: '84%', y: '64%', delay: 1.8 },
  { text: 'JWT / Security', x: '4%',  y: '68%', delay: 2.1 },
  { text: 'Java',           x: '12%', y: '44%', delay: 2.4 },
  { text: 'ActiveMQ',       x: '72%', y: '40%', delay: 2.7 },
];

export default function Hero() {
  const [roleIdx, setRoleIdx]   = useState(0);
  const [shown, setShown]       = useState('');
  const [deleting, setDeleting] = useState(false);
  const orbRef = useRef(null);

  useEffect(() => {
    const cur = roles[roleIdx];
    let t;
    if (!deleting && shown.length < cur.length)
      t = setTimeout(() => setShown(cur.slice(0, shown.length + 1)), 75);
    else if (!deleting && shown.length === cur.length)
      t = setTimeout(() => setDeleting(true), 2000);
    else if (deleting && shown.length > 0)
      t = setTimeout(() => setShown(cur.slice(0, shown.length - 1)), 35);
    else { setDeleting(false); setRoleIdx(i => (i + 1) % roles.length); }
    return () => clearTimeout(t);
  }, [shown, deleting, roleIdx]);

  useEffect(() => {
    const onMove = e => {
      if (orbRef.current) {
        const dx = (e.clientX / window.innerWidth  - 0.5) * 30;
        const dy = (e.clientY / window.innerHeight - 0.5) * 30;
        orbRef.current.style.transform = `translate(${dx}px, ${dy}px)`;
      }
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const scrollDown = () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.orb1} ref={orbRef} />
      <div className={styles.orb2} />
      <div className={styles.orb3} />

      {floatingBadges.map(b => (
        <motion.div
          key={b.text}
          className={styles.badge}
          style={{ left: b.x, top: b.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: b.delay, type: 'spring', stiffness: 200 }}
        >
          {b.text}
        </motion.div>
      ))}

      <div className={styles.content}>
        <motion.div
          className={styles.avatarZone}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.ring1} />
          <div className={styles.ring2} />
          <div className={styles.ring3} />
          <div className={styles.avatarGlow} />
          <img src="/images/profile-photo.jpg" alt="Mohammad Faiz" className={styles.avatar} />
          <div className={styles.statusDot} title="Open to work" />
        </motion.div>

        <motion.div
          className={styles.textBlock}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={styles.greeting}>
            <span className={styles.wave}>👋</span> Hello, I'm
          </p>

          <h1 className={styles.name}>
            Mohammad <span className={styles.nameAccent}>Faiz</span>
          </h1>

          <div className={styles.roleRow}>
            <span className={styles.rolePrefix}>{'>'}_</span>
            <span className={styles.role}>{shown}</span>
            <span className={styles.cursor} />
          </div>

          <p className={styles.tagline}>
            Building <span className={styles.hl}>scalable microservices & REST APIs</span> with
            Java Spring Boot — from event-driven systems to full-stack web apps.
          </p>

          <div className={styles.stats}>
            {[['8.6', 'CGPA'], ['6+', 'Projects'], ['2+', 'Experience']].map(([val, lbl]) => (
              <div key={lbl} className={styles.stat}>
                <span className={styles.statVal}>{val}</span>
                <span className={styles.statLbl}>{lbl}</span>
              </div>
            ))}
          </div>

          <div className={styles.buttons}>
            <a href="/images/Mohammad_Faiz_Resume%202026.pdf" target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
              <FaFileAlt /> Download Resume
            </a>
            <a href="https://github.com/Mohammad-Faiz-Shaikh" target="_blank" rel="noopener noreferrer" className={styles.btnGhost}>
              <FaGithub /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/mohammadfaizshaikh" target="_blank" rel="noopener noreferrer" className={styles.btnGhost}>
              <FaLinkedin /> LinkedIn
            </a>
          </div>
        </motion.div>
      </div>

      <motion.button
        className={styles.scrollCue}
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        aria-label="Scroll down"
      >
        <FaChevronDown />
      </motion.button>
    </section>
  );
}
