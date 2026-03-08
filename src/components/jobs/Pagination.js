function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="pagination">
      <button
        className="btn btn-ghost"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      >
        Prev
      </button>
      <div className="page-indicators">
        {Array.from({ length: totalPages }).map((_, idx) => {
          const num = idx + 1;
          return (
            <button
              key={num}
              className={`page-dot ${num === page ? "active" : ""}`}
              onClick={() => onPageChange(num)}
              aria-label={`Go to page ${num}`}
            >
              {num}
            </button>
          );
        })}
      </div>
      <button
        className="btn btn-ghost"
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
