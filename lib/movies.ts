import { backdropDataUri, posterDataUri } from "./posters";

export type Movie = {
  id: string;
  title: string;
  year: number;
  maturity: string;
  duration: string;
  rating: number;
  match: number;
  quality: "HD" | "4K";
  genres: string[];
  synopsis: string;
  cast: string[];
  trailerId: string;
  accent: string;
  glow: string;
  poster: string;
  backdrop: string;
};

const buildMovie = (movie: Omit<Movie, "poster" | "backdrop">): Movie => ({
  ...movie,
  poster: posterDataUri(movie.title, movie.accent, movie.glow),
  backdrop: backdropDataUri(movie.title, movie.accent, movie.glow),
});

export const movies: Movie[] = [
  buildMovie({
    id: "silent-frontier",
    title: "Silent Frontier",
    year: 2025,
    maturity: "16+",
    duration: "2h 11m",
    rating: 8.7,
    match: 98,
    quality: "4K",
    genres: ["Sci-Fi", "Thriller", "Adventure"],
    synopsis:
      "When a lunar mining colony goes dark, a veteran pilot leads a rescue mission into a region of space no one maps. What they find is a signal that should not exist.",
    cast: ["Aya Monroe", "Rafe Dune", "Kira Holt", "Miguel Aris"],
    trailerId: "dQw4w9WgXcQ",
    accent: "#e50914",
    glow: "#6a0d10",
  }),
  buildMovie({
    id: "red-harbor",
    title: "Red Harbor",
    year: 2024,
    maturity: "13+",
    duration: "1h 54m",
    rating: 8.1,
    match: 96,
    quality: "HD",
    genres: ["Crime", "Drama"],
    synopsis:
      "A dockside detective uncovers a shipping cartel using a small coastal town as a gateway. The deeper he digs, the more he risks losing his family.",
    cast: ["Hannah Vale", "Jonas Redd", "Priya Shah"],
    trailerId: "9bZkp7q19f0",
    accent: "#b81d24",
    glow: "#36110f",
  }),
  buildMovie({
    id: "glass-empire",
    title: "Glass Empire",
    year: 2023,
    maturity: "18+",
    duration: "2h 32m",
    rating: 8.4,
    match: 97,
    quality: "4K",
    genres: ["Drama", "Political"],
    synopsis:
      "An ambitious minister rises through a futuristic capital where every move is watched. To save her city, she must betray the very system she created.",
    cast: ["Lia Chen", "Marcus Flint", "Sana Idris"],
    trailerId: "3JZ_D3ELwOQ",
    accent: "#f5c542",
    glow: "#6b4f1d",
  }),
  buildMovie({
    id: "emberline",
    title: "Emberline",
    year: 2025,
    maturity: "16+",
    duration: "2h 05m",
    rating: 8.2,
    match: 95,
    quality: "HD",
    genres: ["Action", "Mystery"],
    synopsis:
      "A wildfire smokejumper uncovers a conspiracy when a blaze spreads in impossible patterns. The only clue is a radio call that keeps repeating.",
    cast: ["Noah Reyes", "Talia North", "Soren Pike"],
    trailerId: "tVj0ZTS4WF4",
    accent: "#ff6a00",
    glow: "#4a1d0b",
  }),
  buildMovie({
    id: "veil-of-cobalt",
    title: "Veil of Cobalt",
    year: 2022,
    maturity: "13+",
    duration: "1h 48m",
    rating: 7.9,
    match: 92,
    quality: "HD",
    genres: ["Fantasy", "Romance"],
    synopsis:
      "In a city that never sees the sun, a courier with a secret past finds a love letter that could reignite the sky.",
    cast: ["Leena Frost", "Caleb Rowe", "Mina Ou"],
    trailerId: "fJ9rUzIMcZQ",
    accent: "#2b6ed1",
    glow: "#0c1835",
  }),
  buildMovie({
    id: "zero-hour",
    title: "Zero Hour",
    year: 2024,
    maturity: "16+",
    duration: "2h 18m",
    rating: 8.3,
    match: 94,
    quality: "4K",
    genres: ["Action", "Espionage"],
    synopsis:
      "A rogue analyst races across three continents to stop a cyber strike that will erase global identities. Every ally might be compromised.",
    cast: ["Imani Brooks", "Viktor Hale", "Samir Qazi"],
    trailerId: "CevxZvSJLk8",
    accent: "#16b2a5",
    glow: "#0f2d2b",
  }),
  buildMovie({
    id: "orbit-9",
    title: "Orbit 9",
    year: 2021,
    maturity: "10+",
    duration: "1h 42m",
    rating: 7.6,
    match: 89,
    quality: "HD",
    genres: ["Adventure", "Family"],
    synopsis:
      "A teenage mechanic and her robot companion find a stranded station that holds the last map to Earth.",
    cast: ["Eli Park", "Ruth Sagan"],
    trailerId: "OPf0YbXqDm0",
    accent: "#4cc3ff",
    glow: "#10263f",
  }),
  buildMovie({
    id: "nocturne-avenue",
    title: "Nocturne Avenue",
    year: 2023,
    maturity: "18+",
    duration: "2h 09m",
    rating: 8.0,
    match: 93,
    quality: "4K",
    genres: ["Neo-Noir", "Thriller"],
    synopsis:
      "A jazz pianist witnesses a crime in an underground club. To survive, she must play both sides of the city.",
    cast: ["Selene Brooks", "Rico Vale", "Andre Knox"],
    trailerId: "hY7m5jjJ9mM",
    accent: "#6d0c1f",
    glow: "#1a080c",
  }),
  buildMovie({
    id: "atlas-rising",
    title: "Atlas Rising",
    year: 2025,
    maturity: "13+",
    duration: "2h 14m",
    rating: 8.5,
    match: 97,
    quality: "4K",
    genres: ["Adventure", "Drama"],
    synopsis:
      "A cartographer with a failing memory charts a dangerous mountain pass to save her isolated city from collapse.",
    cast: ["Juno Hale", "Arlen Cruz", "Bea Milan"],
    trailerId: "kJQP7kiw5Fk",
    accent: "#1f7a4f",
    glow: "#0b2418",
  }),
  buildMovie({
    id: "stone-and-ember",
    title: "Stone & Ember",
    year: 2022,
    maturity: "16+",
    duration: "1h 57m",
    rating: 7.8,
    match: 90,
    quality: "HD",
    genres: ["Historical", "Action"],
    synopsis:
      "Two rival architects in a desert kingdom race to build the fortress that will decide the fate of their dynasty.",
    cast: ["Ari Khan", "Nadia Sol", "Gareth Rune"],
    trailerId: "2Vv-BfVoq4g",
    accent: "#b86b1b",
    glow: "#3a1d0a",
  }),
  buildMovie({
    id: "halo-drift",
    title: "Halo Drift",
    year: 2024,
    maturity: "13+",
    duration: "2h 01m",
    rating: 8.1,
    match: 91,
    quality: "4K",
    genres: ["Sci-Fi", "Drama"],
    synopsis:
      "A spaceship crew trapped between dimensions discovers a transmission from a version of themselves that already failed.",
    cast: ["Mara Quinn", "Devon Rios", "Sage Holt"],
    trailerId: "e-ORhEE9VVg",
    accent: "#5b8def",
    glow: "#15233d",
  }),
  buildMovie({
    id: "neon-tide",
    title: "Neon Tide",
    year: 2023,
    maturity: "16+",
    duration: "1h 49m",
    rating: 7.7,
    match: 88,
    quality: "HD",
    genres: ["Action", "Drama"],
    synopsis:
      "A street racer in a flooded megacity must win a high-stakes tournament to buy her brother's freedom.",
    cast: ["Zara Cole", "Jett Mora", "Kei Ishida"],
    trailerId: "RgKAFK5djSk",
    accent: "#ff2d8c",
    glow: "#3a0b23",
  }),
];

export const featuredMovie = movies[0];
