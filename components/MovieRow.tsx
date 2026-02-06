import { MovieSummary } from "@/lib/tmdb";
import { MovieCard } from "./MovieCard";

export const MovieRow = ({
  title,
  movies,
  id,
}: {
  title: string;
  movies: MovieSummary[];
  id: string;
}) => {
  return (
    <section className="row" id={id}>
      <div className="row__header">
        <h2>{title}</h2>
        <span className="row__hint">Explore All</span>
      </div>
      <div className="row__rail">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
};
