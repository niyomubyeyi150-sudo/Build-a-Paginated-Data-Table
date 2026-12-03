
export default function MemberChart({ users = [] }) {
  const femaleCount = users.filter(
    (user) => user.gender === "female"
  ).length;

  const maleCount = users.filter(
    (user) => user.gender === "male"
  ).length;

  const total = users.length || 1;

  const chartData = [
    {
      label: "Female",
      count: femaleCount,
      color: "bg-blue-900",
    },
    {
      label: "Male",
      count: maleCount,
      color: "bg-sky-500",
    },
  ];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-7">
        <h2 className="text-lg font-bold text-[#0B1F3A]">
          Gender Distribution
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Overview of cooperative membership by gender
        </p>
      </div>

      <div className="space-y-7">
        {chartData.map((item) => (
          <div key={item.label}>
            <div className="mb-2 flex justify-between">
              <span className="text-sm font-medium text-slate-600">
                {item.label} members
              </span>

              <span className="text-sm font-bold text-[#0B1F3A]">
                {item.count}
              </span>
            </div>

            <div
              className="h-4 overflow-hidden rounded-full bg-slate-100"
              role="progressbar"
              aria-label={`${item.label} members`}
              aria-valuemin={0}
              aria-valuemax={users.length}
              aria-valuenow={item.count}
            >
              <div
                className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                style={{
                  width: `${(item.count / total) * 100}%`,
                }}
              />
            </div>

            <p className="mt-1 text-xs text-slate-400">
              {Math.round((item.count / total) * 100)}% of members
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
