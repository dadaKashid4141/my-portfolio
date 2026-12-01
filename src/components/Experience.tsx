
import { motion } from 'motion/react';
import { BriefcaseBusiness, ArrowUpRight } from 'lucide-react';
import { useExperiences } from '../hooks/useExperiences';
import './Experience.css';

function Experience() {
  const { experiences, loading, error } = useExperiences();

  return (
    <section className="experience-section section-padding" id="experience">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">MY JOURNEY</span>
          <h2>
            Experience that <span>builds impact.</span>
          </h2>
          <p>
            Real-world products, meaningful features and practical
            problem-solving.
          </p>
        </motion.div>

        {loading && (
          <p className="experience-status">Loading experience...</p>
        )}

        {error && (
          <p className="experience-status">{error}</p>
        )}

        {!loading && !error && experiences.length === 0 && (
          <p className="experience-status">
            No experience details available.
          </p>
        )}

        {!loading && !error && experiences.length > 0 && (
          <div className="experience-list">
            {experiences.map((item, index) => (
              <motion.article
                className="experience-card"
                key={item.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="experience-card-header">
                  <div className="experience-icon">
                    <BriefcaseBusiness size={22} />
                  </div>

                  <div className="experience-meta">
                    <span>{item.period}</span>
                    <h3>{item.role}</h3>
                    <h4>{item.company}</h4>
                  </div>

                  <ArrowUpRight
                    className="experience-arrow"
                    size={22}
                  />
                </div>

                <p className="experience-description">
                  {item.description}
                </p>

                <ul className="experience-highlights">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>

                <div className="experience-tech">
                  {item.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Experience;
