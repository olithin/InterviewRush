"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { deleteInterviewQuestion, getInterviewQuestionById, updateInterviewQuestion } from "@/lib/api";
import type { InterviewQuestion, UpdateInterviewQuestionBody } from "@/lib/interview-question-types";
import { useContentLang } from "@/lib/content-lang";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const field =
  "input-clay w-full rounded-xl border border-border/60 bg-white px-3 py-2 text-sm text-foreground shadow-clay-sm";

const label = "text-xs font-semibold text-muted-foreground";
const help = "mb-1 block text-[11px] text-muted-foreground/90";

function linesToArray(text: string): string[] {
  return text
    .split("\n")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function arrayToLines(arr: string[]): string {
  return arr.join("\n");
}

type Props = {
  questionId: number;
  onClose: () => void;
  /** List/index route after successful delete. */
  afterDeletePath: string;
};

function tagsFromInput(tagInput: string): string[] {
  return tagInput
    .split(/[,;]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function toBody(
  q: InterviewQuestion,
  followUpLines: string,
  followUpLinesRu: string,
  tagInput: string
): UpdateInterviewQuestionBody {
  return {
    title: q.title.trim(),
    questionText: q.questionText.trim(),
    category: q.category,
    difficulty: q.difficulty,
    tags: tagsFromInput(tagInput),
    answerEnglish: q.answerEnglish,
    answerRussian: q.answerRussian,
    memoryCue: q.memoryCue,
    commonTrap: q.commonTrap,
    followUpQuestions: linesToArray(followUpLines),
    titleRussian: q.titleRussian,
    memoryCueRussian: q.memoryCueRussian,
    commonTrapRussian: q.commonTrapRussian,
    followUpQuestionsRussian: linesToArray(followUpLinesRu),
    notes: q.notes,
    sortOrder: q.sortOrder,
    isPublished: q.isPublished,
    isActive: q.isActive
  };
}

export function InterviewQuestionCoachEditor({ questionId, onClose, afterDeletePath }: Props) {
  const router = useRouter();
  const { lang } = useContentLang();
  const ru = lang === "ru";

  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState<InterviewQuestion | null>(null);
  const [followUpLines, setFollowUpLines] = useState("");
  const [followUpLinesRu, setFollowUpLinesRu] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    getInterviewQuestionById(questionId)
      .then((row) => {
        if (cancelled) return;
        setQ(row);
        setFollowUpLines(arrayToLines(row.followUpQuestions ?? []));
        setFollowUpLinesRu(arrayToLines(row.followUpQuestionsRussian ?? []));
        setTagInput((row.tags ?? []).join(", "));
      })
      .catch((e) => {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Load failed");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [questionId]);

  const patch = (partial: Partial<InterviewQuestion>) => {
    setQ((prev) => (prev ? { ...prev, ...partial } : null));
  };

  const save = async () => {
    if (!q) return;
    setMessage(null);
    setError(null);
    if (!q.title.trim() || !q.questionText.trim()) {
      setError(ru ? "Нужны title и полный текст вопроса." : "Title and question text are required.");
      return;
    }
    setSaving(true);
    try {
      const body = toBody(q, followUpLines, followUpLinesRu, tagInput);
      await updateInterviewQuestion(q.id, body);
      setMessage(ru ? "Сохранено. Обе языковые версии в базе." : "Saved. Both language versions are in the database.");
      await router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!q) return;
    if (
      !window.confirm(
        ru
          ? "Удалить вопрос навсегда? Связи в knowledge map очистятся. Это нельзя отменить."
          : "Delete this question permanently? Knowledge map links to it are cleared. This cannot be undone."
      )
    ) {
      return;
    }
    setMessage(null);
    setError(null);
    setDeleting(true);
    try {
      await deleteInterviewQuestion(q.id);
      onClose();
      await router.push(afterDeletePath);
      await router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Card className="border-amber-200/80 bg-amber-50/50">
      <CardHeader className="space-y-3 pb-2">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <CardTitle className="text-base leading-snug">
            {ru ? "Редактор вопроса (API)" : "Edit interview question (API)"}
          </CardTitle>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Button type="button" onClick={save} disabled={saving || deleting || loading || !q}>
              {saving ? (ru ? "Сохраняю…" : "Saving…") : ru ? "Сохранить" : "Save to API"}
            </Button>
            <Button type="button" variant="secondary" onClick={onClose} disabled={saving || deleting}>
              {ru ? "Закрыть" : "Close"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="border border-destructive/35 bg-rose-50/90 text-rose-900 hover:bg-rose-100/90"
              onClick={remove}
              disabled={saving || deleting || loading || !q}
            >
              {deleting ? (ru ? "Удаляю…" : "Deleting…") : ru ? "Удалить" : "Delete"}
            </Button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          {ru
            ? "Сейчас правки для версии RU. Переключи EN|RU в сайдбаре, чтобы править английскую — вторая версия не теряется."
            : "Editing the EN version. Switch EN|RU in the sidebar to edit Russian — the other version is kept."}
        </p>
        <p className="inline-flex items-center gap-2 rounded-lg bg-white/70 px-2.5 py-1 text-xs font-semibold text-foreground shadow-clay-sm">
          {ru ? "Язык полей: RU" : "Field language: EN"}
        </p>
        {message ? <p className="text-sm font-medium text-emerald-700">{message}</p> : null}
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
      </CardHeader>
      <CardContent className="max-h-[min(80vh,48rem)] space-y-4 overflow-y-auto">
        {loading ? (
          <p className="text-sm text-muted-foreground">{ru ? "Загрузка…" : "Loading…"}</p>
        ) : !q ? (
          <p className="text-sm text-destructive">{ru ? "Не удалось загрузить." : "Could not load question."}</p>
        ) : (
          <>
            <div>
              <span className={label}>{ru ? "Title (ключ / EN)" : "Title"}</span>
              <input className={field} value={q.title} onChange={(e) => patch({ title: e.target.value })} />
            </div>
            {ru ? (
              <div>
                <span className={label}>Заголовок (RU)</span>
                <input
                  className={field}
                  value={q.titleRussian}
                  onChange={(e) => patch({ titleRussian: e.target.value })}
                  placeholder="Как вопрос звучит на русском"
                />
              </div>
            ) : null}
            <div>
              <span className={label}>{ru ? "Категория / тема" : "Category / topic"}</span>
              <input
                className={field}
                value={q.category}
                onChange={(e) => patch({ category: e.target.value })}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <span className={label}>{ru ? "Уровень" : "Level"}</span>
                <select
                  className={field}
                  value={q.difficulty}
                  onChange={(e) => patch({ difficulty: e.target.value })}
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
              <div>
                <span className={label}>{ru ? "Порядок" : "Sort order"}</span>
                <input
                  type="number"
                  className={field}
                  value={q.sortOrder}
                  onChange={(e) => patch({ sortOrder: Number.parseInt(e.target.value, 10) || 0 })}
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded"
                  checked={q.isPublished}
                  onChange={(e) => patch({ isPublished: e.target.checked })}
                />
                Published
              </label>
              <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded"
                  checked={q.isActive}
                  onChange={(e) => patch({ isActive: e.target.checked })}
                />
                Active
              </label>
            </div>
            <div>
              <span className={label}>{ru ? "Ключевые слова (теги)" : "Keywords (English)"}</span>
              <p className={help}>
                {ru
                  ? "Через запятую — чипы в Coach (вместе с memory cue)."
                  : "Comma or semicolon separated — memorization chips in Coach (with memory cue)."}
              </p>
              <input
                className={field}
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                placeholder="e.g. CLR, BCL, value type, heap"
                autoComplete="off"
              />
            </div>
            <div>
              <span className={label}>{ru ? "Полный текст вопроса" : "Full question"}</span>
              <textarea
                className={cn(field, "min-h-[120px] resize-y font-mono text-[13px]")}
                value={q.questionText}
                onChange={(e) => patch({ questionText: e.target.value })}
              />
            </div>

            {ru ? (
              <>
                <div>
                  <span className={label}>Ответ (RU)</span>
                  <textarea
                    className={cn(field, "min-h-[100px] resize-y font-mono text-[13px]")}
                    value={q.answerRussian}
                    onChange={(e) => patch({ answerRussian: e.target.value })}
                  />
                </div>
                <div>
                  <span className={label}>Подсказка для памяти (RU)</span>
                  <input
                    className={field}
                    value={q.memoryCueRussian}
                    onChange={(e) => patch({ memoryCueRussian: e.target.value })}
                  />
                </div>
                <div>
                  <span className={label}>Типичная ловушка (RU)</span>
                  <textarea
                    className={cn(field, "min-h-[72px] resize-y font-mono text-[13px]")}
                    value={q.commonTrapRussian}
                    onChange={(e) => patch({ commonTrapRussian: e.target.value })}
                  />
                </div>
                <div>
                  <span className={label}>Уточняющие вопросы (RU)</span>
                  <p className={help}>По одному на строку — в Coach как follow-ups.</p>
                  <textarea
                    className={cn(field, "min-h-[88px] resize-y font-mono text-[13px]")}
                    value={followUpLinesRu}
                    onChange={(e) => setFollowUpLinesRu(e.target.value)}
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <span className={label}>Answer (English)</span>
                  <textarea
                    className={cn(field, "min-h-[100px] resize-y font-mono text-[13px]")}
                    value={q.answerEnglish}
                    onChange={(e) => patch({ answerEnglish: e.target.value })}
                  />
                </div>
                <div>
                  <span className={label}>Memory cue (English)</span>
                  <input
                    className={field}
                    value={q.memoryCue}
                    onChange={(e) => patch({ memoryCue: e.target.value })}
                  />
                </div>
                <div>
                  <span className={label}>Common trap</span>
                  <textarea
                    className={cn(field, "min-h-[72px] resize-y font-mono text-[13px]")}
                    value={q.commonTrap}
                    onChange={(e) => patch({ commonTrap: e.target.value })}
                  />
                </div>
                <div>
                  <span className={label}>Possible follow-up questions</span>
                  <p className={help}>One per line — shown in Coach as follow-ups.</p>
                  <textarea
                    className={cn(field, "min-h-[88px] resize-y font-mono text-[13px]")}
                    value={followUpLines}
                    onChange={(e) => setFollowUpLines(e.target.value)}
                  />
                </div>
              </>
            )}

            <p className="text-xs text-muted-foreground">
              Updated: {new Date(q.updatedAtUtc).toLocaleString()} · ID {q.id}
            </p>
          </>
        )}
      </CardContent>
    </Card>
  );
}
