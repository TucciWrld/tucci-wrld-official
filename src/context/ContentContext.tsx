import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { SiteContent } from '../types/content';
import { defaultContent } from '../data/defaultContent';

const STORAGE_KEY = 'tucci_wrld_site_content_v1';

type ContentContextValue = {
  content: SiteContent;
  setContent: (next: SiteContent) => void;
  updateContent: (patch: Partial<SiteContent>) => void;
  resetContent: () => void;
  exportContent: () => void;
  importContent: (file: File) => Promise<void>;
  isCustomized: boolean;
};

const ContentContext = createContext<ContentContextValue | null>(null);

function loadStored(): SiteContent | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SiteContent;
    if (!parsed || typeof parsed !== 'object' || !parsed.profile) return null;
    return { ...defaultContent, ...parsed };
  } catch {
    return null;
  }
}

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContentState] = useState<SiteContent>(() => loadStored() ?? defaultContent);
  const [isCustomized, setIsCustomized] = useState<boolean>(() => !!loadStored());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch {
      // ignore quota issues
    }
  }, [content]);

  const setContent = useCallback((next: SiteContent) => {
    setContentState(next);
    setIsCustomized(true);
  }, []);

  const updateContent = useCallback((patch: Partial<SiteContent>) => {
    setContentState((prev) => ({ ...prev, ...patch, lastUpdated: new Date().toISOString().slice(0, 10) }));
    setIsCustomized(true);
  }, []);

  const resetContent = useCallback(() => {
    setContentState(defaultContent);
    setIsCustomized(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const exportContent = useCallback(() => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tucci-wrld-content.json';
    a.click();
    URL.revokeObjectURL(url);
  }, [content]);

  const importContent = useCallback(async (file: File) => {
    const text = await file.text();
    const parsed = JSON.parse(text) as SiteContent;
    if (!parsed?.profile?.artistName) throw new Error('Invalid content file');
    setContentState({ ...defaultContent, ...parsed });
    setIsCustomized(true);
  }, []);

  const value = useMemo(
    () => ({ content, setContent, updateContent, resetContent, exportContent, importContent, isCustomized }),
    [content, setContent, updateContent, resetContent, exportContent, importContent, isCustomized],
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used within ContentProvider');
  return ctx;
}
