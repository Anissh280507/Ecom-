import SectionHeader from "./SectionHeader";

function FAQItem({ item }) {
  return (
    <details className="group rounded-[28px] border border-white/50 bg-white/85 p-6 shadow-soft transition dark:border-white/10 dark:bg-white/5">
      <summary className="cursor-pointer list-none pr-8 text-lg font-semibold text-slate-900 marker:hidden dark:text-white">
        {item.question}
      </summary>
      <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.answer}</p>
    </details>
  );
}

export default function FAQSection({ faqs }) {
  return (
    <section id="faq" className="section-shell py-16 md:py-24">
      <SectionHeader
        eyebrow="FAQ"
        title="Everything students usually ask before joining"
        copy="A few quick answers about plans, trials, certificates, and learning flexibility."
      />

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {faqs.map((item) => (
          <FAQItem key={item.question} item={item} />
        ))}
      </div>
    </section>
  );
}
