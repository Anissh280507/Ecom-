import { InstagramIcon, LinkedinIcon, TwitterIcon } from "./Icons";

export default function Footer() {
  const columns = [
    { title: "Platform", links: ["Courses", "Pricing", "Categories", "Mentors"] },
    { title: "Company", links: ["About", "Business", "Careers", "Press"] },
    { title: "Resources", links: ["Blog", "Help Center", "Guides", "Community"] },
  ];

  return (
    <footer id="business" className="section-shell pb-10 pt-6">
      <div className="rounded-[36px] border border-slate-800 bg-[linear-gradient(180deg,#0f172a_0%,#111827_45%,#020617_100%)] px-6 py-10 text-white shadow-soft md:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 via-indigo-500 to-violet-500 text-lg font-bold text-white shadow-glow">E</div>
              <div>
                <p className="text-lg font-semibold text-white">EduSphere</p>
                <p className="text-sm text-slate-400">Premium online learning for modern careers.</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
              Learn with clarity, stay inspired, and build real-world skills with a platform that feels as premium as the outcomes it helps create.
            </p>
            <div className="mt-6 flex items-center gap-3 text-slate-300">
              {[LinkedinIcon, TwitterIcon, InstagramIcon].map((Icon, index) => (
                <button key={index} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:scale-105 hover:text-indigo-300" aria-label="Social link">
                  <Icon />
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">{column.title}</h3>
                <div className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <a key={link} href="#" className="block text-sm text-slate-300 transition hover:text-indigo-300">
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-400">
          Copyright 2026 EduSphere. Crafted for modern learners and forward-thinking teams.
        </div>
      </div>
    </footer>
  );
}
