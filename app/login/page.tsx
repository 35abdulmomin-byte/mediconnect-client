"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { AuthShell, PasswordInput, authInput } from "@/components/AuthShell";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { error } = await authClient.signIn.email({ email: email.trim(), password });
    setLoading(false);

    if (error) return toast.error(error.message || "Invalid email or password");
    toast.success("Welcome back");
    router.push("/");
  }

  return (
    <AuthShell title="Welcome back" subtitle="Login to manage your appointments.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          placeholder="Email"
          aria-label="Email"
          className={authInput}
        />
        <PasswordInput value={password} onChange={setPassword} autoComplete="current-password" />
        <button disabled={loading} className="w-full rounded-xl bg-med py-3 font-semibold text-white transition hover:bg-med-dark disabled:opacity-60">
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="mt-6 text-center">
        New to MediConnect? <Link href="/register" className="font-semibold text-coral underline">Create an account</Link>
      </p>
    </AuthShell>
  );
}