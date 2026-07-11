import { skillGroups } from '../data/aboutSkillsContent';
import AboutBio from './aboutSkills/AboutBio';
import AboutPhoto from './aboutSkills/AboutPhoto';
import SkillPill from './aboutSkills/SkillPill';

const About = () => (
  <section id="about" className="about-layout-shell about-layout-shell--primary about-layout-shell--compact">
    <div className="max-w-7xl mx-auto relative z-10">
      <header className="mb-10 md:mb-12">
        <span className="portfolio-section-number">01.</span>
        <h2 className="about-subsection-title">About &amp; Skills</h2>
        <div className="section-divider w-10 mt-2.5" />
      </header>

      <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-5">
          <div className="about-split-left-panel">
            <div className="about-split-profile">
              <AboutPhoto variant="featured" className="about-split-photo" />
              <div className="about-identity-stack">
                <p className="about-role-badge">
                  Recent CS Graduate · Full-Stack Developer
                </p>
                <div className="about-education-card">
                  <p className="about-education-school">Muhlenberg College</p>
                  <p className="about-education-degree">B.S. in Computer Science</p>
                  <p className="about-education-minor">Minor in Analytics</p>
                  <p className="about-education-year">Class of 2026</p>
                </div>
              </div>
            </div>

            <div className="about-split-about-section">
              <h3 className="portfolio-card-eyebrow about-split-about-eyebrow">My Approach</h3>
              <AboutBio />
            </div>
          </div>
        </div>

        <div id="skills" className="lg:col-span-7">
          <div className="about-split-skills-grid">
            {skillGroups.map(({ label, skills, accent, compact }) => (
              <div
                key={label}
                className={`about-split-skill-panel about-split-skill-panel--compact group ${
                  accent === 'cyan' ? 'about-split-skill-panel--cyan' : ''
                } ${
                  compact ? 'about-split-skill-panel--mini' : ''
                }`}
              >
                <h3
                  className={`about-split-skill-label ${
                    accent === 'cyan' ? 'about-split-skill-label--cyan' : ''
                  }`}
                >
                  {label}
                </h3>
                <ul className="flex flex-wrap gap-2.5">
                  {skills.map((skill) => (
                    <SkillPill key={skill} name={skill} variant="split" />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
