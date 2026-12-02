import { FiArrowRight } from 'react-icons/fi';

// Option A: Left-aligned, conversational — asymmetric, personal tone
const HeroA = ({ scrollToSection }) => {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center px-8 md:px-20 bg-site-bg relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-site-surface via-site-bg to-site-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(129,140,248,0.10),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(96,165,250,0.07),transparent_60%)]" />

      <div className="max-w-3xl relative z-10">
        <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-6">
          Hi, I&apos;m
        </p>

        <h1 className="text-6xl md:text-8xl font-black mb-4 leading-none
                       bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">
          Carlyce<br />McIntosh
        </h1>

        <p className="text-xl md:text-2xl font-medium text-gray-300 mb-4">
          Software Developer
        </p>

        <p className="text-gray-500 text-lg mb-10 max-w-lg leading-relaxed">
          I build full-stack web apps and geospatial tools —
          the kind of software that actually gets used.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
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
            View Resume <FiArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroA;
