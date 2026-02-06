import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AuthGate } from "@/components/AuthGate";
import { MovieCard } from "@/components/MovieCard";
import { searchMovies } from "@/lib/tmdb";

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const query = searchParams.q ?? "";
  const results = query ? await searchMovies(query) : [];

  return (
    <AuthGate>
      <div className="page">
        <Header />
        <main className="search">
          <div className="search__header">
            <p className="badge">Search</p>
            <h1>{query ? `Results for “${query}”` : "Find your next watch"}</h1>
            <p className="search__meta">
              {query
                ? `${results.length} titles found`
                : "Type a movie name in the search box above."}
            </p>
          </div>

          {query && results.length === 0 ? (
            <div className="search-empty">
              <h2>No matches yet</h2>
              <p>Try a different title or check the spelling.</p>
            </div>
          ) : null}

          {results.length > 0 ? (
            <div className="search-grid">
              {results.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : null}
        </main>
        <Footer />
      </div>
    </AuthGate>
  );
}
