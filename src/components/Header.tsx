import React from 'react';
import { Moon, Sun, BarChart3, Download } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { Task } from '../types';
import { exportTasks } from '../utils/taskUtils';

interface HeaderProps {
  tasks: Task[];
}

export const Header: React.FC<HeaderProps> = ({ tasks }) => {
  const { isDark, toggleTheme } = useTheme();

  const handleExport = () => {
    exportTasks(tasks);
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-lg border-b border-gray-100 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                TaskFlow Pro
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Advanced Task Management
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={handleExport}
              className="p-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              title="Export tasks"
            >
              <Download className="w-5 h-5" />
            </button>
            
            <button
              onClick={toggleTheme}
              className="p-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};