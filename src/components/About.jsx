const About = () => {
  return (
    <section id="about" className="py-20 px-6 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black uppercase mb-8
                       text-cyber-cyan-dark dark:text-cyber-cyan
                       dark:cyber-glow">
          About
        </h2>
        
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
            Graduate student specializing in spatial data mining and geospatial analysis. 
            This portfolio showcases work in GIS storytelling, spatial autocorrelation analysis, 
            and AI-based building detection using satellite imagery. Combining technical expertise 
            in geospatial tools with data science and machine learning to extract meaningful 
            insights from spatial data.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
