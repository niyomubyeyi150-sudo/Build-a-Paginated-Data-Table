
export default function SortableHeader({
  column,
  label,
  sortBy,
  order,
  onSort,
  sticky = false,
}) {
  const isActive = sortBy === column;

  const ariaSort = isActive
    ? order === "asc"
      ? "ascending"
      : "descending"
    : "none";

  function handleClick() {
    const nextOrder =
      isActive && order === "asc" ? "desc" : "asc";

    onSort(column, nextOrder);
  }

  return (
    <th
      scope="col"
      aria-sort={ariaSort}
      className={`whitespace-nowrap px-5 py-4 text-left text-xs font-bold tracking-wide text-white ${
        sticky
          ? "sticky left-0 z-30 bg-[#0B2948]"
          : "bg-[#0B2948]"
      }`}
    >
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center gap-2 rounded-sm text-white transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2948]"
      >
        {label}

        <span
          className={`text-sm ${
            isActive ? "text-sky-300" : "text-slate-300"
          }`}
          aria-hidden="true"
        >
          {isActive
            ? order === "asc"
              ? "↑"
              : "↓"
            : "◇"}
        </span>
      </button>
    </th>
  );
}
