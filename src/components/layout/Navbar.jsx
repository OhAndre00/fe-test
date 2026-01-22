import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX, FiSun, FiMoon } from "react-icons/fi";

function Navbar({ theme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Properties", href: "/properties" },
    { name: "About", href: "/about" },
    { name: "FAQ", href: "/faq" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <nav className="bg-white dark:bg-secondary-900 shadow-sm transition-colors duration-300">
      <div className="container mx-auto px-4 flex justify-between h-16 items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-primary-600 dark:text-white font-bold text-2xl"
        >
          BestCity
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center space-x-4">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className="text-secondary-600 dark:text-secondary-200 hover:text-primary-600 dark:hover:text-primary-400 px-3 py-2 font-medium transition-colors"
            >
              {item.name}
            </Link>
          ))}

          {/* Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-colors"
          >
            {theme === "light" ? <FiMoon size={20} /> : <FiSun size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div className="flex md:hidden items-center space-x-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-colors"
          >
            {theme === "light" ? <FiMoon size={20} /> : <FiSun size={20} />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-secondary-600 dark:text-secondary-200 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile links */}
        {isOpen && (
          <div className="md:hidden mt-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-medium text-secondary-600 dark:text-secondary-200 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-secondary-800 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
