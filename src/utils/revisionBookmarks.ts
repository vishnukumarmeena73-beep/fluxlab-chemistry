import { useCallback, useEffect, useState } from 'react';
import { ClassId } from '../types/chemistry';

export type RevisionBookmarkKind = 'equation' | 'give-reason' | 'ncert';

export interface RevisionBookmark {
  id: string;
  kind: RevisionBookmarkKind;
  classId: ClassId;
  chapterId: string;
  chapterTitle: string;
  chapterNumber: number;
  title: string;
  body?: string;
  points?: string[];
  latex?: string;
  meta?: string;
  savedAt: number;
}

const STORAGE_KEY = 'chematelier-bookmarks-v1';
const SYNC_EVENT = 'chematelier-bookmarks-updated';

function readBookmarks(): RevisionBookmark[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeBookmarks(items: RevisionBookmark[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function useRevisionBookmarks() {
  const [bookmarks, setBookmarks] = useState<RevisionBookmark[]>(() => readBookmarks());

  useEffect(() => {
    const handleSync = () => {
      setBookmarks(readBookmarks());
    };
    window.addEventListener(SYNC_EVENT, handleSync);
    window.addEventListener('storage', handleSync);
    return () => {
      window.removeEventListener(SYNC_EVENT, handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, []);

  const isBookmarked = useCallback(
    (id: string) => bookmarks.some((item) => item.id === id),
    [bookmarks]
  );

  const toggleBookmark = useCallback((item: Omit<RevisionBookmark, 'savedAt'>) => {
    const current = readBookmarks();
    const exists = current.some((b) => b.id === item.id);
    const next = exists
      ? current.filter((b) => b.id !== item.id)
      : [{ ...item, savedAt: Date.now() }, ...current];
    writeBookmarks(next);
    setBookmarks(next);
  }, []);

  const removeBookmark = useCallback((id: string) => {
    const next = readBookmarks().filter((b) => b.id !== id);
    writeBookmarks(next);
    setBookmarks(next);
  }, []);

  const clearBookmarks = useCallback(() => {
    writeBookmarks([]);
    setBookmarks([]);
  }, []);

  return {
    bookmarks,
    isBookmarked,
    toggleBookmark,
    removeBookmark,
    clearBookmarks,
  };
}
