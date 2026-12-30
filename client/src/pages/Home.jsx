import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap, Layers, Cpu } from 'lucide-react';
import { api } from '../api/axios';
import { SectionHeading } from '../components/SectionHeading';

export default function Home() {
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    api.get('/services').then((r) => setServices(r.data.data.slice(0, 6))).catch(() => {});
    api.get('/projects?featured=true').then((r) => setProjects(r.data.data.slice(0, 3))).catch(() => {});
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 pb-24 pt-20 text-center md:pt-28">
        <div className="pointer-events-none absolute inset-x-0 top-10 -z-10 mx-auto h-72 w-72 rounded-full bg-blue-600/20 blur-[120px]" />
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="mb-6 inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-purple-300">
            SECUVANTA • INDIA & GLOBAL
          </span>
          <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-white md:text-6xl">
            Build Smarter.{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Grow Faster.
            </span>{' '}
            Stay Secure.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            We design, engineer, and scale high-performance web applications, APIs, and digital
            products built with security at the core.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:opacity-90"
            >
              Start Your Project <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/portfolio"
              className="glass rounded-xl px-7 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-blue-400/40 hover:text-white"
            >
              Explore Portfolio
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Why Choose Secuvanta */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <SectionHeading
          badge="Why Secuvanta"
          title="Engineered for Reliability & Scale"
          subtitle="Clean architecture, modern tooling, and security-first development practices."
        />
        <div className="grid gap-6 md:grid-cols-4">
          {[
            { icon: ShieldCheck, title: 'Security First', text: 'JWT auth, validation, rate limiting, and hardened APIs by default.' },
            { icon: Zap, title: 'High Performance', text: 'Optimized React frontends and lean Node.js services for fast load times.' },
            { icon: Layers, title: 'Scalable Stack', text: 'Modular MERN architecture designed to evolve with your product.' },
            { icon: Cpu, title: 'Modern Delivery', text: 'Transparent milestones, clean Git workflows, and cloud-ready deploys.' },
          ].map((item) => (
            <div key={item.title} className="glass rounded-2xl p-6">
              <item.icon className="mb-4 h-7 w-7 text-blue-400" />
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Overview */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <SectionHeading
          badge="Services"
          title="End-to-End Software Engineering"
          subtitle="From sleek marketing sites to full-stack platforms and AI integrations."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <div key={s._id} className="glass rounded-2xl p-6 transition hover:border-blue-500/40">
              <h3 className="text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{s.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/services" className="text-sm font-semibold text-blue-400 hover:underline">
            View all services →
          </Link>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <SectionHeading
          badge="Portfolio"
          title="Featured Projects"
          subtitle="Sample builds demonstrating our engineering standards."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <Link key={p._id} to={`/portfolio/${p.slug}`} className="glass rounded-2xl p-6 transition hover:border-purple-500/40">
              <span className="text-xs font-medium text-purple-300">{p.category}</span>
              <h3 className="mt-2 text-lg font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{p.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.techStack.slice(0, 3).map((t) => (
                  <span key={t} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-300">
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Demo Testimonials */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <SectionHeading
          badge="Demo Content"
          title="Client Testimonials (Demonstration)"
          subtitle="Clearly labeled placeholder cards ready to be replaced with verified client feedback."
        />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-slate-300">
              "[Demo Testimonial] SECUVANTA delivered a clean, fast web platform ahead of schedule
              with solid backend security practices."
            </p>
            <p className="mt-4 text-xs text-slate-500">— [Client Name], [Company]</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-slate-300">
              "[Demo Testimonial] Clear communication, thoughtful UI/UX, and reliable deployment
              support throughout the project."
            </p>
            <p className="mt-4 text-xs text-slate-500">— [Client Name], [Company]</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="glass rounded-3xl border-blue-500/20 p-10 text-center md:p-14">
          <h2 className="text-3xl font-bold text-white">Ready to build something remarkable?</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-400">
            Tell us about your idea and we will respond with a tailored technical roadmap.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-3.5 text-sm font-semibold text-white"
          >
            Get in Touch <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
