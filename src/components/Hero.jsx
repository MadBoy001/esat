import { motion } from 'framer-motion';
import { ArrowRight, Play, Star, Users, Trophy } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* Background decoration */}
      <div className="hero__bg">
        <div className="hero__bg-gradient" />
        <div className="hero__bg-grid" />
        <div className="hero__bg-orb hero__bg-orb--1" />
        <div className="hero__bg-orb hero__bg-orb--2" />
        <div className="hero__bg-orb hero__bg-orb--3" />
      </div>

      <div className="container hero__container">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="hero__badge"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Star size={14} />
            <span>Nepal's #1 SAT Prep Platform</span>
          </motion.div>

          <h1 className="hero__title">
            Ace Your SAT with
            <span className="hero__title-gradient"> Nepal's Best</span>
            <br />Prep Program
          </h1>

          <p className="hero__subtitle">
            Comprehensive SAT preparation designed specifically for Nepali students.
            Expert tutors, adaptive practice tests, and proven strategies to help you
            achieve your dream score and get into top universities.
          </p>

          <div className="hero__cta-group">
            <motion.a
              href="#contact"
              className="hero__btn hero__btn--primary"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Start Free Trial
              <ArrowRight size={18} />
            </motion.a>
            <motion.a
              href="#features"
              className="hero__btn hero__btn--secondary"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="hero__play-icon">
                <Play size={14} fill="currentColor" />
              </div>
              Watch Demo
            </motion.a>
          </div>

          <div className="hero__social-proof">
            <div className="hero__avatars">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="hero__avatar" style={{ '--i': i }}>
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <div className="hero__social-text">
              <div className="hero__social-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <span>Trusted by <strong>2,000+</strong> students across Nepal</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__card-stack">
            {/* Main dashboard card */}
            <div className="hero__dashboard">
              <div className="hero__dashboard-header">
                <div className="hero__dashboard-dots">
                  <span /><span /><span />
                </div>
                <span className="hero__dashboard-title">eSAT Dashboard</span>
              </div>
              <div className="hero__dashboard-body">
                <div className="hero__score-display">
                  <div className="hero__score-ring">
                    <svg viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="52" fill="none" stroke="#e2e8f0" strokeWidth="8" />
                      <circle
                        cx="60" cy="60" r="52" fill="none"
                        stroke="url(#scoreGradient)" strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray="327"
                        strokeDashoffset="65"
                        transform="rotate(-90 60 60)"
                      />
                      <defs>
                        <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#1d4ed8" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="hero__score-value">
                      <span className="hero__score-number">1480</span>
                      <span className="hero__score-label">Target Score</span>
                    </div>
                  </div>
                </div>
                <div className="hero__progress-bars">
                  <div className="hero__progress-item">
                    <div className="hero__progress-info">
                      <span>Math</span>
                      <span className="hero__progress-pct">92%</span>
                    </div>
                    <div className="hero__progress-track">
                      <motion.div
                        className="hero__progress-fill hero__progress-fill--math"
                        initial={{ width: 0 }}
                        animate={{ width: '92%' }}
                        transition={{ delay: 1, duration: 1, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                  <div className="hero__progress-item">
                    <div className="hero__progress-info">
                      <span>Reading & Writing</span>
                      <span className="hero__progress-pct">85%</span>
                    </div>
                    <div className="hero__progress-track">
                      <motion.div
                        className="hero__progress-fill hero__progress-fill--rw"
                        initial={{ width: 0 }}
                        animate={{ width: '85%' }}
                        transition={{ delay: 1.2, duration: 1, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stat cards */}
            <motion.div
              className="hero__float-card hero__float-card--1"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="hero__float-icon hero__float-icon--green">
                <Trophy size={18} />
              </div>
              <div>
                <div className="hero__float-value">1520+</div>
                <div className="hero__float-label">Avg. Score</div>
              </div>
            </motion.div>

            <motion.div
              className="hero__float-card hero__float-card--2"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="hero__float-icon hero__float-icon--blue">
                <Users size={18} />
              </div>
              <div>
                <div className="hero__float-value">200+</div>
                <div className="hero__float-label">Score Boost</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
