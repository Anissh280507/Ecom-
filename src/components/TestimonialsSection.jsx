import SectionHeader from "./SectionHeader";
import { QuoteIcon, StarIcon } from "./Icons";

function TestimonialCard({ item }) {
  return (
    <article className="glass-panel rounded-[30px] p-6 shadow-soft transition duration-300 hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={item.avatar} alt={item.name} className="h-14 w-14 rounded-2xl object-cover ring-2 ring-white/60 dark:ring-white/10" />
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">{item.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{item.role}</p>
          </div>
        </div>
        <div className="rounded-2xl bg-indigo-500/10 p-3 text-indigo-500 dark:text-indigo-300">
          <QuoteIcon />
        </div>
      </div>
      <div className="mt-5 flex items-center gap-1 text-amber-400">
        {[...Array(5)].map((_, index) => <StarIcon key={index} className="h-4 w-4 fill-current" />)}
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.quote}</p>
    </article>
  );
}

export default function TestimonialsSection({ testimonials }) {
  return (
    <section className="section-shell py-16 md:py-24">
      <SectionHeader eyebrow="Testimonials" title="Learners love the momentum they build here" copy="A clean, focused platform is only part of the story. The real difference is how quickly students turn learning into confidence, projects, and career growth." align="center" />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {testimonials.map((item) => <TestimonialCard key={item.name} item={item} />)}
      </div>
    </section>
  );
}
