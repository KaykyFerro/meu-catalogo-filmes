import type { Movie, MovieDetails } from "./types";

const BASE = "https://api.themoviedb.org/3";
const KEY = process.env.TMDB_API_KEY;

async function request<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  const url = new URL(`${BASE}${path}`);
  url.searchParams.set("api_key", KEY || "");
  url.searchParams.set("language", "pt-BR");
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);

  const res = await fetch(url.toString(), { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`TMDB ${res.status}: ${path}`);
  return res.json();
}

export const getPopularMovies = (page = 1) =>
  request<{ results: Movie[] }>("/movie/popular", { page: String(page) });
export const getTopRatedMovies = (page = 1) =>
  request<{ results: Movie[] }>("/movie/top_rated", { page: String(page) });
export const getNowPlayingMovies = (page = 1) =>
  request<{ results: Movie[] }>("/movie/now_playing", { page: String(page) });
export const getUpcomingMovies = (page = 1) =>
  request<{ results: Movie[] }>("/movie/upcoming", { page: String(page) });
export const searchMovies = (query: string, page = 1) =>
  request<{ results: Movie[] }>("/search/movie", { query, page: String(page) });

export const getMovieDetails = (id: number) =>
  request<MovieDetails>(`/movie/${id}`, { append_to_response: "videos,credits" });

export function imageUrl(path: string | null, size = "w500"): string {
  if (!path) return "https://via.placeholder.com/500x750/1a1a1a/666?text=Sem+Imagem";
  return `https://image.tmdb.org/t/p/${size}${path}`;
}
