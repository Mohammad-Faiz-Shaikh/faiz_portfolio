import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Navigation, Autoplay } from 'swiper/modules';
import {
  FaGithub, FaExternalLinkAlt, FaSeedling, FaNewspaper,
  FaRobot, FaServer, FaShoppingCart, FaBolt
} from 'react-icons/fa';
import useInView from './useInView';
import styles from './Projects.module.css';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const projects = [
  {
    icon: <FaShoppingCart />,
    title: 'E-Commerce Microservices Platform',
    desc: 'Scalable e-commerce backend using microservices architecture. Built User, Product, Order, and Payment services with JWT-based authentication, API Gateway, service discovery, load balancing, and circuit breakers.',
    tags: ['Spring Boot', 'Spring Cloud', 'API Gateway', 'Eureka', 'JWT', 'MySQL'],
    github: 'https://github.com/Mohammad-Faiz-Shaikh',
    demo: null,
    accent: '#8b5cf6',
    accent2: '#22d3ee',
    label: 'Microservices',
    featured: true,
  },
  {
    icon: <FaBolt />,
    title: 'Real-Time Order Processing System',
    desc: 'Event-driven microservices system for asynchronous order processing. Developed Order, Inventory, Payment, and Notification services using ActiveMQ with API Gateway, Eureka, and fault-tolerant communication.',
    tags: ['Spring Boot', 'ActiveMQ', 'Spring Cloud', 'Eureka', 'MySQL', 'Event-Driven'],
    github: 'https://github.com/Mohammad-Faiz-Shaikh',
    demo: null,
    accent: '#f97316',
    accent2: '#ec4899',
    label: 'Event-Driven',
    featured: true,
  },
  {
    icon: <FaRobot />,
    title: 'RAG-Based AI Assistant',
    desc: 'A Retrieval-Augmented Generation pipeline that lets users query custom documents using LLMs. Built with LangChain, FAISS vector store, and a React frontend — delivers context-aware answers in real time.',
    tags: ['Python', 'LangChain', 'FAISS', 'React', 'OpenAI', 'RAG'],
    github: 'https://github.com/Mohammad-Faiz-Shaikh',
    demo: null,
    accent: '#22d3ee',
    accent2: '#8b5cf6',
    label: 'AI · RAG',
    featured: true,
  },
  {
    icon: <FaServer />,
    title: 'Spring Boot REST API',
    desc: 'Production-ready RESTful backend with JWT authentication, role-based access control, JPA/Hibernate ORM, and MySQL — following clean architecture and SOLID principles.',
    tags: ['Java', 'Spring Boot', 'MySQL', 'JWT', 'JPA', 'Spring Security'],
    github: 'https://github.com/Mohammad-Faiz-Shaikh',
    demo: null,
    accent: '#22c55e',
    accent2: '#6366f1',
    label: 'Backend · Java',
    featured: false,
  },
  {
    icon: <FaSeedling />,
    title: 'IoT Smart Agriculture System',
    desc: 'Real-time soil & weather monitoring using IoT sensors and AI models. Led a team to build a live Node-RED dashboard with MQTT messaging via HiveMQ, using DHT11 and soil moisture sensors.',
    tags: ['Arduino', 'Node-RED', 'Python', 'HiveMQ', 'MQTT', 'DHT11'],
    github: 'https://github.com/Mohammad-Faiz-Shaikh/smart-agriculture-iot',
    demo: '/images/smart-agriculture-demo.jpg',
    accent: '#10b981',
    accent2: '#22d3ee',
    label: 'IoT · Final Year',
    featured: false,
  },
  {
    icon: <FaNewspaper />,
    title: 'News Article Classifier',
    desc: 'IBM-certified ML project classifying news articles using NLP, TF-IDF vectorization, and Naive Bayes. Built during ML internship at IBM — achieved high accuracy across multiple categories.',
    tags: ['Python', 'scikit-learn', 'Pandas', 'NLP', 'TF-IDF', 'Naive Bayes'],
    github: 'https://github.com/Mohammad-Faiz-Shaikh/news-article-classifier',
    demo: '/images/news-classifier-demo.png',
    accent: '#ec4899',
    accent2: '#6366f1',
    label: 'ML · IBM Intern',
    featured: false,
  },
];

function ProjectCard({ p }) {
  const cardRef = useRef(null);

  const onMove = e => {
    const card = cardRef.current;
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = (e.clientX - left) / width  - 0.5;
    const y = (e.clientY - top)  / height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(20px)`;
    const shine = card.querySelector(`.${styles.shine}`);
    if (shine)
      shine.style.background = `radial-gradient(circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(255,255,255,0.08) 0%, transparent 60%)`;
  };

  const onLeave = () => {
    if (cardRef.current)
      cardRef.current.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateZ(0)';
  };

  return (
    <div
      ref={cardRef}
      className={`glass ${styles.card} ${p.featured ? styles.featured : ''}`}
      style={{ '--a1': p.accent, '--a2': p.accent2 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className={styles.shine} />
      <div className={styles.topBar} style={{ background: `linear-gradient(90deg, ${p.accent}, ${p.accent2})` }} />

      <div className={styles.body}>
        <div className={styles.header}>
          <span className={styles.projIcon} style={{ color: p.accent, filter: `drop-shadow(0 0 8px ${p.accent})` }}>
            {p.icon}
          </span>
          <div className={styles.headerRight}>
            {p.featured && <span className={styles.featuredBadge}>⭐ Featured</span>}
            <span className={styles.projLabel} style={{ color: p.accent, borderColor: `${p.accent}44`, background: `${p.accent}11` }}>
              {p.label}
            </span>
          </div>
        </div>

        <h3 className={styles.title}>{p.title}</h3>
        <p className={styles.desc}>{p.desc}</p>

        <div className={styles.tags}>
          {p.tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
        </div>

        <div className={styles.links}>
          <a href={p.github} target="_blank" rel="noopener noreferrer" className={styles.link}>
            <FaGithub /> Source Code
          </a>
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noopener noreferrer" className={styles.link} style={{ color: p.accent }}>
              <FaExternalLinkAlt /> Preview
            </a>
          )}
        </div>
      </div>

      <div className={styles.bottomGlow} style={{ background: `radial-gradient(ellipse at 50% 100%, ${p.accent}1a 0%, transparent 70%)` }} />
    </div>
  );
}

export default function Projects() {
  const [ref, inView] = useInView();

  return (
    <section id="projects">
      <div className={styles.sectionWrap} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">Projects</h2>

          <div className={styles.hint}>
            <span>← swipe to explore →</span>
          </div>

          <Swiper
            modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
            effect="coverflow"
            grabCursor
            loop
            centeredSlides
            slidesPerView="auto"
            coverflowEffect={{
              rotate: 30,
              stretch: 0,
              depth: 120,
              modifier: 1,
              slideShadows: false,
            }}
            pagination={{ clickable: true, dynamicBullets: true }}
            navigation
            autoplay={{ delay: 3500, disableOnInteraction: true, pauseOnMouseEnter: true }}
            className={styles.swiper}
          >
            {projects.map(p => (
              <SwiperSlide key={p.title} className={styles.slide}>
                <ProjectCard p={p} />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
