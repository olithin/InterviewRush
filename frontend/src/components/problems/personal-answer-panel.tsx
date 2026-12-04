"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useContentLang } from "@/lib/content-lang";
import {
  getAnswerAccessStatus,
  getUserContent,
  requestAnswerAccess,
  saveUserContent,
  viewGrantedAnswer,
  type AccessStatus,
  type ItemType
} from "@/lib/user-content-api";

const PARTNER_KEY = "qaquest:answer-partner-email";

type Props = {
  userId: string;
  itemType: ItemType;
  itemId: number;
};

function readPartner(): string {
  try {
    return localStorage.getItem(PARTNER_KEY) ?? "";
  } catch {
    return "";
  }
}

function writePartner(email: string) {
  try {
    localStorage.setItem(PARTNER_KEY, email.trim().toLowerCase());
  } catch {
    // ignore
  }
}

/** Own answer (saved to API) + request/view another user's personal answer for this question. */
export function PersonalAnswerPanel({ userId, itemType, itemId }: Props) {
  const { lang } = useContentLang();
  const ru = lang === "ru";

  const [myAnswer, setMyAnswer] = useState("");
  const [myNotes, setMyNotes] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);

  const [partnerEmail, setPartnerEmail] = useState("");
  const [accessStatus, setAccessStatus] = useState<AccessStatus | null>(null);
  const [accessScope, setAccessScope] = useState<"all" | "item" | null>(null);
  const [requesting, setRequesting] = useState(false);
  const [requestingAll, setRequestingAll] = useState(false);
  const [sharedAnswer, setSharedAnswer] = useState<string | null>(null);
  const [sharedNotes, setSharedNotes] = useState<string | null>(null);
  const [shareError, setShareError] = useState<string | null>(null);

  const loadMine = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getUserContent(userId, itemType, itemId);
      setMyAnswer(data.myAnswer);
      setMyNotes(data.myNotes);
    } catch {
      // leave empty
    } finally {
      setLoading(false);
    }
  }, [userId, itemType, itemId]);

  const refreshAccess = useCallback(
    async (owner: string) => {
      if (!owner || !owner.includes("@") || owner === userId.toLowerCase()) {
        setAccessStatus(null);
        setAccessScope(null);
        setSharedAnswer(null);
        setSharedNotes(null);
        return;
      }
      setShareError(null);
      try {
        const st = await getAnswerAccessStatus(userId, owner, itemType, itemId);
        setAccessStatus(st.status);
        setAccessScope(st.scope ?? null);
        if (st.status === "Granted") {
          const view = await viewGrantedAnswer(userId, owner, itemType, itemId);
          setSharedAnswer(view.myAnswer);
          setSharedNotes(view.myNotes);
        } else {
          setSharedAnswer(null);
          setSharedNotes(null);
        }
      } catch {
        setAccessStatus(null);
        setAccessScope(null);
      }
    },
    [userId, itemType, itemId]
  );

  useEffect(() => {
    void loadMine();
  }, [loadMine]);

  useEffect(() => {
    const saved = readPartner();
    setPartnerEmail(saved);
    if (saved) void refreshAccess(saved);
  }, [refreshAccess]);

  async function handleSave() {
    setSaving(true);
    setSaveMsg(null);
    try {
      await saveUserContent(userId, itemType, itemId, { myAnswer, myNotes });
      setSaveMsg(ru ? "Сохранено" : "Saved");
    } catch {
      setSaveMsg(ru ? "Не удалось сохранить" : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function handleRequest(all: boolean) {
    const owner = partnerEmail.trim().toLowerCase();
    if (!owner.includes("@")) {
      setShareError(ru ? "Введи email партнёра" : "Enter partner email");
      return;
    }
    writePartner(owner);
    if (all) setRequestingAll(true);
    else setRequesting(true);
    setShareError(null);
    try {
      const row = await requestAnswerAccess(userId, owner, itemType, all ? 0 : itemId);
      setAccessStatus(row.status);
      setAccessScope(row.scope ?? (all ? "all" : "item"));
      if (row.status === "Granted") {
        await refreshAccess(owner);
      }
    } catch {
      setShareError(ru ? "Не удалось отправить запрос" : "Could not send request");
    } finally {
      setRequesting(false);
      setRequestingAll(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" />
        {ru ? "Загрузка твоего ответа…" : "Loading your answer…"}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          {ru ? "Мой ответ" : "My answer"}
        </p>
        <p className="text-xs text-muted-foreground">
          {ru
            ? "Пиши и правь только свой ответ. Он не перезапишет чужой и не станет общим каталогом."
            : "Write and edit only your answer. It won’t overwrite anyone else’s."}
        </p>
        <textarea
          value={myAnswer}
          onChange={(e) => setMyAnswer(e.target.value)}
          rows={8}
          placeholder={ru ? "Твой ответ своими словами…" : "Your answer in your own words…"}
          className="input-clay w-full min-h-[160px] resize-y px-3 py-2 text-sm leading-relaxed"
        />
        <textarea
          value={myNotes}
          onChange={(e) => setMyNotes(e.target.value)}
          rows={3}
          placeholder={ru ? "Личные заметки (необязательно)" : "Personal notes (optional)"}
          className="input-clay w-full resize-y px-3 py-2 text-sm leading-relaxed"
        />
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" size="sm" onClick={() => void handleSave()} disabled={saving}>
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {ru ? "Сохранить мой ответ" : "Save my answer"}
          </Button>
          {saveMsg ? <span className="text-xs text-muted-foreground">{saveMsg}</span> : null}
        </div>
      </div>

      <div className="space-y-2 rounded-xl border border-border/70 bg-muted/40 p-3">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          {ru ? "Посмотреть чужой ответ" : "View someone’s answer"}
        </p>
        <p className="text-xs text-muted-foreground">
          {ru
            ? "Один вопрос или сразу все ответы партнёра. Он разрешит в «Запросах» — либо сам откроет тебе полный доступ."
            : "One question or all of their answers. They approve in Requests — or open full access for you themselves."}
        </p>
        <div className="flex flex-col gap-2">
          <input
            type="email"
            value={partnerEmail}
            onChange={(e) => setPartnerEmail(e.target.value)}
            onBlur={() => writePartner(partnerEmail)}
            placeholder={ru ? "email партнёра (Google)" : "partner Google email"}
            className="input-clay h-9 w-full px-3 text-sm"
          />
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => void handleRequest(false)}
              disabled={requesting || requestingAll || accessStatus === "Granted"}
            >
              {requesting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {accessStatus === "Granted"
                ? ru
                  ? "Доступ есть"
                  : "Access OK"
                : accessStatus === "Pending" && accessScope !== "all"
                  ? ru
                    ? "Ожидает…"
                    : "Pending…"
                  : ru
                    ? "Этот вопрос"
                    : "This question"}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => void handleRequest(true)}
              disabled={requesting || requestingAll || (accessStatus === "Granted" && accessScope === "all")}
            >
              {requestingAll ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {accessStatus === "Granted" && accessScope === "all"
                ? ru
                  ? "Полный доступ"
                  : "Full access"
                : accessStatus === "Pending" && accessScope === "all"
                  ? ru
                    ? "Ждём полный…"
                    : "Full pending…"
                  : ru
                    ? "Все ответы"
                    : "All answers"}
            </Button>
            {accessStatus === "Granted" ? (
              <Button type="button" size="sm" variant="ghost" onClick={() => void refreshAccess(partnerEmail.trim().toLowerCase())}>
                {ru ? "Обновить" : "Refresh"}
              </Button>
            ) : null}
          </div>
        </div>
        {accessStatus === "Pending" ? (
          <p className="text-xs text-amber-800">
            {ru ? "Запрос отправлен — жди разрешения." : "Request sent — waiting for approval."}
          </p>
        ) : null}
        {accessStatus === "Denied" ? (
          <p className="text-xs text-destructive">
            {ru ? "Отказано. Можно запросить снова." : "Denied. You can request again."}
          </p>
        ) : null}
        {accessStatus === "Granted" && accessScope === "all" ? (
          <p className="text-xs text-emerald-800">
            {ru ? "У тебя полный доступ ко всем ответам этого партнёра." : "You have full access to all of this partner’s answers."}
          </p>
        ) : null}
        {shareError ? <p className="text-xs text-destructive">{shareError}</p> : null}

        {accessStatus === "Granted" ? (
          <div className="mt-2 space-y-2 rounded-lg bg-background/80 p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {ru ? `Ответ ${partnerEmail}` : `Answer from ${partnerEmail}`}
            </p>
            <p className="min-h-[80px] whitespace-pre-wrap text-sm leading-relaxed">
              {sharedAnswer?.trim()
                ? sharedAnswer
                : ru
                  ? "У партнёра пока пустой ответ."
                  : "Partner has no answer saved yet."}
            </p>
            {sharedNotes?.trim() ? (
              <p className="whitespace-pre-wrap text-xs text-muted-foreground">{sharedNotes}</p>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
