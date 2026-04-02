import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import './CTA.css';

export default function CTA() {
  return (
    <section className="cta" id="contact">
      <div className="container">
        <motion.div
          className="cta__card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="cta__glow" />
          <div className="cta__content">
            <div className="cta__icon">
              <Sparkles size={28} />
            </div>
            <h2 className="cta__title">
              Ready to Achieve Your Dream SAT Score?
            </h2>
            <p className="cta__desc">
              Join thousands of Nepali students who've transformed their futures with eSAT.
              Start your free trial today — no credit card required.
            </p>
            <div className="cta__actions">
              <motion.a
                href="#"
                className="cta__btn cta__btn--primary"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Start Free Trial
                <ArrowRight size={18} />
              </motion.a>
              <motion.a
                href="#"
                className="cta__btn cta__btn--secondary"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Talk to Counselor
              </motion.a>
            </div>
            <p className="cta__note">
              Free 7-day trial with full access to all features
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
