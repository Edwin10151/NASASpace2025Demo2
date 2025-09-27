import React from 'react';
import { Header } from './components/Header';
import { Stats } from './components/Stats';
import { TaskList } from './components/TaskList';
import { useTasks } from './hooks/useTasks';
import { getTaskStats } from './utils/taskUtils';

function App() {
  const { tasks, addTask, deleteTask, toggleTaskStatus } = useTasks();
  const stats = getTaskStats(tasks);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <Header tasks={tasks} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 text-balance">
            Welcome to TaskFlow Pro
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 text-balance">
            Advanced task management for productivity champions
          </p>
        </div>

        <Stats stats={stats} />
        <TaskList
          tasks={tasks}
          onToggle={toggleTaskStatus}
          onDelete={deleteTask}
          onAdd={addTask}
        />
      </main>
    </div>
  );
}

export default App;