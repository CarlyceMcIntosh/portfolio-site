const AboutBio = ({ className = '' }) => {
  return (
    <div className={`about-bio-content ${className}`}>
      <p className="about-bio-body">
        I enjoy building software that&apos;s useful, clear, and easy to work with. Whether
        it&apos;s an AI productivity tool, a client-facing website, or a full-stack application,
        I&apos;m most motivated by projects that solve real problems for real users.
      </p>
      <p className="about-bio-body">
        My experience includes building with React, Node.js, APIs, databases, and AI-powered
        features. I&apos;m currently seeking software engineering opportunities where I can
        continue growing as a developer while creating practical products that make a meaningful
        impact.
      </p>
    </div>
  );
};

export default AboutBio;
