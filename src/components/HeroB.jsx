import { FiArrowRight } from 'react-icons/fi';

// Option B: Minimal & confident — white space carries the weight
const HeroB = ({ scrollToSection }) => {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center px-8 md:px-20 bg-site-bg relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-site-surface to-site-bg" />

      <div className="max-w-4xl relative z-10">
        <h1 className="text-7xl md:text-9xl font-black uppercase leading-none mb-6
                       text-white tracking-tight">
          Carlyce<br />McIntosh
        </h1>

        {/* Thin gradient accent line */}
        <div className="w-24 h-px bg-gradient-to-r from-indigo-400 to-blue-400 mb-6" />

        <p className="text-gray-400 text-xl md:text-2xl font-light tracking-wide mb-12">
          Software Developer &nbsp;·&nbsp; Full-Stack &nbsp;·&nbsp; GIS
        </p>

        <div className="flex items-center gap-8">
          <button
            onClick={() => scrollToSection('projects')}
            className="cyber-button"
          >
            View Projects
          </button>
          <a
            href="/Carlyce_McIntosh_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-gray-500
                       hover:text-gray-300 transition-colors"
          >
            Resume <FiArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroB;
