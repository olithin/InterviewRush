"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ContentLang } from "@/lib/content-lang";
import {
  formatDue,
  getReview,
  INTERVIEW_REVIEW_EVENT,
  recordReview,
  type ReviewGrade,
  type ReviewRecord
} from "@/lib/interview-review";

const GRADES: { grade: ReviewGrade; ru: string; en: string; tone: string }[] = [
  { grade: 0, ru: "Не вспомнила", en: "Missed it", tone: "text-[#B42318]" },
  { grade: 1, ru: "Частично", en: "Partly", tone: "" },
  { grade: 2, ru: "Вспомнила", en: "Got it", tone: "" },
  { grade: 3, ru: "Отлично", en: "Nailed it", tone: "" }
];

/** Self-grade after answering out loud; feeds the city view and the review schedule. */
export function SelfGrade({ questionId, lang, cityHref }: { questionId: number; lang: ContentLang; cityHref?: string }) {
  const [rec, setRec] = useState<ReviewRecord | undefined>(undefined);
  const [justGraded, setJustGraded] = useState(false);

  useEffect(() => {
    setRec(getReview(questionId));
    setJustGraded(false);
    const refresh = () => setRec(getReview(questionId));
    window.addEventListener(INTERVIEW_REVIEW_EVENT, refresh);
    return () => window.removeEventListener(INTERVIEW_REVIEW_EVENT, refresh);
  }, [questionId]);

  const ru = lang === "ru";

  return (
    <div className="rounded-xl border border-border bg-secondary/60 p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">{ru ? "Как прошёл ответ?" : "How did your answer go?"}</p>
        <p className="text-xs text-muted-foreground">{formatDue(rec, lang)}</p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label={ru ? "Самооценка" : "Self-grade"}>
        {GRADES.map((g) => {
          const active = justGraded && rec?.grade === g.grade;
          return (
            <button
              key={g.grade}
              type="button"
              onClick={() => {
                setRec(recordReview(questionId, g.grade));
                setJustGraded(true);
              }}
              aria-pressed={active}
              className={cn(
                "h-11 rounded-lg border text-sm font-semibold transition",
                active
                  ? "border-ink bg-ink text-white"
                  : cn("border-border bg-card hover:border-foreground/40", g.tone)
              )}
            >
              {ru ? g.ru : g.en}
            </button>
          );
        })}
      </div>
      {justGraded && cityHref ? (
        <Link
          href={cityHref}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {ru ? "Вернуться в город" : "Back to the city"}
        </Link>
      ) : null}
    </div>
  );
}
