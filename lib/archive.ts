import type { ArchiveMovie } from "./types";

const BASE = "https://archive.org/advancedsearch.php";

export async function getPublicDomainMovies(page = 1, rows = 20): Promise<ArchiveMovie[]> {
  const params = new URLSearchParams();
  params.set("q", "mediatype:movies AND collection:(feature_films)");
  params.append("fl[]", "identifier");
  params.append("fl[]", "title");
  params.append("fl[]", "description");
  params.append("fl[]", "year");
  params.append("fl[]", "downloads");
  params.set("sort[]", "downloads desc");
  params.set("rows", String(rows));
  params.set("page", String(page));
  params.set("output", "json");

  const res = await fetch(`${BASE}?${params.toString()}`, { next: { revalidate: 3600 } });
  const data = await res.json();
  return (data.response?.docs || []) as ArchiveMovie[];
}

export function archiveEmbedUrl(identifier: string): string {
  return `https://archive.org/embed/${identifier}`;
}
