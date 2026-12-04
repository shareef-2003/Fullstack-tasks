import { useCallback, useEffect, useMemo, useState } from "react";
import { createTask, deleteTask, getTasks, updateTask } from "./api/tasksApi";
import TaskForm from "./components/TaskForm";
import TaskHeader from "./components/TaskHeader";
import TaskList from "./components/TaskList";
import TaskToolbar from "./components/TaskToolbar";
import "./index.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0 });

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("tasks_theme");
    return saved === "light" ? "light" : "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("tasks_theme", theme);
  }, [theme]);
  const syncStats = useCallback(async () => {
    try {
      const allTasks = await getTasks();
      setStats({
        total: allTasks.length,
        completed: allTasks.filter((t) => t.completed).length,
      });
    } catch {
      // يُكتفى بالخطأ الرئيسي إن وُجد
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const loadTasks = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getTasks(
          { status: filter, search },
          controller.signal,
        );
        setTasks(data);
        await syncStats();
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
    return () => controller.abort();
  }, [filter, search, syncStats]);

  const handleAddTask = async (title) => {
    setSubmitting(true);
    setError("");
    try {
      const created = await createTask(title);
      if (filter !== "completed") {
        setTasks((prev) => [...prev, created]);
      }
      await syncStats();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleTask = async (task) => {
    setError("");
    try {
      const updated = await updateTask(task._id, {
        completed: !task.completed,
      });
      setTasks((prev) => {
        const hideItem =
          (filter === "active" && updated.completed) ||
          (filter === "completed" && !updated.completed);
        if (hideItem) return prev.filter((t) => t._id !== task._id);
        return prev.map((t) => (t._id === task._id ? updated : t));
      });
      await syncStats();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSaveEdit = async (id, nextTitle) => {
    if (!nextTitle) {
      setError("عنوان المهمة لا يمكن أن يكون فارغاً");
      return;
    }

    setError("");
    try {
      const updated = await updateTask(id, { title: nextTitle });
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
      setEditingId(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteTask = async (id) => {
    setError("");
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      await syncStats();
    } catch (err) {
      setError(err.message);
    }
  };

  const progressPercent = useMemo(
    () => (stats.total ? Math.round((stats.completed / stats.total) * 100) : 0),
    [stats],
  );

  return (
    <div className="app-shell">
      <TaskHeader
        completedCount={stats.completed}
        totalCount={stats.total}
        progressPercent={progressPercent}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === "dark" ? "light" : "dark"))
        }
      />

      <TaskForm onAddTask={handleAddTask} submitting={submitting} />

      <TaskToolbar
        filter={filter}
        onFilterChange={setFilter}
        search={search}
        onSearchChange={setSearch}
        counts={{
          all: stats.total,
          active: stats.total - stats.completed,
          completed: stats.completed,
        }}
      />

      {error && <div className="error-banner">{error}</div>}

      <TaskList
        tasks={tasks}
        loading={loading}
        editingId={editingId}
        onStartEdit={(id) => {
          setError("");
          setEditingId(id);
        }}
        onCancelEdit={() => setEditingId(null)}
        onSaveEdit={handleSaveEdit}
        onToggleTask={handleToggleTask}
        onDeleteTask={handleDeleteTask}
      />
    </div>
  );
}
