"use client";

import { useEffect, useState } from "react";

interface UserRow {
  _id: string;
  name: string;
  email: string;
  phone: string;
  interestedService: string;
  createdAt: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  const filtered = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  function exportCSV() {
    const header = "Name,Email,Phone,Interested Service,Signup Date\n";
    const rows = filtered
      .map((u) => `${u.name},${u.email},${u.phone},${u.interestedService},${new Date(u.createdAt).toLocaleDateString()}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "users.csv";
    a.click();
  }

  return (
    <section className="min-h-screen px-6 pt-28 pb-12 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h1 className="text-3xl font-bold">Registered Users ({filtered.length})</h1>
        <div className="flex gap-3">
          <input
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-black/30 border border-white/10 rounded-lg px-4 py-2 outline-none focus:border-brand-gold"
          />
          <button onClick={exportCSV} className="bg-brand-gold text-brand-dark px-4 py-2 rounded-lg font-semibold">
            Export CSV
          </button>
        </div>
      </div>

      {loading ? (
        <p className="text-gray-400">Loading users...</p>
      ) : (
        <div className="overflow-x-auto bg-white/5 border border-white/10 rounded-2xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-400 border-b border-white/10">
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Interested In</th>
                <th className="p-4">Signup Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u._id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="p-4">{u.name}</td>
                  <td className="p-4">{u.email}</td>
                  <td className="p-4">{u.phone}</td>
                  <td className="p-4">{u.interestedService}</td>
                  <td className="p-4">{new Date(u.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
