"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useContentLang } from "@/lib/content-lang";
import {
  applyQuestionPackMerge,
  getQuestionPackMergePreview,
  type MergeDecision,
  type MergePreview,
  type MergePreviewItem
} from "@/lib/question-pack-api";

export default function MergeQuestionsPage() {
  const { token } = useParams<{ token: string }>();
  const { data: session, status } = useSession();
  const userId = (session?.user?.email ?? "").trim().toLowerCase();
  const { lang } = useContentLang();
  const ru = lang === "ru";

  const [preview, setPreview] = useState<MergePreview | null>(null);
  const [actions, setActions] = useState<Record<number, MergeDecision["action"]>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);
  const [resultMsg, setResultMsg] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const data = await getQuestionPackMergePreview(token);
      setPreview(data);
      const init: Record<number, MergeDecision["action"]> = {};
      for (const item of data.items) {
        init[item.index] = item.suggestedAction;
      }
      setActions(init);
    } catch {
      setError(ru ? "Пакет не найден или устарел." : "Pack not found or expired.");
    } finally {
      setLoading(false);
    }
  }, [token, ru]);

  useEffect(() => {
    void load();
  }, [load]);

  const counts = useMemo(() => {
    const values = Object.values(actions);
    return {
      link: values.filter((a) => a === "link").length,
      create: values.filter((a) => a === "create").length,
      skip: values.filter((a) => a === "skip").length
    };
  }, [actions]);

  async function onMerge() {
    if (!userId || !token || !preview) return;
    setApplying(true);
    setResultMsg(null);
    try {
      const decisions: MergeDecision[] = preview.items.map((item) => ({
        index: item.index,
        action: actions[item.index] ?? item.suggestedAction,
        targetId: item.match?.targetId ?? null
      }));
      const res = await applyQuestionPackMerge(userId, token, decisions);
      setResultMsg(
        ru
          ? `Готово: схлопнуто ${res.linked}, добавлено ${res.created}, пропущено ${res.skipped}.`
          : `Done: linked ${res.linked}, created ${res.created}, skipped ${res.skipped}.`
      );
    } catch {
      setResultMsg(ru ? "Не удалось выполнить merge." : "Merge failed.");
    } finally {
      setApplying(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error || !preview) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-destructive">{error ?? "Not found"}</p>
        <Button asChild className="mt-4" variant="secondary">
          <Link href="/interview">{ru ? "К интервью" : "Back to interview"}</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {ru ? "Merge списка вопросов" : "Merge question list"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {ru
            ? `От ${preview.ownerUserId}. Похожие темы (даже с другим заголовком) схлопнутся; новые добавятся.`
            : `From ${preview.ownerUserId}. Similar topics (even with different titles) collapse; new ones are added.`}
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            {ru
              ? `Итого: ${preview.summary.total} · почти точные ${preview.summary.exactish} · похожие ${preview.summary.similar} · новые ${preview.summary.new}`
              : `Total ${preview.summary.total} · close ${preview.summary.exactish} · similar ${preview.summary.similar} · new ${preview.summary.new}`}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>
            {ru
              ? "Умный матч: нормализует заголовок, убирает «что такое / explain», сравнивает EN и RU, ловит перефразы."
              : "Smart match: normalizes titles, strips “what is / explain”, compares EN and RU, catches rephrases."}
          </p>
          {!userId ? (
            <p className="text-amber-800">
              {ru ? "Войди через Google, чтобы применить merge." : "Sign in with Google to apply the merge."}
            </p>
          ) : null}
        </CardContent>
      </Card>

      <div className="space-y-3">
        {preview.items.map((item) => (
          <MergeRow
            key={item.index}
            item={item}
            ru={ru}
            action={actions[item.index] ?? item.suggestedAction}
            onAction={(a) => setActions((prev) => ({ ...prev, [item.index]: a }))}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-border/60 pt-4">
        <Button type="button" onClick={() => void onMerge()} disabled={!userId || applying}>
          {applying ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {ru
            ? `Merge · link ${counts.link} · create ${counts.create}`
            : `Merge · link ${counts.link} · create ${counts.create}`}
        </Button>
        <Button asChild variant="secondary">
          <Link href="/interview-questions/duplicates">{ru ? "Дубликаты в каталоге" : "Catalog duplicates"}</Link>
        </Button>
        {resultMsg ? <span className="text-sm text-muted-foreground">{resultMsg}</span> : null}
      </div>
    </div>
  );
}

function MergeRow({
  item,
  ru,
  action,
  onAction
}: {
  item: MergePreviewItem;
  ru: boolean;
  action: MergeDecision["action"];
  onAction: (a: MergeDecision["action"]) => void;
}) {
  const kindLabel =
    item.kind === "exactish"
      ? ru
        ? "почти точное"
        : "close match"
      : item.kind === "similar"
        ? ru
          ? "похожее"
          : "similar"
        : ru
          ? "новое"
          : "new";

  return (
    <div className="rounded-xl border border-border/60 bg-card p-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-medium">{item.source.title}</p>
          {item.source.titleRussian ? (
            <p className="text-xs text-muted-foreground">{item.source.titleRussian}</p>
          ) : null}
          <p className="mt-1 text-xs text-muted-foreground">
            {item.source.category} · {kindLabel}
            {item.match
              ? ru
                ? ` → «${item.match.title}» (${Math.round(item.match.score * 100)}%)`
                : ` → “${item.match.title}” (${Math.round(item.match.score * 100)}%)`
              : null}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-1">
          {(["link", "create", "skip"] as const).map((a) => (
            <Button
              key={a}
              type="button"
              size="sm"
              variant={action === a ? "default" : "secondary"}
              disabled={a === "link" && !item.match}
              onClick={() => onAction(a)}
            >
              {a === "link" ? (ru ? "Схлопнуть" : "Link") : a === "create" ? (ru ? "Добавить" : "Create") : ru ? "Пропуск" : "Skip"}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
