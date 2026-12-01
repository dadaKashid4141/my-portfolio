
import { motion } from 'motion/react';
import {
  ArrowUp,
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
} from 'lucide-react';
import './Footer.css';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="container">
        <div className="footer-main">
          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <a href="#home" className="footer-logo">
              DK<span>.</span>
            </a>

            <p>
              Building thoughtful digital experiences with clean code,
              creativity and purpose.
            </p>

            <div className="footer-socials">
              <a
                href="https://github.com/dadaKashid4141"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>

              <a
                href="mailto:dadakashid4141@gmail.com"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </motion.div>

          <div className="footer-navigation">
            <h4>Explore</h4>

            <div className="footer-links">
              {footerLinks.map((link) => (
                <a href={link.href} key={link.label}>
                  {link.label}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-contact">
            <span className="footer-eyebrow">HAVE AN OPPORTUNITY?</span>
            <h3>Let's build something great.</h3>

            <a href="mailto:dadakashid4141@gmail.com">
              Get in touch <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Dadasahbe Kashid. All rights reserved.</p>

          <p>
            Designed & developed with <span> ♥ </span> by Dadasaheb.
          </p>

          <a href="#home" className="back-to-top" aria-label="Back to top">
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
