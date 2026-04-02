import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Aarav Sharma',
    role: 'Score: 1520 | Admitted to UPenn',
    text: 'eSAT completely transformed my preparation. The adaptive learning system helped me focus on my weak areas, and I improved my score by 250 points in just 2 months!',
    initials: 'AS',
    color: '#3b82f6',
  },
  {
    name: 'Priya Thapa',
    role: 'Score: 1480 | Admitted to UCLA',
    text: 'The mock tests were incredibly realistic. When I sat for the actual SAT, it felt like another practice test. The tutors are amazing and always available to help.',
    initials: 'PT',
    color: '#8b5cf6',
  },
  {
    name: 'Rohan Adhikari',
    role: 'Score: 1550 | Admitted to MIT',
    text: 'Best investment I made for my future. The crash course covered everything I needed in 6 weeks. The strategies I learned here were game-changers for the actual test.',
    initials: 'RA',
    color: '#06b6d4',
  },
  {
    name: 'Sanjana Gurung',
    role: 'Score: 1490 | Admitted to NYU',
    text: 'Coming from a small town in Nepal, I never thought I could score this high. eSAT made world-class SAT prep accessible and affordable. Forever grateful!',
    initials: 'SG',
    color: '#f59e0b',
  },
];

const containerAnim = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const cardAnim = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <motion.div
          className="testimonials__header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">
            Hear from Our
            <span className="text-gradient"> Success Stories</span>
          </h2>
          <p className="section-subtitle">
            Nepali students who achieved their dream scores and got into top universities.
          </p>
        </motion.div>

        <motion.div
          className="testimonials__grid"
          variants={containerAnim}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
        >
          {testimonials.map((t, i) => (
            <motion.div key={i} className="testimonial-card" variants={cardAnim}>
              <div className="testimonial-card__quote-icon">
                <Quote size={20} />
              </div>
              <div className="testimonial-card__stars">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <p className="testimonial-card__text">{t.text}</p>
              <div className="testimonial-card__author">
                <div
                  className="testimonial-card__avatar"
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="testimonial-card__name">{t.name}</div>
                  <div className="testimonial-card__role">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
