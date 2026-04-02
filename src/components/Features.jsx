import { motion } from 'framer-motion';
import {
  BookOpen, Brain, Target, Users, BarChart3, Clock,
  Video, MessageCircle, Award
} from 'lucide-react';
import './Features.css';

const features = [
  {
    icon: Brain,
    title: 'Adaptive Learning',
    desc: 'AI-powered system that adapts to your learning pace and identifies weak areas for focused improvement.',
    color: 'blue',
  },
  {
    icon: BookOpen,
    title: 'Complete Curriculum',
    desc: 'Covers all SAT sections — Math, Reading & Writing — with Nepal-contextualized practice material.',
    color: 'purple',
  },
  {
    icon: Target,
    title: 'Full-Length Mock Tests',
    desc: 'Realistic timed practice tests with detailed analytics and score predictions for every attempt.',
    color: 'orange',
  },
  {
    icon: Video,
    title: 'Video Lessons',
    desc: 'Expert-led video tutorials breaking down every concept, strategy, and question type in detail.',
    color: 'green',
  },
  {
    icon: BarChart3,
    title: 'Progress Analytics',
    desc: 'Track your improvement with detailed score breakdowns, time analysis, and performance trends.',
    color: 'rose',
  },
  {
    icon: MessageCircle,
    title: 'Doubt Resolution',
    desc: 'Get your questions answered by expert tutors within hours through our dedicated support system.',
    color: 'teal',
  },
];

const containerAnim = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemAnim = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <motion.div
          className="features__header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Why eSAT?</span>
          <h2 className="section-title">
            Everything You Need to
            <span className="text-gradient"> Conquer the SAT</span>
          </h2>
          <p className="section-subtitle">
            Our comprehensive platform combines cutting-edge technology with expert teaching
            to deliver the best SAT prep experience in Nepal.
          </p>
        </motion.div>

        <motion.div
          className="features__grid"
          variants={containerAnim}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
        >
          {features.map((f, i) => (
            <motion.div key={i} className="feature-card" variants={itemAnim}>
              <div className={`feature-card__icon feature-card__icon--${f.color}`}>
                <f.icon size={24} />
              </div>
              <h3 className="feature-card__title">{f.title}</h3>
              <p className="feature-card__desc">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
