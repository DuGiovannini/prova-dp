import { useState, type FormEvent, type ChangeEvent } from 'react';
import { type TaskInputProps } from '../types';

export function TaskInput({ onAddTask }: TaskInputProps) {
  const [newTaskText, setNewTaskText] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!newTaskText.trim()) return;
    
    onAddTask(newTaskText);
    setNewTaskText('');
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setNewTaskText(event.target.value);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        placeholder="Adicione uma nova tarefa..."
        value={newTaskText}
        onChange={handleChange}
        className="flex-1 p-4 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
      />
      <button
        type="submit"
        className="bg-purple-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-purple-700 transition-colors disabled:opacity-50"
        disabled={newTaskText.length === 0}
      >
        Criar
      </button>
    </form>
  );
}