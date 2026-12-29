"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard, FolderKanban, CheckSquare, KanbanSquare,
  Users, User, Settings,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/manager/dashboard", icon: LayoutDashboard },
  { name: "Projects", path: "/manager/projects", icon: FolderKanban },
  { name: "Tasks", path: "/manager/tasks", icon: CheckSquare },
  { name: "Kanban Board", path: "/manager/kanban-board", icon: KanbanSquare },
  { name: "Team Members", path: "/manager/team-members", icon: Users },
  { name: "Profile", path: "/manager/profile", icon: User },
  { name: "Settings", path: "/manager/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:block w-64 min-h-screen bg-slate-900 text-white p-5">
      <h1 className="text-2xl font-bold mb-2">TaskFlow</h1>
      <p className="text-sm text-slate-400 mb-8">Manager Panel</p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;

          return (
            <motion.div key={item.path} whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }}>
              <Link
                href={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm ${
                  isActive ? "bg-blue-600" : "hover:bg-slate-800"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </Link>
            </motion.div>
          );
        })}
      </nav>
    </aside>
  );
}