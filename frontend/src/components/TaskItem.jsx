import { useEffect, useState } from 'react';

export default function TaskItem({
  task,
  isEditing,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onToggle,
  onDelete,
}) {
  const [draftTitle, setDraftTitle] = useState(task.title);

  useEffect(() => {
    if (isEditing) setDraftTitle(task.title);
  }, [isEditing, task.title]);

  const handleSave = () => {
    onSaveEdit(task._id, draftTitle.trim());
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <>
          <input
            type="text"
            className="edit-input"
            value={draftTitle}
            autoFocus
            onChange={(e) => setDraftTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave();
              if (e.key === 'Escape') onCancelEdit();
            }}
          />
          <div className="task-actions">
            <button type="button" className="save-btn" onClick={handleSave}>
              حفظ
            </button>
            <button type="button" className="cancel-btn" onClick={onCancelEdit}>
              إلغاء
            </button>
          </div>
        </>
      ) : (
        <>
          <label className="task-label">
            <input
              type="checkbox"
              className="task-checkbox"
              checked={task.completed}
              onChange={() => onToggle(task)}
            />
            <span className={`task-title ${task.completed ? 'done' : ''}`}>
              {task.title}
            </span>
          </label>

          <div className="task-actions">
            <button
              type="button"
              className="edit-btn"
              onClick={() => onStartEdit(task._id)}
            >
              تعديل
            </button>
            <button
              type="button"
              className="delete-btn"
              onClick={() => onDelete(task._id)}
            >
              حذف
            </button>
          </div>
        </>
      )}
    </li>
  );
}