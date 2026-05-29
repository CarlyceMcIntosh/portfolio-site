import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t-2 border-gray-200 dark:border-gray-800 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-orbitron text-xl font-bold uppercase text-cyber-cyan-dark dark:text-cyber-cyan mb-2">
              Carlyce McIntosh
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Geospatial Data Analyst
            </p>
          </div>

          <div className="flex gap-6">
            <a
              href="mailto:your.email@example.com"
              className="p-3 border-2 border-gray-300 dark:border-gray-600
                       hover:border-cyber-cyan-dark dark:hover:border-cyber-cyan
                       text-gray-700 dark:text-gray-300
                       hover:text-cyber-cyan-dark dark:hover:text-cyber-cyan
                       transition-colors duration-300"
              aria-label="Email"
            >
              <FiMail className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border-2 border-gray-300 dark:border-gray-600
                       hover:border-cyber-cyan-dark dark:hover:border-cyber-cyan
                       text-gray-700 dark:text-gray-300
                       hover:text-cyber-cyan-dark dark:hover:text-cyber-cyan
                       transition-colors duration-300"
              aria-label="GitHub"
            >
              <FiGithub className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border-2 border-gray-300 dark:border-gray-600
                       hover:border-cyber-cyan-dark dark:hover:border-cyber-cyan
                       text-gray-700 dark:text-gray-300
                       hover:text-cyber-cyan-dark dark:hover:text-cyber-cyan
                       transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <FiLinkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-500">
            &copy; {new Date().getFullYear()} Carlyce McIntosh. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
