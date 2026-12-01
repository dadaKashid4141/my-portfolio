
import { ArrowUpRight, Code2, Layers3, Rocket } from 'lucide-react';
import './About.css';

function About() {
  const highlights = [
    {
      icon: <Code2 size={22} />,
      value: '4 Years',
      label: 'Frontend Experience',
    },
    {
      icon: <Layers3 size={22} />,
      value: 'Real-world',
      label: 'Application Development',
    },
    {
      icon: <Rocket size={22} />,
      value: 'End-to-End',
      label: 'Feature Development',
    },
  ];

  return (
    <section className="about-section section-padding" id="about">
      <div className="container">

        <div className="about-banner">
          <img
            src="public\images\about-banner.png.png"
            alt="DadaSaheb Kashid - Frontend Developer"
          />
        </div>

        <div className="section-heading">
          <span className="section-eyebrow">GET TO KNOW ME</span>
          <h2>
            More than just <span>writing code.</span>
          </h2>
          <p>
            I enjoy turning complex requirements into simple,
            scalable and meaningful digital experiences.
          </p>
        </div>

        <div className="row align-items-center g-5">

          <div className="col-lg-7">
            <div className="about-content">
              <h3>
                I'm a Frontend Developer passionate about
                building products that solve real problems.
              </h3>

              <p>
                With around 4 years of experience in frontend
                development, I have worked on building responsive
                web applications, e-commerce platforms and
                business management systems using Angular,
                TypeScript and modern web technologies.
              </p>

              <p>
                My experience includes developing reusable
                components, integrating REST APIs, implementing
                authentication and role-based access control,
                and building user-friendly interfaces across
                desktop, tablet and mobile devices.
              </p>

              <p>
                From developing multi-portal applications to
                working on performance improvements and SEO
                through server-side rendering, I enjoy taking
                ownership of features and delivering maintainable
                solutions.
              </p>

              <p>
                Currently, I'm expanding my frontend skill set
                with React and TypeScript while continuing to
                strengthen my understanding of modern web
                development.
              </p>

              <a href="#experience" className="about-link">
                Explore my experience
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="about-highlights">
              {highlights.map((item) => (
                <div className="about-highlight-card" key={item.label}>
                  <div className="about-highlight-icon">
                    {item.icon}
                  </div>

                  <div>
                    <h4>{item.value}</h4>
                    <p>{item.label}</p>
                  </div>
                </div>
              ))}

              <div className="about-quote">
                <span>"</span>
                <p>
                  Good interfaces don't just look beautiful.
                  They make complex things feel simple.
                </p>
                <small>MY DEVELOPMENT PHILOSOPHY</small>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
