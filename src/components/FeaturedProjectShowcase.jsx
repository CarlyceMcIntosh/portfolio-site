import { FiArrowUpRight, FiExternalLink, FiGithub } from 'react-icons/fi';
import { hasProjectLink, isProjectLinkLive } from '../data/featuredProjects';
import DualPhonePreview from './DualPhonePreview';
import FeaturedProjectCaseStudyContent from './FeaturedProjectCaseStudyContent';
import LaptopShowcasePreview from './LaptopShowcasePreview';
import ProjectPreviewFrame from './ProjectPreviewFrame';

const FeaturedProjectShowcase = ({ project, reverse = false }) => {
  const { links, stack } = project;
  const hasViewProject = hasProjectLink(links.viewProject);
  const hasGithub = hasProjectLink(links.github);
  const hasDemo = isProjectLinkLive(links.demo);
  const hasAnyAction = hasDemo || hasViewProject || hasGithub;
  const demoLabel = links.demoLabel || 'Live Demo';
  const demoIsPrimary =
    hasDemo && !isProjectLinkLive(links.viewProject) && !isProjectLinkLive(links.github);

  const isDualPhone =
    project.previewLayout === 'dual-phone' && project.previews?.length >= 2;
  const isLaptopShowcase = project.previewLayout === 'laptop-showcase';
  const isCaseStudyLayout = project.contentLayout === 'case-study';

  const previewClassName = isDualPhone
    ? 'featured-project-preview featured-project-preview--dual-phone'
    : isLaptopShowcase
      ? 'featured-project-preview featured-project-preview--laptop-showcase'
      : `featured-project-preview featured-project-preview--${project.frame}`;

  const demoButton = hasDemo && (
    <a
      href={links.demo}
      target="_blank"
      rel="noopener noreferrer"
      className={`featured-project-btn ${
        demoIsPrimary
          ? 'featured-project-btn--primary'
          : 'featured-project-btn--secondary'
      }`}
    >
      <FiExternalLink className="w-4 h-4" aria-hidden="true" />
      {demoLabel}
    </a>
  );

  const actions = hasAnyAction ? (
    <div className="featured-project-actions">
      {demoIsPrimary && demoButton}
      {hasViewProject &&
        (isProjectLinkLive(links.viewProject) ? (
          <a
            href={links.viewProject}
            target="_blank"
            rel="noopener noreferrer"
            className="featured-project-btn featured-project-btn--primary"
          >
            View Project
            <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        ) : (
          <span className="featured-project-btn featured-project-btn--primary featured-project-btn--placeholder">
            View Project
            <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </span>
        ))}
      {hasGithub &&
        (isProjectLinkLive(links.github) ? (
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="featured-project-btn featured-project-btn--secondary"
          >
            <FiGithub className="w-4 h-4" aria-hidden="true" />
            GitHub
          </a>
        ) : (
          <span className="featured-project-btn featured-project-btn--secondary featured-project-btn--placeholder">
            <FiGithub className="w-4 h-4" aria-hidden="true" />
            GitHub
          </span>
        ))}
      {!demoIsPrimary && demoButton}
    </div>
  ) : null;

  const isOllieProject = isCaseStudyLayout && project.id === 'ollie';
  const ollieLayout = project.ollieLayout || 'two-column-story';

  // Render different layouts for Ollie
  if (isOllieProject) {
    // OPTION 1: PHONES AS HERO
    if (ollieLayout === 'phones-hero') {
      return (
        <article id={project.id} className="featured-project-showcase">
          <header className="featured-project-centered-header text-center mb-12">
            {project.label && <p className="featured-project-label">{project.label}</p>}
            <h3 className="featured-project-title">{project.title}</h3>
            <p className="featured-project-subtitle featured-project-subtitle--case-study max-w-3xl mx-auto">
              {project.description}
            </p>
          </header>

          {/* Asymmetric Layout: Contribution | Phones | App Info */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_auto_1fr] gap-8 lg:gap-12 items-start">
            {/* Left: Contribution & Tech Stack - Card */}
            <div className="space-y-6 lg:pt-8">
              <div className="border border-accent-purple-dark/20 dark:border-accent-purple-light/20 rounded-2xl p-6 bg-white/50 dark:bg-gray-800/30 backdrop-blur-sm">
                <p className="text-sm font-bold tracking-wide mb-4 text-accent-purple-dark dark:text-accent-purple-light uppercase">
                  {project.role.title}
                </p>
                <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
                  {project.role.text}
                </p>
              </div>

              <div className="border border-accent-purple-dark/20 dark:border-accent-purple-light/20 rounded-2xl p-6 bg-white/50 dark:bg-gray-800/30 backdrop-blur-sm">
                <p className="text-sm font-bold tracking-wide mb-4 text-accent-purple-dark dark:text-accent-purple-light uppercase">
                  Tech Stack
                </p>
                <ul className="flex flex-wrap gap-2.5">
                  {stack.map((item) => (
                    <li 
                      key={item} 
                      className="px-4 py-2.5 text-sm font-semibold rounded-lg
                                 bg-gradient-to-br from-accent-purple-dark/10 to-accent-purple-light/10
                                 dark:from-accent-purple-dark/20 dark:to-accent-purple-light/20
                                 border border-accent-purple-dark/25 dark:border-accent-purple-light/25
                                 text-accent-purple-dark dark:text-accent-purple-light
                                 hover:border-accent-purple-dark/40 dark:hover:border-accent-purple-light/40
                                 transition-colors duration-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Center: Phones */}
            <div className="flex justify-center lg:justify-start">
              <div className="phones-hero-wrapper" style={{ maxWidth: '500px' }}>
                {isDualPhone && <DualPhonePreview project={project} />}
              </div>
            </div>

            {/* Right: App Highlights - Card */}
            <div className="lg:pt-8">
              <div className="border border-accent-purple-dark/20 dark:border-accent-purple-light/20 rounded-2xl p-6 bg-white/50 dark:bg-gray-800/30 backdrop-blur-sm">
                <p className="text-sm font-bold tracking-wide mb-5 text-accent-purple-dark dark:text-accent-purple-light uppercase">
                  App Highlights
                </p>
                <div className="space-y-3.5 mb-6">
                  <div className="flex items-start gap-3">
                    <span className="text-accent-purple-dark dark:text-accent-purple-light text-xl mt-0.5 flex-shrink-0">✓</span>
                    <p className="text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
                      Transforms natural language into organized tasks
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-accent-purple-dark dark:text-accent-purple-light text-xl mt-0.5 flex-shrink-0">✓</span>
                    <p className="text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
                      Voice and text input for seamless task creation
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-accent-purple-dark dark:text-accent-purple-light text-xl mt-0.5 flex-shrink-0">✓</span>
                    <p className="text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
                      AI-powered planning that structures ideas into actionable steps
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-accent-purple-dark dark:text-accent-purple-light text-xl mt-0.5 flex-shrink-0">✓</span>
                    <p className="text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
                      Built for speed and ease of daily task management
                    </p>
                  </div>
                </div>
                
                {actions && (
                  <div className="pt-4 border-t border-accent-purple-dark/10 dark:border-accent-purple-light/10">
                    {actions}
                  </div>
                )}
              </div>
            </div>
          </div>
        </article>
      );
    }

    // OPTION 2: STACK BESIDE TITLE
    if (ollieLayout === 'stack-beside-title') {
      return (
        <article id={project.id} className="featured-project-showcase">
          <header className="featured-project-centered-header grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-8 lg:gap-12 mb-12">
            <div>
              {project.label && <p className="featured-project-label">{project.label}</p>}
              <h3 className="featured-project-title">{project.title}</h3>
              <p className="featured-project-subtitle featured-project-subtitle--case-study">
                {project.description}
              </p>
            </div>
            
            {/* Grouped Stack */}
            {project.stackGroups && project.stackGroups.length > 0 && (
              <div className="flex flex-col justify-center">
                <p className="featured-project-built-heading mb-4">Built with</p>
                <div className="space-y-4">
                  {project.stackGroups.map((group) => (
                    <div key={group.label}>
                      <p className="text-xs font-bold tracking-wide mb-2 text-gray-600 dark:text-gray-400">
                        {group.label}
                      </p>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        {group.items.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </header>

          {/* Phones and Content Below */}
          <div className="featured-project-row featured-project-row--accent featured-project-row--ollie grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start lg:items-center">
            <div className="featured-project-media">
              <div className={previewClassName}>
                {isDualPhone && <DualPhonePreview project={project} />}
              </div>
            </div>

            <div className="featured-project-content">
              <div className="featured-project-about-section mb-6">
                <p className="featured-project-about-label">About the app</p>
                <p className="featured-project-about-text">{project.aboutText}</p>
              </div>

              <div className="featured-project-role featured-project-role--primary mb-6">
                <p className="featured-project-role-label">{project.role.title}</p>
                <p className="featured-project-about-text">{project.role.text}</p>
              </div>

              {actions}
            </div>
          </div>
        </article>
      );
    }

    // OPTION 3: TWO-COLUMN STORY (DEFAULT)
    return (
      <article id={project.id} className="featured-project-showcase">
        <header className="featured-project-centered-header text-center mb-12">
          {project.label && <p className="featured-project-label">{project.label}</p>}
          <h3 className="featured-project-title">{project.title}</h3>
          <p className="featured-project-subtitle featured-project-subtitle--case-study max-w-3xl mx-auto">
            {project.description}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[45fr_55fr] gap-8 lg:gap-16 items-start">
          {/* Left: Large Phones */}
          <div className="featured-project-media flex justify-center lg:justify-end">
            <div className={previewClassName} style={{ maxWidth: '550px' }}>
              {isDualPhone && <DualPhonePreview project={project} />}
            </div>
          </div>

          {/* Right: Project Story */}
          <div className="space-y-7">
            <div>
              <p className="featured-project-about-label">About</p>
              <p className="featured-project-about-text">{project.aboutText}</p>
            </div>

            <div>
              <p className="featured-project-role-label">{project.role.title}</p>
              <p className="featured-project-about-text">{project.role.text}</p>
            </div>

            <div>
              <p className="featured-project-built-heading mb-3">Tech Stack</p>
              <ul className="featured-project-built-pills">
                {stack.map((item) => (
                  <li key={item} className="featured-project-built-pill">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {actions}
          </div>
        </div>
      </article>
    );
  }

  // Default rendering for non-Ollie projects
  return (
    <article id={project.id} className="featured-project-showcase">
      {isOllieProject && (
        <header className="featured-project-centered-header grid grid-cols-1 lg:grid-cols-[60fr_40fr] gap-8 lg:gap-12">
          <div>
            {project.label && <p className="featured-project-label">{project.label}</p>}
            <h3 className="featured-project-title">{project.title}</h3>
            <p className="featured-project-subtitle featured-project-subtitle--case-study">
              {project.description}
            </p>
          </div>
          
          {project.featureTechMap && project.featureTechMap.length > 0 && (
            <div className="flex flex-col justify-center gap-3">
              {project.featureTechMap.map((item) => (
                <div key={item.feature} className="flex items-start gap-3">
                  <span className="text-xl flex-shrink-0 mt-0.5" aria-hidden="true">
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      {item.feature}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {item.tech.join(' · ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </header>
      )}
      
      <div className={`featured-project-row${isOllieProject ? ' featured-project-row--accent featured-project-row--ollie' : ''}`}>
        <div
          className={`featured-project-media order-1 ${
            reverse ? 'lg:order-2 featured-project-media--align-end' : 'lg:order-1'
          }`}
        >
          <div className={previewClassName}>
            {isDualPhone ? (
              <DualPhonePreview project={project} />
            ) : isLaptopShowcase ? (
              <LaptopShowcasePreview project={project} />
            ) : (
              <ProjectPreviewFrame
                frame={project.frame}
                preview={project.preview}
                projectTitle={project.title}
              />
            )}
          </div>
        </div>

        {isCaseStudyLayout ? (
          <FeaturedProjectCaseStudyContent
            project={project}
            actions={isLaptopShowcase ? null : actions}
            reverse={reverse}
            hideHeader={isOllieProject}
            hideStack={isOllieProject}
          />
        ) : (
          <div
            className={`featured-project-content order-2 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
          >
            <h3 className="featured-project-title">{project.title}</h3>
            <p className="featured-project-subtitle">{project.description}</p>

            <div className="featured-project-stack-block">
              <p className="featured-project-built-label">Tech</p>
              <ul className="featured-project-stack">
                {stack.map((item) => (
                  <li key={item} className="featured-project-stack-pill">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {actions}
          </div>
        )}
      </div>
    </article>
  );
};

export default FeaturedProjectShowcase;
