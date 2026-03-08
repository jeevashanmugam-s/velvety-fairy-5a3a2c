function JobSkeletonList() {
  return (
    <div className="job-grid">
      {Array.from({ length: 6 }).map((_, index) => (
        <article className="job-card skeleton" key={index}>
          <div className="skeleton-line skeleton-lg" />
          <div className="skeleton-line" />
          <div className="skeleton-line" />
          <div className="skeleton-line skeleton-sm" />
        </article>
      ))}
    </div>
  );
}

export default JobSkeletonList;
