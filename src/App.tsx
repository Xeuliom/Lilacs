import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Task } from './types/Task';
import { useLocalStorage } from './hooks/useLocalStorage';
import { TaskIcon } from './components/TaskIcon';
import { AddTaskButton } from './components/AddTaskButton';
import { TaskModal } from './components/TaskModal';
import { TaskStats } from './components/TaskStats';

function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('psvita-todo-tasks', []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();

  const addTask = (taskData: Partial<Task>) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: taskData.title!,
      description: taskData.description,
      priority: taskData.priority || 'medium',
      endDate: taskData.endDate,
      completed: false,
      createdAt: new Date(),
    };
    setTasks([newTask, ...tasks]);
  };

  const updateTask = (taskData: Partial<Task>) => {
    if (!editingTask) return;
    
    setTasks(tasks.map(task =>
      task.id === editingTask.id 
        ? { 
            ...task, 
            title: taskData.title || task.title,
            description: taskData.description,
            priority: taskData.priority || task.priority,
            endDate: taskData.endDate
          }
        : task
    ));
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleModalSave = (taskData: Partial<Task>) => {
    if (editingTask) {
      updateTask(taskData);
    } else {
      addTask(taskData);
    }
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTask(undefined);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.05),transparent_70%)]"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-cyan-500/5 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-500/5 to-transparent rounded-full blur-3xl"></div>

      {/* Stats in Corner */}
      <TaskStats tasks={tasks} />

      <div className="relative z-10 container mx-auto px-6 py-8 max-w-6xl">
        {/* Minimalistic Header */}
        <div className="text-center mb-12">
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto mb-6 rounded-full"></div>
          <h1 className="text-2xl font-light text-white/90 tracking-wide">
            Tasks
          </h1>
        </div>

        {/* Tasks Grid */}
        {tasks.length === 0 ? (
          <div className="text-center py-20">
            <div className="mb-8">
              <div className="w-24 h-24 rounded-full bg-gray-800/30 border-2 border-dashed border-gray-600/50 mx-auto flex items-center justify-center">
                <Plus size={32} className="text-gray-600" />
              </div>
            </div>
            <h3 className="text-xl font-light text-gray-400 mb-2">No tasks</h3>
            <p className="text-gray-500 text-sm">Tap the + button to create your first task</p>
          </div>
        ) : (
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-6 justify-items-center">
            {tasks.map(task => (
              <TaskIcon
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onEdit={openEditModal}
                onDelete={deleteTask}
              />
            ))}
          </div>
        )}

        {/* Add Task Button */}
        <div className="fixed bottom-8 right-8">
          <AddTaskButton onClick={() => setIsModalOpen(true)} />
        </div>

        {/* Task Modal */}
        <TaskModal
          isOpen={isModalOpen}
          onClose={closeModal}
          onSave={handleModalSave}
          task={editingTask}
        />
      </div>
    </div>
  );
}

export default App;