export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date: string;
}

export interface Video {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
}

export interface Cast {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface MovieDetails extends Movie {
  imdb_id?: string;
  runtime: number;
  tagline?: string;
  genres: { id: number; name: string }[];
  videos?: { results: Video[] };
  credits?: { cast: Cast[] };
}

export interface ArchiveMovie {
  identifier: string;
  title: string;
  description?: string;
  year?: string;
  downloads?: number;
}
