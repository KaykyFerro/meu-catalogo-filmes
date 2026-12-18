const BASE = "https://www.omdbapi.com/";
const KEY = process.env.OMDB_API_KEY;

export async function getIMDBRating(imdbId: string): Promise<string | null> {
  if (!imdbId || !KEY) return null;
  try {
    const res = await fetch(`${BASE}?i=${imdbId}&apikey=${KEY}`, {
      next: { revalidate: 86400 },
    });
    const data = await res.json();
    return data.imdbRating && data.imdbRating !== "N/A" ? data.imdbRating : null;
  } catch {
    return null;
  }
}
