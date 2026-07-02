import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import {
  FaPython, FaJava, FaReact, FaHtml5, FaDatabase, FaMicrochip, FaGitAlt
} from 'react-icons/fa';
import { SiSpring, SiMysql, SiLangchain, SiDocker, SiKubernetes, SiSpringboot } from 'react-icons/si';
import useInView from './useInView';
import styles from './Skills.module.css';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const categories = [
  {
    label: 'Languages',
    color: '#8b5cf6',
    emoji: '💻',
    skills: [
      { name: 'Java',       pct: 92, icon: <FaJava />,    color: '#f97316' },
      { name: 'SQL',        pct: 88, icon: <FaDatabase />, color: '#22d3ee' },
      { name: 'Python',     pct: 72, icon: <FaPython />,  color: '#3b82f6' },
      { name: 'JavaScript', pct: 70, icon: <FaReact />,   color: '#f7df1e' },
    ],
  },
  {
    label: 'Backend',
    color: '#22c55e',
    emoji: '⚙️',
    skills: [
      { name: 'Spring Boot',     pct: 90, icon: <SiSpringboot />, color: '#22c55e' },
      { name: 'Spring Security', pct: 85, icon: <SiSpring />,     color: '#6db33f' },
      { name: 'Spring Cloud',    pct: 80, icon: <SiSpring />,     color: '#8b5cf6' },
      { name: 'REST APIs',       pct: 92, icon: <FaDatabase />,   color: '#22d3ee' },
      { name: 'JWT / Auth',      pct: 85, icon: <FaDatabase />,   color: '#ec4899' },
      { name: 'ActiveMQ',        pct: 78, icon: <FaMicrochip />,  color: '#f97316' },
    ],
  },
  {
    label: 'Frontend',
    color: '#22d3ee',
    emoji: '🎨',
    skills: [
      { name: 'React.js',   pct: 82, icon: <FaReact />,  color: '#22d3ee' },
      { name: 'HTML / CSS', pct: 85, icon: <FaHtml5 />,  color: '#ec4899' },
    ],
  },
  {
    label: 'Database & Tools',
    color: '#ec4899',
    emoji: '🗄️',
    skills: [
      { name: 'MySQL',        pct: 88, icon: <SiMysql />,   color: '#22d3ee' },
      { name: 'Git / GitHub', pct: 88, icon: <FaGitAlt />,  color: '#f43f5e' },
    ],
  },
  {
    label: 'DevOps & AI',
    color: '#f97316',
    emoji: '🚀',
    skills: [
      { name: 'Docker',          pct: 60, icon: <SiDocker />,     color: '#2496ed' },
      { name: 'Kubernetes',      pct: 50, icon: <SiKubernetes />, color: '#326ce5' },
      { name: 'LangChain / RAG', pct: 75, icon: <SiLangchain />,  color: '#10b981' },
    ],
  },
];

const RADIUS = 34;
const CIRC   = 2 * Math.PI * RADIUS;

function SkillRing({ s, inView, idx }) {
  const dash = (s.pct / 100) * CIRC;
  return (
    <motion.div
      className={styles.ringCard}
      style={{ '--skill-color': s.color }}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 + idx * 0.07 }}
      whileHover={{ y: -5, boxShadow: `0 10px 30px ${s.color}33` }}
    >
      <div className={styles.ringWrap}>
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r={RADIUS} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
          <motion.circle
            cx="40" cy="40" r={RADIUS}
            fill="none"
            stroke={s.color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={CIRC}
            initial={{ strokeDashoffset: CIRC }}
            animate={inView ? { strokeDashoffset: CIRC - dash } : {}}
            transition={{ duration: 1.2, delay: 0.2 + idx * 0.07, ease: 'easeOut' }}
            transform="rotate(-90 40 40)"
            style={{ filter: `drop-shadow(0 0 5px ${s.color})` }}
          />
        </svg>
        <div className={styles.ringCenter}>
          <span style={{ color: s.color, fontSize: '1.1rem' }}>{s.icon}</span>
          <span className={styles.ringPct}>{s.pct}%</span>
        </div>
      </div>
      <div className={styles.ringName}>{s.name}</div>
    </motion.div>
  );
}

function CategoryCard({ cat, inView }) {
  return (
    <div className={`glass ${styles.catCard}`} style={{ '--cat-color': cat.color }}>
      <div className={styles.catTop}>
        <span className={styles.catEmoji}>{cat.emoji}</span>
        <div>
          <h3 className={styles.catLabel}>{cat.label}</h3>
          <p className={styles.catCount}>{cat.skills.length} skills</p>
        </div>
        <div className={styles.catGlow} style={{ background: `radial-gradient(circle, ${cat.color}22 0%, transparent 70%)` }} />
      </div>
      <div className={styles.catBar} style={{ background: cat.color }} />
      <div className={styles.ringsGrid}>
        {cat.skills.map((s, i) => (
          <SkillRing key={s.name} s={s} inView={inView} idx={i} />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView();

  return (
    <section id="skills">
      <div className={styles.sectionWrap} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">Technical Skills</h2>

          <div className={styles.hint}>
            <span>← swipe through categories →</span>
          </div>

          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            slidesPerView={1.2}
            spaceBetween={24}
            grabCursor
            loop
            centeredSlides
            pagination={{ clickable: true, dynamicBullets: true }}
            navigation
            autoplay={{ delay: 3000, disableOnInteraction: true, pauseOnMouseEnter: true }}
            breakpoints={{
              640:  { slidesPerView: 1.3, spaceBetween: 28 },
              900:  { slidesPerView: 1.5, spaceBetween: 32 },
              1100: { slidesPerView: 1.8, spaceBetween: 36 },
            }}
            className={styles.swiper}
          >
            {categories.map(cat => (
              <SwiperSlide key={cat.label} className={styles.slide}>
                <CategoryCard cat={cat} inView={inView} />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
