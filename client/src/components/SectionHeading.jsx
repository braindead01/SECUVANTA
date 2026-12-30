export const SectionHeading = ({ badge, title, subtitle }) => (
  <div className="mx-auto mb-12 max-w-2xl text-center">
    {badge && (
      <span className="mb-3 inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
        {badge}
      </span>
    )}
    <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">{title}</h2>
    {subtitle && <p className="mt-3 text-slate-400">{subtitle}</p>}
  </div>
);
