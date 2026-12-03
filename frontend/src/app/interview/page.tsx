import Link from "next/link";
import { ClipboardCheck, FileCode, Shapes } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageTitle } from "@/components/layout/page-title";
import {
  INTERVIEW_LANGUAGE_TRACK_IDS,
  INTERVIEW_LANGUAGE_TRACKS,
  type InterviewLanguageTrackId
} from "@/lib/interview-language-tracks";
import { cn } from "@/lib/utils";

const hubCard =
  "group flex flex-col rounded-xl border border-border bg-card p-5 transition hover:border-foreground/30";

/** Language-agnostic tracks get their own look; language tracks share one. */
const trackStyle: Partial<
  Record<InterviewLanguageTrackId, { icon: LucideIcon; iconBox: string; link: string; cta: string }>
> = {
  testing: {
    icon: ClipboardCheck,
    iconBox: "bg-warning-soft text-warning",
    link: "text-warning",
    cta: "Open testing theory →"
  },
  oop: {
    icon: Shapes,
    iconBox: "bg-emerald-500/15 text-emerald-800",
    link: "text-emerald-800",
    cta: "Open universal OOP track →"
  }
};

export default function InterviewHubPage() {
  return (
    <div className="space-y-6">
      <PageTitle
        title="Interview preparation"
        subtitle="Пять треков: теория тестирования, три языка и общий блок ООП. Теорию и ООП учишь один раз, а потом добавляешь нужный язык."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {INTERVIEW_LANGUAGE_TRACK_IDS.map((id) => {
          const t = INTERVIEW_LANGUAGE_TRACKS[id];
          const style = trackStyle[id];
          const Icon = style?.icon ?? FileCode;
          return (
            <Link key={id} href={`/interview/${t.segment}`} className={hubCard}>
              <div
                className={cn(
                  "mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl",
                  style?.iconBox ?? "bg-accent text-accent-foreground"
                )}
              >
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h2 className="text-lg font-semibold text-foreground">{t.shortLabel}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.hubDescription}</p>
              <span className={cn("mt-4 text-sm font-semibold group-hover:underline", style?.link ?? "text-primary")}>
                {style?.cta ?? `Open ${t.shortLabel.split(" · ")[0]} track →`}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
