import TaskItem from './TaskItem';

export default function TaskList({
  tasks,
  loading,
  editingId,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onToggleTask,
  onDeleteTask,
}) {
  if (loading) {
    return <p className="empty-state">جاري تحميل المهام من قاعدة البيانات...</p>;
  }

  if (tasks.length === 0) {
    return (
      <p className="empty-state">لا توجد مهام مطابقة للبحث أو الفلترة الحالية.</p>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          isEditing={editingId === task._id}
          onStartEdit={onStartEdit}
          onCancelEdit={onCancelEdit}
          onSaveEdit={onSaveEdit}
          onToggle={onToggleTask}
          onDelete={onDeleteTask}
        />
      ))}
    </ul>
  );
}