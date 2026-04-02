import { motion } from 'framer-motion';
import { Clock, BookOpen, Users, ArrowRight, Check } from 'lucide-react';
import './Courses.css';

const courses = [
  {
    tag: 'Most Popular',
    title: 'SAT Complete Prep',
    desc: 'Comprehensive coverage of all SAT sections with personalized study plans.',
    price: 'Rs. 25,000',
    duration: '3 Months',
    lessons: '120+ Lessons',
    students: '800+ Enrolled',
    features: [
      'Full Math & R/W curriculum',
      '10 Full-length practice tests',
      'Weekly live doubt sessions',
      'Score prediction & analytics',
      'Study plan & scheduler',
    ],
    featured: true,
  },
  {
    tag: 'Starter',
    title: 'SAT Math Mastery',
    desc: 'Master every SAT Math concept from algebra to advanced problem solving.',
    price: 'Rs. 15,000',
    duration: '2 Months',
    lessons: '60+ Lessons',
    students: '500+ Enrolled',
    features: [
      'Complete Math curriculum',
      '5 Math-focused mock tests',
      'Formula sheets & shortcuts',
      'Video solutions for every question',
    ],
    featured: false,
  },
  {
    tag: 'Intensive',
    title: 'SAT Crash Course',
    desc: 'Fast-track preparation for students with limited time before the exam.',
    price: 'Rs. 18,000',
    duration: '6 Weeks',
    lessons: '80+ Lessons',
    students: '350+ Enrolled',
    features: [
      'High-yield topic coverage',
      '8 Full-length mock tests',
      'Daily live classes',
      'One-on-one mentorship',
      'Exam day strategies',
    ],
    featured: false,
  },
];

const containerAnim = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const cardAnim = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Courses() {
  return (
    <section className="courses" id="courses">
      <div className="container">
        <motion.div
          className="courses__header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Programs</span>
          <h2 className="section-title">
            Choose Your
            <span className="text-gradient"> Path to Success</span>
          </h2>
          <p className="section-subtitle">
            Flexible programs designed to match your timeline, budget, and learning goals.
          </p>
        </motion.div>

        <motion.div
          className="courses__grid"
          variants={containerAnim}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
        >
          {courses.map((course, i) => (
            <motion.div
              key={i}
              className={`course-card ${course.featured ? 'course-card--featured' : ''}`}
              variants={cardAnim}
            >
              {course.featured && <div className="course-card__ribbon">Best Value</div>}
              <div className="course-card__tag">{course.tag}</div>
              <h3 className="course-card__title">{course.title}</h3>
              <p className="course-card__desc">{course.desc}</p>

              <div className="course-card__price">
                <span className="course-card__amount">{course.price}</span>
              </div>

              <div className="course-card__meta">
                <span><Clock size={15} /> {course.duration}</span>
                <span><BookOpen size={15} /> {course.lessons}</span>
                <span><Users size={15} /> {course.students}</span>
              </div>

              <ul className="course-card__features">
                {course.features.map((f, j) => (
                  <li key={j}>
                    <Check size={16} className="course-card__check" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`course-card__btn ${course.featured ? 'course-card__btn--primary' : ''}`}
              >
                Enroll Now
                <ArrowRight size={16} />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
