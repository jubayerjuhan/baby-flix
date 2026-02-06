import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MovieRow } from "@/components/MovieRow";
import { Footer } from "@/components/Footer";
import { getHomeSections } from "@/lib/tmdb";
import { AuthGate } from "@/components/AuthGate";
import { FavoritesRow } from "@/components/FavoritesRow";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { hero, sections } = await getHomeSections();
  const allMovies = sections.flatMap((section) => section.movies);

  return (
    <AuthGate>
      <div className="page">
        <Header />
        <main>
          {hero ? <Hero movie={hero} /> : null}
          <div className="rows">
            <FavoritesRow movies={allMovies} />
            {sections.map((section) => (
              <MovieRow
                key={section.id}
                title={section.title}
                movies={section.movies}
                id={section.id}
              />
            ))}
          </div>
        </main>
        <Footer />
      </div>
    </AuthGate>
  );
}
