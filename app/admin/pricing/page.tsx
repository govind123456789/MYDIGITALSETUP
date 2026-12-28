import { connectDB } from "@/lib/db";
import PricingPlan from "@/models/PricingPlan";

export const dynamic = "force-dynamic";

// TODO: Add a form here to create/edit/delete plans (currently read-only display).
// Wire up POST/PUT/DELETE handlers in app/api/pricing/route.ts to make this editable.
export default async function AdminPricingPage() {
  await connectDB();
  const plans = await PricingPlan.find().sort({ order: 1 }).lean();

  return (
    <section className="min-h-screen px-6 pt-28 pb-12 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Pricing Plans</h1>
      <p className="text-zinc-400 mb-8">
        Read-only for now — build an edit form here connected to a PUT /api/pricing/[id] route.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((p: any) => (
          <div key={p._id} className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-brand-gold mb-2">{p.name}</h3>
            <p className="text-2xl font-bold mb-4">
              ₹{p.price}
              <span className="text-sm text-zinc-400">/{p.billingCycle}</span>
            </p>
            <ul className="text-sm text-zinc-400 space-y-1">
              {p.features?.map((f: string, i: number) => (
                <li key={i}>✓ {f}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
