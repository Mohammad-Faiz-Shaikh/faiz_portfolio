import { useRef } from 'react';
import { motion } from 'framer-motion';
import { FaCertificate, FaExternalLinkAlt } from 'react-icons/fa';
import { FaAward } from 'react-icons/fa';
import useInView from './useInView';
import styles from './Certifications.module.css';

export default function Certifications() {
  const [ref, inView] = useInView();
  const cardRef = useRef(null);

  const onMove = e => {
    const card = cardRef.current;
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = (e.clientX - left) / width  - 0.5;
    const y = (e.clientY - top)  / height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(20px)`;
    const shine = card.querySelector(`.${styles.holo}`);
    if (shine) shine.style.background =
      `radial-gradient(circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(139,92,246,0.25) 0%, rgba(34,211,238,0.1) 40%, transparent 70%)`;
  };

  const onLeave = () => {
    if (cardRef.current)
      cardRef.current.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) translateZ(0)';
  };

  return (
    <section id="certifications">
      <div className="section-wrap" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">Certifications</h2>

          <div className={styles.wrapper}>
            <motion.div
              ref={cardRef}
              className={`glass ${styles.card}`}
              onMouseMove={onMove}
              onMouseLeave={onLeave}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.holo} />

              {/* Image side */}
              <a href="/images/ibm-certificate-full.jpg" target="_blank" rel="noopener noreferrer" className={styles.imgWrap}>
                <img src="/images/ibm-certificate-thumb.jpg" alt="IBM Certificate" className={styles.img} />
                <div className={styles.imgOverlay}>
                  <FaExternalLinkAlt />
                  <span>View Certificate</span>
                </div>
              </a>

              {/* Info side */}
              <div className={styles.info}>
                <div className={styles.issuer}>
                  <FaAward className={styles.ibmIcon} />
                  <span>IBM</span>
                </div>
                <h3 className={styles.certTitle}>Python-based Machine Learning</h3>
                <p className={styles.certSub}>Issued 2024 · Verified</p>

                <div className={styles.badges}>
                  {['Python', 'scikit-learn', 'ML', 'NLP'].map(b => (
                    <span key={b} className={styles.badge}>{b}</span>
                  ))}
                </div>

                <div className={styles.verifiedRow}>
                  <FaCertificate className={styles.certIcon} />
                  <span>Credential verified by IBM</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
