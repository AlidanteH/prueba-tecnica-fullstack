import { useEffect, useState } from "react";
import { useAppDispatch } from "./redux/hooks";
import { fetchTasks } from "./redux/tasks.slice";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import type { Task } from "./types/task";
import { Pencil, Plus } from "lucide-react";

function App() {
  const dispatch = useAppDispatch();
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="relative max-w-2xl mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold">Tareify</h1>
        </header>
        <section className="mb-10 p-6 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl">
          <h2 className="text-lg font-semibold text-zinc-300 mb-4 flex items-center gap-2">
            {editingTask ? (
              <>
                <Pencil className="w-5 h-5 text-amber-400" />
                Editando tarea
              </>
            ) : (
              <>
                <Plus className="w-5 h-5 text-emerald-400" />
                Nueva tarea
              </>
            )}
          </h2>
          <TaskForm
            key={editingTask?.id || "new"}
            editingTask={editingTask}
            onCancelEdit={handleCancelEdit}
          />
        </section>

        <section>
          <TaskList onEditTask={handleEditTask} />
        </section>
      </div>
    </div>
  );
}

export default App;
