import {
  LayoutDashboard,
  KanbanSquare,
  UserCircle,
  LogOut,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Sidebar() {
  const { logout } = useAuth();

  return (
    <aside className="w-72 bg-[#1E293B] text-white flex flex-col shadow-xl">

      {/* Logo */}

      <div className="px-8 py-7 border-b border-slate-700">

        <h1 className="text-3xl font-bold tracking-wide text-white">
          Kanban<span className="text-blue-400">.</span>
        </h1>

        <p className="text-slate-400 text-sm mt-1">
          Task Management
        </p>

      </div>

      {/* Navigation */}

      <nav className="flex-1 px-5 py-8 space-y-3">

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-4 px-5 py-3 rounded-2xl transition-all duration-300 font-medium ${
              isActive
                ? "bg-blue-500 text-white shadow-lg"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`
          }
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink
          to="/board"
          className={({ isActive }) =>
            `flex items-center gap-4 px-5 py-3 rounded-2xl transition-all duration-300 font-medium ${
              isActive
                ? "bg-blue-500 text-white shadow-lg"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`
          }
        >
          <KanbanSquare size={20} />
          Kanban Board
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex items-center gap-4 px-5 py-3 rounded-2xl transition-all duration-300 font-medium ${
              isActive
                ? "bg-blue-500 text-white shadow-lg"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`
          }
        >
          <UserCircle size={20} />
          Profile
        </NavLink>

      </nav>

      {/* Logout */}

      <div className="p-5 border-t border-slate-700">

        <button
          onClick={logout}
          className="w-full rounded-2xl bg-red-500 py-3 font-medium flex items-center justify-center gap-3 hover:bg-red-600 transition-all duration-300"
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>

    </aside>
  );
}