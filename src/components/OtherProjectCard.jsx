const OtherProjectCard = ({ project }) => {
  return (
    <article className="cyber-card p-6 h-full flex flex-col">
      <div className="mb-4 aspect-video bg-gray-200 dark:bg-gray-900 
                     border-2 border-gray-300 dark:border-gray-600 
                     flex items-center justify-center">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-gray-500 dark:text-gray-500 font-orbitron uppercase tracking-widest text-lg font-bold">
            Coming Soon
          </span>
        )}
      </div>

      <h3 className="text-xl font-bold uppercase mb-2
                     text-cyber-cyan-dark dark:text-cyber-cyan font-orbitron">
        {project.title}
      </h3>

      <p className="text-gray-700 dark:text-gray-300 mb-4 flex-grow">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.stack.map((tech, index) => (
          <span key={index} className="cyber-tag text-xs">
            {tech}
          </span>
        ))}
      </div>

      {(project.github || project.demo) && (
        <div className="flex gap-3">
          {project.github && project.github !== '#' && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-cyber-cyan-dark dark:text-cyber-cyan 
                       hover:underline uppercase tracking-wide"
            >
              GitHub
            </a>
          )}
          {project.demo && project.demo !== '#' && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-cyber-cyan-dark dark:text-cyber-cyan 
                       hover:underline uppercase tracking-wide"
            >
              Demo
            </a>
          )}
        </div>
      )}
    </article>
  );
};

export default OtherProjectCard;
