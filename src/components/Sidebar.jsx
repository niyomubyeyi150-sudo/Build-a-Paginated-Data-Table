
import { NavLink } from "react-router-dom";

const navigation = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: "▦",
  },
  {
    name: "Members Directory",
    path: "/members",
    icon: "♙",
  },
];

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden h-screen w-64 overflow-y-auto bg-[#0B1F3A] text-white md:block">
      {/* Brand */}
      <div className="flex items-center gap-3 border-b border-white/10 px-6 py-7">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl font-black text-[#0B1F3A]">
          A
        </div>

        <div>
          <h2 className="text-lg font-bold">
            Abanyamuryango
          </h2>
          <p className="text-xs text-blue-200">
            Cooperative Portal
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-4 py-7">
        <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-blue-300">
          Workspace
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-blue-100 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <span className="text-lg" aria-hidden="true">
                {item.icon}
              </span>

              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Organization information */}
      <div className="absolute bottom-6 left-0 w-full px-5">
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-300">
            Organization
          </p>

          <p className="mt-2 text-sm font-semibold">
            Kigali Cooperative
          </p>

          <p className="mt-1 text-xs leading-5 text-blue-200">
            Member management workspace
          </p>
        </div>
      </div>
    </aside>
  );
}
