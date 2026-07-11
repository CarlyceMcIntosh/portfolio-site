import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import { isProjectLinkLive } from '../data/featuredProjects';
import { moreProjects } from '../data/moreProjects';

const MoreProjectsStrip = () => (
  <div className="more-projects-strip">
    <header className="more-projects-header">
      <h3 className="more-projects-title">Additional Work</h3>
    </header>

    <div className="more-projects-grid">
      {moreProjects.map((project) => {
        const { links, buttonLabel = 'View Project', status } = project;
        const isInProgress = status === 'in-progress';
        const hasViewProject = isProjectLinkLive(links.viewProject);
        const hasDemo = isProjectLinkLive(links.demo);
        const hasAction = !isInProgress && (hasViewProject || hasDemo);

        const buttonClass =
          'more-project-card-btn featured-project-btn featured-project-btn--secondary';

        const renderFooter = () => {
          if (isInProgress) {
            return (
              <span className="more-project-card-status" aria-label="Project in progress">
                In Progress
              </span>
            );
          }

          if (hasDemo && links.demoIsInternal) {
            return (
              <Link to={links.demo} className={buttonClass}>
                {buttonLabel}
                <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            );
          }

          if (hasDemo) {
            return (
              <a
                href={links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass}
              >
                {buttonLabel}
                <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            );
          }

          if (hasViewProject) {
            return (
              <a
                href={links.viewProject}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass}
              >
                {buttonLabel}
                <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            );
          }

          return null;
        };

        const footer = renderFooter();

        return (
          <article key={project.id} className="more-project-card group">
            <div className="more-project-card-body">
              <h4 className="more-project-card-title">{project.title}</h4>
              <p className="more-project-card-description">{project.description}</p>

              <ul className="more-project-card-stack" aria-label="Technologies used">
                {project.stack.map((tech) => (
                  <li key={tech} className="more-project-card-tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {footer && <div className="more-project-card-footer">{footer}</div>}
          </article>
        );
      })}
    </div>
  </div>
);

export default MoreProjectsStrip;
