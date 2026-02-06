"use client";

import { MovieSummary } from "@/lib/tmdb";
import { MovieCard } from "@/components/MovieCard";
import { useFavorites } from "@/components/useFavorites";

export const FavoritesRow = ({ movies }: { movies: MovieSummary[] }) => {
  const { favorites } = useFavorites();

  if (favorites.length === 0) {
    return null;
  }

  const favoriteMovies = movies.filter((movie) => favorites.includes(movie.id));

  if (favoriteMovies.length === 0) {
    return null;
  }

  return (
    <section className="row" id="favorites">
      <div className="row__header">
        <h2>My List</h2>
        <span className="row__hint">Saved</span>
      </div>
      <div className="row__rail">
        {favoriteMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
};
