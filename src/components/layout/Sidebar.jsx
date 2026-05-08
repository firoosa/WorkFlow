import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  LayoutDashboard,
  MessageSquare,
  ClipboardList,
  Users,
  Shield,
  UserPlus,
  PlusCircle,
  BadgeCheck,
  Network,
  CalendarCheck,
  Clock3,
  Menu,
  X,
  LucideLink2,
} from "lucide-react";
import Dashboard from "../../pages/Dashboard";
import Chat from "../../pages/Chat";

export default function Sidebar({ children }) {
  const [openSidebar, setOpenSidebar] = useState(false);

  const departments = [
    {
      name: "Engineering",
      members: "18 Members • 4 Projects",
      badge: "ACTIVE",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Marketing",
      members: "12 Members • 2 Campaigns",
      badge: "ACTIVE",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "HR",
      members: "6 Members • 8 Openings",
      badge: "MEETING",
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f6fb] overflow-x-hidden">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8">
        {/* LOGO */}
        <div className="flex items-center gap-3">
          <LayoutDashboard className="text-[#4f46e5]" size={22} />

          <h1 className="text-[22px] md:text-[24px] lg:text-[30px] font-bold text-[#17357b]">
            WorkFlow
          </h1>
        </div>

        {/* TABLET MENU */}
        <div className="hidden md:flex lg:hidden items-center gap-4">
          <button
            onClick={() => setOpenSidebar(true)}
            className="w-11 h-11 rounded-xl bg-[#eef2ff] flex items-center justify-center text-[#4f46e5]"
          >
            <Menu size={22} />
          </button>

          <img
            src="https://i.pravatar.cc/100?img=12"
            alt=""
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>

        {/* DESKTOP PROFILE */}
        <div className="hidden lg:flex items-center gap-5">
          <Link className="text-[#4f46e5] font-semibold" to="/dashboard">
            Dashboard
          </Link>

          <Link className="text-gray-500 font-medium" to="/chat">
            Chat
          </Link>

          <Link className="text-gray-500 font-medium" to="/tasks">
            Tasks
          </Link>

          <img
            src="https://i.pravatar.cc/100?img=12"
            alt=""
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>
      </header>

      {/* TABLET OVERLAY */}
      {openSidebar && (
        <div
          onClick={() => setOpenSidebar(false)}
          className="hidden md:block lg:hidden fixed inset-0 bg-black/40 z-40"
        ></div>
      )}

      {/* TABLET SIDEBAR */}
      <aside
        className={`hidden md:flex lg:hidden fixed top-0 left-0 z-50 h-screen w-[280px] bg-white border-r border-gray-200 transition-all duration-300 flex-col ${
          openSidebar ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* TOP */}
        <div className="h-16 border-b border-gray-200 flex items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="text-[#4f46e5]" size={22} />

            <h1 className="text-[24px] font-bold text-[#17357b]">
              WorkFlow
            </h1>
          </div>

          <button
            onClick={() => setOpenSidebar(false)}
            className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center"
          >
            <X size={20} />
          </button>
        </div>

        {/* USER */}
        <div className="p-5">
          <div className="flex items-center gap-3 mb-8">
            <img
              src="https://i.pravatar.cc/100?img=13"
              alt=""
              className="w-12 h-12 rounded-xl"
            />

            <div>
              <h3 className="font-bold text-[#1f2c6c]">
                Alex Rivera
              </h3>

              <p className="text-sm text-gray-500">
                Operations Manager
              </p>
            </div>
          </div>

          {/* MENU */}
          <div className="space-y-2">
            <SidebarItem
              active
              icon={<LayoutDashboard size={20} />}
              title="Overview"
            />

            <SidebarItem
              icon={<MessageSquare size={20} />}
              title="Team Chat"
            />

            <SidebarItem
              icon={<ClipboardList size={20} />}
              title="Project Board"
            />

            <SidebarItem
              icon={<Users size={20} />}
              title="Office Directory"
            />

            <SidebarItem
              icon={<Shield size={20} />}
              title="Admin Settings"
            />
          </div>
        </div>
      </aside>

      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-[240px] bg-white border-r border-gray-200 min-h-screen fixed left-0 top-16">
        <div className="p-5">
          {/* USER */}
          <div className="flex items-center gap-3 mb-8">
            <img
              src="https://i.pravatar.cc/100?img=13"
              alt=""
              className="w-12 h-12 rounded-xl"
            />

            <div>
              <h3 className="font-bold text-[#1f2c6c]">
                Alex Rivera
              </h3>

              <p className="text-sm text-gray-500">
                Operations Manager
              </p>
            </div>
          </div>

          {/* MENU */}
          <div className="space-y-2">
            <SidebarItem
              active
              icon={<LayoutDashboard size={20} />}
              title="Overview"
              to="/dashboard"
            />

            <SidebarItem
              icon={<MessageSquare size={20} />}
              title="Team Chat"
              to="/chat"
            />

            <SidebarItem
              icon={<ClipboardList size={20} />}
              title="Project Board"
              to="/projects"
            />

            <SidebarItem
              icon={<Users size={20} />}
              title="Office Directory"
              to="/directory"
            />

            <SidebarItem
              icon={<Shield size={20} />}
              title="Admin Settings"
              to="/admin"
            />
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="pt-16 pb-24 md:pb-8 lg:pb-10 px-4 md:px-6 lg:pl-[calc(240px+1.5rem)] lg:pr-8 min-h-screen">
        {children}
      </main>

      {/* MOBILE BOTTOM NAV */}
      <nav className="fixed bottom-0 left-0 right-0 md:hidden h-20 bg-white border-t border-gray-200 flex items-center justify-around z-50">
        <MobileNavItem
          active
          icon={<LayoutDashboard size={22} />}
          title="Dashboard"
          to="/dashboard"
        />

        <MobileNavItem
          icon={<MessageSquare size={22} />}
          title="Chat"
          to="/chat"
        />

        <MobileNavItem
          icon={<ClipboardList size={22} />}
          title="Tasks"
          to="/tasks"
        />

        <MobileNavItem
          icon={<Shield size={22} />}
          title="Settings"
          to="/settings"
        />
      </nav>
    </div>
  );
}

/* SIDEBAR ITEM */
function SidebarItem({ icon, title, active, to }) {
  return (
    <Link
      to={to}
      className={`w-full flex items-center gap-3 px-4 py-4 rounded-xl font-semibold transition ${
        active
          ? "bg-[#eef2ff] text-[#4f46e5]"
          : "text-gray-600 hover:bg-gray-50"
      }`}
    >
      {icon}
      {title}
    </Link>
  );
}

/* MOBILE NAV ITEM */
function MobileNavItem({ icon, title, active, to }) {
  return (
    <Link
      to={to}
      className={`flex flex-col items-center text-xs font-semibold ${
        active ? "text-[#4f46e5]" : "text-gray-400"
      }`}
    >
      {icon}

      <span className="mt-1">{title}</span>
    </Link>
  );
}

/* STAT CARD */
function StatCard({ icon, title, value }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-5 shadow-sm">
      <div className="w-16 h-16 rounded-2xl bg-[#dbe7ff] flex items-center justify-center text-[#3553a4]">
        {icon}
      </div>

      <div>
        <p className="text-[11px] md:text-[12px] tracking-widest font-bold text-gray-500">
          {title}
        </p>

        <h2 className="text-[32px] lg:text-[42px] font-extrabold text-[#17357b] mt-1">
          {value}
        </h2>
      </div>
    </div>
  );
}