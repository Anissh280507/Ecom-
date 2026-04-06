import { UserButton, useAuth } from "@clerk/react";
import { Link } from "react-router-dom";
import { MenuIcon, MoonIcon, SunIcon } from "./Icons";

export default function Navbar({ darkMode, onToggleTheme }) {
  const links = ["Courses", "Categories", "Pricing", "FAQ", "Business"];
  const { isSignedIn } = useAuth();

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 md:px-6">
      <nav className="section-shell glass-panel flex items-center justify-between rounded-full px-5 py-3 shadow-soft">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 via-indigo-500 to-violet-500 text-lg font-bold text-white shadow-glow">E</div>
          <div>
            <p className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">EduSphere</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Premium learning platform</p>
          </div>
        </div>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-medium text-slate-600 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-300">
              {link}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button type="button" onClick={onToggleTheme} className="glass-panel flex h-11 w-11 items-center justify-center rounded-full text-slate-700 transition hover:scale-105 hover:text-indigo-600 dark:text-slate-200 dark:hover:text-indigo-300" aria-label="Toggle theme">
            {darkMode ? <SunIcon /> : <MoonIcon />}
          </button>
          {!isSignedIn ? (
            <>
            <Link to="/sign-in" className="text-sm font-semibold text-slate-700 transition hover:text-indigo-600 dark:text-slate-200">
              Login
            </Link>
            <Link to="/sign-up" className="rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:scale-105">
              Sign up
            </Link>
            </>
          ) : (
            <>
            <Link to="/dashboard" className="text-sm font-semibold text-slate-700 transition hover:text-indigo-600 dark:text-slate-200">
              Dashboard
            </Link>
            <UserButton afterSignOutUrl="/" />
            </>
          )}
        </div>

        <button type="button" className="glass-panel flex h-11 w-11 items-center justify-center rounded-full text-slate-700 md:hidden dark:text-slate-200" aria-label="Open menu">
          <MenuIcon />
        </button>
      </nav>
    </header>
  );
}
