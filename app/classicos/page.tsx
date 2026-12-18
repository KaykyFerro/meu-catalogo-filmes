import Link from "next/link";
import { getPublicDomainMovies } from "@/lib/archive";

export const revalidate = 3600;

export default async function ClassicosPage() {
  const movies = await getPublicDomainMovies();

  return (
    <div className="pt-24 px-6 md:px-12 pb-16">
      <h1 className="text-3xl font-bold mb-2">Domínio Público</h1>
      <p className="text-gray-400 mb-8">
        Filmes clássicos e em domínio público hospedados no Internet Archive.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {movies.map((m) => (
          <Link
            key={m.identifier}
            href={`/classicos/${m.identifier}`}
            className="bg-gray-900 rounded overflow-hidden hover:ring-2 hover:ring-red-600 transition"
          >
            <div className="aspect-video bg-black">
              <img
                src={`https://archive.org/services/img/${m.identifier}`}
                alt={m.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-3">
              <p className="text-sm font-medium line-clamp-2">{m.title}</p>
              {m.year && <p className="text-xs text-gray-400 mt-1">{m.year}</p>}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
