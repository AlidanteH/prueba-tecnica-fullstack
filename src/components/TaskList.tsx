import { useAppSelector } from "../redux/hooks";
import { TaskItem } from "./TaskItem";
import type { Task } from "../types/task";
import { ClipboardList } from "lucide-react";

interface TaskListProps {
  onEditTask: (task: Task) => void;
}

export function TaskList({ onEditTask }: TaskListProps) {
  const { tasks, loading, error } = useAppSelector((state) => state.tasks);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-zinc-400">
        <svg
          className="animate-spin h-10 w-10 mb-4 text-emerald-500"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
        <p>Cargando tareas...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-red-500/10 border border-red-500/30 rounded-xl text-center">
        <svg
          className="w-12 h-12 mx-auto mb-3 text-red-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
        <p className="text-red-400 font-medium">Error al cargar tareas</p>
        <p className="text-red-400/70 text-sm mt-1">{error}</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-zinc-500">
        <ClipboardList className="w-20 h-20 mb-4 text-zinc-600" />
        <p className="text-lg font-medium">No hay tareas</p>
      </div>
    );
  }

  const pendingTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 text-sm">
        <span className="px-3 py-1 bg-zinc-800 rounded-full text-zinc-400">
          {pendingTasks.length} pendiente{pendingTasks.length !== 1 ? "s" : ""}
        </span>
        <span className="px-3 py-1 bg-emerald-500/10 rounded-full text-emerald-400">
          {completedTasks.length} completada
          {completedTasks.length !== 1 ? "s" : ""}
        </span>
      </div>

      {pendingTasks.length > 0 && (
        <div className="space-y-3">
          {pendingTasks.map((task) => (
            <TaskItem key={task.id} task={task} onEdit={onEditTask} />
          ))}
        </div>
      )}

      {completedTasks.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-wider">
            Completadas
          </h3>
          {completedTasks.map((task) => (
            <TaskItem key={task.id} task={task} onEdit={onEditTask} />
          ))}
        </div>
      )}
    </div>
  );
}
