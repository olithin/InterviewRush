"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Radar } from "lucide-react";
import type { ProblemNavItem } from "@/lib/problem-types";
import { getProgressMap, type LearningProblemProgress } from "@/lib/learning-map-progress";
import { getSeenInterviewQuestionIds, INTERVIEW_PROGRESS_UPDATE_EVENT } from "@/lib/interview-question-progress";
import { cn } from "@/lib/utils";

type Props = {
  problems: ProblemNavItem[];
  flashcardCount: number;
  gapTopics: string[];
};

const DONE: LearningProblemProgress[] = ["passed", "solid"];

function greeting(hour: number) {
  if (hour < 5) return "Late session";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function TodayBoard({ problems, flashcardCount, gapTopics }: Props) {
  const [progress, setProgress] = useState<Record<number, LearningProblemProgress>>({});
  const [seenQuestions, setSeenQuestions] = useState(0);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const load = () => {
      setProgress(getProgressMap());
      setSeenQuestions(getSeenInterviewQuestionIds().size);
    };
    load();
    setNow(new Date());
    window.addEventListener("qaquest-learning-map-update", load);
    window.addEventListener(INTERVIEW_PROGRESS_UPDATE_EVENT, load);
    window.addEventListener("storage", load);
    return () => {
      window.removeEventListener("qaquest-learning-map-update", load);
      window.removeEventListener(INTERVIEW_PROGRESS_UPDATE_EVENT, load);
      window.removeEventListener("storage", load);
    };
  }, []);

  const { patterns, solved, strongPatterns, next } = useMemo(() => {
    const byPattern = new Map<string, { name: string; done: number; total: number }>();
    let solvedCount = 0;
    for (const p of problems) {
      const row = byPattern.get(p.pattern) ?? { name: p.pattern, done: 0, total: 0 };
      row.total += 1;
      if (DONE.includes(progress[p.id] ?? "unseen")) {
        row.done += 1;
        solvedCount += 1;
      }
      byPattern.set(p.pattern, row);
    }
    const rows = Array.from(byPattern.values()).sort((a, b) => b.total - a.total);
    const ratio = (r: { done: number; total: number }) => (r.total ? r.done / r.total : 0);

    // Next problem: something already started, else the first open one in the weakest pattern.
    const started = problems.find((p) => ["seen", "attempted"].includes(progress[p.id] ?? "unseen"));
    let nextProblem = started;
    if (!nextProblem) {
      const weakest = [...rows].filter((r) => r.done < r.total).sort((a, b) => ratio(a) - ratio(b))[0];
      nextProblem = problems.find((p) => p.pattern === weakest?.name && !DONE.includes(progress[p.id] ?? "unseen"));
    }

    return {
      patterns: rows,
      solved: solvedCount,
      strongPatterns: rows.filter((r) => ratio(r) >= 0.6).length,
      next: nextProblem
    };
  }, [problems, progress]);

  const dateLabel = now?.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) ?? " ";
  const nextStarted = next ? ["seen", "attempted"].includes(progress[next.id] ?? "unseen") : false;

  const stats = [
    { label: "Problems solved", value: solved, of: problems.length },
    { label: "Strong patterns", value: strongPatterns, of: patterns.length },
    { label: "Questions seen", value: seenQuestions },
    { label: "Flashcards", value: flashcardCount }
  ];

  return (
    <div className="flex flex-col gap-7">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{dateLabel}</p>
          <h1 className="mt-1.5 text-3xl font-semibold tracking-tight md:text-[2.125rem]">
            {now ? greeting(now.getHours()) : "Hello"} — what&apos;s the next small win?
          </h1>
        </div>
        {next ? (
          <Link
            href={`/problems/${next.id}`}
            className="btn-plasticine inline-flex h-11 items-center gap-2 px-5 text-sm font-semibold"
          >
            {nextStarted ? "Continue" : "Start session"}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        ) : null}
      </header>

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold">Today&apos;s plan</h2>
          <ul className="mt-3 flex flex-col">
            {next ? (
              <PlanRow
                href={`/problems/${next.id}`}
                title={next.title}
                meta={`${next.pattern} · ${next.difficulty}${nextStarted ? " · in progress" : " · weakest pattern"}`}
                action={nextStarted ? "Continue" : "Start"}
                primary
              />
            ) : (
              <PlanRow href="/problems" title="All problems solved" meta="Pick any to re-practise" action="Open" done />
            )}
            <PlanRow
              href="/flashcards"
              title="Review flashcards"
              meta={`${flashcardCount} cards · about 5 min`}
              action="Review"
            />
            <PlanRow
              href="/interview"
              title="Answer 5 interview questions out loud"
              meta={`${seenQuestions} seen so far · then check the model answer`}
              action="Practise"
              last
            />
          </ul>
        </div>

        <div className="flex flex-col gap-3 rounded-xl bg-ink p-6 text-white">
          <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-white/60">Weak spots</span>
          {gapTopics.length ? (
            <ul className="flex flex-col gap-2">
              {gapTopics.map((t) => (
                <li key={t} className="flex items-center gap-2 text-[0.9375rem] font-medium">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-white/70">No gaps recorded yet. They appear as you practise.</p>
          )}
          <Link href="/gaps" className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-[#93B4FF] hover:text-white">
            <Radar className="h-4 w-4" aria-hidden />
            Open gap map
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-5">
            <div className="text-sm text-muted-foreground">{s.label}</div>
            <div className="mt-1.5 font-display text-[1.75rem] font-semibold leading-none">
              {s.value}
              {s.of !== undefined ? <span className="text-base font-medium text-muted-foreground"> / {s.of}</span> : null}
            </div>
          </div>
        ))}
      </section>

      <section className="rounded-xl border border-border bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Patterns</h2>
          <Link href="/patterns" className="text-sm font-semibold text-primary hover:underline">
            All patterns →
          </Link>
        </div>
        <ul className="grid gap-x-12 gap-y-3.5 md:grid-cols-2">
          {patterns.map((p) => {
            const r = p.total ? p.done / p.total : 0;
            return (
              <li key={p.name} className="grid grid-cols-[9rem_1fr_3.5rem] items-center gap-3 text-sm">
                <span className="truncate font-medium">{p.name}</span>
                <div className="h-2 rounded-full bg-secondary" role="progressbar" aria-label={`${p.name} progress`} aria-valuenow={Math.round(r * 100)} aria-valuemin={0} aria-valuemax={100}>
                  <div
                    className={cn("h-2 rounded-full", r >= 0.6 ? "bg-primary" : r >= 0.35 ? "bg-primary/55" : "bg-orange-500")}
                    style={{ width: `${Math.max(r * 100, p.done ? 4 : 0)}%` }}
                  />
                </div>
                <span className="text-right font-mono text-xs text-muted-foreground">
                  {p.done}/{p.total}
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

function PlanRow({
  href,
  title,
  meta,
  action,
  primary,
  done,
  last
}: {
  href: string;
  title: string;
  meta: string;
  action: string;
  primary?: boolean;
  done?: boolean;
  last?: boolean;
}) {
  return (
    <li className={cn(!last && "border-b border-border/70")}>
      <Link href={href} className="group flex items-center gap-4 py-3.5">
        <span
          className={cn(
            "flex h-[1.375rem] w-[1.375rem] shrink-0 items-center justify-center rounded-full border-2",
            done ? "border-primary bg-primary text-white" : primary ? "border-primary" : "border-border"
          )}
          aria-hidden
        >
          {done ? <Check className="h-3 w-3" strokeWidth={3} /> : null}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold">{title}</span>
          <span className="block truncate text-sm text-muted-foreground">{meta}</span>
        </span>
        <span className={cn("text-sm font-semibold", primary ? "text-primary" : "text-muted-foreground group-hover:text-foreground")}>
          {action} →
        </span>
      </Link>
    </li>
  );
}
