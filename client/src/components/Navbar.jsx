import React from "react";
import { assets } from "../assets/assets";
import { useClerk, UserButton, useUser } from "@clerk/react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { openSignIn } = useClerk();
  const { user } = useUser();
  const { darkMode, toggleTheme } = useTheme();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navLinkClass = (path) =>
    `rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
      isActive(path)
        ? "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400"
        : "text-slate-600 hover:bg-slate-100 hover:text-blue-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-xl transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950/95">
      <div className="container mx-auto px-4 2xl:px-20">
        <div className="flex items-center justify-between gap-3 py-3">
          {/* Logo */}
          <Link
            to="/"
            className="group flex shrink-0 items-center"
            aria-label="NextHire Home"
          >
            <span className="flex items-center justify-center rounded-xl bg-transparent p-1.5 transition-colors duration-300 dark:bg-white dark:px-3 dark:py-2">
              <img
                src={assets.logo}
                alt="NextHire"
                className="h-9 w-auto max-w-36 object-contain transition-transform duration-200 group-hover:scale-[1.03] sm:h-10"
              />
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden items-center gap-1 md:flex">
            <Link to="/" className={navLinkClass("/")}>
              Home
            </Link>

            <Link to="/applications" className={navLinkClass("/applications")}>
              My Applications
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                darkMode ? "Switch to light mode" : "Switch to dark mode"
              }
              title={darkMode ? "Light Mode" : "Dark Mode"}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-lg transition-all duration-200 hover:border-blue-300 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            >
              <span aria-hidden="true">{darkMode ? "☀️" : "🌙"}</span>
            </button>

            <div className="hidden h-8 w-px bg-slate-200 dark:bg-slate-800 sm:block" />

            {/* Logged-in User */}
            {user ? (
              <div className="flex items-center gap-3">
                <div className="hidden text-right lg:block">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Welcome back
                  </p>
                  <p className="max-w-32 truncate text-sm font-semibold text-slate-800 dark:text-white">
                    {user.firstName || user.username || "User"}
                  </p>
                </div>

                <div className="rounded-full border border-slate-200 p-1 transition-colors dark:border-slate-700">
                  <UserButton />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => openSignIn()}
                  className="hidden items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-blue-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-blue-400 sm:inline-flex"
                >
                  Recruiter Login
                  <span aria-hidden="true">↗</span>
                </button>

                <button
                  type="button"
                  onClick={() => openSignIn()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950 sm:px-5"
                >
                  Get Started
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex gap-2 border-t border-slate-100 py-2 md:hidden dark:border-slate-800">
          <Link to="/" className={navLinkClass("/")}>
            Home
          </Link>

          <Link to="/applications" className={navLinkClass("/applications")}>
            My Applications
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
