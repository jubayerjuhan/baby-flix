import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AuthGate } from "@/components/AuthGate";
import { FavoritesPage } from "@/components/FavoritesPage";
import { getHomeSections } from "@/lib/tmdb";

export const dynamic = "force-dynamic";

export default async function Favorites() {
  const { sections } = await getHomeSections();
  const allMovies = sections.flatMap((section) => section.movies);

  const heroBackdrop = allMovies[0]?.backdrop;

  return (
    <AuthGate>
      <div className="page">
        <Header />
        <main className="favorites">
          <section
            className="favorites-hero"
            style={heroBackdrop ? { backgroundImage: `url(${heroBackdrop})` } : undefined}
          >
            <div className="favorites-hero__overlay" />
            <div className="favorites-hero__content">
              <p className="badge">Your private picks</p>
              <h1>My List</h1>
              <p className="favorites-hero__copy">
                The movies and series you saved for later. Your list stays on this device.
              </p>
              <div className="favorites-hero__chips">
                <span>Personal</span>
                <span>Curated</span>
                <span>Local</span>
              </div>
            </div>
          </section>
          <FavoritesPage movies={allMovies} />
        </main>
        <Footer />
      </div>
    </AuthGate>
  );
}
