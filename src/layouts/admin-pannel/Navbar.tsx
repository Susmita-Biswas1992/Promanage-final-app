// "use client";

// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { Home, LogOut, ChevronDown } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import { Separator } from "@/components/ui/separator";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import DarkLightMode from "@/components/DarkLightMode";

// const Navbar = () => {
//   const router = useRouter();
//   const user = { name: "Susmita Biswas", email: "Susmita@gmail.com" };
//   const handleLogout = () => router.push("/");

//   return (
//     <div className="h-full px-4 md:px-6 flex items-center justify-between">
//       <Link href="/admin/dashboard" className="flex items-center gap-3">
//         <div className="w-10 h-10 rounded-lg bg-[#F06043] flex items-center justify-center text-white font-bold text-lg">
//           A
//         </div>
//         <div>
//           <p className="text-[17px] font-bold leading-tight">Admin Dashboard</p>
//           <p className="text-[20px] text-indigo-500">
//             Management Authority Panel
//           </p>
//         </div>
//       </Link>

//       <div className="flex items-center gap-1">
//         <Button
//           variant="ghost"
//           className="hidden sm:flex text-[#555] rounded-lg hover:bg-[#F7F7F7]"
//         >
//           <Link href="/">
//             <Home size={18} /> Home
//           </Link>
//         </Button>
//         <Separator
//           orientation="vertical"
//           className="mx-1 h-8 hidden sm:block"
//         />
//         <DropdownMenu>
//           <DropdownMenuTrigger className="flex items-center gap-2.5 px-1 outline-none">
//             <Avatar className="w-[38px] h-[38px]">
//               <AvatarFallback className="bg-[#F06043] text-white text-sm font-semibold">
//                 SB
//               </AvatarFallback>
//             </Avatar>
//             <span className="hidden md:block text-left">
//               <span className="block text-[13px] font-semibold leading-tight">
//                 {user.name}
//               </span>
//               <span className="block text-[11px] text-[#8A8A8A]">
//                 {user.email}
//               </span>
//             </span>
//             <ChevronDown size={17} className="text-gray-500" />
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end">
//             <DropdownMenuItem>
//               <Link href="/admin/profile">Profile</Link>
//             </DropdownMenuItem>
//             <DropdownMenuItem>
//               <Link href="/admin/settings">Settings</Link>
//             </DropdownMenuItem>

//             <DropdownMenuItem onClick={handleLogout} className="text-[#F06043]">
//               <LogOut size={16} /> Logout
//             </DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//         <Button
//           onClick={handleLogout}
//           variant="ghost"
//           size="icon"
//           title="Logout"
//           className="ml-1 w-10 h-10 text-[#F06043] rounded-lg hover:bg-[#FFF0EC] hover:text-[#F06043]"
//         >
//           <LogOut size={19} />
//         </Button>
//       </div>
//     </div>
//   );
// };

// export default Navbar;


"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { deleteCookie } from "cookies-next";
import { Bell, Search, Home, User, Settings, LogOut, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    deleteCookie("token");
    deleteCookie("userDetails");
    deleteCookie("role");
    router.push("/");
  };

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <Link href="/"><Home size={20} className="text-slate-600 hover:text-blue-600" /></Link>
        <div className="relative w-64 hidden lg:block">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <Input placeholder="Search..." className="pl-10" />
        </div>
      </div>

      <h2 className="font-bold text-lg bg-linear-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent hidden md:block">
        Management Authority
      </h2>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
        </Button>

        <div className="relative">
          <button onClick={() => setOpen(!open)} className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="font-semibold text-sm">Susmita Biswas</p>
              <p className="text-xs text-slate-500">susmita@gmail.com</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-linear-to-r from-blue-600 to-cyan-500 text-white flex items-center justify-center font-bold">S</div>
            <ChevronDown size={16} />
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg py-2 z-50">
              <Link href="/admin/profile" className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-slate-100"><User size={16} /> Profile</Link>
              <Link href="/admin/settings" className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-slate-100"><Settings size={16} /> Settings</Link>
              <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-slate-100 w-full"><LogOut size={16} /> Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}




