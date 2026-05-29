import ImageGallery from './ImageGallery';

const ProjectCard = ({ project }) => {
  return (
    <article className="cyber-card p-6 md:p-8 border-l-4 border-l-cyber-cyan-dark dark:border-l-cyber-cyan">
      <div className="mb-6">
        <h3 className="text-2xl md:text-3xl font-black uppercase mb-2
                       text-cyber-cyan-dark dark:text-cyber-cyan">
          {project.title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wide">
          {project.date}
        </p>
      </div>

      <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
        {project.description}
      </p>

      <div className="space-y-4 mb-6">
        <div>
          <h4 className="text-sm font-orbitron uppercase tracking-wide text-cyber-cyan-dark dark:text-cyber-cyan mb-2">
            Tools
          </h4>
          <p className="text-gray-600 dark:text-gray-400">
            {project.tools.join(', ')}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-orbitron uppercase tracking-wide text-cyber-cyan-dark dark:text-cyber-cyan mb-2">
            Methods
          </h4>
          <p className="text-gray-600 dark:text-gray-400">
            {project.methods.join(', ')}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-orbitron uppercase tracking-wide text-cyber-cyan-dark dark:text-cyber-cyan mb-2">
            Key Findings
          </h4>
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
          <h4 className="text-sm font-orbitron uppercase tracking-wide text-gray-700 dark:text-gray-300 mb-4">
            Visualizations
          </h4>
          <ImageGallery images={project.images} />
        </div>
      )}
    </article>
  );
};

export default ProjectCard;
