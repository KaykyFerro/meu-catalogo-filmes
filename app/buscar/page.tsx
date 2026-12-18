import { searchMovies } from "@/lib/tmdb";
import MovieCard from "@/components/MovieCard";

export default async function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = searchParams.q || "";
  const data = q ? await searchMovies(q) : { results: [] };

  return (
    <div className="pt-24 px-6 md:px-12 pb-16">
      <h1 className="text-2xl font-bold mb-4">
        Resultados para: <span className="text-red-500">{q}</span>
      </h1>
      {data.results.length === 0 ? (
        <p className="text-gray-400">Nenhum filme encontrado.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
          {data.results.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      )}
    </div>
  );
}
