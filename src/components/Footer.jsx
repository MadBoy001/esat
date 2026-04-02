import { GraduationCap, MapPin, Phone, Mail, Globe, Send, Video } from 'lucide-react';
import './Footer.css';

const footerLinks = {
  Programs: ['SAT Complete Prep', 'SAT Math Mastery', 'SAT Crash Course', 'Free Resources', 'Mock Tests'],
  Company: ['About Us', 'Our Team', 'Careers', 'Blog', 'Contact'],
  Support: ['Help Center', 'FAQ', 'Privacy Policy', 'Terms of Service'],
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="footer__logo">
              <div className="footer__logo-icon">
                <GraduationCap size={20} />
              </div>
              <span className="footer__logo-text">
                e<span className="footer__logo-accent">SAT</span>
              </span>
            </a>
            <p className="footer__brand-desc">
              Nepal's leading SAT preparation platform. Helping students achieve
              their dream scores and get into top universities worldwide.
            </p>
            <div className="footer__contact-info">
              <div className="footer__contact-item">
                <MapPin size={16} />
                <span>Putalisadak, Kathmandu, Nepal</span>
              </div>
              <div className="footer__contact-item">
                <Phone size={16} />
                <span>9858042027</span>
              </div>
              <div className="footer__contact-item">
                <Mail size={16} />
                <span>info@esatnepal.com</span>
              </div>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="footer__col">
              <h4 className="footer__col-title">{title}</h4>
              <ul className="footer__col-links">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {new Date().getFullYear()} eSAT Nepal. All rights reserved.
          </p>
          <div className="footer__socials">
            <a href="#" className="footer__social" aria-label="Website">
              <Globe size={18} />
            </a>
            <a href="#" className="footer__social" aria-label="Telegram">
              <Send size={18} />
            </a>
            <a href="#" className="footer__social" aria-label="Video">
              <Video size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
