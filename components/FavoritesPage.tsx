"use client";

import Link from "next/link";
import { MovieSummary } from "@/lib/tmdb";
import { useFavorites } from "@/components/useFavorites";
import { MovieCard } from "@/components/MovieCard";

export const FavoritesPage = ({ movies }: { movies: MovieSummary[] }) => {
  const { favorites } = useFavorites();

  const favoriteMovies = movies.filter((movie) => favorites.includes(movie.id));

  if (favoriteMovies.length === 0) {
    return (
      <div className="favorites-empty">
        <h2>Your list is empty</h2>
        <p>Browse titles and tap the heart to save your favorites.</p>
        <Link href="/" className="btn btn--primary">
          Browse titles
        </Link>
      </div>
    );
  }

  return (
    <section className="favorites-content">
      <div className="favorites-meta">
        <span className="favorites-count">{favoriteMovies.length} saved</span>
        <span className="favorites-hint">Stored locally on this device</span>
      </div>
      <div className="favorites-grid">
        {favoriteMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
};
