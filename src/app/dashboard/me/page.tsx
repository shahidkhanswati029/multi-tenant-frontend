"use client";
import Protected from "@/components/Protected";
import { useAuth } from "@/context/auth";
import api from "@/lib/api";
import { useEffect, useState } from "react";
type Me = {
  id: string;
  email: string;
  role: string;
  tenantId?: string | null;
  createdAt: string;
};
export default function MePage() {
  const { user, logout } = useAuth();
  const [me, setMe] = useState<Me | null>(null);
  useEffect(() => {
    api.get("/api/users/me").then((res) => setMe(res.data));
  }, []);
  return (
    <Protected roles={["APP_USER", "TENANT_ADMIN", "SUPER_ADMIN"]}>
      <h1>My Profile</h1>
      <button onClick={logout}>Logout</button>
      <pre style={{ background: "#f7f7f7", padding: 12, borderRadius: 8 }}>
        {JSON.stringify(me ?? user, null, 2)}
      </pre>
    </Protected>
  );
}
