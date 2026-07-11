import { getSkillColor, getSkillIcon } from '../../data/skillIcons';

const SkillPill = ({ name, variant = 'default', showIcon = true }) => {
  const Icon = getSkillIcon(name);
  const color = getSkillColor(name);

  const base =
    variant === 'catalog'
      ? 'about-skill-pill about-skill-pill--catalog'
      : variant === 'split'
        ? 'about-skill-pill about-skill-pill--split'
        : variant === 'compact'
          ? 'about-skill-pill about-skill-pill--compact'
          : 'about-skill-pill';

  return (
    <li className={base}>
      {showIcon && (
        <Icon
          className="about-skill-pill-icon shrink-0"
          style={{ color }}
          aria-hidden="true"
        />
      )}
      <span>{name}</span>
    </li>
  );
};

export default SkillPill;
