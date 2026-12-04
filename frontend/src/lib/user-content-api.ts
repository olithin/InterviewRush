/**
 * Client-side API functions for personal answers/notes (UserContent).
 * All calls include X-User-Id: <email> from the NextAuth session.
 * MVP: the backend trusts this header. Harden later with JWT validation.
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000";

export type UserContentData = {
  myAnswer: string;
  myNotes: string;
  exists: boolean;
};

export type ItemType = "interview-question" | "problem";

function userHeaders(userId: string): HeadersInit {
  return {
    "Content-Type": "application/json",
    "X-User-Id": userId
  };
}

export async function getUserContent(
  userId: string,
  itemType: ItemType,
  itemId: number
): Promise<UserContentData> {
  const res = await fetch(
    `${API_BASE_URL}/api/user-content/${itemType}/${itemId}`,
    {
      headers: { "X-User-Id": userId },
      cache: "no-store"
    }
  );

  if (!res.ok) {
    throw new Error(`Failed to load personal content (${res.status})`);
  }

  const json = await res.json();
  const d = json.data ?? json.Data ?? {};
  return {
    myAnswer: d.myAnswer ?? "",
    myNotes: d.myNotes ?? "",
    exists: d.exists ?? false
  };
}

export async function saveUserContent(
  userId: string,
  itemType: ItemType,
  itemId: number,
  data: { myAnswer: string; myNotes: string }
): Promise<void> {
  const res = await fetch(
    `${API_BASE_URL}/api/user-content/${itemType}/${itemId}`,
    {
      method: "PUT",
      headers: userHeaders(userId),
      body: JSON.stringify(data),
      cache: "no-store"
    }
  );

  if (!res.ok) {
    throw new Error(`Failed to save personal content (${res.status})`);
  }
}

export async function createSharedLink(
  userId: string,
  itemType: ItemType,
  itemId: number
): Promise<string> {
  const res = await fetch(`${API_BASE_URL}/api/shared-links`, {
    method: "POST",
    headers: userHeaders(userId),
    body: JSON.stringify({ itemType, itemId }),
    cache: "no-store"
  });

  if (!res.ok) {
    throw new Error(`Failed to create share link (${res.status})`);
  }

  const json = await res.json();
  const token: string = json.data?.token ?? json.Data?.token ?? "";
  if (!token) {
    throw new Error("No token in share link response");
  }
  return token;
}

export type SharedContentItem = {
  itemType: string;
  itemId: number;
  /** From catalog (interview question / problem title). Empty if the item was removed. */
  itemTitle?: string;
  myAnswer: string;
  myNotes: string;
  updatedAtUtc: string;
};

export type SharedContent = {
  ownerUserId: string;
  itemType: string;
  itemId: number;
  items: SharedContentItem[];
};

export async function getSharedContent(token: string): Promise<SharedContent> {
  const res = await fetch(`${API_BASE_URL}/api/shared/${token}`, {
    cache: "no-store"
  });

  if (!res.ok) {
    throw new Error(`Share link not found or expired (${res.status})`);
  }

  const json = await res.json();
  const d = json.data ?? json.Data;
  return d as SharedContent;
}

export type AccessStatus = "Pending" | "Granted" | "Denied";

export type AnswerAccessRow = {
  id: number;
  requesterUserId: string;
  ownerUserId: string;
  itemType: string;
  itemId: number;
  itemTitle?: string;
  /** "all" = every answer of this type; "item" = one question. */
  scope?: "all" | "item";
  status: AccessStatus;
  createdAtUtc: string;
  updatedAtUtc: string;
};

export type GrantedAnswerView = {
  ownerUserId: string;
  itemType: string;
  itemId: number;
  myAnswer: string;
  myNotes: string;
  updatedAtUtc?: string;
};

function unwrapData<T>(json: unknown): T {
  const j = json as { data?: T; Data?: T };
  return (j.data ?? j.Data) as T;
}

export async function requestAnswerAccess(
  userId: string,
  ownerUserId: string,
  itemType: ItemType,
  itemId: number
): Promise<AnswerAccessRow> {
  const res = await fetch(`${API_BASE_URL}/api/answer-access/request`, {
    method: "POST",
    headers: userHeaders(userId),
    body: JSON.stringify({ ownerUserId, itemType, itemId }),
    cache: "no-store"
  });
  if (!res.ok) {
    throw new Error(`Failed to request access (${res.status})`);
  }
  return unwrapData<AnswerAccessRow>(await res.json());
}

export async function getAnswerAccessStatus(
  userId: string,
  ownerUserId: string,
  itemType: ItemType,
  itemId: number
): Promise<{
  exists: boolean;
  status: AccessStatus | null;
  id?: number;
  scope?: "all" | "item" | null;
}> {
  const qs = new URLSearchParams({
    ownerUserId,
    itemType,
    itemId: String(itemId)
  });
  const res = await fetch(`${API_BASE_URL}/api/answer-access/status?${qs}`, {
    headers: { "X-User-Id": userId },
    cache: "no-store"
  });
  if (!res.ok) {
    throw new Error(`Failed to load access status (${res.status})`);
  }
  return unwrapData(await res.json());
}

/** Owner opens all personal answers of a type to a partner. */
export async function grantAllAnswerAccess(
  userId: string,
  partnerUserId: string,
  itemType: ItemType = "interview-question"
): Promise<AnswerAccessRow> {
  const res = await fetch(`${API_BASE_URL}/api/answer-access/grant-all`, {
    method: "POST",
    headers: userHeaders(userId),
    body: JSON.stringify({ partnerUserId, itemType }),
    cache: "no-store"
  });
  if (!res.ok) {
    throw new Error(`Failed to grant full access (${res.status})`);
  }
  return unwrapData<AnswerAccessRow>(await res.json());
}

/** From an incoming single-question request: grant that partner full access. */
export async function grantAllFromRequest(userId: string, id: number): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/api/answer-access/${id}/grant-all`, {
    method: "POST",
    headers: userHeaders(userId),
    cache: "no-store"
  });
  if (!res.ok) {
    throw new Error(`Failed to grant full access (${res.status})`);
  }
}

export async function getIncomingAnswerAccess(userId: string): Promise<AnswerAccessRow[]> {
  const res = await fetch(`${API_BASE_URL}/api/answer-access/incoming`, {
    headers: { "X-User-Id": userId },
    cache: "no-store"
  });
  if (!res.ok) {
    throw new Error(`Failed to load incoming requests (${res.status})`);
  }
  return unwrapData<AnswerAccessRow[]>(await res.json()) ?? [];
}

export async function getOutgoingAnswerAccess(userId: string): Promise<AnswerAccessRow[]> {
  const res = await fetch(`${API_BASE_URL}/api/answer-access/outgoing`, {
    headers: { "X-User-Id": userId },
    cache: "no-store"
  });
  if (!res.ok) {
    throw new Error(`Failed to load outgoing requests (${res.status})`);
  }
  return unwrapData<AnswerAccessRow[]>(await res.json()) ?? [];
}

export async function grantAnswerAccess(userId: string, id: number): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/api/answer-access/${id}/grant`, {
    method: "POST",
    headers: userHeaders(userId),
    cache: "no-store"
  });
  if (!res.ok) {
    throw new Error(`Failed to grant access (${res.status})`);
  }
}

export async function denyAnswerAccess(userId: string, id: number): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/api/answer-access/${id}/deny`, {
    method: "POST",
    headers: userHeaders(userId),
    cache: "no-store"
  });
  if (!res.ok) {
    throw new Error(`Failed to deny access (${res.status})`);
  }
}

export async function viewGrantedAnswer(
  userId: string,
  ownerUserId: string,
  itemType: ItemType,
  itemId: number
): Promise<GrantedAnswerView> {
  const qs = new URLSearchParams({
    ownerUserId,
    itemType,
    itemId: String(itemId)
  });
  const res = await fetch(`${API_BASE_URL}/api/answer-access/view?${qs}`, {
    headers: { "X-User-Id": userId },
    cache: "no-store"
  });
  if (!res.ok) {
    throw new Error(`Failed to load shared answer (${res.status})`);
  }
  return unwrapData<GrantedAnswerView>(await res.json());
}
