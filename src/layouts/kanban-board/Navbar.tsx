"use client";

import { useRouter } from "next/navigation";
import { Search, Bell, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import DarkLightMode from "@/components/DarkLightMode";

export default function Navbar() {
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  return (
    <header className="h-16 m-3 mb-0 rounded-2xl shadow-lg flex items-center justify-between px-4 bg-gradient-to-r from-violet-200 via-pink-100 to-sky-200 dark:from-violet-950 dark:via-slate-900 dark:to-sky-950">
      <div>
        <p className="font-bold leading-tight text-violet-900 dark:text-white">Project Task Board</p>
        <p className="text-xs text-violet-600 dark:text-violet-300">Admin, Manager & Team</p>
      </div>

      <div className="hidden md:flex items-center gap-2 bg-white/80 dark:bg-slate-800 rounded-full px-3">
        <Search size={16} className="text-violet-500" />
        <Input placeholder="Search task..." className="border-0 shadow-none focus-visible:ring-0 w-40 bg-transparent" />
      </div>

      <div className="flex items-center gap-3">
        <DarkLightMode />

        <Button size="icon" variant="ghost" className="relative rounded-full bg-white/70 hover:bg-white dark:bg-slate-800">
          <Bell size={18} />
          <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center bg-pink-500 text-[10px]">3</Badge>
        </Button>

        <Avatar className="h-9 w-9">
          <AvatarFallback className="bg-linear-to-br from-violet-500 to-pink-500 text-white font-bold">A</AvatarFallback>
        </Avatar>

        <Button onClick={logout} className="rounded-full bg-linear-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white">
          <LogOut size={16} />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </header>
  );
}