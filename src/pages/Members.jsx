
import { useUsers } from "../features/users/queries";
import { useTableParams } from "../hooks/useTableParams";

import TableToolbar from "../features/users/TableToolbar";
import UsersTable from "../features/users/UsersTable";
import TablePagination from "../features/users/TablePagination";

export default function Members() {
  const {
    params,
    setPage,
    setPageSize,
    setSorting,
    setSearch,
    setGender,
  } = useTableParams();

  const { data, isFetching, refetch } = useUsers(params);
  const total = data?.total ?? 0;

  return (
    <div className="min-h-screen bg-[#f3f7fc]">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-gradient-to-r from-[#edf5ff] via-[#dcecff] to-[#c6e2f8]">
        <div className="absolute -right-20 -top-40 -z-10 h-[320px] w-[320px] rounded-full border-[28px] border-emerald-400/50" />
        <div className="absolute -right-10 top-16 -z-10 h-[230px] w-[230px] rounded-full bg-[#0b355d]/10" />
        <div className="absolute -bottom-28 right-1/3 -z-10 h-[260px] w-[260px] rounded-full bg-blue-300/30" />

        <div className="mx-auto flex min-h-[235px] max-w-[1400px] items-center px-6 py-9 sm:px-9">
          <div className="max-w-2xl">

            <div className="mb-3 flex items-center gap-3">
              <span className="h-1.5 w-9 rounded-full bg-emerald-600" />
              <p className="text-xs font-bold text-emerald-700 sm:text-sm">
                Cooperative Management
              </p>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-[#10172c] sm:text-4xl lg:text-5xl">
              Members Directory
            </h2>

            <p className="mt-2 text-base font-medium text-[#172b47] sm:text-lg">
              Together for a stronger community
            </p>

            <div className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-blue-100 px-4 py-2 text-[#102c50]">
              <span className="text-lg">👥</span>
              <span className="text-sm font-bold">
                {total || 208} Registered Members
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* MEMBERS CONTENT */}
      <section className="mx-auto max-w-[1400px] px-4 py-6 sm:px-7">

        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-md shadow-slate-300/20 sm:p-5">

          {/* TOOLBAR */}
          <div className="mb-4 flex flex-col justify-between gap-3 xl:flex-row xl:items-center">

            <div className="min-w-0 flex-1">
              <TableToolbar
                params={params}
                onSearch={setSearch}
                onGenderChange={setGender}
                onPageSizeChange={setPageSize}
              />
            </div>

            <button
              type="button"
              onClick={() => refetch()}
              disabled={isFetching}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#082b4d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#10436f] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span className={`text-base ${isFetching ? "animate-spin" : ""}`}>
                ⟳
              </span>
              {isFetching ? "Refreshing..." : "Refresh"}
            </button>

          </div>

          {/* ACTIVE FILTERS */}
          {(params.q || params.gender) && (
            <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-medium text-slate-500">
                Active filters:
              </span>

              {params.q && (
                <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-800">
                  Search: {params.q}
                </span>
              )}

              {params.gender && (
                <span className="rounded-full bg-pink-50 px-3 py-1 font-semibold capitalize text-pink-700">
                  Gender: {params.gender}
                </span>
              )}
            </div>
          )}

          {/* MEMBERS TABLE */}
          <div className="overflow-hidden rounded-lg border border-slate-200">
            <UsersTable
              params={params}
              onSort={setSorting}
            />
          </div>

          {/* PAGINATION */}
          <div className="pt-4">
            <TablePagination
              page={params.page}
              pageSize={params.pageSize}
              total={total}
              onPageChange={setPage}
            />
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-[#f7faff]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-6 py-5 text-[#123456] sm:flex-row sm:px-9">

          <div className="flex items-center gap-2.5">
            <span className="text-2xl">🤝</span>
            <span className="text-xs font-semibold">
              Abanyamuryango Cooperative
            </span>
          </div>

          <div className="hidden h-7 w-px bg-slate-300 sm:block" />

          <div className="flex items-center gap-2">
            <span className="text-lg">📍</span>
            <span className="text-xs font-medium">
              Kigali, Rwanda
            </span>
          </div>

          <div className="hidden h-7 w-px bg-slate-300 sm:block" />

          <div className="flex items-center gap-2">
            <span className="text-lg">♡</span>
            <span className="text-xs font-medium">
              Stronger Together
            </span>
          </div>

        </div>
      </footer>

    </div>
  );
}
