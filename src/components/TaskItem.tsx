import { type TaskItemProps } from '../types';

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg mb-3 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-center gap-3">
        <div 
          onClick={() => onToggle(task.id)}
          className={`w-6 h-6 rounded-full border-2 cursor-pointer flex items-center justify-center transition-colors ${
            task.isCompleted 
              ? 'bg-purple-600 border-purple-600' 
              : 'border-blue-500 hover:bg-blue-500/20'
          }`} 
        >
          {task.isCompleted && <span className="text-white text-xs">✓   </span>}
        </div>
        
        <span
          className={`${
            task.isCompleted
              ? 'line-through text-gray-400 dark:text-gray-500'
              : 'text-gray-700 dark:text-gray-200'
          }`}
        >
          {task.title}
        </span>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
        title="Deletar tarefa"
      >
        🗑️
      </button>
    </div>
  );
}