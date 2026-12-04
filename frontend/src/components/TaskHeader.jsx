export default function TaskHeader({
  completedCount,
  totalCount,
  progressPercent,
  theme,
  onToggleTheme,
}) {
  return (
    <>
      <header className="app-header">
        <h1 className="app-title">مدير المهام التفاعلي</h1>
        <div className="header-controls">
          <span className="stats-badge">
            {completedCount} / {totalCount} مكتملة ({progressPercent}%)
          </span>
          <button
            type="button"
            className="theme-btn"
            onClick={onToggleTheme}
            aria-label="تبديل وضع الإضاءة"
          >
            {theme === 'dark' ? '☀️ light' : '🌙 dark'}
          </button>
        </div>
      </header>

      <div className="progress-track" aria-label="نسبة إنجاز المهام">
        <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
      </div>
    </>
  );
}