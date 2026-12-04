
import { useUsers } from "./queries";
import SortableHeader from "./SortableHeader";

export default function UsersTable({ params, onSort }) {
  const {
    data,
    isLoading,
    isError,
    error,
    isFetching,
    isPlaceholderData,
    refetch,
  } = useUsers(params);

  const users = data?.users ?? [];

  const getFullName = (user) =>
    `${user.firstName} ${user.lastName}`;

  const getCompany = (user) =>
    typeof user.company === "string"
      ? user.company
      : user.company?.name || "Not provided";

  const getInitials = (user) =>
    `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`;

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-3 p-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="flex animate-pulse items-center gap-4 rounded-lg bg-slate-50 p-4"
          >
            <div className="h-11 w-11 rounded-full bg-slate-200" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-1/3 rounded bg-slate-200" />
              <div className="h-3 w-2/3 rounded bg-slate-100" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="p-8 text-center">
        <p className="font-semibold text-red-600">
          Unable to load members
        </p>
        <p className="mt-2 text-sm text-slate-500">
          {error?.message || "Something went wrong. Please try again."}
        </p>
        <button
          onClick={() => refetch()}
          className="mt-4 rounded-lg bg-[#082b4d] px-5 py-2 text-sm font-semibold text-white hover:bg-[#10436f]"
        >
          Try again
        </button>
      </div>
    );
  }

  // Empty state
  if (users.length === 0) {
    return (
      <div className="px-4 py-14 text-center">
        <div className="text-4xl">👥</div>
        <h3 className="mt-3 text-base font-bold text-slate-800">
          No members found
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
       <div className={`transition-opacity duration-200 ${ isPlaceholderData ? "opacity-75" : "opacity-100"}`} >

      {/* Updating indicator */}
      {isFetching && (
        <div className="flex items-center gap-2 border-b border-blue-100 bg-blue-50 px-4 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
          <span className="text-xs font-semibold text-blue-800">
            Updating members...
          </span>
        </div>
      )}

      {/* MOBILE LAYOUT */}
      <div className="divide-y divide-slate-100 md:hidden">
        {users.map((user, index) => (
          <article
            key={user.id}
            className="flex gap-3 p-4 transition hover:bg-slate-50"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e8f0f8] text-xs font-bold text-[#082b4d]">
              {(params.page - 1) * params.pageSize + index + 1}
            </span>

            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <div className="flex min-w-0 items-center gap-3">
                {user.image ? (
                  <img
                    src={user.image}
                    alt={getFullName(user)}
                    loading="lazy"
                    className="h-12 w-12 shrink-0 rounded-full border border-slate-200 object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-[#082b4d]">
                    {getInitials(user)}
                  </div>
                )}

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-[#102b48]">
                    {getFullName(user)}
                  </h3>
                  <p className="truncate text-xs text-slate-500">
                    Member #{user.id}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
                <div className="min-w-0">
                  <p className="text-slate-400">Email</p>
                  <p className="truncate font-medium text-slate-700">
                    {user.email}
                  </p>
                </div>

                <div>
                  <p className="text-slate-400">Phone</p>
                  <p className="truncate font-medium text-slate-700">
                    {user.phone}
                  </p>
                </div>

                <div>
                  <p className="text-slate-400">Age</p>
                  <p className="font-medium text-slate-700">
                    {user.age} years
                  </p>
                </div>

                <div>
                  <p className="text-slate-400">Gender</p>
                  <span className="mt-1 inline-flex rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold capitalize text-blue-800">
                    {user.gender}
                  </span>
                </div>

                <div className="col-span-2">
                  <p className="text-slate-400">Company</p>
                  <p className="truncate font-medium text-slate-700">
                    {getCompany(user)}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* TABLET AND DESKTOP LAYOUT */}
      <div className="hidden max-h-[560px] overflow-auto md:block">
        <table className="w-full min-w-[950px] border-collapse text-left">
          <thead className="sticky top-0 z-20 bg-[#082b4d] text-white">
            <tr>
              <th className="w-14 px-4 py-3 text-center text-xs font-semibold">
                #
              </th>

              <th className="min-w-[210px] px-4 py-3 text-xs font-semibold">
                <SortableHeader
                  column="firstName"
                  label="Member Name"
                  sortBy={params.sortBy}
                  order={params.order}
                  onSort={onSort}
                />
              </th>

              <SortableHeader
                column="email"
                label="Email Address"
                sortBy={params.sortBy}
                order={params.order}
                onSort={onSort}
              />
              <th className="min-w-[210px] px-4 py-3 text-xs font-semibold">
              <SortableHeader
               column="firstName"
              label="Member Name"
               sortBy={params.sortBy}
              order={params.order}
                onSort={onSort}
                />
               </th>
              <SortableHeader
                column="age"
                label="Age"
                sortBy={params.sortBy}
                order={params.order}
                onSort={onSort}
              />

              <SortableHeader
                column="gender"
                label="Gender"
                sortBy={params.sortBy}
                order={params.order}
                onSort={onSort}
              />

              <th className="px-4 py-3 text-xs font-semibold">
                Company
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {users.map((user, index) => (
              <tr
                key={user.id}
                className="transition-colors hover:bg-[#f3f7fc]"
              >
                <td className="px-4 py-3 text-center text-xs text-slate-400">
                  {(params.page - 1) * params.pageSize + index + 1}
                </td>

                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {user.image ? (
                      <img
                        src={user.image}
                        alt={getFullName(user)}
                        loading="lazy"
                        className="h-10 w-10 shrink-0 rounded-full border border-slate-200 object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-[#082b4d]">
                        {getInitials(user)}
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="whitespace-nowrap text-sm font-semibold text-[#102b48]">
                        {getFullName(user)}
                      </p>
                      <p className="text-xs text-slate-400">
                        ID: {user.id}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="max-w-[200px] truncate px-4 py-3 text-xs text-slate-600">
                  {user.email}
                </td>

                <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-600">
                  {user.phone}
                </td>

                <td className="px-4 py-3 text-sm text-slate-700">
                  {user.age}
                </td>

                <td className="px-4 py-3">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-800">
                    {user.gender}
                  </span>
                </td>

                <td className="max-w-[170px] truncate px-4 py-3 text-xs text-slate-600">
                  {getCompany(user)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
