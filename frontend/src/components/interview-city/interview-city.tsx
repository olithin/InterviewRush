"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useContentLang } from "@/lib/content-lang";
import { ShareQuestionPackButton } from "@/components/interview-questions/share-question-pack-button";
import {
  formatDue,
  getReviewMap,
  houseFloors,
  houseStatus,
  INTERVIEW_REVIEW_EVENT,
  type HouseStatus,
  type ReviewRecord
} from "@/lib/interview-review";

export type CityQuestion = {
  id: number;
  title: string;
  titleRussian?: string;
  category: string;
  sortOrder: number;
};

const LOOK: Record<HouseStatus, { wall: string; roof: string }> = {
  new: { wall: "#D9CBB9", roof: "#C4B29B" },
  learning: { wall: "#B9D3A8", roof: "#7A9A5A" },
  due: { wall: "#D6A23A", roof: "#B98318" },
  learned: { wall: "#5E9A66", roof: "#7A5A42" }
};

const LABEL: Record<HouseStatus, { ru: string; en: string }> = {
  new: { ru: "новый", en: "new" },
  learning: { ru: "учу", en: "learning" },
  due: { ru: "повторить", en: "review" },
  learned: { ru: "выучено", en: "learned" }
};

const GROUNDS = ["#EAF0F6", "#EEF4EA", "#F7EEDC", "#F4E6EC", "#EDEAF6"];

/** Russian plural: 1 вопрос, 2 вопроса, 5 вопросов. */
function ruPlural(n: number, one: string, few: string, many: string) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

/** "Core 02. OOP Principles" → "OOP Principles" */
function districtName(category: string) {
  return category.replace(/^\s*(core|c#|java|python)?\s*\d+\.\s*/i, "").trim() || category || "General";
}

export function InterviewCity({
  trackLabel,
  segment,
  questions,
  shareTag
}: {
  trackLabel: string;
  segment: string;
  questions: CityQuestion[];
  /** API tag for “share this track’s list”. */
  shareTag?: string;
}) {
  const { lang } = useContentLang();
  const ru = lang === "ru";
  const [reviews, setReviews] = useState<Record<string, ReviewRecord>>({});
  const [now, setNow] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [canHover, setCanHover] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      setCanHover(window.matchMedia("(hover: hover)").matches);
    } catch {
      // keep default
    }
  }, []);

  useEffect(() => {
    const load = () => {
      setReviews(getReviewMap());
      setNow(Date.now());
    };
    load();
    window.addEventListener(INTERVIEW_REVIEW_EVENT, load);
    window.addEventListener("storage", load);
    return () => {
      window.removeEventListener(INTERVIEW_REVIEW_EVENT, load);
      window.removeEventListener("storage", load);
    };
  }, []);

  const districts = useMemo(() => {
    const map = new Map<string, CityQuestion[]>();
    for (const q of [...questions].sort((a, b) => a.sortOrder - b.sortOrder)) {
      const key = q.category || "General";
      map.set(key, [...(map.get(key) ?? []), q]);
    }
    return Array.from(map.entries()).map(([category, qs], i) => ({
      category,
      name: districtName(category),
      ground: GROUNDS[i % GROUNDS.length],
      houses: qs.map((q) => {
        const rec = reviews[String(q.id)];
        const status = now ? houseStatus(rec, now) : "new";
        return { q, rec, status, floors: houseFloors(rec) };
      })
    }));
  }, [questions, reviews, now]);

  const all = districts.flatMap((d) => d.houses);
  const count = (s: HouseStatus) => all.filter((h) => h.status === s).length;
  const title = (q: CityQuestion) => (ru && q.titleRussian?.trim() ? q.titleRussian : q.title);
  const href = (id: number) => `/interview/${segment}/${id}`;

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            {trackLabel} · {all.length} {ru ? ruPlural(all.length, "вопрос", "вопроса", "вопросов") : "questions"}
          </p>
          <h1 className="mt-1.5 text-3xl font-semibold tracking-tight">
            {ru ? "Город: каждый дом — вопрос" : "The city: every house is a question"}
          </h1>
        </div>
        <div className="flex flex-col items-end gap-3">
          <ul className="flex flex-wrap gap-4 text-sm text-muted-foreground" aria-label={ru ? "Легенда" : "Legend"}>
            {(["learned", "due", "learning", "new"] as HouseStatus[]).map((s) => (
              <li key={s} className="flex items-center gap-1.5">
                <span className="clay-blob h-3.5 w-3.5 rounded" style={{ background: LOOK[s].wall }} aria-hidden />
                {ru ? LABEL[s].ru : LABEL[s].en} · {count(s)}
              </li>
            ))}
          </ul>
          {shareTag ? <ShareQuestionPackButton tag={shareTag} /> : null}
        </div>
      </header>

      <div>
        <section className="clay-soft flex flex-col gap-4 rounded-[1.75rem] bg-[#E6D9C3] p-4 sm:p-5">
          {districts.map((d) => {
            const learned = d.houses.filter((h) => h.status === "learned").length;
            return (
              <div key={d.category} className="clay-soft rounded-2xl p-4" style={{ background: d.ground }}>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h2 className="font-display text-base font-semibold text-[#3B2A1E]">{d.name}</h2>
                  <span className="text-xs text-[#5C4636]">
                    {ru ? `выучено ${learned} из ${d.houses.length}` : `${learned} of ${d.houses.length} learned`}
                  </span>
                </div>
                <div className="flex flex-wrap items-end gap-x-3 gap-y-4">
                  {d.houses.map((h, i) => {
                    const look = LOOK[h.status];
                    const isSel = selected === h.q.id;
                    const showTip = hovered === h.q.id || (!canHover && selected === h.q.id);
                    return (
                      <div key={h.q.id} className="relative">
                        <button
                          type="button"
                          onMouseEnter={() => setHovered(h.q.id)}
                          onMouseLeave={() => setHovered((v) => (v === h.q.id ? null : v))}
                          onFocus={() => setHovered(h.q.id)}
                          onBlur={() => setHovered((v) => (v === h.q.id ? null : v))}
                          onClick={() => {
                            // Desktop: the hover card already shows the question, so one click enters.
                            // Touch: first tap shows the question, second tap enters.
                            if (canHover || selected === h.q.id) router.push(href(h.q.id));
                            else setSelected(h.q.id);
                          }}
                          aria-label={`${i + 1}. ${title(h.q)} — ${ru ? LABEL[h.status].ru : LABEL[h.status].en}`}
                          className={cn(
                            "flex flex-col items-center rounded-lg p-1 transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                            isSel && !canHover && "ring-2 ring-[#C8693A]"
                          )}
                        >
                          <span className="clay-blob block h-3.5 w-10 rounded-t-xl rounded-b" style={{ background: look.roof }} />
                          <span
                            className="clay-blob -mt-0.5 flex w-12 items-start justify-center gap-1.5 rounded-lg pt-2"
                            style={{ background: look.wall, height: `${26 + h.floors * 13}px` }}
                          >
                            <span className="h-3 w-2.5 rounded-sm bg-[#FBF4EA]/85" />
                            <span className="h-3 w-2.5 rounded-sm bg-[#FBF4EA]/85" />
                          </span>
                          <span className="mt-1 text-[0.6875rem] font-semibold text-[#8A6A50]">{i + 1}</span>
                        </button>
                        {showTip ? (
                          <div
                            role="tooltip"
                            className="clay-soft pointer-events-none absolute bottom-full left-1/2 z-30 mb-1 w-64 -translate-x-1/2 rounded-xl bg-[#FBF4EA] p-3 text-left text-[#3B2A1E]"
                          >
                            <p className="text-sm font-semibold leading-snug">{title(h.q)}</p>
                            <p className="mt-1.5 text-xs text-[#8A6A50]">
                              {ru ? LABEL[h.status].ru : LABEL[h.status].en} · {formatDue(h.rec, lang, now || Date.now())}
                            </p>
                            <p className="mt-1 text-xs font-semibold text-[#C8693A]">
                              {canHover ? (ru ? "Нажми, чтобы войти" : "Click to open") : ru ? "Нажми ещё раз, чтобы войти" : "Tap again to open"}
                            </p>
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>

      </div>
    </div>
  );
}
