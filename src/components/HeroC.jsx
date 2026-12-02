import { FiArrowRight } from 'react-icons/fi';

// Option C: Statement-first — what you do leads, name is secondary
const HeroC = ({ scrollToSection }) => {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center px-8 md:px-20 bg-site-bg relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-site-surface via-site-bg to-site-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(129,140,248,0.06),transparent_70%)]" />

      <div className="max-w-4xl relative z-10">
        {/* Statement is the hero */}
        <p className="text-4xl md:text-6xl font-bold text-white leading-tight mb-8 max-w-3xl">
          I build software that{' '}
          <span className="bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">
            solves real problems.
          </span>
        </p>

        {/* Name + title secondary */}
        <div className="flex items-center gap-4 mb-10">
          <div className="w-8 h-px bg-indigo-400" />
          <p className="text-gray-400 text-sm tracking-widest uppercase">
            Carlyce McIntosh &nbsp;—&nbsp; Software Developer
          </p>
        </div>

        <p className="text-gray-500 text-lg mb-10 max-w-xl leading-relaxed">
          Full-stack web apps, geospatial tools, and everything in between.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => scrollToSection('projects')}
            className="cyber-button"
          >
            See My Work
          </button>
          <a
            href="/Carlyce_McIntosh_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-gray-500
                       hover:text-gray-300 transition-colors"
          >
            View Resume <FiArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroC;
