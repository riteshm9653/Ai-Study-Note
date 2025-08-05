import React, { useState } from "react";
import { Link } from "react-router-dom";
const MyNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Inline SVG for the GitHub logo
  const GithubIcon = ({ className = "w-10 h-10" }) => (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.94.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );

  // Inline SVG for the Hamburger Menu icon
  const MenuIcon = ({ className = "h-6 w-6" }) => (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 6h16M4 12h16M4 18h16"
      />
    </svg>
  );

  // Inline SVG for the Close Menu icon
  const CloseIcon = ({ className = "h-6 w-6" }) => (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  );

  // Inline SVG for the User Profile icon
  const UserProfileIcon = ({ className = "h-6 w-6" }) => (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 0a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );

  return (
    <div className=" block w-full bg-[#1C1C1E] text-white font-sans transition-all duration-300 ease-in-out mt-10">
      <div className="relative bg-[#1C1C1E] text-white font-sans">
        {/* Navbar */}
        <nav className="fixed top-0 left-0 w-full z-50 bg-[#1C1C1E]/70 backdrop-blur-lg text-white p-4 font-sans border-b border-gray-700 shadow-lg">
          <div className="container mx-auto flex items-center justify-between">
            <a href="/home">
              {/* Logo and App Title */}
              <div className="flex items-center space-x-2 transition-transform duration-300 transform hover:scale-110 cursor-pointer">
                <GithubIcon className="w-8 h-8 transition-transform duration-300 transform hover:rotate-6" />
                <span className="text-xl font-bold tracking-tight">
                  GitHub AI Note
                </span>
              </div>
            </a>

            {/* Mobile Menu Toggle Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="focus:outline-none transition-transform duration-300 transform active:scale-95"
              >
                {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <ul className="flex items-center space-x-8 text-sm">
                <li className="group relative cursor-pointer font-medium text-gray-300 hover:text-white transition-colors duration-300">
                  <a href="home">Home</a>
                  <span className="absolute left-1/2 -bottom-1 h-[2px] w-0 bg-teal-400 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </li>
                <li className="group relative cursor-pointer font-medium text-gray-300 hover:text-white transition-colors duration-300">
                  <a href="feature">Features</a>
                  <span className="absolute left-1/2 -bottom-1 h-[2px] w-0 bg-teal-400 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </li>
                <li className="group relative cursor-pointer font-medium text-gray-300 hover:text-white transition-colors duration-300">
                  <a href="about">OG Team</a>
                  <span className="absolute left-1/2 -bottom-1 h-[2px] w-0 bg-teal-400 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </li>
                <li className="group relative cursor-pointer font-medium text-gray-300 hover:text-white transition-colors duration-300">
                  <a href="#">Blogs</a>
                  <span className="absolute left-1/2 -bottom-1 h-[2px] w-0 bg-teal-400 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </li>
              </ul>

              <div className="flex items-center space-x-4">
                <a
                  href="#"
                  className="flex items-center text-gray-400 hover:text-white transition-colors duration-300"
                >
                  <UserProfileIcon className="transition-transform duration-300 transform hover:scale-110" />
                </a>
                <a
                  href="mylogin"
                  className="relative group overflow-hidden bg-transparent text-white font-semibold py-2 px-4 rounded-lg border border-gray-600 hover:border-gray-500 transition-colors duration-300"
                >
                  Login
                </a>
                <a
                  href="mysingup"
                  className="bg-gradient-to-r from-teal-500 to-cyan-500 text-gray-900 font-semibold py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                >
                  Sign Up
                </a>
              </div>
            </div>
          </div>

          {/* Mobile Menu Dropdown */}
          <div
            className={`md:hidden absolute top-full left-0 w-full bg-[#1C1C1E] transition-all duration-300 ease-in-out transform ${
              isMenuOpen
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0 pointer-events-none"
            }`}
          >
            <ul className="flex flex-col space-y-2 p-4">
              <li className="p-2 hover:bg-gray-800 rounded-md transition-colors cursor-pointer">
                <a href="home">Home</a>
              </li>
              <li className="p-2 hover:bg-gray-800 rounded-md transition-colors cursor-pointer">
                <a href="feature">Features</a>
              </li>
              <li className="p-2 hover:bg-gray-800 rounded-md transition-colors cursor-pointer">
                <a href="about">OG Team</a>
              </li>
              <li className="p-2 hover:bg-gray-800 rounded-md transition-colors cursor-pointer">
                <a href="#">Blogs</a>
              </li>
            </ul>
            <div className="p-4 border-t border-gray-700 flex flex-col space-y-2">
              <a
                href="#"
                className="flex items-center p-2 hover:bg-gray-800 rounded-md transition-colors"
              >
                <UserProfileIcon className="mr-2" />
                Profile
              </a>
              <a
                href="#"
                className="bg-transparent text-white text-center font-semibold py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors border border-gray-600"
              >
                Login
              </a>
              <a
                href="#"
                className="bg-gradient-to-r from-teal-500 to-cyan-500 text-gray-900 text-center font-semibold py-2 px-4 rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-colors"
              >
                Sign Up
              </a>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default MyNavbar;
