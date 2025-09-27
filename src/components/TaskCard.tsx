import React from 'react';
import { Calendar, Tag, Trash2, CreditCard as Edit3, CheckCircle2 } from 'lucide-react';
import { Task } from '../types';
import { getPriorityColor, getStatusColor } from '../utils/taskUtils';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle, onDelete }) => {
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed';

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-md border ${
      isOverdue ? 'border-red-200 dark:border-red-800' : 'border-gray-100 dark:border-gray-700'
    } p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3">
          <button
            onClick={() => onToggle(task.id)}
            className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 cursor-pointer ${
              task.status === 'completed'
                ? 'bg-green-500 border-green-500 text-white'
                : task.status === 'in-progress'
                ? 'bg-blue-500 border-blue-500 text-white'
                : 'border-gray-300 dark:border-gray-600 hover:border-blue-400'
            }`}
            title={`Click to change status (currently: ${task.status})`}
          >
            {task.status === 'completed' && <CheckCircle2 className="w-4 h-4" />}
            {task.status === 'in-progress' && (
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            )}
          </button>
          
          <div className="flex-1">
            <h3 className={`font-semibold text-lg ${
              task.status === 'completed' 
                ? 'line-through text-gray-500 dark:text-gray-400' 
                : 'text-gray-900 dark:text-white'
            }`}>
              {task.title}
            </h3>
            
            {task.description && (
              <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
                {task.description}
              </p>
            )}
          </div>
        </div>

        <button
          onClick={() => onDelete(task.id)}
          className="text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
            {task.priority}
          </span>
          
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
            {task.status}
          </span>

          {task.category && (
            <span className="flex items-center text-xs text-gray-500 dark:text-gray-400">
              <Tag className="w-3 h-3 mr-1" />
              {task.category}
            </span>
          )}
        </div>

        {task.dueDate && (
          <span className={`flex items-center text-xs ${
            isOverdue ? 'text-red-600 dark:text-red-400 font-semibold' : 'text-gray-500 dark:text-gray-400'
          }`}>
            <Calendar className="w-3 h-3 mr-1" />
            {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
      </div>
    </div>
  );
};