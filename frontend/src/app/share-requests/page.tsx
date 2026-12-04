"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Check, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useContentLang } from "@/lib/content-lang";
import {
  denyAnswerAccess,
  getIncomingAnswerAccess,
  getOutgoingAnswerAccess,
  grantAllAnswerAccess,
  grantAllFromRequest,
  grantAnswerAccess,
  type AnswerAccessRow
} from "@/lib/user-content-api";

function hrefFor(row: AnswerAccessRow): string | null {
  if (row.itemId === 0 || row.scope === "all") return null;
  if (row.itemType !== "interview-question") return null;
  return `/interview-questions/${row.itemId}`;
}

function titleFor(row: AnswerAccessRow, ru: boolean): string {
  if (row.itemId === 0 || row.scope === "all") {
    return ru ? "Все ответы на вопросы" : "All interview answers";
  }
  return row.itemTitle?.trim() || `#${row.itemId}`;
}

export default function ShareRequestsPage() {
  const { data: session, status } = useSession();
  const userId = (session?.user?.email ?? "").trim().toLowerCase();
  const { lang } = useContentLang();
  const ru = lang === "ru";

  const [incoming, setIncoming] = useState<AnswerAccessRow[]>([]);
  const [outgoing, setOutgoing] = useState<AnswerAccessRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [partnerEmail, setPartnerEmail] = useState("");
  const [grantingAll, setGrantingAll] = useState(false);
  const [grantAllMsg, setGrantAllMsg] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);
    try {
      const [inc, out] = await Promise.all([
        getIncomingAnswerAccess(userId),
        getOutgoingAnswerAccess(userId)
      ]);
      setIncoming(inc);
      setOutgoing(out);
    } catch {
      setError(ru ? "Не удалось загрузить запросы" : "Could not load requests");
    } finally {
      setLoading(false);
    }
  }, [userId, ru]);

  useEffect(() => {
    if (status === "authenticated" && userId) void refresh();
    if (status === "unauthenticated") setLoading(false);
  }, [status, userId, refresh]);

  async function onGrant(id: number) {
    setBusyId(id);
    try {
      await grantAnswerAccess(userId, id);
      await refresh();
    } finally {
      setBusyId(null);
    }
  }

  async function onGrantAllFromRow(id: number) {
    setBusyId(id);
    try {
      await grantAllFromRequest(userId, id);
      await refresh();
    } finally {
      setBusyId(null);
    }
  }

  async function onDeny(id: number) {
    setBusyId(id);
    try {
      await denyAnswerAccess(userId, id);
      await refresh();
    } finally {
      setBusyId(null);
    }
  }

  async function onProactiveGrantAll() {
    const partner = partnerEmail.trim().toLowerCase();
    if (!partner.includes("@")) {
      setGrantAllMsg(ru ? "Введи Google email сестры" : "Enter sister’s Google email");
      return;
    }
    setGrantingAll(true);
    setGrantAllMsg(null);
    try {
      await grantAllAnswerAccess(userId, partner, "interview-question");
      setGrantAllMsg(ru ? "Полный доступ выдан." : "Full access granted.");
      setPartnerEmail("");
      await refresh();
    } catch {
      setGrantAllMsg(ru ? "Не удалось выдать доступ" : "Could not grant access");
    } finally {
      setGrantingAll(false);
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
          {ru ? "Войди через Google, чтобы управлять доступом." : "Sign in with Google to manage access."}
        </p>
        <Button asChild className="mt-4">
          <Link href="/login">Login</Link>
        </Button>
      </div>
    );
  }

  const pending = incoming.filter((r) => r.status === "Pending");
  const decided = incoming.filter((r) => r.status !== "Pending");

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {ru ? "Запросы на ответы" : "Answer access requests"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {ru
            ? "Можно разрешить один вопрос или сразу все свои ответы — чтобы не дёргали по каждому."
            : "Allow one question, or open all your answers at once so they don’t ask per question."}
        </p>
      </div>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            {ru ? "Выдать полный доступ" : "Give full access"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">
            {ru
              ? "Сестра сможет читать все твои личные ответы на interview-вопросы. Свои ответы она по-прежнему пишет сама."
              : "They can read all your personal interview answers. They still write their own answers separately."}
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <input
              type="email"
              value={partnerEmail}
              onChange={(e) => setPartnerEmail(e.target.value)}
              placeholder={ru ? "Google email сестры" : "Sister’s Google email"}
              className="input-clay h-9 flex-1 px-3 text-sm"
            />
            <Button type="button" size="sm" onClick={() => void onProactiveGrantAll()} disabled={grantingAll}>
              {grantingAll ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {ru ? "Открыть все ответы" : "Open all answers"}
            </Button>
          </div>
          {grantAllMsg ? <p className="text-xs text-muted-foreground">{grantAllMsg}</p> : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            {ru ? `Входящие · ждут ${pending.length}` : `Incoming · ${pending.length} pending`}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {pending.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {ru ? "Новых запросов нет." : "No pending requests."}
            </p>
          ) : (
            pending.map((row) => (
              <RequestRow
                key={row.id}
                row={row}
                ru={ru}
                mode="incoming"
                busy={busyId === row.id}
                onGrant={() => void onGrant(row.id)}
                onGrantAll={() => void onGrantAllFromRow(row.id)}
                onDeny={() => void onDeny(row.id)}
              />
            ))
          )}
          {decided.length > 0 ? (
            <div className="space-y-2 border-t border-border/60 pt-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {ru ? "Недавние решения" : "Recent decisions"}
              </p>
              {decided.slice(0, 15).map((row) => (
                <RequestRow
                  key={row.id}
                  row={row}
                  ru={ru}
                  mode="incoming"
                  busy={busyId === row.id}
                  onGrant={() => void onGrant(row.id)}
                  onGrantAll={() => void onGrantAllFromRow(row.id)}
                  onDeny={() => void onDeny(row.id)}
                />
              ))}
            </div>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">{ru ? "Мои запросы" : "My requests"}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {outgoing.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {ru ? "Ты ещё ни у кого не запрашивала доступ." : "You haven’t requested access yet."}
            </p>
          ) : (
            outgoing.map((row) => (
              <RequestRow key={row.id} row={row} ru={ru} mode="outgoing" />
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function RequestRow({
  row,
  ru,
  mode,
  busy,
  onGrant,
  onGrantAll,
  onDeny
}: {
  row: AnswerAccessRow;
  ru: boolean;
  mode: "incoming" | "outgoing";
  busy?: boolean;
  onGrant?: () => void;
  onGrantAll?: () => void;
  onDeny?: () => void;
}) {
  const href = hrefFor(row);
  const who = mode === "incoming" ? row.requesterUserId : row.ownerUserId;
  const title = titleFor(row, ru);
  const isFull = row.itemId === 0 || row.scope === "all";

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-border/60 bg-background/80 p-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">
          {href ? (
            <Link href={href} className="hover:underline">
              {title}
            </Link>
          ) : (
            title
          )}
        </p>
        <p className="truncate text-xs text-muted-foreground">
          {mode === "incoming"
            ? ru
              ? `от ${who}`
              : `from ${who}`
            : ru
              ? `к ${who}`
              : `to ${who}`}
          {" · "}
          <StatusLabel status={row.status} ru={ru} />
          {isFull ? (ru ? " · полный доступ" : " · full access") : null}
        </p>
      </div>
      {mode === "incoming" ? (
        <div className="flex shrink-0 flex-wrap gap-2">
          {row.status !== "Granted" ? (
            <Button type="button" size="sm" onClick={onGrant} disabled={busy}>
              {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
              {isFull ? (ru ? "Разрешить всё" : "Allow all") : ru ? "Этот вопрос" : "This one"}
            </Button>
          ) : null}
          {!isFull && row.status !== "Denied" ? (
            <Button type="button" size="sm" variant="secondary" onClick={onGrantAll} disabled={busy}>
              {ru ? "Все ответы" : "All answers"}
            </Button>
          ) : null}
          {row.status !== "Denied" ? (
            <Button type="button" size="sm" variant="secondary" onClick={onDeny} disabled={busy}>
              <X className="h-3.5 w-3.5" />
              {ru ? "Отказать" : "Deny"}
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function StatusLabel({ status, ru }: { status: string; ru: boolean }) {
  if (status === "Granted") return <>{ru ? "разрешено" : "granted"}</>;
  if (status === "Denied") return <>{ru ? "отказано" : "denied"}</>;
  return <>{ru ? "ожидает" : "pending"}</>;
}
