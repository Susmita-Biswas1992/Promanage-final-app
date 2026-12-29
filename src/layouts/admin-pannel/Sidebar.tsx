// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { motion } from "framer-motion";
// import { LayoutDashboard, Users, FolderKanban, UsersRound, Activity, Settings } from "lucide-react";

// const links = [
//   { name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
//   { name: "Users", href: "/admin/users", icon: Users },
//   { name: "Projects", href: "/admin/projects", icon: FolderKanban },
//   { name: "Teams", href: "/admin/teams", icon: UsersRound },
//   { name: "Activities", href: "/admin/activities", icon: Activity },
//   { name: "Settings", href: "/admin/settings", icon: Settings },
// ];

// const Sidebar = () => {
//   const pathname = usePathname();

//   return (
//     <motion.aside
//       initial={{ x: -24, opacity: 0 }}
//       animate={{ x: 0, opacity: 1 }}
//       transition={{ duration: 0.35, ease: "easeOut" }}
//       className="fixed left-0 top-18 bottom-0 w-60 bg-white border-r border-[#E8E8E8] p-4 hidden md:block"
//     >
//       <p className="px-3 pb-3  font-semibold tracking-wider text-1xl text-fuchsia-500">Admin ProManage</p>
//       <nav className="space-y-1">
//         {links.map((link) => {
//           const Icon = link.icon;
//           const isActive = pathname === link.href;
//           return (
//             <Link key={link.href} href={link.href} className="relative block rounded-lg px-3 py-2.5 text-sm font-medium text-[#555]">
//               {isActive && <motion.span layoutId="admin-sidebar-pill" className="absolute inset-0 rounded-lg bg-[#FFF0EC]" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
//               <motion.span whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }} className={`relative flex items-center gap-3 ${isActive ? "text-[#F06043]" : ""}`}>
//                 <Icon size={18} /> {link.name}
//               </motion.span>
//             </Link>
//           );
//         })}
//       </nav>
//     </motion.aside>
//   );
// };

// export default Sidebar;


"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { LayoutDashboard, Users, FolderKanban, CheckSquare, BarChart3, Bell, Settings } from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Users", path: "/admin/users", icon: Users },
  { name: "Projects", path: "/admin/projects", icon: FolderKanban },
  { name: "Tasks", path: "/admin/tasks", icon: CheckSquare },
  { name: "Reports", path: "/admin/reports", icon: BarChart3 },
  { name: "Notifications", path: "/admin/notifications", icon: Bell },
  { name: "Settings", path: "/admin/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden md:block w-64 min-h-screen bg-linear-to-b from-slate-900 via-blue-950 to-slate-900 text-white p-5">
      <h1 className="text-2xl font-bold">Task<span className="text-cyan-400">Flow</span></h1>
      <p className="text-sm text-slate-400 mb-8">Admin Panel</p>
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;
          return (
            <motion.div key={item.path} whileHover={{ x: 6, scale: 1.02 }} whileTap={{ scale: 0.97 }}>
              <Link href={item.path} className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm ${isActive ? "bg-linear-to-r from-blue-600 to-cyan-500 shadow-lg" : "hover:bg-white/10"}`}>
                <Icon size={19} /> {item.name}
              </Link>
            </motion.div>
          );
        })}
      </nav>
    </aside>
  );
}