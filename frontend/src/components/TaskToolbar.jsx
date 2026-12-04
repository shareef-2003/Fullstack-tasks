const FILTERS = [
  { key: 'all', label: 'الكل' },
  { key: 'active', label: 'قيد التنفيذ' },
  { key: 'completed', label: 'مكتملة' },
];

export default function TaskToolbar({
  filter,
  onFilterChange,
  search,
  onSearchChange,
  counts,
}) {
  const getCount = (key) => {
    if (key === 'all') return counts.all;
    if (key === 'active') return counts.active;
    return counts.completed;
  };

  return (
    <div className="toolbar-row">
      <div className="filter-bar" style={{ marginBottom: 0 }}>
        {FILTERS.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`filter-btn ${filter === item.key ? 'active' : ''}`}
            onClick={() => onFilterChange(item.key)}
          >
            {item.label} ({getCount(item.key)})
          </button>
        ))}
      </div>

      <input
        type="search"
        className="search-input"
        placeholder="ابحث في المهام..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}