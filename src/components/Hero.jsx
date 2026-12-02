import { FiChevronDown, FiArrowRight } from 'react-icons/fi';

const Hero = () => {
  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-6 bg-site-bg relative overflow-hidden"
    >
      {/* Blue-tinted dark background with indigo + blue radial hints */}
      <div className="absolute inset-0 bg-gradient-to-br from-site-surface via-site-bg to-site-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(129,140,248,0.10),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(96,165,250,0.07),transparent_60%)]" />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        {/* Availability badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8
                        border border-indigo-400/30 bg-indigo-400/10
                        text-indigo-300 text-sm tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
          Open to opportunities
        </div>

        <h1 className="text-5xl md:text-7xl font-black uppercase mb-5
                       bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">
          Carlyce McIntosh
        </h1>

        <p className="text-2xl md:text-3xl font-medium mb-4 text-gray-200">
          Software Developer
        </p>

        <p className="text-base md:text-lg text-gray-400 mb-10 max-w-xl mx-auto leading-relaxed">
          Building full-stack web applications and geospatial tools.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
            className="inline-flex items-center justify-center gap-2 px-6 py-2
                       text-gray-400 hover:text-gray-200 text-sm tracking-wide
                       border border-transparent hover:border-gray-600
                       transition-all duration-300"
          >
            View Resume <FiArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      <button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 animate-bounce text-gray-600 hover:text-gray-400 z-10 transition-colors"
        aria-label="Scroll down"
      >
        <FiChevronDown className="w-6 h-6" />
      </button>
    </section>
  );
};

export default Hero;
