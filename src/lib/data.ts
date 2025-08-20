import type { Movie } from "./types";
import moviesJson from "../data/movies.json";

export function getAllMovies(): Movie[] {
  return moviesJson as unknown as Movie[];
}

export function getMovieBySlug(slug: string): Movie | undefined {
  const all = getAllMovies();
  return all.find(m => m.slug === slug);
}

export function searchMovies(q: string): Movie[] {
  const all = getAllMovies();
  const k = q.toLowerCase().trim();
  if (!k) return [];
  return all.filter(m =>
    m.title.toLowerCase().includes(k) ||
    m.genres.join(" ").toLowerCase().includes(k) ||
    m.country.join(" ").toLowerCase().includes(k) ||
    m.year.toString().includes(k)
  );
}

export function getSections() {
  const all = getAllMovies();
  return {
    trending: all.slice(0, 8),
    newAnime: all.filter(m => m.type === "anime").slice(0, 8),
    picked: all.slice(2, 10),
    topSeries: all.filter(m => m.type === "series").slice(0, 10),
  };
}
