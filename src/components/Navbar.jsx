import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiArrowRight } from 'react-icons/fi';
const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'My Work' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navRef = useRef(null);
  const scrollLockY = useRef(0);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleEscape = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };

    scrollLockY.current = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollLockY.current}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.overflow = 'hidden';

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.overflow = '';
      window.scrollTo(0, scrollLockY.current);
    };
  }, [isMenuOpen]);

  const scrollToSection = (id) => {
    setIsMenuOpen(false);

    const scroll = () => {
      const element = document.getElementById(id);
      if (!element) return;

      const navbarHeight = navRef.current?.offsetHeight ?? 72;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    };

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(scroll, 100);
    } else {
      scroll();
    }
  };

  const desktopLinkClass = `text-base font-semibold text-accent-purple-dark/80 dark:text-accent-purple-light/80
                            hover:text-accent-purple-dark dark:hover:text-accent-purple-light
                            transition-colors duration-200`;

  const navItemClass = `nav-palette-item group flex w-full items-center justify-between gap-4
                        rounded-lg border border-transparent px-4 py-3.5 text-left
                        text-base font-semibold text-accent-purple-dark/80 dark:text-accent-purple-light/80
                        transition-all duration-200
                        hover:border-accent-purple-dark/25 dark:hover:border-accent-purple-light/30
                        hover:bg-accent-purple-dark/[0.06] dark:hover:bg-accent-purple-light/10
                        hover:text-accent-purple-dark dark:hover:text-accent-purple-light
                        focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple-dark/50`;

  return (
    <nav
      ref={navRef}
      className={`site-navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300
                  border-b border-accent-purple/20 dark:border-accent-purple/25 ${
        isScrolled || isMenuOpen
          ? 'bg-white/95 dark:bg-black/95 backdrop-blur-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center gap-6">
        <Link
          to="/"
          className="font-heading text-lg font-bold uppercase tracking-wider shrink-0
                     text-accent-purple-dark dark:text-accent-purple
                     hover:opacity-80 transition-opacity"
        >
          CM
        </Link>

        <div className="flex items-center gap-5 lg:gap-8 shrink-0">
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={desktopLinkClass}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsMenuOpen((open) => !open)}
            className="md:hidden p-2 -mr-2 text-accent-purple-dark/80 dark:text-accent-purple-light/80
                       hover:text-accent-purple-dark dark:hover:text-accent-purple-light
                       transition-colors duration-200"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <FiX className="w-5 h-5" />
            ) : (
              <FiMenu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <button
            type="button"
            className="nav-palette-backdrop absolute inset-0 bg-black/25 dark:bg-black/60"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close menu"
          />

          <div className="nav-palette-panel relative w-full max-w-sm rounded-xl
                          border border-accent-purple-dark/20 dark:border-accent-purple-light/30
                          bg-white/85 dark:bg-site-surface/90
                          backdrop-blur-md shadow-2xl shadow-black/10 dark:shadow-black/40">
            <div className="flex items-center justify-between px-5 pt-5 pb-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500">
                Navigate
              </p>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="p-1.5 -mr-1 rounded-md text-gray-400 dark:text-gray-500
                           hover:text-gray-700 dark:hover:text-gray-200
                           hover:bg-gray-100 dark:hover:bg-white/[0.06]
                           transition-colors duration-200"
                aria-label="Close menu"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex flex-col gap-1 px-3 pb-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={navItemClass}
                >
                  <span>{item.label}</span>
                  <FiArrowRight
                    className="nav-palette-arrow w-4 h-4 shrink-0"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
