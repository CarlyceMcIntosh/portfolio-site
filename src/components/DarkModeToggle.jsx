import { useState, useEffect } from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';

const DarkModeToggle = () => {
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem('theme') === 'dark'
  );

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <button
      onClick={toggleDarkMode}
      className="relative flex items-center w-[58px] h-8 rounded-full
                 bg-gray-200/80 dark:bg-gray-800/80
                 border border-gray-300/80 dark:border-gray-700
                 transition-colors duration-300"
      aria-label="Toggle dark mode"
    >
      <FiSun className="absolute left-2.5 w-3.5 h-3.5 text-gray-400 dark:text-gray-500 pointer-events-none" />
      <FiMoon className="absolute right-2.5 w-3.5 h-3.5 text-gray-400 dark:text-gray-500 pointer-events-none" />
      <span
        className={`absolute top-0.5 w-7 h-7 rounded-full bg-accent-purple
                    shadow-[0_0_10px_rgba(155,44,255,0.35)]
                    transition-transform duration-300 ease-out
                    ${isDark ? 'translate-x-[29px]' : 'translate-x-0.5'}`}
      />
    </button>
  );
};

export default DarkModeToggle;
