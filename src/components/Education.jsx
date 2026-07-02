import { motion } from 'framer-motion';
import { FaGraduationCap, FaAward } from 'react-icons/fa';
import useInView from './useInView';
import styles from './Education.module.css';

const edu = [
  {
    icon: <FaGraduationCap />,
    degree: 'B.Tech – Computer Science & Engineering',
    school: 'Integral University, Lucknow',
    year: '2021 – 2025',
    grade: 'CGPA: 8.6',
    color: '#8b5cf6',
    highlight: true,
    badge: '🎓 Graduated',
  },
  {
    icon: <FaAward />,
    degree: 'Senior Secondary (12th)',
    school: 'ISC Board',
    year: '2021',
    grade: '84.9%',
    color: '#22d3ee',
  },
  {
    icon: <FaAward />,
    degree: 'High School (10th)',
    school: 'ICSE Board',
    year: '2019',
    grade: '80.2%',
    color: '#ec4899',
  },
];

export default function Education() {
  const [ref, inView] = useInView();

  return (
    <section id="education">
      <div className="section-wrap" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">Education</h2>

          <div className={styles.timeline}>
            {/* Animated line */}
            <div className={styles.line}>
              <motion.div
                className={styles.lineFill}
                initial={{ scaleY: 0 }}
                animate={inView ? { scaleY: 1 } : {}}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
            </div>

            {edu.map((e, i) => (
              <motion.div
                key={e.degree}
                className={styles.item}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.18, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Node */}
                <div
                  className={styles.node}
                  style={{
                    background: e.color,
                    boxShadow: `0 0 16px ${e.color}88, 0 0 32px ${e.color}44`,
                  }}
                >
                  {e.icon}
                </div>

                {/* Card */}
                <div
                  className={`glass ${styles.card} ${e.highlight ? styles.featured : ''}`}
                  style={{ '--edu-color': e.color }}
                >
                  <div className={styles.cardTop}>
                    <span className={styles.year}>{e.year}</span>
                    <span className={styles.grade} style={{ color: e.color, borderColor: `${e.color}44`, background: `${e.color}11` }}>
                      {e.grade}
                    </span>
                  </div>
                  <h3 className={styles.degree}>{e.degree}</h3>
                  <p className={styles.school}>{e.school}</p>
                  {e.badge && <span className={styles.gradBadge}>{e.badge}</span>}
                  {e.highlight && <div className={styles.featuredBar} style={{ background: e.color }} />}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
