"use client";

import { useCallback, useEffect, useState } from "react";

const FAVORITES_KEY = "babyflix:favorites";
const FAVORITES_EVENT = "favorites-changed";

const readFavorites = () => {
  if (typeof window === "undefined") return [] as number[];
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [] as number[];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [] as number[];
    return parsed.filter((id) => typeof id === "number");
  } catch {
    return [] as number[];
  }
};

const writeFavorites = (ids: number[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  window.dispatchEvent(new Event(FAVORITES_EVENT));
};

const toggleFavorite = (id: number) => {
  const current = new Set(readFavorites());
  if (current.has(id)) {
    current.delete(id);
  } else {
    current.add(id);
  }
  const next = Array.from(current);
  writeFavorites(next);
  return next;
};

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    setFavorites(readFavorites());

    const handle = () => setFavorites(readFavorites());

    window.addEventListener("storage", handle);
    window.addEventListener(FAVORITES_EVENT, handle as EventListener);

    return () => {
      window.removeEventListener("storage", handle);
      window.removeEventListener(FAVORITES_EVENT, handle as EventListener);
    };
  }, []);

  const toggle = useCallback((id: number) => {
    const next = toggleFavorite(id);
    setFavorites(next);
  }, []);

  const isFavorite = useCallback(
    (id: number) => favorites.includes(id),
    [favorites]
  );

  return { favorites, toggle, isFavorite };
};
