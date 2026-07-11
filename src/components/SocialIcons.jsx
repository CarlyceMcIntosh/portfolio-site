import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { socialLinks } from '../data/social';

const icons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  email: FiMail,
};

const SocialIcons = ({ className = '', variant = 'default' }) => {
  const isHero = variant === 'hero';

  return (
    <div
      className={`flex flex-wrap items-center ${isHero ? 'gap-2.5' : 'gap-4'} ${className}`}
    >
      {socialLinks.map(({ id, href, label }) => {
        const Icon = icons[id];
        const isExternal = id !== 'email';

        return (
          <a
            key={id}
            href={href}
            {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            aria-label={label}
            className={
              isHero
                ? 'hero-social-icon'
                : `text-gray-400 dark:text-gray-500
                   hover:text-sky-600 dark:hover:text-sky-400
                   transition-colors duration-200`
            }
          >
            <Icon className={isHero ? 'w-4 h-4' : 'w-[18px] h-[18px]'} />
          </a>
        );
      })}
    </div>
  );
};

export default SocialIcons;
