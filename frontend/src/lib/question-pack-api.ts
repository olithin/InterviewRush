/**
 * Share + smart-merge for interview question lists.
 * Matching tolerates different wording / EN↔RU titles for the same topic.
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000";

function userHeaders(userId: string): HeadersInit {
  return {
    "Content-Type": "application/json",
    "X-User-Id": userId
  };
}

function unwrapData<T>(json: unknown): T {
  const j = json as { data?: T; Data?: T };
  return (j.data ?? j.Data) as T;
}

export type QuestionPackCreateResult = {
  token: string;
  count: number;
  ownerUserId: string;
};

export type MergePreviewItem = {
  index: number;
  source: {
    sourceId?: number | null;
    title: string;
    titleRussian?: string;
    category: string;
    tags: string[];
  };
  match: { targetId: number; title: string; score: number } | null;
  kind: "exactish" | "similar" | "new";
  suggestedAction: "link" | "create" | "skip";
};

export type MergePreview = {
  token: string;
  ownerUserId: string;
  thresholds: { autoLink: number; suggest: number };
  summary: { total: number; exactish: number; similar: number; new: number };
  items: MergePreviewItem[];
};

export type MergeDecision = {
  index: number;
  action: "link" | "create" | "skip";
  targetId?: number | null;
};

export type MergeApplyResult = {
  linked: number;
  created: number;
  skipped: number;
  createdIds: number[];
};

export type CatalogDuplicatePair = {
  a: { id: number; title: string; titleRussian?: string; category: string };
  b: { id: number; title: string; titleRussian?: string; category: string };
  score: number;
  kind: string;
};

export async function createQuestionPack(
  userId: string,
  opts?: { questionIds?: number[]; tag?: string }
): Promise<QuestionPackCreateResult> {
  const res = await fetch(`${API_BASE_URL}/api/question-packs`, {
    method: "POST",
    headers: userHeaders(userId),
    body: JSON.stringify({
      questionIds: opts?.questionIds ?? null,
      tag: opts?.tag ?? null
    }),
    cache: "no-store"
  });
  if (!res.ok) {
    throw new Error(`Failed to create question pack (${res.status})`);
  }
  return unwrapData<QuestionPackCreateResult>(await res.json());
}

export async function getQuestionPackMergePreview(token: string): Promise<MergePreview> {
  const res = await fetch(`${API_BASE_URL}/api/question-packs/${encodeURIComponent(token)}/merge-preview`, {
    cache: "no-store"
  });
  if (!res.ok) {
    throw new Error(`Failed to load merge preview (${res.status})`);
  }
  return unwrapData<MergePreview>(await res.json());
}

export async function applyQuestionPackMerge(
  userId: string,
  token: string,
  decisions?: MergeDecision[]
): Promise<MergeApplyResult> {
  const res = await fetch(`${API_BASE_URL}/api/question-packs/merge-apply`, {
    method: "POST",
    headers: userHeaders(userId),
    body: JSON.stringify({ token, decisions: decisions ?? null }),
    cache: "no-store"
  });
  if (!res.ok) {
    throw new Error(`Failed to merge question pack (${res.status})`);
  }
  return unwrapData<MergeApplyResult>(await res.json());
}

export async function getCatalogDuplicates(userId: string, limit = 50): Promise<CatalogDuplicatePair[]> {
  const res = await fetch(`${API_BASE_URL}/api/question-packs/catalog-duplicates?limit=${limit}`, {
    headers: { "X-User-Id": userId },
    cache: "no-store"
  });
  if (!res.ok) {
    throw new Error(`Failed to load duplicates (${res.status})`);
  }
  const data = unwrapData<{ pairs: CatalogDuplicatePair[] }>(await res.json());
  return data?.pairs ?? [];
}

export async function collapseCatalogDuplicate(
  userId: string,
  keepId: number,
  dropId: number
): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/api/question-packs/collapse`, {
    method: "POST",
    headers: userHeaders(userId),
    body: JSON.stringify({ keepId, dropId }),
    cache: "no-store"
  });
  if (!res.ok) {
    throw new Error(`Failed to collapse duplicates (${res.status})`);
  }
}
