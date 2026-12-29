"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard, CheckSquare, FolderKanban, KanbanSquare,
  Bell, User, Settings,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/team-member/dashboard", icon: LayoutDashboard },
  { name: "My Tasks", path: "/team-member/my-tasks", icon: CheckSquare },
  { name: "Projects", path: "/team-member/projects", icon: FolderKanban },
  { name: "Kanban Board", path: "/team-member/kanban-board", icon: KanbanSquare },
  { name: "Notifications", path: "/team-member/notifications", icon: Bell },
  { name: "Profile", path: "/team-member/profile", icon: User },
  { name: "Settings", path: "/team-member/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:block w-64 min-h-screen bg-cyan-500 text-white p-5">
      <h1 className="text-2xl font-bold mb-2">TaskFlow</h1>
      <p className="text-sm text-cyan-100 mb-8">Team Member Panel</p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;

          return (
            <motion.div key={item.path} whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }}>
              <Link
                href={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm ${
                  isActive ? "bg-cyan-700" : "hover:bg-cyan-600"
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