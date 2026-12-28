"use client";

import { useState } from "react";

// TODO: Wire this up to an actual email-sending API route once you've configured
// an email provider (e.g. Resend, Nodemailer + SMTP) in .env.local
export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Call your /api/forgot-password route here once built
    setSent(true);
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-24">
      <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-8">
        <h1 className="text-2xl font-bold mb-2">Reset your password</h1>
        <p className="text-zinc-400 text-sm mb-6">
          Enter your email and we'll send you a reset link.
        </p>

        {sent ? (
          <p className="text-green-400 text-sm">
            If an account exists for {email}, a reset link has been sent.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-brand-gold"
            />
            <button
              type="submit"
              className="w-full bg-brand-gold text-brand-dark font-semibold py-3 rounded-lg hover:scale-[1.02] transition-transform"
            >
              Send Reset Link
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
