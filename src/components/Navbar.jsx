import { useState, useEffect } from 'react';
import DarkModeToggle from './DarkModeToggle';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 dark:bg-black/95 border-b-2 border-gray-200 dark:border-gray-800'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <button
          onClick={() => scrollToSection('hero')}
          className="font-orbitron text-xl font-bold uppercase tracking-wider
                     text-cyber-cyan-dark dark:text-cyber-cyan
                     hover:opacity-80 transition-opacity"
        >
          Portfolio
        </button>

        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-6">
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-700 dark:text-gray-300 hover:text-cyber-cyan-dark 
                       dark:hover:text-cyber-cyan transition-colors uppercase text-sm tracking-wide"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="text-gray-700 dark:text-gray-300 hover:text-cyber-cyan-dark 
                       dark:hover:text-cyber-cyan transition-colors uppercase text-sm tracking-wide"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection('other')}
              className="text-gray-700 dark:text-gray-300 hover:text-cyber-cyan-dark 
                       dark:hover:text-cyber-cyan transition-colors uppercase text-sm tracking-wide"
            >
              Other Work
            </button>
          </div>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border-2 border-cyber-cyan-dark dark:border-cyber-cyan 
                     text-cyber-cyan-dark dark:text-cyber-cyan
                     font-orbitron uppercase tracking-wider text-xs
                     hover:bg-cyber-cyan-dark hover:dark:bg-cyber-cyan hover:text-white hover:dark:text-black
                     transition-all duration-300"
          >
            Resume
          </a>

          <DarkModeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
