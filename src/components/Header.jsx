import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiUser, FiLogOut, FiGrid, FiPlusCircle } from "react-icons/fi";

export default function Header() {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState(false);

  const onLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("role");
    nav("/");
  };

  const navItem = (label, path, Icon) => {
    const active = pathname === path;

    return (
      <button
        onClick={() => nav(path)}
        className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
          ${active ? "text-blue-700 bg-blue-100/60" : "text-gray-700 hover:text-blue-600 hover:bg-blue-50"}
        `}
      >
        <Icon size={16} />
        {label}

        {active && (
          <span className="absolute bottom-1 left-1/2 w-2 h-2 -translate-x-1/2 rounded-full bg-blue-600"></span>
        )}
      </button>
    );
  };

  return (
    <header className="sticky top-0 z-50 shadow-lg bg-white/80 backdrop-blur-xl border-b border-gray-200">
      
  
      <div className="h-1 bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600"></div>

      <div className="container mx-auto flex items-center justify-between py-4 px-4">


        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => nav("/dashboard")}
        >
   
          <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-xl">T</span>
          </div>

          <div className="flex flex-col leading-tight">
            <span className="text-xl font-extrabold bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent tracking-tight">
              Turia GST Manager
            </span>
            <span className="text-xs text-gray-500 -mt-1">
              India's Smartest GST Platform
            </span>
          </div>
        </div>


        <nav className="hidden md:flex items-center gap-4">
          {navItem("Dashboard", "/dashboard", FiGrid)}
         

     
          <div className="relative">
            <button
              onClick={() => setOpenMenu(!openMenu)}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
            >
              <FiUser size={18} className="text-gray-700" />
            </button>

            {openMenu && (
              <div className="absolute right-0 mt-3 w-40 bg-white shadow-xl rounded-xl border border-gray-100 py-2 z-50">
                <button
                  onClick={() => nav("/profile")}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <FiUser size={16} />
                  Profile
                </button>

                <hr className="my-1" />

                <button
                  onClick={onLogout}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  <FiLogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </nav>

        <div className="md:hidden">
          <button
            className="p-2 rounded-lg bg-blue-50 text-blue-600"
            onClick={() => setOpenMenu(!openMenu)}
          >
            <FiGrid size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
