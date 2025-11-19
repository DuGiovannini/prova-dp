import { type TaskStatsProps } from '../types';

export function TaskStats({ total, completed }: TaskStatsProps) {
  return (
    <header className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-2">
        <strong className="text-blue-500">Tarefas criadas</strong>
        <span className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 px-2 py-0.5 rounded-full text-xs font-bold">
          {total}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <strong className="text-purple-500">Concluídas</strong>
        <span className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 px-2 py-0.5 rounded-full text-xs font-bold">
          {total === 0 ? '0' : `${completed} de ${total}`}
        </span>
      </div>
    </header>
  );
}