import { useRef } from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import Marquee from 'react-fast-marquee';
import { FaServer, FaBrain, FaLayerGroup, FaMapMarkerAlt, FaUniversity, FaCheckCircle } from 'react-icons/fa';
import useInView from './useInView';
import styles from './About.module.css';

const chips = [
  { icon: <FaServer />,     label: 'Backend',    desc: 'Spring Boot · Microservices · JWT',  color: '#8b5cf6' },
  { icon: <FaLayerGroup />, label: 'Full Stack',  desc: 'React.js · REST APIs · MySQL',       color: '#22d3ee' },
  { icon: <FaBrain />,      label: 'AI / ML',    desc: 'Python · LangChain · scikit-learn',  color: '#ec4899' },
];

const stats = [
  { end: 8.6,  decimals: 1, suffix: '',  label: 'CGPA' },
  { end: 6,    decimals: 0, suffix: '+', label: 'Projects' },
  { end: 1,    decimals: 0, suffix: '+', label: 'Publication' },
  { end: 2025, decimals: 0, suffix: '',  label: 'Graduate' },
];

const ticker = [
  'Java', 'Spring Boot', 'Microservices', 'Spring Security', 'Spring Cloud',
  'API Gateway', 'Eureka', 'ActiveMQ', 'JWT', 'REST APIs',
  'React.js', 'MySQL', 'Python', 'Git', 'GitHub',
  'Docker', 'Kubernetes', 'HTML', 'CSS', 'Node-RED',
];

export default function About() {
  const [ref, inView] = useInView();
  const cardRef = useRef(null);

  const onMouseMove = e => {
    const card = cardRef.current;
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = (e.clientX - left) / width  - 0.5;
    const y = (e.clientY - top)  / height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateZ(10px)`;
  };

  const onMouseLeave = () => {
    if (cardRef.current)
      cardRef.current.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0)';
  };

  return (
    <section id="about">
      <div className="section-wrap" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="section-title">About Me</h2>

          <div className={styles.statsRow}>
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className={`glass ${styles.statCard}`}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08 }}
              >
                <span className={styles.statVal}>
                  {inView && <CountUp end={s.end} decimals={s.decimals} duration={2} delay={0.3 + i * 0.1} />}
                  {s.suffix}
                </span>
                <span className={styles.statLbl}>{s.label}</span>
              </motion.div>
            ))}
          </div>

          <div
            ref={cardRef}
            className={`glass ${styles.card}`}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
          >
            <div className={styles.cardInner}>
              <div className={styles.left}>
                <div className={styles.avatarSmall}>
                  <img src="/images/profile-photo.jpg" alt="Faiz" />
                  <div className={styles.avatarGlow} />
                </div>
                <div className={styles.meta}>
                  <span><FaMapMarkerAlt /> Lucknow, India</span>
                  <span><FaUniversity /> Integral University</span>
                  <span><FaCheckCircle className={styles.greenIcon} /> B.Tech Graduate 2025</span>
                </div>
              </div>

              <div className={styles.right}>
                <p className={styles.bio}>
                  I'm <strong>Mohammad Faiz</strong>, a <span className={styles.hl}>B.Tech Computer Science
                  graduate</span> from Integral University, Lucknow (2021–2025) with a CGPA of{' '}
                  <span className={styles.hl}>8.6</span>.
                </p>
                <p className={styles.bio}>
                  I'm a <strong>Backend Developer</strong> skilled in{' '}
                  <span className={styles.hl}>Java, Spring Boot, and Microservices</span> architecture —
                  building REST APIs, distributed systems, and secure backend services using Spring Cloud,
                  API Gateway, Eureka, JWT, and ActiveMQ. I'm also comfortable with React.js on the
                  frontend and have hands-on experience with Python and ML.
                </p>
                <p className={styles.bio}>
                  I've published a <span className={styles.hl}>research paper</span> on AI-driven soil
                  quality assessment and completed an{' '}
                  <span className={styles.hl}>ML internship at IBM</span>.
                </p>

                <div className={styles.chips}>
                  {chips.map((c, i) => (
                    <motion.div
                      key={c.label}
                      className={styles.chip}
                      style={{ '--chip-color': c.color }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.3 + i * 0.1 }}
                    >
                      <span className={styles.chipIcon}>{c.icon}</span>
                      <div>
                        <div className={styles.chipLabel}>{c.label}</div>
                        <div className={styles.chipDesc}>{c.desc}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className={styles.tickerWrap}>
            <Marquee gradient={false} speed={40} pauseOnHover>
              {ticker.map(t => (
                <span key={t} className={styles.tickerItem}>{t}</span>
              ))}
            </Marquee>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
