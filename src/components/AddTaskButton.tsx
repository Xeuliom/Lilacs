import React from 'react';
import { Plus } from 'lucide-react';

interface AddTaskButtonProps {
  onClick: () => void;
}

export function AddTaskButton({ onClick }: AddTaskButtonProps) {
  return (
    <div
      onClick={onClick}
      className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 
        shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer
        hover:scale-110 active:scale-95 relative overflow-hidden group
        border-2 border-dashed border-white/30"
    >
      {/* Icon Content */}
      <div className="absolute inset-0 flex items-center justify-center text-white">
        <Plus size={32} className="drop-shadow-lg" />
      </div>

      {/* Shine Effect */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
}