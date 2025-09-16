import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface DarkModeToggleProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const DarkModeToggle: React.FC<DarkModeToggleProps> = ({ 
  className = '', 
  size = 'md' 
}) => {
  const { theme, toggleTheme, isDark } = useTheme();

  const sizeClasses = {
    sm: 'w-12 h-6',
    md: 'w-14 h-7',
    lg: 'w-16 h-8'
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  return (
    <button
      onClick={toggleTheme}
      className={`
        relative inline-flex items-center justify-center
        ${sizeClasses[size]} 
        bg-gray-200 dark:bg-gray-700 
        rounded-full transition-all duration-300 ease-in-out
        hover:bg-gray-300 dark:hover:bg-gray-600
        focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2
        dark:focus:ring-offset-gray-800
        ${className}
      `}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {/* Toggle switch */}
      <div
        className={`
          absolute left-1 top-1/2 transform -translate-y-1/2
          ${size === 'sm' ? 'w-4 h-4' : size === 'md' ? 'w-5 h-5' : 'w-6 h-6'}
          bg-white dark:bg-gray-900 rounded-full shadow-lg
          transition-transform duration-300 ease-in-out
          ${isDark 
            ? size === 'sm' 
              ? 'translate-x-6' 
              : size === 'md' 
                ? 'translate-x-7' 
                : 'translate-x-8'
            : 'translate-x-0'
          }
          flex items-center justify-center
        `}
      >
        {isDark ? (
          <Moon className={`${iconSizes[size]} text-blue-600`} />
        ) : (
          <Sun className={`${iconSizes[size]} text-yellow-500`} />
        )}
      </div>
      
      {/* Background icons for context */}
      <div className="flex items-center justify-between w-full px-2">
        <Sun className={`${iconSizes[size]} text-yellow-400 opacity-50`} />
        <Moon className={`${iconSizes[size]} text-blue-400 opacity-50`} />
      </div>
    </button>
  );
};

export default DarkModeToggle;
