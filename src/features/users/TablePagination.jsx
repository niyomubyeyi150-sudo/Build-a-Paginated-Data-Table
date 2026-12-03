
export default function TablePagination({
  page,
  pageSize,
  total,
  onPageChange,
}) {
  const totalPages = Math.ceil(total / pageSize);

  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  function getPageNumbers() {
    const pages = [];
    const startPage = Math.max(1, page - 1);
    const endPage = Math.min(totalPages, page + 1);

    if (startPage > 1) {
      pages.push(1);
    }

    if (startPage > 2) {
      pages.push("...");
    }

    for (let number = startPage; number <= endPage; number++) {
      pages.push(number);
    }

    if (endPage < totalPages - 1) {
      pages.push("...");
    }

    if (endPage < totalPages) {
      pages.push(totalPages);
    }

    return pages;
  }

  return (
    <nav
      className="mt-6 flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between"
      aria-label="Member table pagination"
    >
      <p className="text-sm text-slate-500">
        Showing{" "}
        <strong className="text-slate-800">{start}–{end}</strong>
        {" "}of{" "}
        <strong className="text-slate-800">{total}</strong>
        {" "}members
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Go to previous page"
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        {getPageNumbers().map((number, index) =>
          number === "..." ? (
            <span
              key={`ellipsis-${index}`}
              className="px-1 text-slate-400"
              aria-hidden="true"
            >
              ...
            </span>
          ) : (
            <button
              key={number}
              type="button"
              onClick={() => onPageChange(number)}
              disabled={number === page}
              aria-current={number === page ? "page" : undefined}
              className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition ${
                number === page
                  ? "bg-violet-700 text-white shadow-sm"
                  : "border border-slate-200 text-slate-600 hover:bg-violet-50 hover:text-violet-700"
              }`}
            >
              {number}
            </button>
          )
        )}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages || totalPages === 0}
          aria-label="Go to next page"
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </nav>
  );
}
