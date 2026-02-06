import { backdropDataUri, posterDataUri } from "./posters";

const TMDB_BASE = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

const palettes = [
  { accent: "#e50914", glow: "#6a0d10" },
  { accent: "#f5c542", glow: "#6b4f1d" },
  { accent: "#16b2a5", glow: "#0f2d2b" },
  { accent: "#2b6ed1", glow: "#0c1835" },
  { accent: "#ff6a00", glow: "#4a1d0b" },
  { accent: "#1f7a4f", glow: "#0b2418" },
  { accent: "#5b8def", glow: "#15233d" },
  { accent: "#b86b1b", glow: "#3a1d0a" },
  { accent: "#ff2d8c", glow: "#3a0b23" },
];

const paletteFor = (id: number) => palettes[id % palettes.length];

const requireToken = () => {
  const token = process.env.TMDB_TOKEN;
  if (!token) {
    throw new Error("Missing TMDB_TOKEN. Add it to .env.local.");
  }
  return token;
};

const tmdbFetch = async <T>(path: string, params?: Record<string, string | number>) => {
  const token = requireToken();
  const url = new URL(`${TMDB_BASE}${path}`);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, String(value));
    });
  }

  const res = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json;charset=utf-8",
    },
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`TMDB error ${res.status}: ${res.statusText}`);
  }

  return res.json() as Promise<T>;
};

const buildImageUrl = (
  path: string | null | undefined,
  size: "w500" | "w1280",
  fallback: string
) => {
  if (!path) return fallback;
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
};

export type MovieSummary = {
  id: number;
  title: string;
  overview: string;
  poster: string;
  backdrop: string;
  year: string;
  rating: number;
  match: number;
  maturity: string;
  quality: "HD" | "4K";
};

export type MovieDetails = MovieSummary & {
  runtime: string;
  genres: string[];
  cast: string[];
  trailerId: string | null;
};

type TmdbMovie = {
  id: number;
  title: string;
  overview: string;
  release_date?: string;
  vote_average: number;
  adult: boolean;
  poster_path: string | null;
  backdrop_path: string | null;
};

type TmdbMovieList = {
  results: TmdbMovie[];
};

type TmdbMovieDetail = TmdbMovie & {
  runtime: number | null;
  genres: { id: number; name: string }[];
  videos?: { results: { key: string; site: string; type: string }[] };
  credits?: { cast: { name: string }[] };
};

const formatRuntime = (minutes?: number | null) => {
  if (!minutes || minutes <= 0) return "—";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  return `${h}h ${m}m`;
};

const toSummary = (movie: TmdbMovie): MovieSummary => {
  const palette = paletteFor(movie.id);
  const year = movie.release_date ? movie.release_date.split("-")[0] : "—";
  const rating = Number(movie.vote_average?.toFixed(1)) || 0;
  const match = Math.min(99, Math.max(80, Math.round(rating * 10)));
  const maturity = movie.adult ? "18+" : "13+";
  const quality = rating >= 8.2 ? "4K" : "HD";

  return {
    id: movie.id,
    title: movie.title,
    overview: movie.overview,
    poster: buildImageUrl(
      movie.poster_path,
      "w500",
      posterDataUri(movie.title, palette.accent, palette.glow)
    ),
    backdrop: buildImageUrl(
      movie.backdrop_path,
      "w1280",
      backdropDataUri(movie.title, palette.accent, palette.glow)
    ),
    year,
    rating,
    match,
    maturity,
    quality,
  };
};

const pickTrailer = (results: { key: string; site: string; type: string }[] = []) => {
  const trailers = results.filter((item) => item.site === "YouTube");
  const trailer = trailers.find((item) => item.type === "Trailer") ?? trailers[0];
  return trailer?.key ?? null;
};

export const getHomeSections = async () => {
  const [trending, nowPlaying, topRated, popular] = await Promise.all([
    tmdbFetch<TmdbMovieList>("/trending/movie/week"),
    tmdbFetch<TmdbMovieList>("/movie/now_playing"),
    tmdbFetch<TmdbMovieList>("/movie/top_rated"),
    tmdbFetch<TmdbMovieList>("/movie/popular"),
  ]);

  const hero = trending.results[0] ? toSummary(trending.results[0]) : null;

  const sections = [
    { id: "trending", title: "Trending Now", movies: trending.results.slice(0, 10).map(toSummary) },
    { id: "new", title: "New Releases", movies: nowPlaying.results.slice(0, 10).map(toSummary) },
    { id: "top", title: "Top Rated", movies: topRated.results.slice(0, 10).map(toSummary) },
    { id: "originals", title: "Popular Picks", movies: popular.results.slice(0, 10).map(toSummary) },
  ];

  return { hero, sections };
};

export const searchMovies = async (query: string) => {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const results = await tmdbFetch<TmdbMovieList>("/search/movie", {
    query: trimmed,
    include_adult: "false",
    language: "en-US",
    page: 1,
  });

  return results.results.map(toSummary);
};

export const getMovieById = async (id: string | number): Promise<MovieDetails | null> => {
  const movie = await tmdbFetch<TmdbMovieDetail>(`/movie/${id}`, {
    append_to_response: "videos,credits",
  });

  if (!movie) return null;

  const summary = toSummary(movie);
  const cast = movie.credits?.cast?.slice(0, 6).map((member) => member.name) ?? [];
  const genres = movie.genres?.map((genre) => genre.name) ?? [];

  return {
    ...summary,
    runtime: formatRuntime(movie.runtime),
    genres,
    cast,
    trailerId: pickTrailer(movie.videos?.results),
  };
};
