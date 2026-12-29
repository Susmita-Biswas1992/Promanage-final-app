"use client";

import { useState } from "react";
import { Bell, Search, Sun, Moon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { deleteCookie } from "cookies-next";
import { LogOut } from "lucide-react";

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);
    const [open, setOpen] = useState(false);
const router = useRouter();

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };


const handleLogout = () => {
  deleteCookie("token");
  deleteCookie("userDetails");
  deleteCookie("role");
  router.push("/");
};

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b flex items-center justify-between px-6">
      <div className="relative w-72 hidden sm:block">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <Input placeholder="Search my tasks..." className="pl-10" />
      </div>

      <div className="flex items-center gap-3 ml-auto">
        <Button variant="ghost" size="icon" onClick={toggleTheme}>
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </Button>

        <Button variant="ghost" size="icon" className="relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
        </Button>

        <div className="text-right hidden sm:block">
          <p className="font-semibold text-sm dark:text-white">Team Member</p>
          <p className="text-xs text-slate-500">Developer</p>
        </div>

       <div className="relative">
  <div onClick={() => setOpen(!open)}
    className="w-10 h-10 rounded-full bg-cyan-500 text-white flex items-center justify-center font-bold cursor-pointer hover:bg-cyan-600">
    T
  </div>

  {open && (
    <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg py-2 z-50">
      <button onClick={handleLogout}
        className="flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 w-full cursor-pointer">
        <LogOut size={16} /> Logout
      </button>
    </div>
  )}
</div>
      </div>
    </header>
  );
}