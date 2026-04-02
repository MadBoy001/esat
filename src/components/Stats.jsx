import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import './Stats.css';

const stats = [
  { value: 2000, suffix: '+', label: 'Students Trained' },
  { value: 1480, suffix: '+', label: 'Avg. SAT Score' },
  { value: 200, suffix: '+', label: 'Avg. Score Improvement' },
  { value: 95, suffix: '%', label: 'Student Satisfaction' },
];

function AnimatedCounter({ target, suffix, duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = target / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="stats" id="results">
      <div className="stats__bg">
        <div className="stats__bg-pattern" />
      </div>
      <div className="container">
        <motion.div
          className="stats__header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag section-tag--light">Results</span>
          <h2 className="stats__title">
            Numbers That Speak for Themselves
          </h2>
          <p className="stats__subtitle">
            Our track record of transforming Nepali students' SAT performance.
          </p>
        </motion.div>

        <div className="stats__grid">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="stat-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="stat-card__value">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="stat-card__label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
