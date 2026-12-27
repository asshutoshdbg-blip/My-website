import { useCallback, useEffect, useState } from 'react';
import type { Video } from '@/data/videos';

const KEY = 'eduins-watchlist';

function read(): Video[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useWatchlist() {
  const [list, setList] = useState<Video[]>(() => read());

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch {
      // storage unavailable — watchlist simply won't persist
    }
  }, [list]);

  const has = useCallback((id: string) => list.some((v) => v.id === id), [list]);

  const add = useCallback((video: Video) => {
    setList((prev) => (prev.some((v) => v.id === video.id) ? prev : [video, ...prev]));
  }, []);

  const remove = useCallback((id: string) => {
    setList((prev) => prev.filter((v) => v.id !== id));
  }, []);

  const toggle = useCallback(
    (video: Video) => {
      if (list.some((v) => v.id === video.id)) remove(video.id);
      else add(video);
    },
    [list, add, remove]
  );

  return { list, has, add, remove, toggle };
}
