import Link from "next/link";
import { MovieSummary } from "@/lib/tmdb";

export const Hero = ({ movie }: { movie: MovieSummary }) => {
  return (
    <section className="hero" style={{ backgroundImage: `url(${movie.backdrop})` }}>
      <div className="hero__overlay" />
      <div className="hero__content">
        <p className="badge">BabyFlix Original</p>
        <h1>{movie.title}</h1>
        <p className="hero__meta">
          <span className="match">{movie.match}% Match</span>
          <span>{movie.year}</span>
          <span className="maturity">{movie.maturity}</span>
          <span className="quality">{movie.quality}</span>
          <span className="rating">★ {movie.rating.toFixed(1)}</span>
        </p>
        <p className="hero__synopsis">{movie.overview}</p>
        <div className="hero__actions">
          <Link href={`/movies/${movie.id}`} className="btn btn--primary">
            Play Trailer
          </Link>
          <button className="btn btn--ghost">More Info</button>
        </div>
      </div>
    </section>
  );
};
