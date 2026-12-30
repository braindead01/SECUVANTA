import { useEffect, useState } from 'react';
import { LogOut, Trash2 } from 'lucide-react';
import { api } from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboard() {
  const { admin, logout } = useAuth();
  const [stats, setStats] = useState({ totalInquiries: 0, newInquiries: 0, totalProjects: 0, totalServices: 0 });
  const [inquiries, setInquiries] = useState([]);

  const loadData = async () => {
    const [s, i] = await Promise.all([api.get('/admin/stats'), api.get('/inquiries')]);
    setStats(s.data.data);
    setInquiries(i.data.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateStatus = async (id, status) => {
    await api.patch(`/inquiries/${id}/status`, { status });
    loadData();
  };

  const deleteInquiry = async (id) => {
    await api.delete(`/inquiries/${id}`);
    loadData();
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-sm text-slate-400">Signed in as {admin?.email}</p>
        </div>
        <button
          onClick={logout}
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm text-slate-200 hover:bg-white/5"
        >
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>

      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Total Inquiries', stats.totalInquiries],
          ['New Inquiries', stats.newInquiries],
          ['Projects', stats.totalProjects],
          ['Services', stats.totalServices],
        ].map(([label, val]) => (
          <div key={label} className="glass rounded-2xl p-6">
            <p className="text-xs text-slate-400">{label}</p>
            <p className="mt-2 text-3xl font-bold text-white">{val}</p>
          </div>
        ))}
      </div>

      <div className="glass overflow-x-auto rounded-2xl p-6">
        <h2 className="mb-4 text-lg font-semibold text-white">Recent Inquiries</h2>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-xs uppercase text-slate-400">
              <th className="py-3 pr-4">Name</th>
              <th className="py-3 pr-4">Service</th>
              <th className="py-3 pr-4">Budget</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {inquiries.map((inq) => (
              <tr key={inq._id}>
                <td className="py-3 pr-4">
                  <div className="font-medium text-white">{inq.name}</div>
                  <div className="text-xs text-slate-400">{inq.email}</div>
                </td>
                <td className="py-3 pr-4 text-slate-300">{inq.service}</td>
                <td className="py-3 pr-4 text-slate-300">{inq.budget}</td>
                <td className="py-3 pr-4">
                  <select
                    value={inq.status}
                    onChange={(e) => updateStatus(inq._id, e.target.value)}
                    className="rounded border border-white/10 bg-[#050816] px-2 py-1 text-xs text-white"
                  >
                    <option>New</option>
                    <option>In Review</option>
                    <option>Contacted</option>
                    <option>Closed</option>
                  </select>
                </td>
                <td className="py-3">
                  <button onClick={() => deleteInquiry(inq._id)} className="text-red-400 hover:text-red-300" aria-label="Delete inquiry">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
