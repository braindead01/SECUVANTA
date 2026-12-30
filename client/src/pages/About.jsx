import { SectionHeading } from '../components/SectionHeading';

export default function About() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading
        badge="About Us"
        title="Technology Partner for Ambitious Teams"
        subtitle="SECUVANTA is an India-based IT and software development company focused on secure, scalable digital products."
      />
      <div className="grid gap-6 md:grid-cols-2">
        <div className="glass rounded-2xl p-8">
          <h3 className="text-xl font-semibold text-white">Our Mission</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            To help startups, entrepreneurs, and established businesses build smarter software that
            performs reliably under real-world demand without compromising security.
          </p>
        </div>
        <div className="glass rounded-2xl p-8">
          <h3 className="text-xl font-semibold text-white">Our Vision</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            To be a globally trusted engineering partner recognized for clean architecture, modern
            design, and transparent collaboration.
          </p>
        </div>
      </div>
      <div className="glass mt-8 rounded-2xl p-8">
        <h3 className="text-xl font-semibold text-white">Leadership & Team</h3>
        <p className="mt-3 text-sm text-slate-400">
          Add your real founder and engineering team profiles here once ready. We keep all public
          claims factual and transparent.
        </p>
      </div>
    </div>
  );
}
