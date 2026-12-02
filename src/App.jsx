import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import DarkModeToggle from './components/DarkModeToggle';
import Navbar from './components/Navbar';
import HeroE from './components/HeroE';
import About from './components/About';
import ProjectsSectionBanner from './components/ProjectsSectionBanner';
import FeaturedProjects from './components/FeaturedProjects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import GISPage from './pages/GISPage';
import {
  scrollToLocationHash,
  scrollToSectionByIdWhenReady,
} from './utils/scrollToSection';

function HomePage() {
  useEffect(() => {
    const hash = window.location.hash;

    if (hash) {
      const id = hash.replace(/^#/, '');
      scrollToSectionByIdWhenReady(id);
    } else {
      window.scrollTo(0, 0);
    }

    const onHashChange = () => {
      scrollToLocationHash(window.location.hash);
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-screen">
        <HeroE />
        <About />
        <FeaturedProjects />
        <Contact />
        <ProjectsSectionBanner />
        <Footer />
      </div>
    </>
  );
}

function App() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== '/') {
      window.scrollTo(0, 0);
      return;
    }
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  return (
    <>
      <div
        className="fixed bottom-5 right-5 z-40 rounded-full p-1
                   bg-white/80 dark:bg-site-surface/85
                   backdrop-blur-sm
                   border border-gray-200/80 dark:border-gray-700/70
                   shadow-sm shadow-black/5 dark:shadow-black/25"
      >
        <DarkModeToggle />
      </div>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/gis" element={<GISPage />} />
      </Routes>
    </>
  );
}

export default App;
