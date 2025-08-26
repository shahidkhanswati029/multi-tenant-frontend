"use client";
import { useState } from "react";
import { TextInput, Button } from "@/components/Forms";
import { useAuth } from "@/context/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { login, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await login(email, password);
      router.replace("/");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Login failed");
    }
  }
  if (user) return null;
  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={onSubmit} style={{ maxWidth: 360 }}>
        <TextInput
          label="Email"
          value={email}
          onChange={setEmail}
          placeholder="you@example.com"
        />
        <TextInput
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
        />
        {error && <p style={{ color: "crimson" }}>{String(error)}</p>}
        <Button type="submit">Sign in</Button>
      </form>
    </div>
  );
}
