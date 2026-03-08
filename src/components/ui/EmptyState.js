function EmptyState({ title, description, action }) {
  return (
    <div className="empty-state">
      <svg viewBox="0 0 320 160" className="empty-illustration" aria-hidden="true">
        <rect x="20" y="18" width="280" height="124" rx="16" />
        <circle cx="96" cy="72" r="28" />
        <rect x="142" y="56" width="124" height="10" rx="5" />
        <rect x="142" y="76" width="96" height="10" rx="5" />
        <rect x="52" y="112" width="214" height="8" rx="4" />
      </svg>
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  );
}

export default EmptyState;
