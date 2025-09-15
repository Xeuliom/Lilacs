import React, { useState } from 'react';
import { Check, Clock, AlertTriangle, Flag } from 'lucide-react';
import { Task } from '../types/Task';

interface TaskIconProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export function TaskIcon({ task, onToggle, onEdit, onDelete }: TaskIconProps) {
  const [showMenu, setShowMenu] = useState(false);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'from-red-500 to-red-600';
      case 'medium': return 'from-yellow-500 to-orange-500';
      case 'low': return 'from-green-500 to-green-600';
      default: return 'from-cyan-500 to-blue-500';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <AlertTriangle size={16} />;
      case 'medium': return <Flag size={16} />;
      case 'low': return <Clock size={16} />;
      default: return <Clock size={16} />;
    }
  };

  const isOverdue = task.endDate && new Date() > new Date(task.endDate) && !task.completed;

  return (
    <div className="relative group">
      {/* Task Icon */}
      <div
        className={`w-20 h-20 rounded-full bg-gradient-to-br ${getPriorityColor(task.priority)} 
          shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer
          hover:scale-110 active:scale-95 relative overflow-hidden
          ${task.completed ? 'opacity-60 saturate-50' : ''}
          ${isOverdue ? 'ring-2 ring-red-400 ring-opacity-50' : ''}
        `}
        onClick={() => setShowMenu(!showMenu)}
      >
        {/* Icon Content */}
        <div className="absolute inset-0 flex items-center justify-center text-white">
          {task.completed ? (
            <Check size={24} className="drop-shadow-lg" />
          ) : (
            getPriorityIcon(task.priority)
          )}
        </div>

        {/* Completion Overlay */}
        {task.completed && (
          <div className="absolute inset-0 bg-black/30 rounded-full flex items-center justify-center">
            <Check size={32} className="text-white drop-shadow-lg" />
          </div>
        )}

        {/* Shine Effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Task Title */}
      <div className="mt-2 text-center">
        <p className={`text-xs font-medium text-white truncate max-w-20 ${task.completed ? 'line-through opacity-60' : ''}`}>
          {task.title}
        </p>
        {task.endDate && (
          <p className={`text-xs mt-1 ${isOverdue ? 'text-red-400' : 'text-gray-400'}`}>
            {new Date(task.endDate).toLocaleDateString()}
          </p>
        )}
      </div>

      {/* Context Menu */}
      {showMenu && (
        <>
          <div 
            className="fixed inset-0 z-30" 
            onClick={() => setShowMenu(false)}
          ></div>
          <div className="absolute top-0 left-full ml-2 z-40 bg-gray-800/95 backdrop-blur-sm rounded-lg border border-gray-700/50 shadow-xl min-w-48">
            <div className="p-3">
              <h3 className="text-white font-medium mb-1 truncate">{task.title}</h3>
              {task.description && (
                <p className="text-gray-300 text-xs mb-2 line-clamp-2">{task.description}</p>
              )}
              <div className="flex items-center gap-2 mb-3 text-xs">
                <span className={`px-2 py-1 rounded-full text-white ${
                  task.priority === 'high' ? 'bg-red-500' : 
                  task.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                }`}>
                  {task.priority}
                </span>
                {task.endDate && (
                  <span className={`px-2 py-1 rounded-full ${isOverdue ? 'bg-red-500/20 text-red-400' : 'bg-gray-700 text-gray-300'}`}>
                    {new Date(task.endDate).toLocaleDateString()}
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    onToggle(task.id);
                    setShowMenu(false);
                  }}
                  className="flex-1 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 px-3 py-2 rounded-lg text-xs transition-colors"
                >
                  {task.completed ? 'Undo' : 'Complete'}
                </button>
                <button
                  onClick={() => {
                    onEdit(task);
                    setShowMenu(false);
                  }}
                  className="flex-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 px-3 py-2 rounded-lg text-xs transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    onDelete(task.id);
                    setShowMenu(false);
                  }}
                  className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 px-3 py-2 rounded-lg text-xs transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}