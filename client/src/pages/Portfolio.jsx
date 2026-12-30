import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/axios';
import { SectionHeading } from '../components/SectionHeading';

export default function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [category, setCategory] = useState('All');

  useEffect(() => {
    api.get('/projects').then((r) => setProjects(r.data.data)).catch(() => {});
  }, []);

  const categories = ['All', ...new Set(projects.map((p) => p.category))];
  const filtered = category === 'All' ? projects : projects.filter((p) => p.category === category);

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeading
        badge="Portfolio"
        title="Selected & Demonstration Work"
        subtitle="Explore our engineering capabilities across web, e-commerce, and backend systems."
      />
      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
              category === c
                ? 'bg-blue-500 text-white'
                : 'border border-white/10 bg-white/5 text-slate-300 hover:text-white'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {filtered.map((p) => (
          <Link
            key={p._id}
            to={`/portfolio/${p.slug}`}
            className="glass rounded-2xl p-6 transition hover:border-blue-400/40"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-blue-400">{p.category}</span>
              {p.isDemo && (
                <span className="rounded bg-purple-500/20 px-2 py-0.5 text-[10px] font-semibold text-purple-300">
                  DEMO
                </span>
              )}
            </div>
            <h3 className="mt-2 text-lg font-semibold text-white">{p.title}</h3>
            <p className="mt-2 text-sm text-slate-400">{p.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.techStack.map((t) => (
                <span key={t} className="rounded bg-white/5 px-2 py-1 text-xs text-slate-300">
                  {t}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
