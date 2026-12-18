import type { Movie, MovieDetails } from "./types";

const BASE = "https://api.themoviedb.org/3";
const ACCESS_TOKEN = process.env.TMDB_ACCESS_TOKEN?.trim();
const API_KEY = process.env.TMDB_API_KEY?.trim();

async function request<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  if (!ACCESS_TOKEN && !API_KEY) {
    throw new Error(
      "Credenciais do TMDB ausentes. Configure TMDB_ACCESS_TOKEN ou TMDB_API_KEY no ambiente."
    );
  }

  const url = new URL(`${BASE}${path}`);
  url.searchParams.set("language", "pt-BR");

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  const headers: Record<string, string> = { Accept: "application/json" };

  if (ACCESS_TOKEN) {
    headers.Authorization = `Bearer ${ACCESS_TOKEN}`;
  } else if (API_KEY) {
    url.searchParams.set("api_key", API_KEY);
  }

  const res = await fetch(url.toString(), {
    headers,
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    const detail = res.status === 401 || res.status === 403
      ? " Verifique se a credencial TMDB está válida."
      : "";
    throw new Error(`TMDB ${res.status}: ${path}.${detail}`);
  }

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
