
import { useProfile } from '../hooks/useProfile';
import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Code2,
  BriefcaseBusiness,
  Download
} from 'lucide-react';

import './Hero.css';

function Hero() {
  const { profile, loading, error } = useProfile();

  return (
    <section className="hero-section" id="home">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <div className="container">
        <div className="row align-items-center min-vh-100 py-5">

          <div className="col-lg-7 hero-content">

            <motion.div
              className="hero-status"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="status-dot" />
              {profile?.availability ?? 'Available for opportunities'}
            </motion.div>

            <motion.p
              className="hero-eyebrow mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              HELLO, I'M {profile?.name?.toUpperCase() ?? 'DADASAHEB KASHID'}
            </motion.p>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Building digital
              <br />
              experiences that
              <br />
              <span className="gradient-text">make an impact.</span>
            </motion.h1>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              {loading
                ? 'Loading profile...'
                : error
                  ? error
                  : profile?.summary ?? 'Frontend Developer creating responsive and scalable web applications.'}
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <motion.a
                href="#projects"
                className="hero-resume-btn mt-0"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
              >
                Explore My Work <ArrowUpRight size={18} />
              </motion.a>
              <motion.a
                href="/resume.pdf"
                download="Dada-Kashid-Resume.pdf"
                className="hero-resume-btn mt-0"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                <Download size={19} />
                Download Resume
              </motion.a>

              {/* <motion.a
                href="#contact"
                className="hero-secondary-btn"
                whileHover={{ x: 5 }}
              >
                Let's Connect
              </motion.a> */}
            </motion.div>

            <motion.div
              className="hero-socials"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <a
                href="https://github.com/dadaKashid4141"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={19} />
              </a>

              <a
                href="https://www.linkedin.com/in/dadasaheb-kashid-b182ba263"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={19} />
              </a>
              {/* <a
                href="/resume.pdf"
                download="Dada-Kashid-Resume.pdf"
                aria-label="Download Resume"
                className="hero-resume-icon"
                title="Download Resume"
              >
                <Download size={19} />
              </a> */}

              <span className="social-divider" />
              <span className="hero-social-label">FIND ME ONLINE</span>
            </motion.div>
            {/* <motion.a
              href="/resume.pdf"
              download="Dada-Kashid-Resume.pdf"
              className="hero-resume-btn"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              <Download size={18} />
              Download Resume
            </motion.a> */}
          </div>

          <div className="col-lg-5 hero-visual mt-5 mt-lg-0">

            <motion.div
              className="hero-card"
              initial={{ opacity: 0, scale: 0.85, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              whileHover={{ y: -8 }}
            >
              <div className="hero-card-top">
                <span>DEVELOPER PROFILE</span>
                <Code2 size={20} />
              </div>

              <div className="hero-avatar">
                <img
                  src="/images/profile.jpeg.jpeg"
                  alt={profile?.name ?? 'Dada Kashid'}
                />
              </div>

              <h2>{profile?.name ?? 'Dadasaheb Kashid'}</h2>
              <p>{profile?.designation ?? 'Frontend Developer'}</p>

              <div className="hero-card-divider" />

              <div className="hero-stat">
                <BriefcaseBusiness size={18} />
                <div>
                  <strong>{profile?.experience ?? '4 Years'}</strong>
                  <span>Frontend Development</span>
                </div>
              </div>

              <div className="hero-stat">
                <Code2 size={18} />
                <div>
                  <strong>Angular & TypeScript</strong>
                  <span>Core Technologies</span>
                </div>
              </div>

              <div className="hero-card-footer">
                <span>CRAFTING WITH PURPOSE</span>
                <span className="hero-card-dot" />
              </div>
            </motion.div>

            <div className="hero-decoration decoration-one" />
            <div className="hero-decoration decoration-two" />

          </div>
        </div>

        <div className="hero-scroll">
          <ArrowDown size={16} />
          <span>SCROLL TO EXPLORE</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
