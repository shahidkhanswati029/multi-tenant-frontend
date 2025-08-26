"use client";
import Protected from "@/components/Protected";
import { TextInput, Button } from "@/components/Forms";
import { useAuth } from "@/context/auth";
import api from "@/lib/api";
import { useState } from "react";
export default function SuperDashboard() {
  const { user, logout } = useAuth();

  const [tenantName, setTenantName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [tenantIdForAdmin, setTenantIdForAdmin] = useState("");
  const [message, setMessage] = useState("");
  async function createTenant() {
    const { data } = await api.post("/api/super/tenants", { name: tenantName });
    setMessage(`Tenant created: ${data.name} (${data.id})`);
  }
  async function createTenantAdmin() {
    const { data } = await api.post("/api/super/tenant-admins", {
      email: adminEmail,
      password: adminPassword,
      tenantId: tenantIdForAdmin,
    });
    setMessage(`Tenant admin created: ${data.email}`);
  }
  return (
    <Protected roles={["SUPER_ADMIN"]}>
      <h1>Super Admin</h1>
      <p>Signed in as {user?.email}</p>
      <button onClick={logout}>Logout</button>
      <hr style={{ margin: "20px 0" }} />
      <h2>Create Tenant</h2>
      <div style={{ maxWidth: 420 }}>
        <TextInput
          label="Tenant Name"
          value={tenantName}
          onChange={setTenantName}
        />
        <Button onClick={createTenant}>Create Tenant</Button>
      </div>
      <hr style={{ margin: "20px 0" }} />
      <h2>Create Tenant Admin</h2>
      <div style={{ maxWidth: 420 }}>
        <TextInput
          label="Tenant ID"
          value={tenantIdForAdmin}
          onChange={setTenantIdForAdmin}
        />
        <TextInput
          label="Admin Email"
          value={adminEmail}
          onChange={setAdminEmail}
        />
        <TextInput
          label="Admin Password"
          type="password"
          value={adminPassword}
          onChange={setAdminPassword}
        />
        <Button onClick={createTenantAdmin}>Create Tenant Admin</Button>
      </div>
      {message && <p style={{ marginTop: 12 }}>{message}</p>}
    </Protected>
  );
}
