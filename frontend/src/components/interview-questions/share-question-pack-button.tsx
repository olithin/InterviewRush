"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { Check, Copy, Loader2, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useContentLang } from "@/lib/content-lang";
import { createQuestionPack } from "@/lib/question-pack-api";

type Props = {
  /** Optional tag filter (e.g. csharp). Empty = all active questions. */
  tag?: string;
};

/** Creates a share link; sister opens it and runs Merge (smart title match). */
export function ShareQuestionPackButton({ tag }: Props) {
  const { data: session, status } = useSession();
  const userId = (session?.user?.email ?? "").trim().toLowerCase();
  const { lang } = useContentLang();
  const ru = lang === "ru";

  const [busy, setBusy] = useState(false);
  const [link, setLink] = useState<string | null>(null);
  const [count, setCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (status !== "authenticated" || !userId) {
    return null;
  }

  async function onShare() {
    setBusy(true);
    setError(null);
    setCopied(false);
    try {
      const pack = await createQuestionPack(userId, tag ? { tag } : undefined);
      const url = `${window.location.origin}/merge-questions/${pack.token}`;
      setLink(url);
      setCount(pack.count);
    } catch {
      setError(ru ? "Не удалось создать ссылку" : "Could not create share link");
    } finally {
      setBusy(false);
    }
  }

  async function onCopy() {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      // ignore
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="secondary" size="sm" onClick={() => void onShare()} disabled={busy}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Share2 className="h-4 w-4" />}
          {ru
            ? tag
              ? `Поделиться списком · ${tag}`
              : "Поделиться списком"
            : tag
              ? `Share list · ${tag}`
              : "Share list"}
        </Button>
        {link ? (
          <Button type="button" size="sm" variant="ghost" onClick={() => void onCopy()}>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? (ru ? "Скопировано" : "Copied") : ru ? "Копировать ссылку" : "Copy link"}
          </Button>
        ) : null}
      </div>
      {link ? (
        <p className="break-all text-xs text-muted-foreground">
          {ru ? `${count} вопросов ·` : `${count} questions ·`} {link}
        </p>
      ) : null}
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}
