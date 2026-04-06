import SectionHeader from "./SectionHeader";

function CategoryCard({ item }) {
  const Icon = item.icon;

  return (
    <article className="group glass-panel rounded-[28px] p-6 shadow-lg transition duration-300 hover:-translate-y-2 hover:scale-[1.01] hover:shadow-glow">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 via-indigo-500 to-violet-500 text-white shadow-lg transition duration-300 group-hover:shadow-glow">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.copy}</p>
      <p className="mt-4 text-sm font-medium text-indigo-600 dark:text-indigo-300">{item.count}</p>
    </article>
  );
}

export default function CategoriesSection({ categories }) {
  return (
    <section id="categories" className="section-shell py-16 md:py-24">
      <SectionHeader eyebrow="Top categories" title="Explore high-demand skills across modern disciplines" copy="From AI-powered product workflows to creator-led design systems, discover curated paths built for ambitious learners and fast-moving teams." />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((item) => <CategoryCard key={item.title} item={item} />)}
      </div>
    </section>
  );
}
