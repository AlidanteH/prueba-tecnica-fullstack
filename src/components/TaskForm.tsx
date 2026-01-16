import { useState } from "react";
import { useAppDispatch } from "../redux/hooks";
import { createTask, updateTask } from "../redux/tasks.slice";
import type { Task } from "../types/task";
import { Loader2 } from "lucide-react";

interface TaskFormProps {
  editingTask?: Task | null;
  onCancelEdit?: () => void;
}

export function TaskForm({ editingTask, onCancelEdit }: TaskFormProps) {
  const dispatch = useAppDispatch();
  const [title, setTitle] = useState(editingTask?.title || "");
  const [description, setDescription] = useState(
    editingTask?.description || ""
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEditing = !!editingTask;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);

    try {
      if (isEditing && editingTask) {
        await dispatch(
          updateTask({
            id: editingTask.id,
            title: title.trim(),
            description: description.trim() || undefined,
          })
        ).unwrap();
        onCancelEdit?.();
      } else {
        await dispatch(
          createTask({
            title: title.trim(),
            description: description.trim() || undefined,
          })
        ).unwrap();
        setTitle("");
        setDescription("");
      }
    } catch (error) {
      console.error("Error al guardar tarea:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setTitle("");
    setDescription("");
    onCancelEdit?.();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="¿Qué necesitas hacer?"
          className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-xl text-white  transition-all"
          disabled={isSubmitting}
        />
      </div>
      <div>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descripción (opcional)"
          rows={3}
          className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 transition-all resize-none"
          disabled={isSubmitting}
        />
      </div>
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={!title.trim() || isSubmitting}
          className="flex-1 px-6 py-3 bg-white text-black font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              Guardando...
            </span>
          ) : isEditing ? (
            "Actualizar tarea"
          ) : (
            "Agregar tarea"
          )}
        </button>
        {isEditing && (
          <button
            type="button"
            onClick={handleCancel}
            className="px-6 py-3 bg-zinc-700 text-zinc-300 font-semibold rounded-xl"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
