import { useEffect, useState } from 'react';
import { fetchTracks, fetchNews, fetchVideos, fetchShorts } from '../lib/nfrApi';
import type { NfrTrack, NfrNews, NfrVideo, NfrShort } from '../lib/nfrApi';

export type FeedState<T> = { data: T[]; loading: boolean; error: string | null; live: boolean };

export function useNfrFeed<T>(loader: () => Promise<T[]>, deps: unknown[] = []) {
  const [state, setState] = useState<FeedState<T>>({ data: [], loading: true, error: null, live: false });

  useEffect(() => {
    let alive = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    loader()
      .then((data) => {
        if (!alive) return;
        setState({ data: Array.isArray(data) ? data : [], loading: false, error: null, live: true });
      })
      .catch((e: unknown) => {
        if (!alive) return;
        setState({ data: [], loading: false, error: e instanceof Error ? e.message : 'Could not reach NFR Online.', live: false });
      });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}

export function useOnlineMusic() {
  return useNfrFeed<NfrTrack>(() => fetchTracks(), []);
}
export function useOnlineNews() {
  return useNfrFeed<NfrNews>(() => fetchNews(), []);
}
export function useOnlineVideos() {
  return useNfrFeed<NfrVideo>(() => fetchVideos(), []);
}
export function useOnlineShorts() {
  return useNfrFeed<NfrShort>(() => fetchShorts(), []);
}
