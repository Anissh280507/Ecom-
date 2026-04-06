import SectionHeader from "./SectionHeader";

function FeatureCard({ feature }) {
  const Icon = feature.icon;

  return (
    <article className="rounded-[30px] border border-white/50 bg-gradient-to-br from-white/90 to-indigo-50/80 p-6 shadow-soft transition duration-300 hover:-translate-y-1 dark:border-white/10 dark:from-white/5 dark:to-indigo-500/10">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 via-indigo-500 to-violet-500 text-white shadow-glow">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-5 text-xl font-semibold text-slate-900 dark:text-white">{feature.title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{feature.copy}</p>
    </article>
  );
}

export default function FeaturesSection({ features }) {
  return (
    <section className="section-shell py-16 md:py-24">
      <div className="glass-panel rounded-[40px] px-6 py-12 shadow-soft md:px-10">
        <SectionHeader eyebrow="Why EduSphere" title="Everything you need to learn deeply and move faster" copy="Thoughtful product design, practical mentorship, and career-focused outcomes wrapped in a premium experience that feels motivating every day." />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => <FeatureCard key={feature.title} feature={feature} />)}
        </div>
      </div>
    </section>
  );
}
