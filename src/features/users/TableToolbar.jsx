
import { useEffect, useState } from "react";
import { useDebounce } from "../../hooks/useDebounce";

export default function TableToolbar({
  params,
  onSearch,
  onGenderChange,
  onPageSizeChange,
}) {
  const [search, setSearch] = useState(params.q || "");
  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    if (debouncedSearch !== params.q) {
      onSearch(debouncedSearch);
    }
  }, [debouncedSearch, params.q, onSearch]);

  useEffect(() => {
    setSearch(params.q || "");
  }, [params.q]);

  function handleGenderChange(value) {
    setSearch("");
    onGenderChange(value);
  }

  function clearSearch() {
    setSearch("");
    onSearch("");
  }

  return (
    <section className="mb-6 space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Search */}
        <div className="lg:col-span-6">
          <label
            htmlFor="member-search"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Search members
          </label>

          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400"
            >
              ⌕
            </span>

            <input
              id="member-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by member name..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-12 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100"
            />

            {search && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Gender */}
        <div className="lg:col-span-3">
          <label
            htmlFor="gender-filter"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Filter by gender
          </label>

          <select
            id="gender-filter"
            value={params.gender}
            onChange={(event) => handleGenderChange(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100"
          >
            <option value="">All genders</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>
        </div>

        {/* Page size */}
        <div className="lg:col-span-3">
          <label
            htmlFor="page-size"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Members per page
          </label>

          <select
            id="page-size"
            value={params.pageSize}
            onChange={(event) =>
              onPageSizeChange(Number(event.target.value))
            }
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100"
          >
            <option value={10}>10 members</option>
            <option value={20}>20 members</option>
            <option value={50}>50 members</option>
          </select>
        </div>
      </div>

      <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-800">
        <strong>Search tip:</strong> Search and gender filtering use separate
        API endpoints. Selecting a gender clears the current search.
      </p>
    </section>
  );
}
