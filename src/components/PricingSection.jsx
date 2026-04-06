import SectionHeader from "./SectionHeader";
import { CheckIcon } from "./Icons";

function PlanCard({ plan }) {
  return (
    <article
      className={`relative overflow-hidden rounded-[32px] border p-8 shadow-soft transition duration-300 hover:-translate-y-2 ${
        plan.featured
          ? "border-indigo-500 bg-white shadow-glow dark:bg-slate-900"
          : "border-white/50 bg-white/85 backdrop-blur dark:border-white/10 dark:bg-white/5"
      }`}
    >
      {plan.featured ? (
        <div className="absolute inset-x-0 top-0 bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-500 py-2 text-center text-xs font-semibold uppercase tracking-[0.24em] text-white">
          Most popular
        </div>
      ) : null}

      <div className={plan.featured ? "pt-6" : ""}>
        <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">{plan.title}</h3>
        <p className="mt-3 min-h-[56px] text-sm leading-7 text-slate-600 dark:text-slate-300">
          {plan.description}
        </p>

        <div className="mt-6 flex items-end gap-1">
          <span className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {plan.price}
          </span>
          <span className="pb-1 text-sm font-medium text-slate-500 dark:text-slate-400">
            {plan.unit}
          </span>
        </div>

        <button
          className={`mt-6 w-full rounded-2xl px-5 py-3 text-sm font-semibold transition hover:scale-[1.01] ${
            plan.featured
              ? "bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-500 text-white shadow-glow"
              : "border border-indigo-200 bg-white text-indigo-700 dark:border-white/10 dark:bg-white/5 dark:text-indigo-200"
          }`}
        >
          {plan.cta}
        </button>

        <p className="mt-5 text-sm font-medium text-slate-500 dark:text-slate-400">{plan.note}</p>

        <div className="mt-8 border-t border-slate-200/80 pt-6 dark:border-white/10">
          <div className="space-y-4">
            {plan.features.map((feature) => (
              <div key={feature} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function PricingSection({ plans }) {
  return (
    <section id="pricing" className="section-shell py-16 md:py-24">
      <SectionHeader
        eyebrow="Student plans"
        title="Choose weekly, monthly, or annual learning access"
        copy="Flexible plans for focused students, fast upskillers, and long-term learners. Start with a 7-day free trial on the monthly plan and upgrade whenever you're ready."
        align="center"
      />

      <div className="mt-8 rounded-[32px] border border-indigo-100/80 bg-gradient-to-r from-sky-100/80 via-white to-violet-100/80 px-6 py-5 text-center shadow-lg dark:border-white/10 dark:from-sky-500/10 dark:via-white/5 dark:to-violet-500/10">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-indigo-600 dark:text-indigo-300">
          7-day free trial program
        </p>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Explore premium courses, AI recommendations, and guided learning paths free for 7 days
          before your monthly subscription begins.
        </p>
      </div>

      <div className="mt-10 grid gap-6 xl:grid-cols-3">
        {plans.map((plan) => (
          <PlanCard key={plan.title} plan={plan} />
        ))}
      </div>
    </section>
  );
}
