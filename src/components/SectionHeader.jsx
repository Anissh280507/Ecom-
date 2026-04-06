export default function SectionHeader({ eyebrow, title, copy, align = "left" }) {
  const alignment = align === "center" ? "mx-auto text-center" : "";

  return (
    <div className={alignment}>
      {eyebrow ? (
        <span className="inline-flex rounded-full border border-indigo-200/80 bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-indigo-600 shadow-sm backdrop-blur dark:border-indigo-400/20 dark:bg-white/5 dark:text-indigo-300">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="section-title mt-4">{title}</h2>
      {copy ? <p className="section-copy">{copy}</p> : null}
    </div>
  );
}
