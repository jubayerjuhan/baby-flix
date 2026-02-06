import { notFound } from "next/navigation";
import Link from "next/link";
import { getMovieById, getHomeSections } from "@/lib/tmdb";
import { AuthGate } from "@/components/AuthGate";
import { FavoriteButton } from "@/components/FavoriteButton";

export const dynamic = "force-dynamic";

export default async function MovieDetail({ params }: { params: { id: string } }) {
  const movie = await getMovieById(params.id);

  if (!movie) {
    notFound();
  }

  const { sections } = await getHomeSections();
  const moreLikeThis = sections.flatMap((section) => section.movies).filter((item) => item.id !== movie.id).slice(0, 6);

  return (
    <AuthGate>
      <div className="detail">
        <header className="detail__header">
          <Link href="/" className="back">
            ← Back to Browse
          </Link>
          <span className="badge">{movie.genres.join(" · ") || "Featured"}</span>
        </header>

        <section className="trailer">
          <div className="trailer__frame">
            {movie.trailerId ? (
              <iframe
                src={`https://www.youtube.com/embed/${movie.trailerId}?rel=0&modestbranding=1`}
                title={`${movie.title} trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="trailer__placeholder" style={{ backgroundImage: `url(${movie.backdrop})` }}>
                <span>Trailer unavailable</span>
              </div>
            )}
          </div>
          <div className="trailer__info">
            <h1>{movie.title}</h1>
            <div className="trailer__meta">
              <span className="match">{movie.match}% Match</span>
              <span>{movie.year}</span>
              <span className="maturity">{movie.maturity}</span>
              <span>{movie.runtime}</span>
              <span className="quality">{movie.quality}</span>
              <span className="rating">★ {movie.rating.toFixed(1)}</span>
            </div>
            <p>{movie.overview}</p>
            <div className="trailer__tags">
              <span>
                <strong>Cast:</strong> {movie.cast.join(", ") || "—"}
              </span>
              <span>
                <strong>Genres:</strong> {movie.genres.join(", ") || "—"}
              </span>
            </div>
            <div className="hero__actions">
              <button className="btn btn--primary">Play</button>
              <FavoriteButton id={movie.id} />
            </div>
          </div>
        </section>

        <section className="detail__more">
          <h2>More Like This</h2>
          <div className="row__rail">
            {moreLikeThis.map((item) => (
              <Link key={item.id} href={`/movies/${item.id}`} className="card card--wide">
                <div className="card__image" style={{ backgroundImage: `url(${item.poster})` }} />
                <div className="card__overlay">
                  <span className="card__title">{item.title}</span>
                  <span className="card__meta">
                    {item.year} · {item.maturity}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </AuthGate>
  );
}
