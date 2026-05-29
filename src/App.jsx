import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ProjectCard from './components/ProjectCard';
import OtherProjectCard from './components/OtherProjectCard';
import Footer from './components/Footer';
import { spatialProjects, otherProjects } from './data/projects';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <Hero />
      
      <About />

      <section id="projects" className="py-20 px-6 bg-white dark:bg-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black uppercase mb-4
                         text-cyber-cyan-dark dark:text-cyber-cyan
                         dark:cyber-glow">
            Spatial Data Mining Projects
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-12 text-lg">
            Advanced geospatial analysis and spatial AI applications
          </p>

          <div className="space-y-12">
            {spatialProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section id="other" className="py-20 px-6 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black uppercase mb-4
                         text-cyber-cyan-dark dark:text-cyber-cyan
                         dark:cyber-glow">
            Other Projects
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-12 text-lg">
            Additional software development work
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {otherProjects.map((project) => (
              <OtherProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
