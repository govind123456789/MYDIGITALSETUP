import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Lead from "@/models/Lead";
import Link from "next/link";

export const dynamic = "force-dynamic";

async function getStats() {
  await connectDB();
  const totalUsers = await User.countDocuments({ role: "customer" });
  const totalLeads = await Lead.countDocuments();
  const converted = await Lead.countDocuments({ status: "converted" });

  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  const newSignupsThisWeek = await User.countDocuments({
    role: "customer",
    createdAt: { $gte: oneWeekAgo },
  });

  const conversionRate = totalLeads > 0 ? ((converted / totalLeads) * 100).toFixed(1) : "0";

  return { totalUsers, totalLeads, newSignupsThisWeek, conversionRate };
}

export default async function AdminDashboard() {
  const stats = await getStats();

  const cards = [
    { label: "Total Registered Users", value: stats.totalUsers },
    { label: "New Signups This Week", value: stats.newSignupsThisWeek },
    { label: "Total Leads", value: stats.totalLeads },
    { label: "Conversion Rate", value: `${stats.conversionRate}%` },
  ];

  return (
    <section className="min-h-screen px-6 pt-28 pb-12 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
      <p className="text-gray-400 mb-8">Overview of signups and leads</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {cards.map((c) => (
          <div key={c.label} className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <p className="text-gray-400 text-sm mb-2">{c.label}</p>
            <p className="text-3xl font-bold text-brand-gold">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-4 flex-wrap">
        <Link href="/admin/users" className="bg-white/5 border border-white/10 rounded-lg px-5 py-3 hover:bg-white/10 transition-colors">
          View All Users →
        </Link>
        <Link href="/admin/leads" className="bg-white/5 border border-white/10 rounded-lg px-5 py-3 hover:bg-white/10 transition-colors">
          View All Leads →
        </Link>
        <Link href="/admin/pricing" className="bg-white/5 border border-white/10 rounded-lg px-5 py-3 hover:bg-white/10 transition-colors">
          Edit Pricing →
        </Link>
        <Link href="/admin/content" className="bg-white/5 border border-white/10 rounded-lg px-5 py-3 hover:bg-white/10 transition-colors">
          Edit Site Content →
        </Link>
      </div>
    </section>
  );
}
