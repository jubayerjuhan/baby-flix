"use client";

import Link from "next/link";
import { MovieSummary } from "@/lib/tmdb";
import { useFavorites } from "@/components/useFavorites";

export const MovieCard = ({ movie }: { movie: MovieSummary }) => {
  const { isFavorite, toggle } = useFavorites();
  const active = isFavorite(movie.id);

  return (
    <Link href={`/movies/${movie.id}`} className="card">
      <div className="card__image" style={{ backgroundImage: `url(${movie.poster})` }} />
      <div className="card__overlay">
        <span className="card__title">{movie.title}</span>
        <span className="card__meta">
          {movie.year} · {movie.maturity}
        </span>
      </div>
      <button
        className={`card__fav ${active ? "card__fav--active" : ""}`}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          toggle(movie.id);
        }}
        aria-label={active ? "Remove from My List" : "Add to My List"}
        type="button"
      >
        {active ? "♥" : "♡"}
      </button>
    </Link>
  );
};
