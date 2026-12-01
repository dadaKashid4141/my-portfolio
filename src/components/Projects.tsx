
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  ShoppingBag,
  QrCode,
  Milk,
  Code2,
  Map,
  FolderCode,
} from 'lucide-react';
import { useProjects } from '../hooks/useProjects';
import './Projects.css';

const getProjectIcon = (name: string) => {
  const projectName = name.toLowerCase();

  if (projectName.includes('brfood')) return ShoppingBag;
  if (projectName.includes('puzzlebite')) return QrCode;
  if (projectName.includes('dairy')) return Milk;
  if (projectName.includes('tripotale')) return Map;

  return FolderCode;
};

function Projects() {
  const { projects, loading, error } = useProjects();

  return (
    <section className="projects-section section-padding" id="projects">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">SELECTED WORK</span>
          <h2>
            Projects built with <span>purpose.</span>
          </h2>
          <p>
            A collection of real-world applications and personal projects.
          </p>
        </motion.div>

        {loading && (
          <p className="projects-status">Loading projects...</p>
        )}

        {error && (
          <p className="projects-status">{error}</p>
        )}

        {!loading && !error && projects.length === 0 && (
          <p className="projects-status">No projects available.</p>
        )}

        {!loading && !error && projects.length > 0 && (
          <div className="projects-grid">
            {projects.map((project, index) => {
              const ProjectIcon = getProjectIcon(project.name);

              return (
                <motion.article
                  className={`project-card ${project.featured ? 'project-featured' : ''
                    }`}
                  key={project.id}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  whileHover={{ y: -7 }}
                >
                  <div className="project-card-top">
                    <span className="project-number">
                      {String(project.order).padStart(2, '0')}
                    </span>
                    <ArrowUpRight className="project-arrow" size={22} />
                  </div>

                  <div className="project-icon">
                    <ProjectIcon size={28} strokeWidth={1.6} />
                  </div>

                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <ul className="project-highlights">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="project-technologies">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        <div className="projects-footer">
          <Code2 size={18} />
          <span>Built with curiosity, problem-solving and clean code.</span>
        </div>
      </div>
    </section>
  );
}

export default Projects;
