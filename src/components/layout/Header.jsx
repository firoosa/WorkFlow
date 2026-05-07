// src/components/Header.jsx

import { LayoutDashboard, Menu } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Header({ setOpenSidebar }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8">
      {/* LOGO */}
      <div className="flex items-center gap-3">
        {/* TABLET MENU BUTTON */}
        <button
          onClick={() => setOpenSidebar(true)}
          className="hidden md:flex lg:hidden w-11 h-11 rounded-xl bg-[#eef2ff] items-center justify-center text-[#4f46e5]"
        >
          <Menu size={22} />
        </button>

        <LayoutDashboard
          className="text-[#4f46e5]"
          size={22}
        />

        <h1 className="text-[22px] md:text-[24px] lg:text-[30px] font-bold text-[#17357b]">
          WorkFlow
        </h1>
      </div>

      {/* TABLET PROFILE */}
      <div className="hidden md:flex lg:hidden items-center gap-4">
        <img
          src="https://i.pravatar.cc/100?img=12"
          alt=""
          className="w-10 h-10 rounded-full object-cover"
        />
      </div>

      {/* DESKTOP NAV */}
      <div className="hidden lg:flex items-center gap-5">
        <NavLink
          to="/"
          className="text-[#4f46e5] font-semibold"
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/chat"
          className="text-gray-500 font-medium"
        >
          Chat
        </NavLink>

        <NavLink
          to="/tasks"
          className="text-gray-500 font-medium"
        >
          Tasks
        </NavLink>

        <img
          src="https://i.pravatar.cc/100?img=12"
          alt=""
          className="w-10 h-10 rounded-full object-cover"
        />
      </div>
    </header>
  );
}