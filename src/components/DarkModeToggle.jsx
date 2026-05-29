import { useState, useEffect } from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';

const DarkModeToggle = () => {
  const [isDark, setIsDark] = useState(true); // Default to dark mode

  useEffect(() => {
    // Check localStorage on mount
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    } else {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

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
      className="p-2 rounded-sm border-2 border-gray-300 dark:border-gray-600 
                 hover:border-cyber-cyan-dark dark:hover:border-cyber-cyan
                 transition-colors duration-300"
      aria-label="Toggle dark mode"
    >
      {isDark ? (
        <FiSun className="w-5 h-5 text-cyber-cyan" />
      ) : (
        <FiMoon className="w-5 h-5 text-cyber-cyan-dark" />
      )}
    </button>
  );
};

export default DarkModeToggle;
