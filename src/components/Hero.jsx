import { FiChevronDown } from 'react-icons/fi';
import { useEffect, useRef } from 'react';

const Hero = () => {
  const canvasRef = useRef(null);
  
  const scrollToProjects = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = '0123456789°NESW+-×÷[]{}|_<>,.·∙∆∇∑∫≈≠≤≥∞√πθλφψΩαβγδεζηθικλμνξοπρστυφχψω';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function draw() {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = 'rgba(0, 255, 255, 0.8)';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(text, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    const interval = setInterval(draw, 50);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-6 bg-black relative overflow-hidden"
    >
      {/* Matrix Code Rain Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 opacity-40"
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-black uppercase mb-6
                       text-cyber-cyan-dark dark:text-cyber-cyan
                       dark:cyber-glow">
          Carlyce McIntosh
        </h1>
        
        <p className="text-xl md:text-2xl font-orbitron uppercase tracking-widest mb-4
                      text-gray-700 dark:text-gray-300">
          Geospatial Data Analyst
        </p>
        
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          Spatial Data Mining Portfolio
        </p>

        <button
          onClick={scrollToProjects}
          className="cyber-button"
        >
          View Projects
        </button>
      </div>

      <button
        onClick={scrollToProjects}
        className="absolute bottom-8 animate-bounce text-cyber-cyan-dark dark:text-cyber-cyan z-10"
        aria-label="Scroll down"
      >
        <FiChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
};

export default Hero;
