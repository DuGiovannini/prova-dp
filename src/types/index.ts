export interface Task {
  id: number;
  title: string;
  isCompleted: boolean;
}

export interface TaskInputProps {
  onAddTask: (taskTitle: string) => void;
}

export interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export interface TaskStatsProps {
  total: number;
  completed: number;
}