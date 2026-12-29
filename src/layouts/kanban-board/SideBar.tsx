"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  KanbanSquare,
  FolderKanban,
  CheckSquare,
  Users,
  Activity,
  Settings,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
 

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard, href: "/kanban/dashboard" },
    { name: "Task Board", icon: KanbanSquare, href: "/kanban/board" },
    { name: "Projects", icon: FolderKanban, href: "/kanban/projects" },
    { name: "My Tasks", icon: CheckSquare, href: "/kanban/my-tasks" },
    { name: "Team Members", icon: Users, href: "/kanban/team" },
    { name: "Activities", icon: Activity, href: "/admin/activities" },
    { name: "Settings", icon: Settings, href: "/admin/settings" },
  ];

  return (
    <motion.aside
      onHoverStart={() => setOpen(true)}
      onHoverEnd={() => setOpen(false)}
      animate={{ width: open ? 240 : 72 }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      className="shrink-0 overflow-hidden m-3 mr-0 rounded-2xl shadow-lg bg-linear-to-b from-violet-200 via-pink-100 to-sky-200 dark:from-violet-950 dark:via-slate-900 dark:to-sky-950"
    >
      <div className="flex items-center gap-3 p-4">
        <div className="w-10 h-10 shrink-0 rounded-xl bg-linear-to-br from-violet-500 to-pink-500 text-white flex items-center justify-center font-bold shadow">
          K
        </div>
        <AnimatePresence>
          {open && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="font-bold whitespace-nowrap text-violet-900 dark:text-white"
            >
              Kanban Board
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <nav className="space-y-1 px-3 mt-2">
        {menu.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`flex items-center gap-3 p-2.5 rounded-xl whitespace-nowrap transition ${
              pathname === item.href
                ? "bg-linear-to-r from-violet-500 to-pink-500 text-white shadow"
                : "text-violet-900 dark:text-violet-100 hover:bg-white/70 dark:hover:bg-slate-800"
            }`}
          >
            <item.icon size={20} className="shrink-0" />
            <AnimatePresence>
              {open && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="text-sm font-medium"
                >
                  {item.name}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        ))}
      </nav>
    </motion.aside>
  );
}