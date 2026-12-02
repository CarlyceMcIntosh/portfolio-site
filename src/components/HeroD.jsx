import { FiArrowRight } from 'react-icons/fi';

const stack = [
  { label: 'React', color: 'text-blue-400' },
  { label: 'TypeScript', color: 'text-indigo-400' },
  { label: 'Node.js', color: 'text-blue-300' },
  { label: 'Express', color: 'text-indigo-300' },
  { label: 'PostgreSQL', color: 'text-blue-400' },
  { label: 'MongoDB', color: 'text-indigo-400' },
  { label: 'Python', color: 'text-blue-300' },
  { label: 'Tailwind CSS', color: 'text-indigo-300' },
];

// Option D: Split layout — content left, decorated tech panel right
const HeroD = ({ scrollToSection }) => {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center px-8 md:px-16 bg-site-bg relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-site-surface via-site-bg to-site-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(129,140,248,0.08),transparent_50%)]" />

      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left: content */}
        <div>
          <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-5">
            Software Developer
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6
                         bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">
            Carlyce<br />McIntosh
          </h1>

          <p className="text-gray-400 text-lg mb-10 max-w-sm leading-relaxed">
            Building full-stack applications and geospatial tools.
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
              Resume <FiArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right: tech stack panel */}
        <div className="hidden md:block">
          <div className="border border-indigo-500/20 bg-indigo-500/5 p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-6">
              Technologies
            </p>
            <ul className="space-y-3">
              {stack.map(({ label, color }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className={`text-xs ${color}`}>▸</span>
                  <span className="text-gray-300 text-sm">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroD;
