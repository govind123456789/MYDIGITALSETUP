import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  return (
    <section className="min-h-screen px-6 pt-28 pb-12 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">
        Welcome{session?.user?.name ? `, ${session.user.name}` : ""} 👋
      </h1>
      <p className="text-zinc-400 mb-8">
        This is your customer dashboard. Build out: your service requests, their
        status, and a button to raise a new request here.
      </p>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <p className="text-sm text-zinc-400">Logged in as: {session?.user?.email}</p>
      </div>
    </section>
  );
}
