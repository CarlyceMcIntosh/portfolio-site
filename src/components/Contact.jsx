import { FiGithub, FiLinkedin, FiMail, FiArrowRight } from 'react-icons/fi';
import { socialLinks } from '../data/social';

const icons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  email: FiMail,
};

const Contact = () => {
  const emailLink = socialLinks.find((link) => link.id === 'email');

  return (
    <section id="contact" className="py-24 px-6 bg-white dark:bg-site-bg">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-3 text-gray-900 dark:text-white">
          Let&apos;s Work Together
        </h2>
        <div className="section-divider w-10 mb-6 mx-auto" />

        <p className="text-gray-600 dark:text-gray-400 text-lg mb-10 leading-relaxed">
        I’m open to full-time software developer roles, new grad opportunities, and thoughtful freelance projects. If you have something in mind, I’d love to hear from you.
        </p>

        <a
          href={emailLink.href}
          className="cyber-button inline-flex items-center gap-2 mb-12"
        >
          Send a Message <FiArrowRight className="w-4 h-4" />
        </a>

        <div className="flex items-center justify-center gap-6">
          {socialLinks.map(({ id, href, label }, index) => {
            const Icon = icons[id];
            const isExternal = id !== 'email';

            return (
              <div key={id} className="flex items-center gap-6">
                {index > 0 && (
                  <span className="text-gray-300 dark:text-gray-700" aria-hidden="true">|</span>
                )}
                <a
                  href={href}
                  {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400
                             hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                >
                  <Icon className="w-4 h-4" /> {label}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Contact;
