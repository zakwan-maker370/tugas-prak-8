import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/projects", label: "Projects" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* LOGO */}
          <NavLink
            to="/"
            onClick={() => setIsOpen(false)}
            className="text-2xl font-bold text-cyan-400 cursor-pointer hover:text-cyan-300 transition-colors"
          >
            MyPortofolio
          </NavLink>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `py-2 transition-colors relative ${
                    isActive
                      ? "text-cyan    ̵ cyan-400 after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-cyan-400"
                      : "text-gray-300 hover:text-cyan-400"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300 hover:text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className="md:hidden pb-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `w-full block text-left py-2 px-4 transition-colors ${
                    isActive
                      ? "text-cyan-400 bg-slate-800"
                      : "text-gray-300 hover:bg-slate-800"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
