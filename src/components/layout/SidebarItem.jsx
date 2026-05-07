// src/components/SidebarItem.jsx

import { NavLink } from "react-router-dom";

export default function SidebarItem({
  icon,
  title,
  path,
}) {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        `w-full flex items-center gap-3 px-4 py-4 rounded-xl font-semibold transition ${
          isActive
            ? "bg-[#eef2ff] text-[#4f46e5]"
            : "text-gray-600 hover:bg-gray-50"
        }`
      }
    >
      {icon}

      {title}
    </NavLink>
  );
}