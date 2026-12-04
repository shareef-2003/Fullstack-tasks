import { useState } from 'react';

export default function TaskForm({ onAddTask, submitting }) {
  const [title, setTitle] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed || submitting) return;

    const added = await onAddTask(trimmed);
    if (added) setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        className="task-input"
        placeholder="أضف مهمة جديدة بخطوات واضحة..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button
        type="submit"
        className="add-btn"
        disabled={submitting || !title.trim()}
      >
        {submitting ? 'جاري الإضافة...' : '+ إضافة'}
      </button>
    </form>
  );
}