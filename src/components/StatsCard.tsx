import { useApp } from '../context/AppContext';
import { LucideIcon } from 'lucide-react';
import clsx from 'clsx';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'indigo';
  subtitle?: string;
  onClick?: () => void;
}

const colorConfig = {
  blue: {
    light: 'from-blue-500 to-blue-600',
    dark: 'from-blue-600 to-blue-700',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    text: 'text-blue-600 dark:text-blue-400'
  },
  green: {
    light: 'from-green-500 to-green-600',
    dark: 'from-green-600 to-green-700',
    bg: 'bg-green-50 dark:bg-green-900/20',
    text: 'text-green-600 dark:text-green-400'
  },
  yellow: {
    light: 'from-yellow-500 to-yellow-600',
    dark: 'from-yellow-600 to-yellow-700',
    bg: 'bg-yellow-50 dark:bg-yellow-900/20',
    text: 'text-yellow-600 dark:text-yellow-400'
  },
  red: {
    light: 'from-red-500 to-red-600',
    dark: 'from-red-600 to-red-700',
    bg: 'bg-red-50 dark:bg-red-900/20',
    text: 'text-red-600 dark:text-red-400'
  },
  purple: {
    light: 'from-purple-500 to-purple-600',
    dark: 'from-purple-600 to-purple-700',
    bg: 'bg-purple-50 dark:bg-purple-900/20',
    text: 'text-purple-600 dark:text-purple-400'
  },
  indigo: {
    light: 'from-indigo-500 to-indigo-600',
    dark: 'from-indigo-600 to-indigo-700',
    bg: 'bg-indigo-50 dark:bg-indigo-900/20',
    text: 'text-indigo-600 dark:text-indigo-400'
  }
};

export function StatsCard({ title, value, icon: Icon, color, subtitle, onClick }: StatsCardProps) {
  const { theme } = useApp();
  const config = colorConfig[color];

  return (
    <div 
      className={clsx(
        'p-6 rounded-xl transition-all duration-300 hover:scale-105',
        onClick ? 'cursor-pointer' : 'cursor-default',
        theme === 'dark' 
          ? 'bg-gray-800 hover:bg-gray-750 border border-gray-700' 
          : 'bg-white hover:bg-gray-50 shadow-lg border border-gray-100'
      )}
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className={clsx(
            'text-sm font-medium',
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          )}>
            {title}
          </p>
          <p className="text-3xl font-bold mt-2">{value}</p>
          {subtitle && (
            <p className={clsx(
              'text-xs mt-1',
              theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
            )}>
              {subtitle}
            </p>
          )}
        </div>
        <div className={clsx(
          'w-12 h-12 rounded-lg flex items-center justify-center bg-gradient-to-r',
          theme === 'dark' ? config.dark : config.light
        )}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
}