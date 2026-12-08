import { GuestWish, weddingData } from '../data/weddingData';

export const WISHES_STORAGE_KEY = 'tienhuong_wedding_wishes_v1';

export interface SubmitWishResult {
  wish: GuestWish;
  wishes: GuestWish[];
  syncedRemote: boolean;
}

export function isRemoteWishesConfigured(): boolean {
  return Boolean(weddingData.wishesScriptUrl);
}

function formatDisplayTimestamp(raw: unknown): string {
  if (typeof raw !== 'string' || !raw.trim()) return 'Vừa gửi';
  const trimmed = raw.trim();

  // Google Sheets stores dd/MM/yyyy HH:mm as Date objects whose String(cell) includes GMT/ISO
  if (trimmed.includes('GMT') || /^\d{4}-\d{2}-\d{2}T/.test(trimmed)) {
    const cleaned = trimmed.replace(/\s*\([^)]*\)\s*$/, '').trim();
    const parsed = new Date(cleaned);
    if (!Number.isNaN(parsed.getTime())) {
      const parts = new Intl.DateTimeFormat('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).formatToParts(parsed);
      const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
      const d = get('day');
      const m = get('month');
      const y = get('year');
      const hh = get('hour');
      const mm = get('minute');
      if (d && m && y && hh && mm) {
        return `${d}/${m}/${y} · ${hh}:${mm}`;
      }
    }
  }

  return trimmed;
}

function normalizeWish(raw: unknown, fallbackIndex: number): GuestWish | null {
  if (!raw || typeof raw !== 'object') return null;
  const record = raw as Record<string, unknown>;
  const name = typeof record.name === 'string' ? record.name.trim() : '';
  const message = typeof record.message === 'string' ? record.message.trim() : '';
  if (!name || !message) return null;

  const attendance = record.attendance === 'unable' ? 'unable' : 'attending';
  const guestsRaw = Number(record.guestsCount);
  const guestsCount =
    attendance === 'attending'
      ? Number.isFinite(guestsRaw) && guestsRaw > 0
        ? Math.min(20, Math.round(guestsRaw))
        : 1
      : 0;

  return {
    id: typeof record.id === 'string' && record.id.trim() ? record.id.trim() : `remote-${fallbackIndex}`,
    name,
    attendance,
    guestsCount,
    message,
    timestamp: formatDisplayTimestamp(record.timestamp),
  };
}

export function readLocalWishes(): GuestWish[] {
  try {
    const saved = localStorage.getItem(WISHES_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as unknown;
      if (Array.isArray(parsed) && parsed.length > 0) {
        const cleaned = parsed
          .map((item, idx) => normalizeWish(item, idx))
          .filter((item): item is GuestWish => item !== null);
        if (cleaned.length > 0) return cleaned;
      }
    }
  } catch {
    // Fallback to initial wishes when localStorage is unavailable
  }
  return [...weddingData.initialWishes];
}

export function persistLocalWishes(wishes: GuestWish[]): void {
  try {
    localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(wishes.slice(0, 80)));
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

export async function fetchRemoteWishes(): Promise<GuestWish[] | null> {
  const endpoint = weddingData.wishesScriptUrl;
  if (!endpoint) return null;

  const separator = endpoint.includes('?') ? '&' : '?';
  const url = `${endpoint}${separator}t=${Date.now()}`;
  const response = await fetch(url, {
    method: 'GET',
    redirect: 'follow',
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = (await response.json()) as unknown;
  const list = Array.isArray(data)
    ? data
    : data && typeof data === 'object' && Array.isArray((data as { wishes?: unknown[] }).wishes)
      ? (data as { wishes: unknown[] }).wishes
      : [];

  const normalized = list
    .map((item, idx) => normalizeWish(item, idx))
    .filter((item): item is GuestWish => item !== null);

  if (normalized.length > 0) {
    persistLocalWishes(normalized);
    return normalized;
  }

  // Keep seed wishes only until the first real wish arrives
  return [...weddingData.initialWishes];
}

export async function submitWishWithSync(
  input: Omit<GuestWish, 'id' | 'timestamp'>,
  currentWishes: GuestWish[]
): Promise<SubmitWishResult> {
  const optimisticWish: GuestWish = {
    ...input,
    id: `wish-${Date.now()}`,
    timestamp: 'Vừa xong',
  };

  const nextLocal = [optimisticWish, ...currentWishes];
  persistLocalWishes(nextLocal);

  const endpoint = weddingData.wishesScriptUrl;
  if (!endpoint) {
    return {
      wish: optimisticWish,
      wishes: nextLocal,
      syncedRemote: false,
    };
  }

  // Use text/plain to avoid CORS preflight OPTIONS requests on Google Apps Script Web Apps
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify({
      id: optimisticWish.id,
      name: optimisticWish.name,
      attendance: optimisticWish.attendance,
      guestsCount: optimisticWish.guestsCount,
      message: optimisticWish.message,
    }),
    redirect: 'follow',
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  try {
    const result = (await response.json()) as {
      status?: string;
      message?: string;
      wish?: unknown;
      wishes?: unknown[];
    };
    if (result && result.status === 'error') {
      throw new Error(result.message || 'Apps Script error');
    }
    const savedWish = normalizeWish(result.wish, 0) ?? optimisticWish;
    if (Array.isArray(result.wishes)) {
      const serverList = result.wishes
        .map((item, idx) => normalizeWish(item, idx))
        .filter((item): item is GuestWish => item !== null);
      if (serverList.length > 0) {
        persistLocalWishes(serverList);
        return {
          wish: savedWish,
          wishes: serverList,
          syncedRemote: true,
        };
      }
    }
    const merged = [savedWish, ...currentWishes.filter((w) => w.id !== savedWish.id)];
    persistLocalWishes(merged);
    return {
      wish: savedWish,
      wishes: merged,
      syncedRemote: true,
    };
  } catch {
    return {
      wish: optimisticWish,
      wishes: nextLocal,
      syncedRemote: true,
    };
  }
}
