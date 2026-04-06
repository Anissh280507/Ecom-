import SectionHeader from "./SectionHeader";
import { StarIcon } from "./Icons";
import { Link } from "react-router-dom";

function CourseCard({ course }) {
  return (
    <Link to={`/course/${course.slug}`} className="block">
    <article className="group overflow-hidden rounded-[32px] border border-white/50 bg-white/85 shadow-soft backdrop-blur transition duration-300 hover:-translate-y-2 hover:shadow-glow dark:border-white/10 dark:bg-white/5">
      <div className="relative h-56 overflow-hidden">
        <img src={course.image} alt={course.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
        {course.badge ? <span className="absolute left-4 top-4 rounded-full bg-amber-300 px-3 py-1 text-xs font-semibold text-amber-950 shadow">{course.badge}</span> : null}
      </div>
      <div className="p-6">
        <p className="text-sm font-medium text-indigo-600 dark:text-indigo-300">{course.category}</p>
        <h3 className="mt-3 text-xl font-semibold text-slate-900 dark:text-white">{course.title}</h3>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{course.instructor}</p>
        <div className="mt-4 flex items-center gap-2">
          <div className="flex items-center gap-1 text-amber-400">
            {[...Array(5)].map((_, index) => <StarIcon key={index} className="h-4 w-4 fill-current" />)}
          </div>
          <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{course.rating}</span>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <span className="text-2xl font-bold text-slate-900 dark:text-white">{course.price}</span>
          <span className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition group-hover:scale-105 dark:bg-white dark:text-slate-900">Enroll now</span>
        </div>
      </div>
    </article>
    </Link>
  );
}

export default function CoursesSection({ courses }) {
  return (
    <section id="courses" className="section-shell py-16 md:py-24">
      <SectionHeader eyebrow="Popular courses" title="Premium learning experiences students keep recommending" copy="Cohort-based programs, concise masterclasses, and guided practice tracks designed to feel polished from the first lesson to the final project." />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {courses.map((course) => <CourseCard key={course.title} course={course} />)}
      </div>
    </section>
  );
}
