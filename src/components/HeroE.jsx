import { useState } from 'react';
import { FiArrowRight, FiFileText } from 'react-icons/fi';
import HeroProjectCards from './HeroProjectCards';
import ResumeModal from './ResumeModal';
import SocialIcons from './SocialIcons';
import TypingName from './TypingName';

const HeroE = () => {
  const [nameTyped, setNameTyped] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  };

  const withReveal = (delay, className) => ({
    className: `${className} ${nameTyped ? 'fade-up' : 'opacity-0'}`,
    style: nameTyped ? { animationDelay: delay } : undefined,
  });

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col bg-warm-bg dark:bg-site-bg relative overflow-hidden"
    >
      <div className="absolute inset-0 dark:hidden bg-gradient-to-b from-warm-surface/80 via-warm-bg to-warm-bg" />
      <div className="absolute inset-0 hidden dark:block bg-gradient-to-b from-site-surface/50 via-site-bg to-site-bg" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_50%_at_70%_-10%,rgba(155,44,255,0.07),transparent)]" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_55%_45%_at_15%_50%,rgba(155,44,255,0.05),transparent)]" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_40%_at_20%_80%,rgba(155,44,255,0.04),transparent)]" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none dark:hidden bg-[radial-gradient(ellipse_50%_40%_at_85%_60%,rgba(56,189,248,0.03),transparent)]" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none hidden dark:block bg-[radial-gradient(ellipse_50%_40%_at_85%_60%,rgba(56,189,248,0.04),transparent)]" aria-hidden="true" />

      <div className="hero-bg-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.35] dark:opacity-[0.22]"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="hero-line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(129,140,248,0)" />
            <stop offset="50%" stopColor="rgba(155,44,255,0.3)" />
            <stop offset="100%" stopColor="rgba(184,85,255,0.35)" />
          </linearGradient>
        </defs>
        <g stroke="url(#hero-line-grad)" strokeWidth="0.75" fill="none">
          <path d="M 75% 15% Q 85% 35%, 70% 55% T 80% 85%" />
          <path d="M 60% 20% L 78% 38% L 65% 62% L 82% 78%" />
          <path d="M 88% 25% L 92% 50% L 85% 72%" />
        </g>
        <g fill="rgba(155,44,255,0.35)">
          <circle cx="75%" cy="15%" r="2.5" />
          <circle cx="70%" cy="55%" r="2" />
          <circle cx="80%" cy="85%" r="2.5" />
          <circle cx="78%" cy="38%" r="1.5" />
          <circle cx="65%" cy="62%" r="1.5" />
          <circle cx="92%" cy="50%" r="2" />
        </g>
      </svg>

      <div className="flex-1 flex items-center pt-24 pb-12 lg:pb-20">
        <div className="max-w-6xl mx-auto w-full px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-10 xl:gap-16 items-center">
            <div className="max-w-xl md:max-w-2xl">

              <p
                className="fade-up hero-eyebrow text-sm md:text-base font-semibold tracking-[0.2em] uppercase mb-5"
                style={{ animationDelay: '0.1s' }}
              >
                Hi, I&apos;m
              </p>

              <TypingName
                className="hero-name-gradient text-[2.75rem] min-[400px]:text-5xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl font-bold leading-[0.95] tracking-tight mb-6 break-words min-h-[2.85em] sm:min-h-[1.9em]"
                onComplete={() => setNameTyped(true)}
              />

              <div {...withReveal('0.05s', 'hero-divider mb-5')} />

              <p {...withReveal('0.15s', 'text-base md:text-lg font-semibold tracking-wide text-gray-700 dark:text-gray-300 mb-6')}>
                Software Engineer · Full-Stack Developer
              </p>

              <p {...withReveal('0.25s', 'text-base md:text-lg leading-[1.65] text-gray-700 dark:text-gray-300 font-normal italic mb-12 max-w-lg sm:max-w-xl')}>
                From AI productivity tools to client-facing websites,
                <br />
                I enjoy creating software that&apos;s both useful and polished.
              </p>

              <div {...withReveal('0.32s', 'flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 [&_a]:min-h-11 [&_button]:min-h-11')}>
                <button
                  onClick={() => scrollToSection('projects')}
                  className="hero-cta-primary"
                >
                  View My Work <FiArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="btn-secondary"
                >
                  View Resume <FiFileText className="w-4 h-4" />
                </button>
              </div>

              {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}

              <div {...withReveal('0.4s', 'mt-6')}>
                <SocialIcons variant="hero" />
              </div>

            </div>

            <HeroProjectCards ready={nameTyped} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroE;
