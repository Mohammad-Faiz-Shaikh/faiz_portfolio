import { motion } from 'framer-motion';
import { FaBriefcase, FaExternalLinkAlt } from 'react-icons/fa';
import useInView from './useInView';
import styles from './Experience.module.css';

const experiences = [
  {
    role: 'Machine Learning Intern',
    company: 'IBM (Virtual)',
    period: 'Aug 2024 – Sep 2024',
    color: '#3b82f6',
    badge: 'Internship',
    points: [
      'Built a news article classification system using Python and Natural Language Processing.',
      'Applied scikit-learn and Pandas for training and evaluating ML models.',
      'Earned IBM certification in Python-Based Machine Learning upon completion.',
    ],
  },
  {
    role: 'Project Leader — IoT Smart Agriculture System',
    company: 'Integral University · Final Year Project',
    period: '2024',
    color: '#10b981',
    badge: 'Leadership',
    points: [
      'Led a team to design and build a real-time soil and weather monitoring system.',
      'Architected the full IoT pipeline using Node-RED, HiveMQ (MQTT), and Python.',
      'Integrated DHT11 and soil moisture sensors with a live web dashboard.',
      'Published a research paper: "AI-Driven Framework for Soil Quality Assessment in Smart Agriculture Systems".',
    ],
  },
];

export default function Experience() {
  const [ref, inView] = useInView();

  return (
    <section id="experience">
      <div className="section-wrap" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">Experience</h2>

          <div className={styles.list}>
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.role}
                className={`glass ${styles.card}`}
                style={{ '--exp-color': exp.color }}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className={styles.accentBar} style={{ background: exp.color }} />

                <div className={styles.content}>
                  <div className={styles.top}>
                    <div className={styles.iconWrap} style={{ background: `${exp.color}18`, border: `1px solid ${exp.color}44` }}>
                      <FaBriefcase style={{ color: exp.color }} />
                    </div>
                    <div className={styles.meta}>
                      <div className={styles.roleRow}>
                        <h3 className={styles.role}>{exp.role}</h3>
                        <span className={styles.badge} style={{ color: exp.color, borderColor: `${exp.color}44`, background: `${exp.color}11` }}>
                          {exp.badge}
                        </span>
                      </div>
                      <div className={styles.companyRow}>
                        <span className={styles.company}>{exp.company}</span>
                        <span className={styles.period}>{exp.period}</span>
                      </div>
                    </div>
                  </div>

                  <ul className={styles.points}>
                    {exp.points.map((pt, j) => (
                      <motion.li
                        key={j}
                        className={styles.point}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.3 + i * 0.15 + j * 0.07 }}
                      >
                        <span className={styles.dot} style={{ background: exp.color }} />
                        {pt}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Research paper callout */}
          <motion.div
            className={`glass ${styles.paper}`}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
          >
            <div className={styles.paperIcon}>📄</div>
            <div className={styles.paperContent}>
              <p className={styles.paperLabel}>Research Publication</p>
              <p className={styles.paperTitle}>
                "AI-Driven Framework for Soil Quality Assessment in Smart Agriculture Systems"
              </p>
            </div>
            <FaExternalLinkAlt className={styles.paperArrow} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
