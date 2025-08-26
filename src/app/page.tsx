"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth";
export default function Home() {
  const { user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!user) router.replace("/login");
    else if (user.role === "SUPER_ADMIN") router.replace("/dashboard/super");
    else if (user.role === "TENANT_ADMIN") router.replace("/dashboard/tenant");
    else router.replace("/dashboard/me");
  }, [user, router]);
  return null;
}
