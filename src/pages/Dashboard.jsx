
import { Link } from "react-router-dom";
import { useUsers } from "../features/users/queries";
import MemberChart from "../features/users/MemberChart";

const dashboardParams = {
  page: 1,
  pageSize: 208,
  sortBy: "firstName",
  order: "asc",
  q: "",
  gender: "",
};

export default function Dashboard() {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useUsers(dashboardParams);

  const users = data?.users ?? [];
  const total = data?.total ?? 0;

  const femaleCount = users.filter(
    (user) => user.gender === "female"
  ).length;

  const maleCount = users.filter(
    (user) => user.gender === "male"
  ).length;

  const averageAge = users.length
    ? Math.round(
        users.reduce((sum, user) => sum + user.age, 0) /
          users.length
      )
    : 0;

  const ageGroups = [
    { label: "18–25", min: 18, max: 25 },
    { label: "26–35", min: 26, max: 35 },
    { label: "36–45", min: 36, max: 45 },
    { label: "46–55", min: 46, max: 55 },
    { label: "56+", min: 56, max: Infinity },
  ].map((group) => ({
    ...group,
    count: users.filter(
      (user) => user.age >= group.min && user.age <= group.max
    ).length,
  }));

  const maxAgeCount = Math.max(
    ...ageGroups.map((group) => group.count),
    1
  );

  if (isLoading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <p className="text-sm font-medium text-slate-500">
          Loading dashboard statistics...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl border border-red-200 bg-white p-8">
        <h2 className="font-bold text-red-800">
          Unable to load dashboard
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          {error.message}
        </p>

        <button
          onClick={() => refetch()}
          className="mt-4 rounded-lg bg-[#0B1F3A] px-5 py-2 text-sm font-semibold text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-blue-800">
            COOPERATIVE OVERVIEW
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#0B1F3A] sm:text-3xl">
            Dashboard
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Welcome back! Here is an overview of your cooperative.
          </p>
        </div>

        <Link
          to="/members"
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-900"
        >
          <span>+</span>
          View Members
        </Link>
      </section>

      {/* Statistics cards */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Members"
          value={total}
          description="All registered API records"
          icon="👥"
        />

        <StatCard
          title="Female Members"
          value={femaleCount}
          description="Female membership records"
          icon="♀"
        />

        <StatCard
          title="Male Members"
          value={maleCount}
          description="Male membership records"
          icon="♂"
        />

        <StatCard
          title="Average Age"
          value={`${averageAge} yrs`}
          description="Average age of members"
          icon="◷"
        />

      </section>

      {/* Charts */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        <MemberChart users={users} />

        {/* Age distribution chart */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-7">
            <h2 className="text-lg font-bold text-[#0B1F3A]">
              Members by Age
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Distribution of members across age groups
            </p>
          </div>

          <div className="flex h-64 items-end justify-around gap-3 border-b border-slate-200 px-2">
            {ageGroups.map((group) => (
              <div
                key={group.label}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <span className="text-xs font-bold text-[#0B1F3A]">
                  {group.count}
                </span>

                <div
                  className="w-full max-w-14 rounded-t-lg bg-blue-900 transition-all duration-500 hover:bg-sky-500"
                  style={{
                    height: `${Math.max(
                      (group.count / maxAgeCount) * 75,
                      2
                    )}%`,
                  }}
                  title={`${group.label}: ${group.count} members`}
                />

                <span className="mb-3 text-xs text-slate-500">
                  {group.label}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-slate-400">
            Age distribution based on the available member records.
          </p>
        </section>

      </section>

      {/* Recent members preview */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#0B1F3A]">
              Members Preview
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              A quick look at registered members
            </p>
          </div>

          <Link
            to="/members"
            className="text-sm font-semibold text-blue-900 hover:text-blue-600"
          >
            View all members →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-4">Member</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Age</th>
                <th className="px-6 py-4">Gender</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {users.slice(0, 5).map((user) => (
                <tr
                  key={user.id}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-6 py-4">
                    <Link
                      to={`/members/${user.id}`}
                      className="font-semibold text-[#0B1F3A] hover:text-blue-700"
                    >
                      {user.firstName} {user.lastName}
                    </Link>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-500">
                    {user.email}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {user.age}
                  </td>

                  <td className="px-6 py-4 text-sm capitalize text-slate-600">
                    {user.gender}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <p className="border-t border-slate-200 pt-5 text-xs text-slate-400">
        © 2026 Abanyamuryango Cooperative Portal
      </p>

    </div>
  );
}

function StatCard({ title, value, description, icon }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-950">
          {icon}
        </span>
      </div>

      <p className="mt-5 text-3xl font-bold text-[#0B1F3A]">
        {value}
      </p>

      <p className="mt-2 text-xs text-slate-400">
        {description}
      </p>
    </article>
  );
}
