"use client";

import { useEffect, useState } from "react";

interface LeadRow {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  source: string;
  interestedService?: string;
  status: string;
  createdAt: string;
}

const statusColors: Record<string, string> = {
  new: "bg-blue-500/20 text-blue-300",
  contacted: "bg-yellow-500/20 text-yellow-300",
  converted: "bg-green-500/20 text-green-300",
  closed: "bg-gray-500/20 text-gray-300",
};

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/leads")
      .then((res) => res.json())
      .then((data) => {
        setLeads(data);
        setLoading(false);
      });
  }, []);

  // NOTE: wire this up to a PATCH /api/leads/[id] route to persist status changes
  function updateStatus(id: string, status: string) {
    setLeads((prev) => prev.map((l) => (l._id === id ? { ...l, status } : l)));
  }

  return (
    <section className="min-h-screen px-6 pt-28 pb-12 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Leads &amp; Inquiries ({leads.length})</h1>

      {loading ? (
        <p className="text-zinc-400">Loading leads...</p>
      ) : (
        <div className="overflow-x-auto bg-white/5 border border-white/10 rounded-2xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-zinc-400 border-b border-white/10">
                <th className="p-4">Name</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Source</th>
                <th className="p-4">Interested In</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l._id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="p-4">{l.name}</td>
                  <td className="p-4">{l.phone}</td>
                  <td className="p-4 capitalize">{l.source}</td>
                  <td className="p-4">{l.interestedService || "-"}</td>
                  <td className="p-4">
                    <select
                      value={l.status}
                      onChange={(e) => updateStatus(l._id, e.target.value)}
                      className={`rounded-full px-3 py-1 text-xs border-0 outline-none ${statusColors[l.status]}`}
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="converted">Converted</option>
                      <option value="closed">Closed</option>
                    </select>
                  </td>
                  <td className="p-4">{new Date(l.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
