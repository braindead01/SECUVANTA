import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { api } from '../api/axios';
import { SectionHeading } from '../components/SectionHeading';

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get('/services').then((r) => setServices(r.data.data)).catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeading
        badge="Our Services"
        title="Full-Cycle Software Development"
        subtitle="Select any service to discuss scope, timeline, and architecture."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {services.map((s) => (
          <div key={s._id} className="glass flex flex-col justify-between rounded-2xl p-6">
            <div>
              <h3 className="text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{s.description}</p>
              <ul className="mt-4 space-y-2">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <Link
              to={`/contact?service=${encodeURIComponent(s.title)}`}
              className="mt-6 inline-block text-sm font-semibold text-blue-400 hover:underline"
            >
              Inquire about this service →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
