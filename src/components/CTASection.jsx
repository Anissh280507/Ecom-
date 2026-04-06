export default function CTASection() {
  return (
    <section className="section-shell py-16 md:py-24">
      <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-600 px-6 py-14 text-center text-white shadow-glow md:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.28),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.18),_transparent_30%)]" />
        <div className="relative">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/80">Ready to begin</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">Start Learning Today</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/85 md:text-base">
            Join thousands of learners building the next chapter of their careers with curated programs, mentorship, and a platform designed to keep momentum high.
          </p>
          <button className="mt-8 rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-900 shadow-lg transition hover:scale-105">Join Now</button>
        </div>
      </div>
    </section>
  );
}
