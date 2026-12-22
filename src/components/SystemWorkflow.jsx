/**
 * SAL Education - College Attendance Management System
 * System workflow diagram for the project demo page.
 *
 * The whole flow as one connected path: six steps in a snake on
 * desktop, a vertical line on mobile. A pulse travels the path and
 * each step lights up as it passes. Hovering pauses the pulse;
 * clicking a step pins it.
 */

import { useEffect, useRef, useState } from 'react';

const STEP_MS = 1600;

const iconProps = {
  className: 'h-6 w-6',
  fill: 'none',
  viewBox: '0 0 24 24',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const steps = [
  {
    id: 'login',
    role: 'Everyone',
    title: 'One login for all',
    body: 'Admin, teacher and student sign in on the same page. The role comes from the account, so each person lands on their own dashboard.',
    detail: 'No separate portals to remember — one address, three dashboards.',
    icon: (
      <svg {...iconProps}>
        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
        <path d="m10 17 5-5-5-5" />
        <path d="M15 12H3" />
      </svg>
    ),
  },
  {
    id: 'setup',
    role: 'Admin',
    title: 'Term is set up once',
    body: 'Classes, batches, subjects and teachers are created, and every lecture is placed on the timetable before the term begins.',
    detail: 'CE-B, batches A–C, subjects and Mon–Sat slots — configured one time.',
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
        <path d="m9 16 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'rollcall',
    role: 'Teacher',
    title: 'Roll call in a minute',
    body: 'The current lecture is already on screen. Theory loads the full class, a lab loads only that batch — mark all present, tap the absentees.',
    detail: 'Proxy lectures too: a teacher on leave hands the slot to a peer.',
    icon: (
      <svg {...iconProps}>
        <rect x="8" y="2" width="8" height="4" rx="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path d="m9 14 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'save',
    role: 'System',
    title: 'Saved once, with a name on it',
    body: 'The record goes to PostgreSQL stamped with who marked it and when. The same slot cannot be marked twice for a day.',
    detail: 'A correction edits the same record — no duplicates, full audit trail.',
    icon: (
      <svg {...iconProps}>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14a9 3 0 0 0 18 0V5" />
        <path d="M3 12a9 3 0 0 0 18 0" />
      </svg>
    ),
  },
  {
    id: 'student',
    role: 'Student',
    title: 'Percentage moves live',
    body: 'Every saved lecture updates the student\u2019s subject-wise percentage at once, so falling below 75% shows up the same day.',
    detail: 'Students also apply for leave and check their timetable here.',
    icon: (
      <svg {...iconProps}>
        <path d="M3 3v18h18" />
        <path d="m7 15 4-6 4 3 5-8" />
      </svg>
    ),
  },
  {
    id: 'reports',
    role: 'College',
    title: 'Reports without registers',
    body: 'Defaulter lists for any class come out in one click, and exam clearance is decided from the same records.',
    detail: 'Hall tickets, HOD reviews, teacher accountability — one source.',
    icon: (
      <svg {...iconProps}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M9 15h6M9 11h2" />
      </svg>
    ),
  },
];

/* Desktop snake order: top row left→right, bottom row right→left.
   Grid placement is done with order classes so the DOM (and mobile)
   stays in step order. */
const desktopOrder = [
  'lg:col-start-1 lg:row-start-1',
  'lg:col-start-2 lg:row-start-1',
  'lg:col-start-3 lg:row-start-1',
  'lg:col-start-3 lg:row-start-2',
  'lg:col-start-2 lg:row-start-2',
  'lg:col-start-1 lg:row-start-2',
];

export default function SystemWorkflow() {
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const running = inView && !pinned && !hovering;

  useEffect(() => {
    if (!running) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [active, running]);

  return (
    <section
      id="flowchart"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-slate-200 bg-white py-16 lg:py-24"
    >
      {/* faint dot grid, kept quiet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgb(148 163 184 / 0.45) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage: 'radial-gradient(ellipse 90% 80% at 50% 45%, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 45%, black 30%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            How the system works
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-500 sm:text-base">
            From the first login of the term to the final defaulter list —
            follow the line, that is the whole flow.
          </p>
        </div>

        <div
          className="relative mt-12 lg:mt-16"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          {/* Desktop connecting path (behind the cards) */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 hidden h-full w-full lg:block"
            viewBox="0 0 1200 560"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              id="workflow-path"
              d="M 200 128 H 1000 Q 1085 128 1085 205 V 355 Q 1085 432 1000 432 H 200"
              stroke="#e2e8f0"
              strokeWidth="2"
            />
            <path
              d="M 200 128 H 1000 Q 1085 128 1085 205 V 355 Q 1085 432 1000 432 H 200"
              stroke="url(#workflow-gradient)"
              strokeWidth="2"
              pathLength="100"
              strokeDasharray="100"
              className={inView ? 'workflow-draw' : undefined}
              style={inView ? undefined : { strokeDashoffset: 100 }}
            />
            <defs>
              <linearGradient id="workflow-gradient" x1="0" y1="0" x2="1200" y2="560" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#1d4ed8" />
                <stop offset="1" stopColor="#16a34a" />
              </linearGradient>
            </defs>
            {running && (
              <>
                <circle r="10" fill="#22c55e" opacity="0.25">
                  <animateMotion dur={`${(STEP_MS * steps.length) / 1000}s`} repeatCount="indefinite">
                    <mpath href="#workflow-path" />
                  </animateMotion>
                </circle>
                <circle r="4.5" fill="#4ade80">
                  <animateMotion dur={`${(STEP_MS * steps.length) / 1000}s`} repeatCount="indefinite">
                    <mpath href="#workflow-path" />
                  </animateMotion>
                </circle>
              </>
            )}
          </svg>

          {/* Mobile connecting line */}
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-[27px] top-6 w-0.5 bg-slate-200 lg:hidden"
          />
          <span
            aria-hidden="true"
            className="absolute left-[27px] top-6 w-0.5 bg-gradient-to-b from-blue-700 to-green-600 transition-all duration-700 ease-out lg:hidden"
            style={{ height: `calc(${(active / (steps.length - 1)) * 100}% - 3rem)` }}
          />

          <ol className="relative grid gap-4 pl-16 sm:gap-5 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14 lg:pl-0">
            {steps.map((step, i) => {
              const isActive = i === active;
              const isDone = i < active;
              return (
                <li key={step.id} className={desktopOrder[i]}>
                  <button
                    type="button"
                    onClick={() => {
                      setActive(i);
                      setPinned(true);
                    }}
                    aria-current={isActive ? 'step' : undefined}
                    className={`group relative block h-full w-full rounded-2xl border p-5 text-left transition-all duration-500 ease-out sm:p-6 ${
                      isActive
                        ? '-translate-y-1 border-blue-600 bg-white shadow-[0_20px_45px_-20px_rgb(29_78_216/0.45)]'
                        : 'border-slate-200 bg-white shadow-sm hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md'
                    } ${inView ? 'translate-y-0 opacity-100' : 'opacity-0'} ${
                      isActive && inView ? '-translate-y-1' : ''
                    }`}
                    style={{ transitionDelay: inView ? `${i * 140}ms` : '0ms' }}
                  >
                    {/* node dot on the mobile line */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-16 top-6 flex h-14 w-14 items-center justify-center lg:hidden ${
                        isActive ? 'text-green-600' : 'text-slate-400'
                      }`}
                    >
                      <span
                        className={`h-3.5 w-3.5 rounded-full border-2 transition-all duration-300 ${
                          isActive
                            ? 'scale-125 border-green-500 bg-green-500 shadow-[0_0_0_6px_rgb(34_197_94/0.18)]'
                            : isDone
                              ? 'border-blue-700 bg-blue-700'
                              : 'border-slate-300 bg-white'
                        }`}
                      />
                    </span>

                    <span className="flex items-start justify-between">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-500 ${
                          isActive
                            ? 'bg-blue-700 text-white'
                            : 'bg-blue-50 text-blue-700 group-hover:bg-blue-100'
                        }`}
                      >
                        {step.icon}
                      </span>
                      <span
                        className={`font-mono text-sm font-semibold tabular-nums transition-colors duration-500 ${
                          isActive ? 'text-green-600' : 'text-slate-400'
                        }`}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </span>

                    <span className="mt-4 block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      {step.role}
                    </span>
                    <span className="mt-1 block text-base font-semibold text-slate-900 sm:text-lg">
                      {step.title}
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-slate-500">
                      {step.body}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Active step detail + controls */}
        <div className="mt-10 flex flex-col items-center gap-4 lg:mt-14">
          <p key={active} className="workflow-fade max-w-xl text-center text-sm text-slate-500">
            <span className="font-semibold text-slate-900">{steps[active].title}.</span>{' '}
            {steps[active].detail}
          </p>
          <div className="flex items-center gap-2">
            {steps.map((step, i) => (
              <button
                key={step.id}
                type="button"
                aria-label={`Go to step ${i + 1}: ${step.title}`}
                onClick={() => {
                  setActive(i);
                  setPinned(true);
                }}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === active ? 'w-8 bg-green-500' : 'w-3 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
            {pinned && (
              <button
                type="button"
                onClick={() => setPinned(false)}
                className="ml-3 inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-900"
              >
                <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6 4l10 6-10 6z" />
                </svg>
                Play flow
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
