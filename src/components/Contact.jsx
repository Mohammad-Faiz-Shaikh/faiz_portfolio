import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaPaperPlane } from 'react-icons/fa';
import useInView from './useInView';
import styles from './Contact.module.css';

const socials = [
  { icon: <FaEnvelope />, label: 'Email', val: 'faizshaikh66300@gmail.com', href: 'mailto:faizshaikh66300@gmail.com', color: '#ec4899' },
  { icon: <FaPhone />,    label: 'Phone', val: '+91 9336679539',            href: 'tel:+919336679539',              color: '#22d3ee' },
  { icon: <FaLinkedin />, label: 'LinkedIn', val: 'mohammadfaizshaikh',    href: 'https://www.linkedin.com/in/mohammadfaizshaikh', color: '#6366f1' },
  { icon: <FaGithub />,   label: 'GitHub',   val: 'Mohammad-Faiz-Shaikh',  href: 'https://github.com/Mohammad-Faiz-Shaikh',        color: '#8b5cf6' },
];

export default function Contact() {
  const [ref, inView] = useInView();
  const [status, setStatus] = useState('idle');

  const submit = async e => {
    e.preventDefault();
    setStatus('sending');
    const res = await fetch('https://formspree.io/f/mjkradab', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(e.target),
    });
    setStatus(res.ok ? 'sent' : 'error');
    if (res.ok) e.target.reset();
  };

  return (
    <section id="contact">
      <div className="section-wrap" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">Get In Touch</h2>

          <div className={styles.layout}>
            {/* Form */}
            <motion.div
              className={`glass ${styles.formCard}`}
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <div className={styles.formHeader}>
                <h3 className={styles.formTitle}>Send a Message</h3>
                <p className={styles.formSub}>I'll get back to you within 24 hours.</p>
              </div>

              <form onSubmit={submit} className={styles.form}>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label className={styles.label}>Name</label>
                    <input name="name" type="text" placeholder="Your name" required className={styles.input} />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Email</label>
                    <input name="email" type="email" placeholder="your@email.com" required className={styles.input} />
                  </div>
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Message</label>
                  <textarea name="message" placeholder="What's on your mind?" required rows={5} className={styles.input} />
                </div>

                <button type="submit" className={styles.submitBtn} disabled={status === 'sending'}>
                  {status === 'sending' ? (
                    <><span className={styles.spinner} /> Sending…</>
                  ) : status === 'sent' ? (
                    <>✓ Message Sent!</>
                  ) : (
                    <><FaPaperPlane /> Send Message</>
                  )}
                </button>

                {status === 'error' && <p className={styles.err}>Something went wrong. Please try again.</p>}
              </form>
            </motion.div>

            {/* Socials */}
            <div className={styles.socialsCol}>
              <motion.p
                className={styles.socialsIntro}
                initial={{ opacity: 0, x: 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.25 }}
              >
                Open to opportunities, collaborations, and interesting conversations.
              </motion.p>

              {socials.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank" rel="noopener noreferrer"
                  className={`glass ${styles.socialCard}`}
                  style={{ '--s-color': s.color }}
                  initial={{ opacity: 0, x: 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  whileHover={{ x: 6 }}
                >
                  <span className={styles.socialIcon}>{s.icon}</span>
                  <div>
                    <div className={styles.socialLabel}>{s.label}</div>
                    <div className={styles.socialVal}>{s.val}</div>
                  </div>
                  <span className={styles.socialArrow}>→</span>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
