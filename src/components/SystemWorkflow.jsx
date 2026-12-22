/**
 * SAL Education - College Attendance Management System
 * System workflow walkthrough for the project demo page.
 *
 * One story, told in six steps: login, setup, roll call, save,
 * student view, reports. Steps advance on their own while the
 * section is on screen; clicking a step jumps to it and pauses.
 */

import { useEffect, useRef, useState } from 'react';

const STEP_MS = 3400;

const steps = [
  {
    id: 'login',
    title: 'Everyone signs in from one page',
    body: 'Admin, teacher and student use the same login. The system reads the role from the account and opens the right dashboard — nobody picks a portal.',
  },
  {
    id: 'setup',
    title: 'Admin sets up the term once',
    body: 'Classes, batches, subjects and teachers are created up front, and every lecture slot is placed on the timetable. After that, daily work runs itself.',
  },
  {
    id: 'rollcall',
    title: 'Teacher takes roll call',
    body: 'The slot for the current lecture is already on the teacher\u2019s screen. Theory loads the full class, a lab loads only that batch. Mark all present, tap the absentees, done.',
  },
  {
    id: 'save',
    title: 'Attendance is saved, once',
    body: 'The record goes to PostgreSQL with the teacher\u2019s name and time on it. The same slot cannot be marked twice for a day — a correction updates the same record.',
  },
  {
    id: 'student',
    title: 'Student sees the percentage move',
    body: 'Every saved lecture updates the student\u2019s subject-wise percentage immediately, so a drop below 75% is visible the day it happens, not at exam time.',
  },
  {
    id: 'reports',
    title: 'College gets its reports',
    body: 'Admin can pull the defaulter list for any class in one click, and exam clearance is decided from the same records — no registers, no re-counting.',
  },
];

/* ------------------------------------------------------------------ */
/* Small visuals, one per step. They remount on every step change,     */
/* so their CSS animations replay.                                     */
/* ------------------------------------------------------------------ */

function LoginVisual() {
  return (
    <div className="mx-auto w-full max-w-xs rounded-xl border border-slate-700 bg-slate-900 p-5">
      <p className="text-sm font-semibold text-white">SAL Education</p>
      <p className="mt-0.5 text-xs text-slate-400">College Attendance Management System</p>
      <div className="mt-4 space-y-2.5">
        <div className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-300">
          teacher@sal.edu
        </div>
        <div className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-xs tracking-widest text-slate-300">
          ••••••••
        </div>
        <div className="workflow-pop rounded-md bg-blue-700 px-3 py-2 text-center text-xs font-semibold text-white">
          Sign in
        </div>
      </div>
      <p className="workflow-fade mt-3 text-center text-[11px] text-slate-400" style={{ animationDelay: '700ms' }}>
        Role detected: <span className="font-semibold text-green-400">Teacher</span> → opening dashboard
      </p>
    </div>
  );
}

function SetupVisual() {
  const rows = [
    ['Class', 'CE-B · Semester 6'],
    ['Batches', 'A · B · C'],
    ['Subjects', 'DBMS, OS, CN, WT'],
    ['Timetable', 'Mon–Sat lecture slots'],
  ];
  return (
    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-xl border border-slate-700">
      {rows.map(([label, value], i) => (
        <div
          key={label}
          className="workflow-fade flex items-center justify-between bg-slate-900 px-4 py-3 text-sm odd:bg-slate-900/60"
          style={{ animationDelay: `${i * 220}ms` }}
        >
          <span className="text-slate-400">{label}</span>
          <span className="font-medium text-white">{value}</span>
        </div>
      ))}
    </div>
  );
}

function RollCallVisual() {
  const students = [
    ['101', 'Aarav Patel', true],
    ['102', 'Diya Shah', true],
    ['103', 'Rohan Mehta', false],
    ['104', 'Ananya Joshi', true],
    ['105', 'Kabir Verma', true],
  ];
  return (
    <div className="mx-auto w-full max-w-sm rounded-xl border border-slate-700 bg-slate-900 p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-white">DBMS · Theory</p>
        <span className="text-xs text-slate-400">10:30 AM</span>
      </div>
      <ul className="mt-3 divide-y divide-slate-800">
        {students.map(([roll, name, present], i) => (
          <li
            key={roll}
            className="workflow-fade flex items-center justify-between py-2 text-sm"
            style={{ animationDelay: `${i * 240}ms` }}
          >
            <span className="text-slate-300">
              <span className="mr-2 font-mono text-xs text-slate-500">{roll}</span>
              {name}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                present ? 'bg-green-500/15 text-green-400' : 'bg-red-500/15 text-red-400'
              }`}
            >
              {present ? 'Present' : 'Absent'}
            </span>
          </li>
        ))}
      </ul>
      <p className="workflow-fade mt-3 text-xs text-slate-400" style={{ animationDelay: '1350ms' }}>
        4 of 5 present · saved in under a minute
      </p>
    </div>
  );
}

function SaveVisual() {
  return (
    <div className="mx-auto w-full max-w-sm rounded-xl border border-slate-700 bg-slate-900 p-4 font-mono text-xs">
      <p className="text-slate-500">attendance_records</p>
      <div className="workflow-fade mt-2 rounded-md bg-slate-950 px-3 py-2 text-slate-300" style={{ animationDelay: '200ms' }}>
        DBMS · CE-B · today · marked by Prof. Shah
      </div>
      <div className="workflow-fade mt-2 rounded-md bg-slate-950 px-3 py-2 text-slate-300" style={{ animationDelay: '650ms' }}>
        42 present · 3 absent · 10:31 AM
      </div>
      <div
        className="workflow-fade mt-2 flex items-center gap-2 rounded-md border border-slate-800 px-3 py-2 text-slate-400"
        style={{ animationDelay: '1200ms' }}
      >
        <svg className="h-3.5 w-3.5 shrink-0 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
        Same slot marked again? Blocked — record already exists.
      </div>
    </div>
  );
}

function StudentVisual() {
  return (
    <div className="mx-auto w-full max-w-sm rounded-xl border border-slate-700 bg-slate-900 p-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold text-white">My attendance</p>
          <p className="mt-0.5 text-xs text-slate-400">Semester 6 · all subjects</p>
        </div>
        <p className="text-3xl font-bold text-white">
          79<span className="text-base text-slate-400">%</span>
        </p>
      </div>
      <div className="relative mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
        <div className="workflow-bar h-full rounded-full bg-green-500" style={{ '--bar-width': '79%' }} />
      </div>
      <div className="relative mt-1.5 h-4 text-[11px] text-slate-500">
        <span className="absolute" style={{ left: '75%', transform: 'translateX(-50%)' }}>
          75% needed
        </span>
      </div>
      <p className="workflow-fade mt-2 text-xs text-green-400" style={{ animationDelay: '1100ms' }}>
        Above the line — eligible for exams.
      </p>
    </div>
  );
}

function ReportsVisual() {
  const rows = [
    ['CE-A', '3 students below 75%'],
    ['CE-B', '1 student below 75%'],
    ['CE-C', 'All clear'],
  ];
  return (
    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-xl border border-slate-700">
      <div className="flex items-center justify-between bg-slate-900 px-4 py-3">
        <p className="text-sm font-semibold text-white">Defaulter report</p>
        <span className="workflow-pop rounded-md bg-blue-700 px-2.5 py-1 text-[11px] font-semibold text-white">
          Export
        </span>
      </div>
      {rows.map(([cls, note], i) => (
        <div
          key={cls}
          className="workflow-fade flex items-center justify-between border-t border-slate-800 bg-slate-900/60 px-4 py-3 text-sm"
          style={{ animationDelay: `${350 + i * 240}ms` }}
        >
          <span className="font-medium text-white">{cls}</span>
          <span className={note === 'All clear' ? 'text-green-400' : 'text-slate-300'}>{note}</span>
        </div>
      ))}
    </div>
  );
}

const visuals = [LoginVisual, SetupVisual, RollCallVisual, SaveVisual, StudentVisual, ReportsVisual];

/* ------------------------------------------------------------------ */

export default function SystemWorkflow() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [active, playing, inView]);

  const jumpTo = (index) => {
    setActive(index);
    setPlaying(false);
  };

  const Visual = visuals[active];

  return (
    <section id="flowchart" ref={sectionRef} className="border-t border-slate-800 bg-slate-900/60 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            How the system works
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
            From the first login of the term to the final defaulter list — this is the
            whole flow, in the order it actually happens.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          {/* Step list */}
          <ol className="relative">
            <span aria-hidden="true" className="absolute bottom-4 left-[15px] top-4 w-px bg-slate-800" />
            <span
              aria-hidden="true"
              className="absolute left-[15px] top-4 w-px bg-blue-500 transition-all duration-700 ease-out"
              style={{ height: `calc(${(active / (steps.length - 1)) * 100}% - 2rem)` }}
            />
            {steps.map((step, i) => {
              const isActive = i === active;
              const isDone = i < active;
              return (
                <li key={step.id} className="relative">
                  <button
                    type="button"
                    onClick={() => jumpTo(i)}
                    aria-current={isActive ? 'step' : undefined}
                    className="group flex w-full items-start gap-4 py-3 text-left"
                  >
                    <span
                      className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-colors duration-300 ${
                        isActive
                          ? 'border-blue-500 bg-blue-600 text-white'
                          : isDone
                            ? 'border-blue-500/60 bg-slate-900 text-blue-400'
                            : 'border-slate-700 bg-slate-900 text-slate-500 group-hover:border-slate-500 group-hover:text-slate-300'
                      }`}
                    >
                      {isDone ? (
                        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        i + 1
                      )}
                    </span>
                    <span className="min-w-0 pt-1">
                      <span
                        className={`block text-sm font-semibold transition-colors duration-300 sm:text-base ${
                          isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                        }`}
                      >
                        {step.title}
                      </span>
                      <span
                        className={`grid transition-all duration-500 ease-out ${
                          isActive ? 'mt-1.5 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <span className="overflow-hidden text-sm leading-relaxed text-slate-400">
                          {step.body}
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Visual panel */}
          <div>
            <div className="flex min-h-[320px] items-center rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-8 sm:px-8">
              <div key={active} className="w-full">
                <Visual />
              </div>
            </div>

            {/* Progress + play/pause */}
            <div className="mt-4 flex items-center gap-4">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-700 text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                aria-label={playing ? 'Pause walkthrough' : 'Play walkthrough'}
              >
                {playing ? (
                  <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6 4h3v12H6zM11 4h3v12h-3z" />
                  </svg>
                ) : (
                  <svg className="ml-0.5 h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6 4l10 6-10 6z" />
                  </svg>
                )}
              </button>
              <div className="flex flex-1 gap-1.5" aria-hidden="true">
                {steps.map((step, i) => (
                  <span key={step.id} className="h-1 flex-1 overflow-hidden rounded-full bg-slate-800">
                    {i < active && <span className="block h-full w-full bg-blue-500" />}
                    {i === active && playing && inView && (
                      <span
                        key={`progress-${active}`}
                        className="workflow-progress block h-full bg-blue-500"
                        style={{ animationDuration: `${STEP_MS}ms` }}
                      />
                    )}
                    {i === active && !(playing && inView) && (
                      <span className="block h-full w-full bg-blue-500/60" />
                    )}
                  </span>
                ))}
              </div>
              <span className="shrink-0 text-xs tabular-nums text-slate-500">
                {active + 1} / {steps.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
