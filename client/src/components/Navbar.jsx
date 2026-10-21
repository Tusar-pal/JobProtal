import React from "react";
import { assets } from "../assets/assets";
import { useClerk, UserButton, useUser } from "@clerk/react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { openSignIn } = useClerk();
  const { user } = useUser();
  const { darkMode, toggleTheme } = useTheme();

  return (
    <nav className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow py-4 transition-colors duration-300">
      <div className="container px-4 2xl:px-20 mx-auto flex justify-between items-center">
        <Link to="/">
          <img
            src={assets.logo}
            alt="NextHire"
            className="h-11 cursor-pointer"
          />
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              darkMode ? "Switch to light mode" : "Switch to dark mode"
            }
            title={darkMode ? "Light Mode" : "Dark Mode"}
            className="text-xl p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {user ? (
            <div className="flex items-center gap-2 sm:gap-3 max-sm:text-xs">
              <Link
                to="/applications"
                className="p-2 bg-blue-600 text-white rounded-full"
              >
                Applied Jobs
              </Link>

              <span className="hidden sm:inline">|</span>

              <p className="hidden sm:block">
                Hi, {user.firstName || user.username || "User"}
              </p>

              <UserButton />
            </div>
          ) : (
            <div className="flex items-center gap-3 sm:gap-4 max-sm:text-xs">
              <button
                type="button"
                onClick={() => openSignIn()}
                className="text-gray-600 dark:text-gray-200 cursor-pointer"
              >
                Recruiter Login
              </button>

              <button
                type="button"
                onClick={() => openSignIn()}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-9 py-2 rounded-full cursor-pointer"
              >
                Register
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
