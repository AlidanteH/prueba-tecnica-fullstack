import { useState } from "react";
import { useAppDispatch } from "../redux/hooks";
import { updateTask, deleteTask } from "../redux/tasks.slice";
import type { Task } from "../types/task";
import { Check, Pencil, Trash2 } from "lucide-react";

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
}

export function TaskItem({ task, onEdit }: TaskItemProps) {
  const dispatch = useAppDispatch();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isToggling, setIsToggling] = useState(false);

  const handleToggleComplete = async () => {
    setIsToggling(true);
    try {
      await dispatch(
        updateTask({
          id: task.id,
          completed: !task.completed,
        })
      ).unwrap();
    } catch (error) {
      console.error("Error al actualizar tarea:", error);
    } finally {
      setIsToggling(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("¿Estás seguro de eliminar esta tarea?")) return;

    setIsDeleting(true);
    try {
      await dispatch(deleteTask(task.id)).unwrap();
    } catch (error) {
      console.error("Error al eliminar tarea:", error);
      setIsDeleting(false);
    }
  };

  const formattedDate = new Date(task.created_at).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div
      className={`group relative p-4 bg-zinc-800/30 border border-zinc-700/50 rounded-xl transition-all duration-300 ${
        task.completed ? "opacity-60" : ""
      } ${isDeleting ? "scale-95 opacity-50" : ""}`}
    >
      <div className="flex items-start gap-4">
        <button
          onClick={handleToggleComplete}
          disabled={isToggling}
          className={`mt-1  w-6 h-6 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
            task.completed
              ? "bg-emerald-500 border-emerald-500"
              : "border-zinc-500 hover:border-emerald-500"
          } ${isToggling ? "animate-pulse" : ""}`}
        >
          {task.completed && (
            <Check className="w-4 h-4 text-white" strokeWidth={3} />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-medium transition-all ${
              task.completed ? "text-zinc-500 line-through" : "text-white"
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p
              className={`mt-1 text-sm ${
                task.completed ? "text-zinc-600" : "text-zinc-400"
              }`}
            >
              {task.description}
            </p>
          )}
          <p className="mt-2 text-xs text-zinc-500">{formattedDate}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(task)}
            className="p-2 text-zinc-400 hover:text-amber-400 hover:bg-amber-400/10 rounded-lg transition-all"
            title="Editar"
          >
            <Pencil className="w-5 h-5" />
          </button>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-2 text-zinc-400 hover:text-red-400 rounded-lg transition-all disabled:opacity-50"
            title="Eliminar"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
