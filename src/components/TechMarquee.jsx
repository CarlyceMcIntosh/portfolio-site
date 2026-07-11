import {
  SiReact, SiTypescript, SiNodedotjs, SiExpress,
  SiPostgresql, SiMongodb, SiPython, SiTailwindcss,
  SiSupabase, SiGit, SiQgis,
} from 'react-icons/si';

const techs = [
  { label: true },
  { icon: SiReact,       name: 'React',       color: '#61DAFB' },
  { icon: SiTypescript,  name: 'TypeScript',  color: '#3178C6' },
  { icon: SiNodedotjs,   name: 'Node.js',     color: '#6CC24A' },
  { icon: SiExpress,     name: 'Express',     color: '#818cf8' },
  { icon: SiPostgresql,  name: 'PostgreSQL',  color: '#4169E1' },
  { icon: SiMongodb,     name: 'MongoDB',     color: '#47A248' },
  { icon: SiPython,      name: 'Python',      color: '#60a5fa' },
  { icon: SiTailwindcss, name: 'Tailwind CSS', color: '#06B6D4' },
  { icon: SiSupabase,    name: 'Supabase',    color: '#3ECF8E' },
  { icon: SiGit,         name: 'Git',         color: '#F05032' },
  { icon: SiQgis,        name: 'QGIS',        color: '#589632' },
];

const items = [...techs, ...techs];

const TechMarquee = ({ inHero = false }) => {
  return (
    <div
      className={`relative overflow-hidden ${
        inHero
          ? 'py-5 bg-[#0a0a0b]/80 backdrop-blur-sm'
          : 'py-8 bg-gray-50 dark:bg-site-surface border-y border-gray-100 dark:border-gray-800'
      }`}
    >
      {inHero && (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_100%_at_50%_50%,rgba(255,255,255,0.03),transparent_70%)] pointer-events-none" />
      )}

      <div
        className={`absolute inset-y-0 left-0 w-32 md:w-48 z-10 pointer-events-none bg-gradient-to-r to-transparent ${
          inHero ? 'from-[#0a0a0b]' : 'from-gray-50 dark:from-site-surface'
        }`}
      />
      <div
        className={`absolute inset-y-0 right-0 w-32 md:w-48 z-10 pointer-events-none bg-gradient-to-l to-transparent ${
          inHero ? 'from-[#0a0a0b]' : 'from-gray-50 dark:from-site-surface'
        }`}
      />

      <div
        className={`flex items-center marquee-track relative z-[1] ${
          inHero ? 'gap-10 md:gap-14 opacity-60' : 'gap-12 md:gap-16'
        }`}
      >
        {items.map((item, i) =>
          item.label ? (
            <span
              key={`label-${i}`}
              className={`flex-shrink-0 select-none px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap ${
                inHero
                  ? 'border border-white/10 text-white/25'
                  : 'border border-indigo-400/40 text-indigo-400'
              }`}
            >
              Tech Stack
            </span>
          ) : (
            <div
              key={`${item.name}-${i}`}
              className="flex items-center gap-3 flex-shrink-0 select-none"
            >
              <item.icon
                style={{ color: inHero ? item.color : item.color }}
                className={`flex-shrink-0 ${inHero ? 'w-6 h-6 opacity-50' : 'w-7 h-7'}`}
              />
              <span
                className={`text-sm whitespace-nowrap ${
                  inHero ? 'text-white/30 text-xs' : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {item.name}
              </span>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default TechMarquee;
