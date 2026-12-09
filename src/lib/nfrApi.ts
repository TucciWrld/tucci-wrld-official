/**
 * NFR / Tucci Wrld — typed Supabase REST client.
 *
 * Plain `fetch`, no SDK dependency. Reads the public music, news and video
 * feeds plus e-mail/password auth, using only the publishable (anon) key.
 * Field fallbacks mirror the Android client (`SupabaseApi.kt` /
 * `OnlineFeedRepository.kt`) so the site sees the same rows the app does.
 */

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

type ViteEnv = {
  VITE_SUPABASE_URL?: string;
  VITE_SUPABASE_PUBLISHABLE_KEY?: string;
};

// The project has no `vite/client` type reference, so read `import.meta.env` structurally.
const viteEnv = ((import.meta as unknown as { env?: ViteEnv }).env ?? {}) as ViteEnv;

const SUPABASE_URL = viteEnv.VITE_SUPABASE_URL || 'https://qxpulsvnhpounxevupgi.supabase.co';
const SUPABASE_KEY =
  viteEnv.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_-11DUwfG30V2aDAZ1wYBCA_TPcgVvk3';

const SESSION_KEY = 'nfr_session';
const REQUEST_TIMEOUT_MS = 15_000;

/* ------------------------------------------------------------------ */
/* Public types                                                        */
/* ------------------------------------------------------------------ */

export type NfrTrack = {
  id: string;
  title: string;
  artist: string;
  cover: string | null;
  audio: string | null;
  spotify: string | null;
  mv: string | null;
  createdAt: string;
};

export type NfrNews = {
  id: string;
  title: string;
  body: string;
  image: string | null;
  category: string;
  source: string;
  link: string | null;
  createdAt: string;
};

export type NfrVideo = {
  id: string;
  title: string;
  description: string;
  videoUrl: string | null;
  thumbnail: string | null;
  cover: string | null;
  author: string;
  likes: number;
  comments: number;
  createdAt: string;
};

export type NfrShort = {
  id: string;
  title: string;
  description: string;
  videoUrl: string | null;
  thumbnail: string | null;
  likes: number;
  comments: number;
  createdAt: string;
};

export type NfrSession = {
  accessToken: string;
  refreshToken: string;
  /** Epoch milliseconds. */
  expiresAt: number;
  email: string;
  name: string;
};

/* ------------------------------------------------------------------ */
/* Raw row helpers                                                     */
/* ------------------------------------------------------------------ */

type Row = Record<string, unknown>;

function isRow(value: unknown): value is Row {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function nonBlank(value: unknown): string | null {
  if (typeof value === 'string' && value.trim() !== '') return value.trim();
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  return null;
}

/** First non-blank value among the given keys, or null. */
function pick(row: Row, keys: string[]): string | null {
  for (const key of keys) {
    const value = nonBlank(row[key]);
    if (value !== null) return value;
  }
  return null;
}

/** Like pick, but always yields a string. */
function pickText(row: Row, keys: string[], fallback: string): string {
  return pick(row, keys) ?? fallback;
}

function pickNumber(row: Row, keys: string[]): number {
  for (const key of keys) {
    const value = row[key];
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    if (typeof value === 'string' && value.trim() !== '') {
      const parsed = Number(value);
      if (Number.isFinite(parsed)) return parsed;
    }
  }
  return 0;
}

const TRACK_TITLE_KEYS = ['song_title', 'title'];
const TRACK_ARTIST_KEYS = ['artist_name', 'artist'];
const TRACK_COVER_KEYS = ['cover_image_url', 'cover_url'];
const TRACK_AUDIO_KEYS = ['audio_url', 'url'];
const TRACK_SPOTIFY_KEYS = ['spotify_deep_link', 'spotify_url'];
const TRACK_MV_KEYS = ['mv_url', 'music_video_url', 'video_url'];

const NEWS_TITLE_KEYS = ['title', 'headline'];
const NEWS_BODY_KEYS = ['content', 'news', 'body', 'description', 'summary'];
const NEWS_IMAGE_KEYS = ['photo_url', 'image_url', 'photo', 'cover_url'];
const NEWS_SOURCE_KEYS = ['author', 'source'];
const NEWS_LINK_KEYS = ['promo_url', 'link'];

const VIDEO_URL_KEYS = [
  'video_url',
  'video_link',
  'url',
  'media_url',
  'stream_url',
  'file_url',
  'mp4_url',
  'storage_url',
  'link',
];
const VIDEO_TITLE_KEYS = ['title', 'video_name', 'name'];
const VIDEO_DESCRIPTION_KEYS = ['description', 'video_description'];
const VIDEO_THUMB_KEYS = ['thumbnail_url', 'thumbnail', 'cover_url'];
const VIDEO_COVER_KEYS = ['cover_url', 'thumbnail_url', 'thumbnail'];
const VIDEO_AUTHOR_KEYS = ['author', 'creator'];
const VIDEO_LIKES_KEYS = ['likes_count', 'likes'];
const VIDEO_COMMENTS_KEYS = ['comments_count', 'comments'];

/* ------------------------------------------------------------------ */
/* Transport                                                           */
/* ------------------------------------------------------------------ */

function baseHeaders(extra: Record<string, string> = {}): Record<string, string> {
  return {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    Accept: 'application/json',
    ...extra,
  };
}

function readableError(payload: unknown, status: number, statusText: string): string {
  if (isRow(payload)) {
    const candidates = ['msg', 'error_description', 'message', 'error'];
    for (const key of candidates) {
      const value = payload[key];
      if (typeof value === 'string' && value.trim() !== '') return value.trim();
    }
  }
  if (typeof payload === 'string' && payload.trim() !== '') {
    return payload.trim().slice(0, 300);
  }
  return statusText ? `${status} ${statusText}` : `Request failed (${status}).`;
}

async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(`${SUPABASE_URL}${path}`, { ...init, signal: controller.signal });
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Request timed out. Check your connection and try again.');
    }
    throw new Error('Network error: could not reach NFR servers.');
  } finally {
    clearTimeout(timer);
  }

  const raw = await response.text();
  let payload: unknown = null;
  if (raw) {
    try {
      payload = JSON.parse(raw) as unknown;
    } catch {
      payload = raw;
    }
  }

  if (!response.ok) {
    throw new Error(readableError(payload, response.status, response.statusText));
  }
  return payload as T;
}

async function fetchRows(path: string): Promise<Row[]> {
  const data = await apiFetch<unknown>(path, { method: 'GET', headers: baseHeaders() });
  return Array.isArray(data) ? data.filter(isRow) : [];
}

/* ------------------------------------------------------------------ */
/* Mappers                                                             */
/* ------------------------------------------------------------------ */

function toTrack(row: Row, index: number): NfrTrack {
  return {
    id: pickText(row, ['id'], `track_${index}`),
    title: pickText(row, TRACK_TITLE_KEYS, 'Untitled Track'),
    artist: pickText(row, TRACK_ARTIST_KEYS, 'Unknown Artist'),
    cover: pick(row, TRACK_COVER_KEYS),
    audio: pick(row, TRACK_AUDIO_KEYS),
    spotify: pick(row, TRACK_SPOTIFY_KEYS),
    mv: pick(row, TRACK_MV_KEYS),
    createdAt: pick(row, ['created_at']) ?? '',
  };
}

function toNews(row: Row, index: number): NfrNews {
  return {
    id: pickText(row, ['id'], `news_${index}`),
    title: pickText(row, NEWS_TITLE_KEYS, 'Music Industry Spotlight'),
    body: pickText(row, NEWS_BODY_KEYS, ''),
    image: pick(row, NEWS_IMAGE_KEYS),
    category: pickText(row, ['category'], 'INDUSTRY NEWS'),
    source: pickText(row, NEWS_SOURCE_KEYS, 'NFR Music Desk'),
    link: pick(row, NEWS_LINK_KEYS),
    createdAt: pick(row, ['created_at']) ?? '',
  };
}

function toVideo(row: Row, index: number): NfrVideo {
  return {
    id: pickText(row, ['id'], `video_${index}`),
    title: pickText(row, VIDEO_TITLE_KEYS, 'NFR Video'),
    description: pickText(row, VIDEO_DESCRIPTION_KEYS, ''),
    videoUrl: pick(row, VIDEO_URL_KEYS),
    thumbnail: pick(row, VIDEO_THUMB_KEYS),
    cover: pick(row, VIDEO_COVER_KEYS),
    author: pickText(row, VIDEO_AUTHOR_KEYS, '@NFRPlayer'),
    likes: pickNumber(row, VIDEO_LIKES_KEYS),
    comments: pickNumber(row, VIDEO_COMMENTS_KEYS),
    createdAt: pick(row, ['created_at']) ?? '',
  };
}

function toShort(row: Row, index: number): NfrShort {
  return {
    id: pickText(row, ['id'], `short_${index}`),
    title: pickText(row, VIDEO_TITLE_KEYS, 'NFR Short'),
    description: pickText(row, VIDEO_DESCRIPTION_KEYS, ''),
    videoUrl: pick(row, VIDEO_URL_KEYS),
    thumbnail: pick(row, VIDEO_THUMB_KEYS),
    likes: pickNumber(row, VIDEO_LIKES_KEYS),
    comments: pickNumber(row, VIDEO_COMMENTS_KEYS),
    createdAt: pick(row, ['created_at']) ?? '',
  };
}

/* ------------------------------------------------------------------ */
/* Feed endpoints                                                      */
/* ------------------------------------------------------------------ */

/** Songs from `online_music`, newest first. */
export async function fetchTracks(): Promise<NfrTrack[]> {
  const rows = await fetchRows('/rest/v1/online_music?select=*&order=created_at.desc');
  return rows.map(toTrack);
}

/** Articles from `music_news`, newest first. */
export async function fetchNews(): Promise<NfrNews[]> {
  const rows = await fetchRows('/rest/v1/music_news?select=*&order=created_at.desc');
  return rows.map(toNews);
}

/**
 * Long-form videos from `videos`. The table is empty on some deployments, so
 * it falls back to `shorts` and promotes those rows into videos.
 */
export async function fetchVideos(): Promise<NfrVideo[]> {
  const rows = await fetchRows('/rest/v1/videos?select=*&order=created_at.desc');
  if (rows.length > 0) return rows.map(toVideo);

  const shorts = await fetchRows('/rest/v1/shorts?select=*');
  return shorts.map(toVideo);
}

/** Short-form clips from `shorts`. */
export async function fetchShorts(): Promise<NfrShort[]> {
  const rows = await fetchRows('/rest/v1/shorts?select=*');
  return rows.map(toShort);
}

/* ------------------------------------------------------------------ */
/* Auth helpers                                                        */
/* ------------------------------------------------------------------ */

type AuthUser = {
  email?: string;
  user_metadata?: Record<string, unknown>;
};

type AuthPayload = {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number;
  expires_at?: number;
  user?: AuthUser;
  session?: {
    access_token?: string;
    refresh_token?: string;
    expires_in?: number;
    expires_at?: number;
  };
};

function storage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

function toSession(payload: AuthPayload, fallbackEmail: string, fallbackName: string): NfrSession | null {
  const accessToken = nonBlank(payload.access_token) ?? nonBlank(payload.session?.access_token);
  if (accessToken === null) return null;

  const refreshToken =
    nonBlank(payload.refresh_token) ?? nonBlank(payload.session?.refresh_token) ?? '';

  const expiresIn =
    (typeof payload.expires_in === 'number' ? payload.expires_in : undefined) ??
    (typeof payload.session?.expires_in === 'number' ? payload.session.expires_in : undefined);

  const expiresAtSeconds =
    (typeof payload.expires_at === 'number' ? payload.expires_at : undefined) ??
    (typeof payload.session?.expires_at === 'number' ? payload.session.expires_at : undefined);

  const expiresAt =
    expiresAtSeconds !== undefined
      ? expiresAtSeconds * 1000
      : Date.now() + (expiresIn ?? 3600) * 1000;

  const metadata = isRow(payload.user?.user_metadata) ? payload.user?.user_metadata : undefined;
  const email = nonBlank(payload.user?.email) ?? fallbackEmail;
  const name =
    (metadata ? nonBlank(metadata.full_name) ?? nonBlank(metadata.name) : null) ?? fallbackName;

  return { accessToken, refreshToken, expiresAt, email, name };
}

/** Cached session for this page load, so saveSession() can work with no argument. */
let currentSession: NfrSession | null = null;

/** Session kept in `localStorage` under `nfr_session`, or null. */
export function getStoredSession(): NfrSession | null {
  if (currentSession) return currentSession;

  const store = storage();
  if (!store) return null;

  try {
    const raw = store.getItem(SESSION_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as unknown;
    if (!isRow(parsed)) return null;

    const accessToken = nonBlank(parsed.accessToken);
    if (accessToken === null) return null;

    currentSession = {
      accessToken,
      refreshToken: nonBlank(parsed.refreshToken) ?? '',
      expiresAt: typeof parsed.expiresAt === 'number' ? parsed.expiresAt : 0,
      email: nonBlank(parsed.email) ?? '',
      name: nonBlank(parsed.name) ?? '',
    };
    return currentSession;
  } catch {
    return null;
  }
}

/** Store a session (defaults to the current one) and keep it in memory. */
export function saveSession(session: NfrSession | null = currentSession): void {
  currentSession = session;
  const store = storage();
  if (!store) return;

  try {
    if (session) store.setItem(SESSION_KEY, JSON.stringify(session));
    else store.removeItem(SESSION_KEY);
  } catch {
    /* storage full or blocked — session still lives in memory */
  }
}

/** Forget the session locally and in `localStorage`. */
export function clearSession(): void {
  currentSession = null;
  const store = storage();
  if (!store) return;
  try {
    store.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
}

/**
 * Create an account. Returns the session when Supabase signs the user in
 * immediately, or null when e-mail confirmation is required first.
 */
export async function signUp(
  email: string,
  password: string,
  name?: string,
): Promise<NfrSession | null> {
  const address = email.trim();
  const displayName = (name ?? '').trim() || address.split('@')[0] || 'Listener';
  const payload = { full_name: displayName, name: displayName };

  const response = await apiFetch<AuthPayload>('/auth/v1/signup', {
    method: 'POST',
    headers: baseHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ email: address, password, data: payload }),
  });

  const session = toSession(response, address, displayName);
  if (session) saveSession(session);
  return session;
}

/** E-mail + password sign in. Saves the session before returning it. */
export async function signIn(email: string, password: string): Promise<NfrSession> {
  const address = email.trim();

  const response = await apiFetch<AuthPayload>('/auth/v1/token?grant_type=password', {
    method: 'POST',
    headers: baseHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ email: address, password }),
  });

  const session = toSession(response, address, address.split('@')[0] || 'Listener');
  if (!session) throw new Error('Sign in failed: no access token was returned.');

  saveSession(session);
  return session;
}

/** Sign out locally. The publishable key cannot revoke a server session. */
export function signOut(): void {
  clearSession();
}
