
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

export default function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
      isActive
        ? "bg-[#164b7b] text-white"
        : "text-blue-100 hover:bg-white/10 hover:text-white"
    }`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen bg-[#f3f7fc] text-[#101b32]">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#08243f] text-white shadow-md">

        <nav className="mx-auto flex min-h-[76px] max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">

          {/* LOGO */}
          <NavLink
            to="/members"
            onClick={closeMenu}
            className="flex min-w-0 shrink items-center gap-2.5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-2xl">
              👥
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-base font-extrabold tracking-tight sm:text-lg lg:text-xl">
                Abanyamuryango
              </h1>
              <p className="truncate text-[10px] text-blue-200 sm:text-xs">
                Kigali Cooperative
              </p>
            </div>
          </NavLink>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-1 md:flex">
            <NavLink to="/members" className={linkClass}>
              <span>👥</span>
              Members
            </NavLink>

            <a
              href="#about"
              className="rounded-lg px-4 py-2.5 text-sm font-semibold text-blue-100 transition hover:bg-white/10 hover:text-white"
            >
              About
            </a>

            <a
              href="#contact"
              className="rounded-lg px-4 py-2.5 text-sm font-semibold text-blue-100 transition hover:bg-white/10 hover:text-white"
            >
              Contact
            </a>
          </div>

          {/* ADMINISTRATOR - TABLET AND DESKTOP */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-[#08243f]">
              A
            </div>

            <div>
              <p className="text-xs font-semibold">Administrator</p>
              <p className="text-[10px] text-blue-200">
                Cooperative Admin
              </p>
            </div>

            <span className="text-blue-200">⌄</span>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 text-xl text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </nav>

        {/* MOBILE DROPDOWN */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-white/10 bg-[#0b2d4c] px-4 py-4 md:hidden"
          >
            <div className="mx-auto flex max-w-[1600px] flex-col gap-2">

              <NavLink
                to="/members"
                onClick={closeMenu}
                className={linkClass}
              >
                <span>👥</span>
                Members
              </NavLink>

              <a
                href="#about"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-blue-100 transition hover:bg-white/10"
              >
                About
              </a>

              <a
                href="#contact"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-blue-100 transition hover:bg-white/10"
              >
                Contact
              </a>

              {/* MOBILE ADMIN PROFILE */}
              <div className="mt-2 flex items-center gap-3 border-t border-white/10 px-4 pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-[#08243f]">
                  A
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Administrator
                  </p>
                  <p className="text-xs text-blue-200">
                    Cooperative Admin
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

      </header>

      {/* PAGE CONTENT */}
      <main className="w-full">
        <Outlet />
      </main>

    </div>
  );
}
