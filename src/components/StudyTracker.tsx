import { useState, FormEvent } from 'react';
import { Check, Plus, Trash2, ListTodo } from 'lucide-react';
import { Task } from '../types';
import { cn } from '../lib/utils';

interface StudyTrackerProps {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
}

export default function StudyTracker({ tasks, setTasks }: StudyTrackerProps) {
  const [newTask, setNewTask] = useState('');

  const addTask = (e: FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    
    setTasks([
      ...tasks,
      { id: crypto.randomUUID(), title: newTask.trim(), completed: false }
    ]);
    setNewTask('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progress = tasks.length === 0 ? 0 : (completedCount / tasks.length) * 100;

  return (
    <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/40 dark:border-slate-700 p-6 rounded-3xl shadow-xl flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <ListTodo className="w-5 h-5 text-emerald-500" />
          <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Study Tracker</h2>
        </div>
        <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {completedCount} / {tasks.length} Done
        </div>
      </div>

      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mb-6 overflow-hidden">
        <div 
          className="bg-emerald-500 h-2 rounded-full transition-all duration-500" 
          style={{ width: `${progress}%` }}
        />
      </div>

      <form onSubmit={addTask} className="flex gap-2 mb-6">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new study task..."
          className="flex-1 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 dark:text-white placeholder:text-slate-400"
        />
        <button 
          type="submit"
          disabled={!newTask.trim()}
          className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white rounded-xl p-2 transition-colors"
        >
          <Plus className="w-5 h-5" />
        </button>
      </form>

      <div className="flex-1 overflow-y-auto min-h-[200px] max-h-[300px] space-y-2 pr-2 custom-scrollbar">
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 dark:text-slate-500 space-y-2">
            <ListTodo className="w-8 h-8 opacity-20" />
            <p className="text-sm">No tasks yet. Add one to get started!</p>
          </div>
        ) : (
          tasks.map(task => (
            <div 
              key={task.id} 
              className={cn(
                "group flex items-center justify-between p-3 rounded-xl border transition-all",
                task.completed 
                  ? "bg-slate-50/50 dark:bg-slate-800/50 border-transparent" 
                  : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-500"
              )}
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <button
                  onClick={() => toggleTask(task.id)}
                  className={cn(
                    "flex-shrink-0 w-5 h-5 rounded-md flex items-center justify-center transition-colors",
                    task.completed 
                      ? "bg-emerald-500 text-white" 
                      : "border-2 border-slate-300 dark:border-slate-600 text-transparent hover:border-emerald-500"
                  )}
                >
                  <Check className="w-3.5 h-3.5" />
                </button>
                <span className={cn(
                  "text-sm truncate transition-all",
                  task.completed 
                    ? "text-slate-400 dark:text-slate-500 line-through" 
                    : "text-slate-700 dark:text-slate-200"
                )}>
                  {task.title}
                </span>
              </div>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-slate-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100"
                aria-label="Delete task"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
