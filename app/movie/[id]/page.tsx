import Image from "next/image";
import { getMovieDetails, imageUrl } from "@/lib/tmdb";
import { getIMDBRating } from "@/lib/omdb";
import TrailerModal from "@/components/TrailerModal";

export const revalidate = 3600;

export default async function MoviePage({ params }: { params: { id: string } }) {
  const movie = await getMovieDetails(Number(params.id));
  const imdb = movie.imdb_id ? await getIMDBRating(movie.imdb_id) : null;
  const trailer = movie.videos?.results.find(
    (v) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser")
  );

  return (
    <div className="pb-16">
      <div className="relative h-[60vh] min-h-[400px]">
        <Image
          src={imageUrl(movie.backdrop_path, "original")}
          alt={movie.title}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/60 to-transparent" />
      </div>

      <div className="px-6 md:px-12 -mt-32 relative z-10 max-w-6xl">
        <h1 className="text-4xl md:text-5xl font-bold">{movie.title}</h1>

        <div className="flex flex-wrap items-center gap-3 mt-4 text-sm">
          {imdb && (
            <span className="bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded font-semibold">
              IMDb {imdb}
            </span>
          )}
          <span className="bg-gray-700 px-2 py-1 rounded">
            TMDB {movie.vote_average.toFixed(1)}
          </span>
          {movie.release_date && (
            <span className="text-gray-400">{movie.release_date.slice(0, 4)}</span>
          )}
          {movie.runtime > 0 && (
            <span className="text-gray-400">{movie.runtime} min</span>
          )}
        </div>

        {movie.tagline && (
          <p className="italic text-gray-400 mt-3">{movie.tagline}</p>
        )}

        <p className="mt-4 text-gray-200 leading-relaxed max-w-3xl">
          {movie.overview || "Sem sinopse disponível."}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {movie.genres.map((g) => (
            <span key={g.id} className="text-xs bg-gray-700 px-2 py-1 rounded-full">
              {g.name}
            </span>
          ))}
        </div>

        {trailer && (
          <div className="mt-6">
            <TrailerModal videoKey={trailer.key} title={movie.title} />
          </div>
        )}

        {movie.credits?.cast && movie.credits.cast.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-bold mb-3">Elenco</h2>
            <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
              {movie.credits.cast.slice(0, 12).map((c) => (
                <div key={c.id} className="flex-shrink-0 w-28 text-center">
                  {c.profile_path ? (
                    <Image
                      src={imageUrl(c.profile_path, "w185")}
                      alt={c.name}
                      width={112}
                      height={168}
                      className="rounded object-cover w-28 h-40"
                    />
                  ) : (
                    <div className="w-28 h-40 bg-gray-800 rounded" />
                  )}
                  <p className="text-xs mt-1 line-clamp-2">{c.name}</p>
                  <p className="text-xs text-gray-500 line-clamp-1">{c.character}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
