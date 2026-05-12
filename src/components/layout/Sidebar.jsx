// // import React, { useState } from "react";
// // import { Link } from "react-router-dom";
// // import { useNavigate } from "react-router-dom";
// // import { useAuth } from "../../context/AuthContext";
// // import Dashboard from "../../pages/Dashboard";
// // import Chat from "../../pages/Chat";

// // import {
// //   LayoutDashboard,
// //   MessageSquare,
// //   ClipboardList,
// //   Users,
// //   Shield,
// //   UserPlus,
// //   PlusCircle,
// //   BadgeCheck,
// //   Network,
// //   CalendarCheck,
// //   Clock3,
// //   Menu,
// //   X,
// //   LucideLink2,
// // } from "lucide-react";

// // export default function Sidebar({ children }) {
// //   const [openSidebar, setOpenSidebar] = useState(false);
// //   const navigate = useNavigate();
// //   const { logout } = useAuth();

// //   return (
// //     <div className="min-h-screen bg-[#f4f6fb] overflow-x-hidden">
// //       {/* HEADER */}
// //       <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8">
// //         {/* LOGO */}
// //         <div className="flex items-center gap-3">
// //           <LayoutDashboard className="text-[#4f46e5]" size={22} />

// //           <h1 className="text-[22px] md:text-[24px] lg:text-[30px] font-bold text-[#17357b]">
// //             WorkFlow
// //           </h1>
// //         </div>

// //         {/* TABLET MENU */}
// //         <div className="hidden md:flex lg:hidden items-center gap-4">
// //           <button
// //             onClick={() => setOpenSidebar(true)}
// //             className="w-11 h-11 rounded-xl bg-[#eef2ff] flex items-center justify-center text-[#4f46e5]"
// //           >
// //             <Menu size={22} />
// //           </button>

// //           <img
// //             src="https://i.pravatar.cc/100?img=12"
// //             alt=""
// //             className="w-10 h-10 rounded-full object-cover"
// //           />
// //         </div>

// //         {/* DESKTOP PROFILE */}
// //         <div className="hidden lg:flex items-center gap-5">
// //           <Link className="text-[#4f46e5] font-semibold" to="/dashboard">
// //             Dashboard
// //           </Link>

// //           <Link className="text-gray-500 font-medium" to="/chat">
// //             Chat
// //           </Link>

// //           <Link className="text-gray-500 font-medium" to="/tasks">
// //             Tasks
// //           </Link>

// //           <img
// //             src="https://i.pravatar.cc/100?img=12"
// //             alt=""
// //             className="w-10 h-10 rounded-full object-cover"
// //           />
// //         </div>
// //       </header>

// //       {/* TABLET OVERLAY */}
// //       {openSidebar && (
// //         <div
// //           onClick={() => setOpenSidebar(false)}
// //           className="hidden md:block lg:hidden fixed inset-0 bg-black/40 z-40"
// //         ></div>
// //       )}

// //       {/* TABLET SIDEBAR */}
// //       <aside
// //         className={`hidden md:flex lg:hidden fixed top-0 left-0 z-50 h-screen w-[280px] bg-white border-r border-gray-200 transition-all duration-300 flex-col ${
// //           openSidebar ? "translate-x-0" : "-translate-x-full"
// //         }`}
// //       >
// //         {/* TOP */}
// //         <div className="h-16 border-b border-gray-200 flex items-center justify-between px-5">
// //           <div className="flex items-center gap-3">
// //             <LayoutDashboard className="text-[#4f46e5]" size={22} />

// //             <h1 className="text-[24px] font-bold text-[#17357b]">
// //               WorkFlow
// //             </h1>
// //           </div>

// //           <button
// //             onClick={() => setOpenSidebar(false)}
// //             className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center"
// //           >
// //             <X size={20} />
// //           </button>
// //         </div>

// //         {/* USER */}
// //         <div className="p-5">
// //           <div className="flex items-center gap-3 mb-8">
// //             <img
// //               src="https://i.pravatar.cc/100?img=13"
// //               alt=""
// //               className="w-12 h-12 rounded-xl"
// //             />

// //             <div>
// //               <h3 className="font-bold text-[#1f2c6c]">
// //                 Alex Rivera
// //               </h3>

// //               <p className="text-sm text-gray-500">
// //                 Operations Manager
// //               </p>
// //             </div>
// //           </div>

// //           {/* MENU */}
// //           <div className="space-y-2">
// //             <SidebarItem
// //               active
// //               icon={<LayoutDashboard size={20} />}
// //               title="Overview"
// //             />

// //             <SidebarItem
// //               icon={<MessageSquare size={20} />}
// //               title="Team Chat"
// //             />

// //             <SidebarItem
// //               icon={<ClipboardList size={20} />}
// //               title="Project Board"
// //             />

// //             <SidebarItem
// //               icon={<Users size={20} />}
// //               title="Office Directory"
// //             />

// //             <SidebarItem
// //               onClick={() => {
// //                 logout();
// //                 navigate("/");
// //               }}
// //               icon={<Shield size={20} />}
// //               title="Admin Settings"
// //             />
// //           </div>
// //         </div>
// //       </aside>

// //       {/* DESKTOP SIDEBAR */}
// //       <aside className="hidden lg:flex flex-col w-[240px] bg-white border-r border-gray-200 min-h-screen fixed left-0 top-16">
// //         <div className="p-5">
// //           {/* USER */}
// //           <div className="flex items-center gap-3 mb-8">
// //             <img
// //               src="https://i.pravatar.cc/100?img=13"
// //               alt=""
// //               className="w-12 h-12 rounded-xl"
// //             />

// //             <div>
// //               <h3 className="font-bold text-[#1f2c6c]">
// //                 Alex Rivera
// //               </h3>

// //               <p className="text-sm text-gray-500">
// //                 Operations Manager
// //               </p>
// //             </div>
// //           </div>

// //           {/* MENU */}
// //           <div className="space-y-2">
// //             <SidebarItem
// //               active
// //               icon={<LayoutDashboard size={20} />}
// //               title="Overview"
// //               to="/dashboard"
// //             />

// //             <SidebarItem
// //               icon={<MessageSquare size={20} />}
// //               title="Team Chat"
// //               to="/chat"
// //             />

// //             <SidebarItem
// //               icon={<ClipboardList size={20} />}
// //               title="Project Board"
// //               to="/projects"
// //             />

// //             <SidebarItem
// //               icon={<Users size={20} />}
// //               title="Office Directory"
// //               to="/directory"
// //             />

// //             <SidebarItem
// //               icon={<Shield size={20} />}
// //               title="Admin Settings"
// //               to="/admin"
// //             />
// //           </div>
// //         </div>
// //       </aside>

// //       {/* MAIN */}
// //       <main className="pt-16 pb-24 md:pb-8 lg:pb-10 px-4 md:px-6 lg:pl-[calc(240px+1.5rem)] lg:pr-8 min-h-screen">
// //         {children}
// //       </main>

// //       {/* MOBILE BOTTOM NAV */}
// //       <nav className="fixed bottom-0 left-0 right-0 md:hidden h-20 bg-white border-t border-gray-200 flex items-center justify-around z-50">
// //         <MobileNavItem
// //           active
// //           icon={<LayoutDashboard size={22} />}
// //           title="Dashboard"
// //           to="/dashboard"
// //         />

// //         <MobileNavItem
// //           icon={<MessageSquare size={22} />}
// //           title="Chat"
// //           to="/chat"
// //         />

// //         <MobileNavItem
// //           icon={<ClipboardList size={22} />}
// //           title="Tasks"
// //           to="/tasks"
// //         />

// //         <MobileNavItem
// //           icon={<Shield size={22} />}
// //           title="Settings"
// //           to="/settings"
// //         />
// //       </nav>
// //     </div>
// //   );
// // }

// // /* SIDEBAR ITEM */
// // function SidebarItem({ icon, title, active, to }) {
// //   return (
// //     <Link
// //       to={to}
// //       className={`w-full flex items-center gap-3 px-4 py-4 rounded-xl font-semibold transition ${
// //         active
// //           ? "bg-[#eef2ff] text-[#4f46e5]"
// //           : "text-gray-600 hover:bg-gray-50"
// //       }`}
// //     >
// //       {icon}
// //       {title}
// //     </Link>
// //   );
// // }

// // /* MOBILE NAV ITEM */
// // function MobileNavItem({ icon, title, active, to }) {
// //   return (
// //     <Link
// //       to={to}
// //       className={`flex flex-col items-center text-xs font-semibold ${
// //         active ? "text-[#4f46e5]" : "text-gray-400"
// //       }`}
// //     >
// //       {icon}

// //       <span className="mt-1">{title}</span>
// //     </Link>
// //   );
// // }

// // /* STAT CARD */
// // function StatCard({ icon, title, value }) {
// //   return (
// //     <div className="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-5 shadow-sm">
// //       <div className="w-16 h-16 rounded-2xl bg-[#dbe7ff] flex items-center justify-center text-[#3553a4]">
// //         {icon}
// //       </div>

// //       <div>
// //         <p className="text-[11px] md:text-[12px] tracking-widest font-bold text-gray-500">
// //           {title}
// //         </p>

// //         <h2 className="text-[32px] lg:text-[42px] font-extrabold text-[#17357b] mt-1">
// //           {value}
// //         </h2>
// //       </div>
// //     </div>
// //   );
// // }

// import React, { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { Link } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";

// import {
//   LayoutDashboard,
//   MessageSquare,
//   ClipboardList,
//   Users,
//   Shield,
//   Menu,
//   X,
//   LogOut,
// } from "lucide-react";

// // ─── Route definitions (role-based ready) ────────────────────────────────────
// const NAV_ITEMS = [
//   {
//     icon: <LayoutDashboard size={20} />,
//     title: "Overview",
//     to: "/dashboard",
//     roles: ["admin", "manager", "member"],
//   },
//   {
//     icon: <MessageSquare size={20} />,
//     title: "Team Chat",
//     to: "/chat",
//     roles: ["admin", "manager", "member"],
//   },
//   {
//     icon: <ClipboardList size={20} />,
//     title: "Create Company",
//     to: "/create-company",
//     roles: ["owner", ],
//   },
//   {
//     icon: <Users size={20} />,
//     title: "Office Directory",
//     to: "/directory",
//     roles: ["admin", "manager", "member"],
//   },
//   {
//     icon: <Shield size={20} />,
//     title: "Admin Settings",
//     to: "/admin",
//     roles: ["admin"], // Only admins see this
//   },
// ];

// // ─── Helpers ──────────────────────────────────────────────────────────────────
// function getInitials(name = "") {
//   return name
//     .split(" ")
//     .slice(0, 2)
//     .map((n) => n[0])
//     .join("")
//     .toUpperCase();
// }

// function filterByRole(items, role) {
//   // owner sees everything; no role = show all
//   if (!role || role === "owner") return items;
//   return items.filter((item) => item.roles.includes(role));
// }

// // ─── Main Component ───────────────────────────────────────────────────────────
// export default function Sidebar({ children }) {
//   const [openSidebar, setOpenSidebar] = useState(false);
//   const [userMenuOpen, setUserMenuOpen] = useState(false);
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { user, logout } = useAuth();

//   // Derive display values from auth context
//   const displayName = user?.name || user?.email?.split("@")[0] || "User";
//   const role = user?.role || "member";
//   const avatarUrl = user?.avatar || null;
//   const jobTitle = user?.jobTitle || role.charAt(0).toUpperCase() + role.slice(1);

//   const visibleNavItems = filterByRole(NAV_ITEMS, role);

//   const handleLogout = () => {
//     logout();
//     navigate("/");
//   };

//   return (
//     <div className="min-h-screen bg-[#f4f6fb] overflow-x-hidden">
//       {/* ── HEADER ─────────────────────────────────────────────────────────── */}
//       <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8">
//         {/* Logo */}
//         <div className="flex items-center gap-3">
//           <LayoutDashboard className="text-[#4f46e5]" size={22} />
//           <h1 className="text-[22px] md:text-[24px] lg:text-[30px] font-bold text-[#17357b]">
//             WorkFlow
//           </h1>
//         </div>

//         {/* RIGHT SIDE — all screen sizes: hamburger (mobile/tablet) + avatar */}
//         <div className="flex items-center gap-3">
//           {/* Hamburger — tablet only (hidden on mobile and desktop) */}
//           <button
//             onClick={() => setOpenSidebar((v) => !v)}
//             className="hidden md:flex lg:hidden w-10 h-10 rounded-xl bg-[#eef2ff] items-center justify-center text-[#4f46e5]"
//             aria-label="Toggle menu"
//           >
//             {openSidebar ? <X size={20} /> : <Menu size={22} />}
//           </button>

//           {/* Profile avatar — clickable on ALL screen sizes, no chevron */}
//           <div className="relative">
//             <button
//               onClick={() => setUserMenuOpen((v) => !v)}
//               className="flex items-center"
//               aria-label="User menu"
//             >
//               <Avatar name={displayName} url={avatarUrl} size={10} />
//             </button>

//             {userMenuOpen && (
//               <>
//                 <div
//                   className="fixed inset-0 z-10"
//                   onClick={() => setUserMenuOpen(false)}
//                 />
//                 <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-gray-100 z-20 overflow-hidden">
//                   <div className="px-4 py-3 border-b border-gray-100">
//                     <p className="font-semibold text-[#1f2c6c] text-sm truncate">
//                       {displayName}
//                     </p>
//                     <p className="text-xs text-gray-400 truncate">{jobTitle}</p>
//                   </div>
//                   <button
//                     onClick={handleLogout}
//                     className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition font-medium"
//                   >
//                     <LogOut size={16} />
//                     Sign out
//                   </button>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       </header>

//       {/* ── TABLET OVERLAY ─────────────────────────────────────────────────── */}
//       {openSidebar && (
//         <div
//           onClick={() => setOpenSidebar(false)}
//           className="hidden md:block lg:hidden fixed inset-0 bg-black/40 z-40"
//         />
//       )}

//       {/* ── TABLET SIDEBAR ─────────────────────────────────────────────────── */}
//       <aside
//         className={`hidden md:flex lg:hidden fixed top-0 left-0 z-50 h-screen w-[280px] bg-white border-r border-gray-200 transition-transform duration-300 flex-col ${
//           openSidebar ? "translate-x-0" : "-translate-x-full"
//         }`}
//       >
//         {/* Header row */}
//         <div className="h-16 border-b border-gray-200 flex items-center justify-between px-5 shrink-0">
//           <div className="flex items-center gap-3">
//             <LayoutDashboard className="text-[#4f46e5]" size={22} />
//             <h1 className="text-[24px] font-bold text-[#17357b]">WorkFlow</h1>
//           </div>
//           <button
//             onClick={() => setOpenSidebar(false)}
//             className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center"
//             aria-label="Close menu"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* User block */}
//         <div className="p-5 flex flex-col flex-1 overflow-y-auto">
//           <UserBlock name={displayName} jobTitle={jobTitle} url={avatarUrl} />

//           {/* Nav */}
//           <nav className="space-y-1">
//             {visibleNavItems.map((item) => (
//               <SidebarItem
//                 key={item.to}
//                 icon={item.icon}
//                 title={item.title}
//                 to={item.to}
//                 active={location.pathname === item.to}
//                 onClick={() => setOpenSidebar(false)}
//               />
//             ))}
//           </nav>

//           {/* Logout at bottom */}
//           <div className="mt-auto pt-6">
//             <button
//               onClick={handleLogout}
//               className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 font-semibold transition text-sm"
//             >
//               <LogOut size={18} />
//               Sign out
//             </button>
//           </div>
//         </div>
//       </aside>

//       {/* ── DESKTOP SIDEBAR ────────────────────────────────────────────────── */}
//       <aside className="hidden lg:flex flex-col w-[240px] bg-white border-r border-gray-200 min-h-screen fixed left-0 top-16">
//         <div className="p-5 flex flex-col h-[calc(100vh-4rem)]">
//           {/* User block */}
//           <UserBlock name={displayName} jobTitle={jobTitle} url={avatarUrl} />

//           {/* Nav */}
//           <nav className="space-y-1">
//             {visibleNavItems.map((item) => (
//               <SidebarItem
//                 key={item.to}
//                 icon={item.icon}
//                 title={item.title}
//                 to={item.to}
//                 active={location.pathname === item.to}
//               />
//             ))}
//           </nav>

//           {/* Logout at bottom */}
//           <div className="mt-auto pt-6 border-t border-gray-100">
//             <button
//               onClick={handleLogout}
//               className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 font-semibold transition text-sm"
//             >
//               <LogOut size={18} />
//               Sign out
//             </button>
//           </div>
//         </div>
//       </aside>

//       {/* ── MAIN CONTENT ───────────────────────────────────────────────────── */}
//       <main className="pt-16 pb-24 md:pb-8 lg:pb-10 px-4 md:px-6 lg:pl-[calc(240px+1.5rem)] lg:pr-8 min-h-screen">
//         {children}
//       </main>

//       {/* ── MOBILE BOTTOM NAV ──────────────────────────────────────────────── */}
//       <nav className="fixed bottom-0 left-0 right-0 md:hidden h-20 bg-white border-t border-gray-200 flex items-center justify-around z-50">
//         {visibleNavItems.slice(0, 4).map((item) => (
//           <MobileNavItem
//             key={item.to}
//             icon={item.icon}
//             title={item.title}
//             to={item.to}
//             active={location.pathname === item.to}
//           />
//         ))}
//       </nav>
//     </div>
//   );
// }

// // ─── Sub-components ───────────────────────────────────────────────────────────

// function Avatar({ name, url, size = 10 }) {
//   const cls = `w-${size} h-${size} rounded-full object-cover`;
//   if (url) return <img src={url} alt={name} className={cls} />;
//   return (
//     <div
//       className={`w-${size} h-${size} rounded-full bg-[#4f46e5] flex items-center justify-center text-white font-bold text-sm shrink-0`}
//     >
//       {getInitials(name)}
//     </div>
//   );
// }

// function UserBlock({ name, jobTitle, url }) {
//   return (
//     <div className="flex items-center gap-3 mb-8">
//       <Avatar name={name} url={url} size={12} />
//       <div className="min-w-0">
//         <h3 className="font-bold text-[#1f2c6c] truncate">{name}</h3>
//         <p className="text-sm text-gray-500 truncate">{jobTitle}</p>
//       </div>
//     </div>
//   );
// }

// function SidebarItem({ icon, title, active, to, onClick }) {
//   return (
//     <Link
//       to={to}
//       onClick={onClick}
//       className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-colors text-sm ${
//         active
//           ? "bg-[#eef2ff] text-[#4f46e5]"
//           : "text-gray-600 hover:bg-gray-50 hover:text-[#4f46e5]"
//       }`}
//     >
//       {icon}
//       {title}
//     </Link>
//   );
// }

// function MobileNavItem({ icon, title, active, to }) {
//   return (
//     <Link
//       to={to}
//       className={`flex flex-col items-center text-xs font-semibold transition-colors ${
//         active ? "text-[#4f46e5]" : "text-gray-400 hover:text-[#4f46e5]"
//       }`}
//     >
//       {icon}
//       <span className="mt-1">{title}</span>
//     </Link>
//   );
// }

// /* ── StatCard (kept for backward compat if imported from here) ─────────────── */
// export function StatCard({ icon, title, value }) {
//   return (
//     <div className="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-5 shadow-sm">
//       <div className="w-16 h-16 rounded-2xl bg-[#dbe7ff] flex items-center justify-center text-[#3553a4]">
//         {icon}
//       </div>
//       <div>
//         <p className="text-[11px] md:text-[12px] tracking-widest font-bold text-gray-500">
//           {title}
//         </p>
//         <h2 className="text-[32px] lg:text-[42px] font-extrabold text-[#17357b] mt-1">
//           {value}
//         </h2>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import {
  LayoutDashboard,
  MessageSquare,
  ClipboardList,
  Users,
  Shield,
  Menu,
  X,
  LogOut,
  Network,
} from "lucide-react";

const NAV_ITEMS = [
  {
    icon: <LayoutDashboard size={20} />,
    title: "Overview",
    to: "/dashboard",
    roles: ["owner", "admin", "manager", "employee"],
  },
  {
    icon: <Network size={20} />,
    title: "Groups",
    to: "/groups",
    roles: ["owner", "admin", "manager", "employee"],
  },
  {
    icon: <MessageSquare size={20} />,
    title: "Team Chat",
    to: "/chat",
    roles: ["owner", "admin", "manager", "employee"],
  },
  {
    icon: <ClipboardList size={20} />,
    title: "Create Company",
    to: "/create-company",
    roles: ["owner"],
  },
  {
    icon: <Users size={20} />,
    title: "Office Directory",
    to: "/directory",
    roles: ["owner", "admin", "manager", "employee"],
  },
  {
    icon: <Shield size={20} />,
    title: "Profile",
    to: "/profile",
    roles: ["owner", "admin", "manager", "employee"],
  },
];

function getInitials(name = "") {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function filterByRole(items, role) {
  if (!role || role === "owner") return items;
  return items.filter((item) => item.roles.includes(role));
}

export default function Sidebar({ children }) {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const displayName = user?.name || user?.email?.split("@")[0] || "User";
  const role = user?.role || "member";
  const avatarUrl = user?.avatar || null;
  const jobTitle = user?.jobTitle || role.charAt(0).toUpperCase() + role.slice(1);

  const visibleNavItems = filterByRole(NAV_ITEMS, role);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#f4f6fb] overflow-x-hidden">

      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8">
        <div className="flex items-center gap-3">
          <LayoutDashboard className="text-[#4f46e5]" size={22} />
          <h1 className="text-[22px] md:text-[24px] lg:text-[30px] font-bold text-[#17357b]">
            WorkFlow
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setOpenSidebar((v) => !v)}
            className="hidden md:flex lg:hidden w-10 h-10 rounded-xl bg-[#eef2ff] items-center justify-center text-[#4f46e5]"
            aria-label="Toggle menu"
          >
            {openSidebar ? <X size={20} /> : <Menu size={22} />}
          </button>

          <div className="relative">
            <button
              onClick={() => setUserMenuOpen((v) => !v)}
              className="flex items-center"
              aria-label="User menu"
            >
              <Avatar name={displayName} url={avatarUrl} size={10} />
            </button>

            {userMenuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
                <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-gray-100 z-20 overflow-hidden">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="font-semibold text-[#1f2c6c] text-sm truncate">{displayName}</p>
                    <p className="text-xs text-gray-400 truncate">{jobTitle}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition font-medium"
                  >
                    <LogOut size={16} />
                    Sign out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* TABLET OVERLAY */}
      {openSidebar && (
        <div
          onClick={() => setOpenSidebar(false)}
          className="hidden md:block lg:hidden fixed inset-0 bg-black/40 z-40"
        />
      )}

      {/* TABLET SIDEBAR */}
      <aside
        className={`hidden md:flex lg:hidden fixed top-0 left-0 z-50 h-screen w-[280px] bg-white border-r border-gray-200 transition-transform duration-300 flex-col ${
          openSidebar ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-16 border-b border-gray-200 flex items-center justify-between px-5 shrink-0">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="text-[#4f46e5]" size={22} />
            <h1 className="text-[24px] font-bold text-[#17357b]">WorkFlow</h1>
          </div>
          <button
            onClick={() => setOpenSidebar(false)}
            className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-5 flex flex-col flex-1 overflow-y-auto">
          <UserBlock name={displayName} jobTitle={jobTitle} url={avatarUrl} />
          <nav className="space-y-1">
            {visibleNavItems.map((item) => (
              <SidebarItem
                key={item.to}
                icon={item.icon}
                title={item.title}
                to={item.to}
                active={location.pathname === item.to}
                onClick={() => setOpenSidebar(false)}
              />
            ))}
          </nav>
          <div className="mt-auto pt-6">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 font-semibold transition text-sm"
            >
              <LogOut size={18} />
              Sign out
            </button>
          </div>
        </div>
      </aside>

      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-[240px] bg-white border-r border-gray-200 min-h-screen fixed left-0 top-16">
        <div className="p-5 flex flex-col h-[calc(100vh-4rem)]">
          <UserBlock name={displayName} jobTitle={jobTitle} url={avatarUrl} />
          <nav className="space-y-1">
            {visibleNavItems.map((item) => (
              <SidebarItem
                key={item.to}
                icon={item.icon}
                title={item.title}
                to={item.to}
                active={location.pathname === item.to}
              />
            ))}
          </nav>
          <div className="mt-auto pt-6 border-t border-gray-100">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 font-semibold transition text-sm"
            >
              <LogOut size={18} />
              Sign out
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="pt-16 pb-24 md:pb-8 lg:pb-10 px-4 md:px-6 lg:pl-[calc(240px+1.5rem)] lg:pr-8 min-h-screen">
        {children}
      </main>

      {/* MOBILE BOTTOM NAV */}
      <nav className="fixed bottom-0 left-0 right-0 md:hidden h-20 bg-white border-t border-gray-200 flex items-center justify-around z-50">
        {visibleNavItems.slice(0, 4).map((item) => (
          <MobileNavItem
            key={item.to}
            icon={item.icon}
            title={item.title}
            to={item.to}
            active={location.pathname === item.to}
          />
        ))}
      </nav>
    </div>
  );
}

function Avatar({ name, url, size = 10 }) {
  const cls = `w-${size} h-${size} rounded-full object-cover`;
  if (url) return <img src={url} alt={name} className={cls} />;
  return (
    <div className={`w-${size} h-${size} rounded-full bg-[#4f46e5] flex items-center justify-center text-white font-bold text-sm shrink-0`}>
      {getInitials(name)}
    </div>
  );
}

function UserBlock({ name, jobTitle, url }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <Avatar name={name} url={url} size={12} />
      <div className="min-w-0">
        <h3 className="font-bold text-[#1f2c6c] truncate">{name}</h3>
        <p className="text-sm text-gray-500 truncate">{jobTitle}</p>
      </div>
    </div>
  );
}

function SidebarItem({ icon, title, active, to, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-colors text-sm ${
        active ? "bg-[#eef2ff] text-[#4f46e5]" : "text-gray-600 hover:bg-gray-50 hover:text-[#4f46e5]"
      }`}
    >
      {icon}
      {title}
    </Link>
  );
}

function MobileNavItem({ icon, title, active, to }) {
  return (
    <Link
      to={to}
      className={`flex flex-col items-center text-xs font-semibold transition-colors ${
        active ? "text-[#4f46e5]" : "text-gray-400 hover:text-[#4f46e5]"
      }`}
    >
      {icon}
      <span className="mt-1">{title}</span>
    </Link>
  );
}

export function StatCard({ icon, title, value }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-5 shadow-sm">
      <div className="w-16 h-16 rounded-2xl bg-[#dbe7ff] flex items-center justify-center text-[#3553a4]">
        {icon}
      </div>
      <div>
        <p className="text-[11px] md:text-[12px] tracking-widest font-bold text-gray-500">{title}</p>
        <h2 className="text-[32px] lg:text-[42px] font-extrabold text-[#17357b] mt-1">{value}</h2>
      </div>
    </div>
  );
}