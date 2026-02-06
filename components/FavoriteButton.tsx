"use client";

import { useFavorites } from "@/components/useFavorites";

export const FavoriteButton = ({ id }: { id: number }) => {
  const { isFavorite, toggle } = useFavorites();
  const active = isFavorite(id);

  return (
    <button className={`btn ${active ? "btn--ghost" : "btn--primary"}`} onClick={() => toggle(id)}>
      {active ? "Remove from My List" : "Add to My List"}
    </button>
  );
};
