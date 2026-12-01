
import {
  Code2,
  Layout,
  Database,
  Wrench,
  Smartphone,
  GitBranch,
} from 'lucide-react';

import { useSkills } from '../hooks/useSkills';
import './Skills.css';
import type { ReactNode } from 'react';

const skillIcons: Record<string, ReactNode> = {
  code: <Code2 size={22} />,
  palette: <Layout size={22} />,
  plug: <Database size={22} />,
  wrench: <Wrench size={22} />,
  smartphone: <Smartphone size={22} />,
  layers: <GitBranch size={22} />,
};

const skillDescriptions: Record<string, string> = {
  frontend: 'Core technologies and frameworks',
  'ui-styling': 'Responsive and modern interfaces',
  'api-integration': 'Connecting applications and services',
  tools: 'Development and collaboration',
  'mobile-performance': 'Optimization and cross-device development',
  practices: 'Building maintainable applications',
};

function Skills() {
  const { skills, loading, error } = useSkills();

  return (
    <section className="skills-section section-padding" id="skills">
      <div className="container">

        <div className="section-heading">
          <span className="section-eyebrow">MY TOOLKIT</span>

          <h2>
            Skills & <span>Technologies.</span>
          </h2>

          <p>
            Technologies and tools I use to build scalable,
            responsive and maintainable web applications.
          </p>
        </div>

        {loading && (
          <p className="text-center">Loading skills...</p>
        )}

        {error && (
          <p className="text-center text-danger">{error}</p>
        )}

        {!loading && !error && skills.length === 0 && (
          <p className="text-center">No skills available.</p>
        )}

        {!loading && !error && skills.length > 0 && (
          <div className="row g-4">
            {skills.map((group) => (
              <div className="col-md-6 col-lg-4" key={group.title}>
                <div className="skill-card">

                  <div className="skill-card-header">
                    <div className="skill-icon">
                      {skillIcons[group.icon] ?? <Code2 size={22} />}
                    </div>

                    <div>
                      <h3>{group.title}</h3>
                      <p>
                        {skillDescriptions[
                          group.title === 'Frontend Development'
                            ? 'frontend'
                            : group.icon === 'palette'
                              ? 'ui-styling'
                              : group.icon === 'plug'
                                ? 'api-integration'
                                : group.icon === 'wrench'
                                  ? 'tools'
                                  : group.icon === 'smartphone'
                                    ? 'mobile-performance'
                                    : 'practices'
                        ]}
                      </p>
                    </div>
                  </div>

                  <div className="skill-list">
                    {group.skills.map((skill) => (
                      <span className="skill-tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}

export default Skills;
