import ImageGallery from './ImageGallery';

const ProjectCard = ({ project }) => {
  return (
    <article
      id={project.id}
      className="cyber-card p-6 md:p-8 border-l-2 border-l-cyber-cyan scroll-mt-28"
    >
      <div className="mb-5">
        <div className="flex items-baseline justify-between gap-4 mb-1 flex-wrap">
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
            {project.title}
          </h3>
          <span className="text-xs text-gray-400 dark:text-gray-500 tracking-wide flex-shrink-0">
            {project.date}
          </span>
        </div>
      </div>

      <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
        {project.description}
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mb-6 text-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-1.5">
            Tools
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            {project.tools.join(', ')}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-1.5">
            Methods
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            {project.methods.join(', ')}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-1.5">
            Key Findings
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            {project.findings}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((tag, index) => (
          <span key={index} className="cyber-tag">
            {tag}
          </span>
        ))}
      </div>

      {project.demo && (
        <div className="mb-6">
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="cyber-button inline-block"
          >
            View Interactive Map
          </a>
        </div>
      )}

      {project.images && project.images.length > 0 && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-4">
            Visualizations
          </p>
          <ImageGallery images={project.images} />
        </div>
      )}
    </article>
  );
};

export default ProjectCard;
