import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import ProjectCard from '../components/ProjectCard';
import Footer from '../components/Footer';
import { gisProjects } from '../data/projects';
import {
  scrollToLocationHash,
  scrollToSectionByIdWhenReady,
} from '../utils/scrollToSection';

const GISPage = () => {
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
    <div className="min-h-screen bg-white dark:bg-site-bg">
      {/* Minimal header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-black/95 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400
                       hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>

          <Link
            to="/"
            className="font-heading text-lg font-bold uppercase tracking-wider
                       text-accent-purple-dark dark:text-accent-purple
                       hover:opacity-80 transition-opacity"
          >
            CM
          </Link>
        </div>
      </header>

      {/* Main content */}
      <main className="pt-28 pb-24 px-6">
        <div className="max-w-6xl mx-auto">

          {/* Page heading */}
          <div className="mb-16">
            <p className="text-xs font-mono text-accent-purple-dark dark:text-accent-purple-light tracking-widest uppercase mb-3">
              Geospatial Work
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              GIS &amp; Spatial Analysis
            </h1>
            <div className="section-divider w-12 mb-5" />
            <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl">
              Geospatial analysis, spatial statistics, and AI-powered mapping — using QGIS, Python,
              and deep learning models to explore real-world datasets.
            </p>
          </div>

          {/* GIS Project cards */}
          <div className="space-y-10">
            {gisProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default GISPage;
