import { useState } from 'react';
import { Header } from './components/Header';
import { TaskInput } from './components/TaskInput';
import { TaskItem } from './components/TaskItem';
import { TaskStats } from './components/TaskStats';
import { ThemeProvider } from './context/ThemeContext';
import { type Task } from './types';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // Adicionar nova tarefa
  const handleAddTask = (taskTitle: string) => {
    const newTask: Task = {
      id: Date.now(),
      title: taskTitle,
      isCompleted: false,
    };
    setTasks((state) => [...state, newTask]);
  };

  // Marcar como concluída (Toggle)
  const handleToggleTask = (id: number) => {
    const newTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      return task;
    });
    setTasks(newTasks);
  };

  // Deletar tarefa
  const handleDeleteTask = (id: number) => {
    const newTasks = tasks.filter((task) => task.id !== id);
    setTasks(newTasks);
  };

  const completedCount = tasks.filter((task) => task.isCompleted).length;

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300 font-sans">
        <main className="max-w-2xl mx-auto pt-20 px-4 pb-20">
          
          <Header />
          
          <TaskInput onAddTask={handleAddTask} />
          
          <div className="mt-10">
            <TaskStats 
              total={tasks.length} 
              completed={completedCount} 
            />

            <div className="flex flex-col gap-3">
              {tasks.length === 0 ? (
                <div className="py-16 flex flex-col items-center justify-center border-t border-gray-300 dark:border-gray-700 rounded-lg text-center text-gray-500 dark:text-gray-400">
                  <p className="font-bold text-lg mb-2">Você ainda não tem tarefas cadastradas</p>
                  <p>Crie tarefas e organize seus itens a fazer</p>
                </div>
              ) : (
                tasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={handleToggleTask}
                    onDelete={handleDeleteTask}
                  />
                ))
              )}
            </div>
          </div>

        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;