import { featuredProjects } from '../data/featuredProjects';
import FeaturedProjectShowcase from './FeaturedProjectShowcase';
import MoreProjectsStrip from './MoreProjectsStrip';

const FeaturedProjects = () => (
  <section id="projects" className="featured-projects-shell">
    <div className="max-w-7xl mx-auto relative z-10">
      <header className="mb-10 md:mb-12">
        <span className="portfolio-section-number">02.</span>
        <h2 className="about-subsection-title">Featured Builds</h2>
        <div className="section-divider w-10 mt-2.5" />
        <p className="featured-projects-lead">
        A closer look at the apps and web experiences I’ve built, from product ideas to polished interfaces.
        </p>
      </header>

      <div className="featured-projects-list">
        {featuredProjects.map((project, index) => (
          <FeaturedProjectShowcase
            key={project.id}
            project={project}
            reverse={index % 2 === 1}
          />
        ))}
      </div>

      <MoreProjectsStrip />
    </div>
  </section>
);

export default FeaturedProjects;
