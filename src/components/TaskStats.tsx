import React from 'react';
import { Task } from '../types/Task';

interface TaskStatsProps {
  tasks: Task[];
}

export function TaskStats({ tasks }: TaskStatsProps) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="fixed top-4 right-4 z-20 bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 border border-gray-700/30">
      <div className="flex items-center gap-3 text-xs">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
          <span className="text-gray-300">{completedTasks}/{totalTasks}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className={`w-2 h-2 rounded-full ${completionRate >= 75 ? 'bg-green-400' : completionRate >= 50 ? 'bg-yellow-400' : 'bg-red-400'}`}></div>
          <span className="text-gray-300">{completionRate}%</span>
        </div>
      </div>
    </div>
  );
}