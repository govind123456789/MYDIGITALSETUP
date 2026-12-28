"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (res?.error) {
      setError("Invalid email or password.");
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-12 bg-grid overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[#0a0a0c]" />
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-[26rem] h-[26rem] rounded-full bg-brand-gold/15 blur-[110px] -z-10"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white/[0.03] border border-white/10 rounded-2xl p-8 backdrop-blur-sm"
      >
        <span className="text-brand-gold text-xs uppercase tracking-widest">Welcome back</span>
        <h1 className="font-display text-2xl font-semibold mt-2 mb-2">Log in to your account</h1>
        <p className="text-gray-400 text-sm mb-6">
          Access your dashboard and track your service requests.
        </p>

        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-gold transition-colors"
          />
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-gold transition-colors"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-gold text-brand-dark font-semibold py-3 rounded-xl hover:shadow-[0_0_25px_rgba(212,175,55,0.35)] transition-shadow disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-gray-500">OR</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <button
          onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
          className="w-full border border-white/15 py-3 rounded-xl hover:bg-white/5 transition-colors text-sm font-medium"
        >
          Continue with Google
        </button>

        <p className="text-sm text-gray-400 mt-6 text-center">
          Don't have an account?{" "}
          <Link href="/signup" className="text-brand-gold hover:underline">
            Create one
          </Link>
        </p>
        <p className="text-sm text-gray-400 mt-2 text-center">
          <Link href="/forgot-password" className="text-brand-gold hover:underline">
            Forgot password?
          </Link>
        </p>
      </motion.div>
    </section>
  );
}