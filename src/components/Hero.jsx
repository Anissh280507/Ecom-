import { ArrowRightIcon, PlayIcon, SearchIcon, SparklesIcon, StarIcon } from "./Icons";

function Stat({ value, label }) {
  return (
    <div className="glass-panel rounded-2xl px-5 py-4 shadow-lg">
      <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{label}</p>
    </div>
  );
}

function FloatingCard({ title, subtitle, className, icon }) {
  return (
    <div className={`glass-panel absolute rounded-3xl p-4 shadow-soft ${className}`}>
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 via-indigo-500 to-violet-500 text-white shadow-glow">
          {icon}
        </div>
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">{title}</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="section-shell relative overflow-hidden pb-16 pt-14 md:pb-24 md:pt-20">
      <div className="absolute inset-x-0 top-12 -z-10 mx-auto h-72 max-w-5xl rounded-full bg-gradient-to-r from-sky-300/25 via-indigo-400/30 to-violet-400/20 blur-3xl dark:from-sky-500/10 dark:via-indigo-500/10 dark:to-violet-500/10" />
      <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-fadeUp opacity-0 [animation-delay:120ms]">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/80 px-4 py-2 text-sm font-medium text-indigo-700 shadow-sm backdrop-blur dark:border-indigo-400/20 dark:bg-white/5 dark:text-indigo-200">
            <SparklesIcon className="h-4 w-4" />
            Trusted by ambitious learners worldwide
          </div>
          <h1 className="mt-8 max-w-2xl text-5xl font-bold leading-tight tracking-tight text-slate-900 md:text-6xl lg:text-7xl dark:text-white">
            Learn Without Limits
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Upgrade your skills with world-class courses, live mentorship, and immersive learning
            experiences designed for the future of work.
          </p>

          <div className="glass-panel mt-8 flex flex-col gap-3 rounded-[28px] p-3 shadow-soft sm:flex-row sm:items-center">
            <div className="flex flex-1 items-center gap-3 rounded-2xl bg-white/80 px-4 py-3 dark:bg-slate-900/50">
              <SearchIcon className="h-5 w-5 text-slate-400" />
              <input type="text" placeholder="Search design, development, AI, business..." className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 dark:text-slate-100" />
            </div>
            <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition duration-300 hover:scale-[1.02]">
              Explore Courses
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-slate-100">
              View curriculum
            </button>
            <button className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 transition hover:text-indigo-600 dark:text-slate-200 dark:hover:text-indigo-300">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg dark:bg-white/10">
                <PlayIcon className="h-4 w-4" />
              </span>
              Watch platform preview
            </button>
          </div>

          <div className="mt-10 grid max-w-lg grid-cols-2 gap-4">
            <Stat value="10K+" label="Active students leveling up daily" />
            <Stat value="200+" label="Curated premium courses" />
          </div>
        </div>

        <div className="relative min-h-[520px] animate-fadeUp opacity-0 [animation-delay:260ms]">
          <div className="glass-panel absolute inset-x-6 top-10 rounded-[32px] border-white/60 bg-white/75 p-6 shadow-soft dark:border-white/10 dark:bg-slate-900/40">
            <div className="rounded-[28px] bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-indigo-200">Live cohort dashboard</p>
                  <h3 className="mt-2 text-2xl font-semibold">Product Design Mastery</h3>
                </div>
                <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-200">Live now</span>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-3xl bg-white/10 p-4 backdrop-blur">
                  <p className="text-sm text-slate-300">Completion</p>
                  <p className="mt-2 text-3xl font-bold">84%</p>
                  <div className="mt-4 h-2 rounded-full bg-white/10">
                    <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-sky-400 to-violet-400" />
                  </div>
                </div>
                <div className="rounded-3xl bg-white/10 p-4 backdrop-blur">
                  <p className="text-sm text-slate-300">Community rating</p>
                  <div className="mt-3 flex items-center gap-2">
                    <StarIcon className="h-5 w-5 fill-current text-amber-300" />
                    <span className="text-3xl font-bold">4.9</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-300">Loved by 2,300 learners</p>
                </div>
              </div>
              <div className="mt-6 rounded-3xl bg-white/10 p-4 backdrop-blur">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-300">Next milestone</p>
                    <p className="mt-1 font-semibold">Build a polished mobile case study</p>
                  </div>
                  <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900">Join session</button>
                </div>
              </div>
            </div>
          </div>

          <FloatingCard title="Mentor-led sessions" subtitle="1:1 feedback from industry experts" icon={<SparklesIcon className="h-5 w-5" />} className="left-0 top-0 w-64 animate-float" />
          <FloatingCard title="AI study planner" subtitle="Personalized roadmaps for every learner" icon={<StarIcon className="h-5 w-5" />} className="bottom-16 left-8 w-64 animate-float [animation-delay:1s]" />
          <FloatingCard title="Career outcomes" subtitle="Build portfolio-ready projects faster" icon={<ArrowRightIcon className="h-5 w-5" />} className="right-0 top-24 w-60 animate-float [animation-delay:2s]" />
        </div>
      </div>
    </section>
  );
}
