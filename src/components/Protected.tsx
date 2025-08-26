"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/context/auth";
export default function Protected({
  children,
  roles,
}: {
  children: React.ReactNode;
  roles?: Array<"SUPER_ADMIN" | "TENANT_ADMIN" | "APP_USER">;
}) {
  const { user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!user) router.replace("/login");
    else if (roles && !roles.includes(user.role)) router.replace("/login");
  }, [user, roles, router]);
  if (!user) return null;
  if (roles && !roles.includes(user.role)) return null;
  return <>{children}</>;
}
