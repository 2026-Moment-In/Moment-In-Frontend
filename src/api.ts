import type { Guestbook, Photo, Wedding } from "./types";

const BASE_URL = import.meta.env.VITE_API_URL ?? "";

export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL ?? `${BASE_URL}/live`;
export const DEMO_USER_ID =
  import.meta.env.VITE_DEMO_USER_ID ?? "00000000-0000-0000-0000-000000000001";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      ...(init?.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...init?.headers,
    },
  });
  if (!res.ok) {
    const message = await res.text().catch(() => res.statusText);
    throw new Error(message || res.statusText);
  }
  return res.json() as Promise<T>;
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body: unknown) =>
    request<T>(path, { method: "POST", body: JSON.stringify(body) }),
  patch: <T>(path: string, body: unknown) =>
    request<T>(path, { method: "PATCH", body: JSON.stringify(body) }),
  delete: <T>(path: string) => request<T>(path, { method: "DELETE" }),

  getWeddingById: (id: string) => request<Wedding>(`/weddings/${id}`),
  getWeddingByCode: (code: string) => request<Wedding>(`/weddings/code/${code}`),
  getGuestbooks: (weddingId: string) => request<Guestbook[]>(`/guestbooks/${weddingId}`),
  getPhotos: (weddingId: string) => request<Photo[]>(`/photos/${weddingId}`),
  createGuestbook: (weddingId: string, message: string, userId = DEMO_USER_ID) =>
    request<Guestbook>("/guestbooks", {
      method: "POST",
      body: JSON.stringify({ weddingId, userId, message }),
    }),
  uploadPhoto: (weddingId: string, file: File, userId = DEMO_USER_ID) => {
    const body = new FormData();
    body.append("weddingId", weddingId);
    body.append("userId", userId);
    body.append("file", file);
    return request<Photo>("/photos", { method: "POST", body });
  },
  likePhoto: (photoId: string) =>
    request<Photo>(`/events/like/${photoId}`, { method: "POST" }),
  getTopRankedPhoto: (weddingId: string) =>
    request<string | null>(`/events/ranking/${weddingId}`),
};

let ws: WebSocket | null = null;

export function connectSocket(
  inviteCode: string,
  onMessage: (data: unknown) => void
): () => void {
  const wsUrl = import.meta.env.VITE_WS_URL ?? `ws://${location.host}`;
  ws = new WebSocket(`${wsUrl}/ws/${inviteCode}`);

  ws.onmessage = (e) => {
    try {
      onMessage(JSON.parse(e.data as string));
    } catch {
      onMessage(e.data);
    }
  };

  return () => {
    ws?.close();
    ws = null;
  };
}

export function sendSocketMessage(payload: unknown): void {
  if (ws?.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}
