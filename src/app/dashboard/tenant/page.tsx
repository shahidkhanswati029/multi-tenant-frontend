"use client";
import Protected from "@/components/Protected";
import { TextInput, Button } from "@/components/Forms";
import { useAuth } from "@/context/auth";
import api from "@/lib/api";
import { useEffect, useState } from "react";
type UserRow = { id: string; email: string; role: string; tenantId: string };
export default function TenantDashboard() {
  const { user, logout } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rows, setRows] = useState<UserRow[]>([]);
  async function createUser() {
    await api.post("/api/tenant/users", { email, password });
    setEmail("");
    setPassword("");
    await refresh();
  }
  async function refresh() {
    const { data } = await api.get("/api/tenant/users");
    setRows(data);
  }
  useEffect(() => {
    refresh();
  }, []);
  return (
    <Protected roles={["TENANT_ADMIN"]}>
      <h1>Tenant Admin</h1>
      <p>
        Signed in as {user?.email} (Tenant: {user?.tenantId})
      </p>
      <button onClick={logout}>Logout</button>
      <hr style={{ margin: "20px 0" }} />
      <h2>Create App User</h2>
      <div style={{ maxWidth: 420 }}>
        <TextInput label="User Email" value={email} onChange={setEmail} />
        <TextInput
          label="User Password"
          type="password"
          value={password}
          onChange={setPassword}
        />
        <Button onClick={createUser}>Create User</Button>
      </div>
      <hr style={{ margin: "20px 0" }} />
      <h2>Your Tenant Users</h2>
      <ul>
        {rows.map((r) => (
          <li key={r.id}>
            {r.email} — {r.role}
          </li>
        ))}
      </ul>
    </Protected>
  );
}
