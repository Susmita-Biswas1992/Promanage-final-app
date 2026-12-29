"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

const dashboard: Record<string, string> = {
  admin: "/admin/dashboard",
  manager: "/manager/dashboard",
  "team-member": "/team-member/dashboard",
};

export default function ProtectedRoute({
  role,
  children,
}: {
  role: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const user = useSelector((state: any) => state.auth.user);

  useEffect(() => {
    if (!user) {
      router.replace("/login");
    } else if (user.role !== role) {
      router.replace(dashboard[user.role]);
    }
  }, [user, role, router]);

  if (!user || user.role !== role) return null;

  return <>{children}</>;
}