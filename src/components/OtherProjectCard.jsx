import { FiGithub, FiExternalLink, FiArrowUpRight } from 'react-icons/fi';

const categories = {
  'balance':  'Full-Stack · AI Integration',
  'bycrissy': 'Full-Stack · Client Platform',
};

const OtherProjectCard = ({ project, index = 0 }) => {
  const hasGithub = project.github && project.github !== '#';
  const hasDemo = project.demo && project.demo !== '#';
  const isInDev = !hasGithub && !hasDemo;
  const num = String(index + 1).padStart(2, '0');
  const category = categories[project.id] ?? 'Full-Stack';

  return (
    <article className="group border-t border-gray-200 dark:border-gray-800
                        hover:border-indigo-400/50 dark:hover:border-indigo-400/30
                        transition-colors duration-300 pt-8 pb-10">

      {/* Top row: number + category */}
      <div className="flex items-center justify-between mb-5">
        <span className="text-xs font-mono text-gray-400 dark:text-gray-600">
          {num}
        </span>
        <span className="text-xs font-medium text-gray-400 dark:text-gray-600 tracking-wide">
          {category}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 leading-snug
                     group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
        {project.title}
      </h3>

      {/* Description — more substantial */}
      <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8 max-w-3xl">
        {project.description}
      </p>

      {/* Bottom row: stack left, status + links right */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech, i) => (
            <span key={i} className="cyber-tag">{tech}</span>
          ))}
        </div>

        <div className="flex items-center gap-4 flex-shrink-0">
          {isInDev && (
            <span className="inline-flex items-center gap-1.5 text-xs text-indigo-400">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
              In Development
            </span>
          )}
          {hasGithub && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-1 text-sm text-gray-400 hover:text-cyber-cyan-dark
                          dark:hover:text-cyber-cyan transition-colors">
              <FiGithub className="w-4 h-4" />
            </a>
          )}
          {hasDemo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-1 text-sm text-gray-400 hover:text-cyber-cyan-dark
                          dark:hover:text-cyber-cyan transition-colors">
              <FiExternalLink className="w-4 h-4" />
            </a>
          )}
          {!isInDev && (
            <FiArrowUpRight className="w-4 h-4 text-gray-300 dark:text-gray-600
                                       group-hover:text-indigo-400 transition-colors duration-300" />
          )}
        </div>
      </div>
    </article>
  );
};

export default OtherProjectCard;
