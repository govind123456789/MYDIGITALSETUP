"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const res = await signIn("credentials", { email, password, redirect: false });

    if (res?.error) {
      setError("Invalid credentials.");
      return;
    }

    router.push("/admin");
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-sm bg-white/5 border border-white/10 rounded-2xl p-8">
        <h1 className="text-2xl font-bold mb-2">Admin Login</h1>
        <p className="text-muted text-sm mb-6">My Digital Setups — Admin Panel</p>

        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" placeholder="Admin Email" required value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-brand-green" />
          <input type="password" placeholder="Password" required value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-brand-green" />
          <button type="submit"
            className="w-full bg-brand-green text-brand-dark font-semibold py-3 rounded-lg hover:scale-[1.02] transition-transform">
            Login
          </button>
        </form>
      </div>
    </section>
  );
}
