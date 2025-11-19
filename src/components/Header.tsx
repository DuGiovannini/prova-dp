import { useTheme } from '../context/ThemeContext';

export function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex justify-between items-center mb-8">
      <div className="flex items-center gap-2">
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
          To-Do List
        </h1>
      </div>
      
      <button
        onClick={toggleTheme}
        className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 hover:opacity-80 transition-all"
      >
        {theme === 'light' ? '🌙 Escuro' : '☀️ Claro'}
      </button>
    </header>
  );
}