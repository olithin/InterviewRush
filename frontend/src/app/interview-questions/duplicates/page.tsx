"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useContentLang } from "@/lib/content-lang";
import {
  collapseCatalogDuplicate,
  getCatalogDuplicates,
  type CatalogDuplicatePair
} from "@/lib/question-pack-api";

export default function CatalogDuplicatesPage() {
  const { data: session, status } = useSession();
  const userId = (session?.user?.email ?? "").trim().toLowerCase();
  const { lang } = useContentLang();
  const ru = lang === "ru";

  const [pairs, setPairs] = useState<CatalogDuplicatePair[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);
    try {
      setPairs(await getCatalogDuplicates(userId, 80));
    } catch {
      setError(ru ? "Не удалось найти дубликаты" : "Could not load duplicates");
    } finally {
      setLoading(false);
    }
  }, [userId, ru]);

  useEffect(() => {
    if (status === "authenticated" && userId) void refresh();
    if (status === "unauthenticated") setLoading(false);
  }, [status, userId, refresh]);

  async function onCollapse(keepId: number, dropId: number) {
    const key = `${keepId}-${dropId}`;
    setBusyKey(key);
    try {
      await collapseCatalogDuplicate(userId, keepId, dropId);
      await refresh();
    } finally {
      setBusyKey(null);
    }
  }

  if (status === "loading" || loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-muted-foreground">
          {ru ? "Войди через Google." : "Sign in with Google."}
        </p>
        <Button asChild className="mt-4">
          <Link href="/login">Login</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {ru ? "Похожие вопросы в каталоге" : "Similar questions in catalog"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {ru
            ? "Если одна тема записана двумя заголовками — схлопни: один останется, второй скроется, личные ответы переедут."
            : "If one topic was written twice with different titles — collapse: keep one, hide the other, remaps personal answers."}
        </p>
      </div>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            {ru ? `Найдено пар: ${pairs.length}` : `Pairs found: ${pairs.length}`}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {pairs.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {ru ? "Явных дубликатов не видно." : "No obvious duplicates."}
            </p>
          ) : (
            pairs.map((p) => {
              const key = `${p.a.id}-${p.b.id}`;
              const busy = busyKey === key || busyKey === `${p.b.id}-${p.a.id}`;
              return (
                <div key={key} className="rounded-xl border border-border/60 p-3">
                  <p className="text-xs text-muted-foreground">
                    {Math.round(p.score * 100)}% · {p.kind}
                  </p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    <div>
                      <p className="text-sm font-medium">{p.a.title}</p>
                      {p.a.titleRussian ? (
                        <p className="text-xs text-muted-foreground">{p.a.titleRussian}</p>
                      ) : null}
                      <Button
                        type="button"
                        size="sm"
                        className="mt-2"
                        disabled={busy}
                        onClick={() => void onCollapse(p.a.id, p.b.id)}
                      >
                        {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
                        {ru ? "Оставить этот" : "Keep this"}
                      </Button>
                    </div>
                    <div>
                      <p className="text-sm font-medium">{p.b.title}</p>
                      {p.b.titleRussian ? (
                        <p className="text-xs text-muted-foreground">{p.b.titleRussian}</p>
                      ) : null}
                      <Button
                        type="button"
                        size="sm"
                        variant="secondary"
                        className="mt-2"
                        disabled={busy}
                        onClick={() => void onCollapse(p.b.id, p.a.id)}
                      >
                        {ru ? "Оставить этот" : "Keep this"}
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </CardContent>
      </Card>

      <Button asChild variant="secondary">
        <Link href="/interview-questions">{ru ? "К списку вопросов" : "Back to questions"}</Link>
      </Button>
    </div>
  );
}
