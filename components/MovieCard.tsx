"use client";
import Link from "next/link";
import Image from "next/image";
import type { Movie } from "@/lib/types";
import { imageUrl } from "@/lib/tmdb";

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link href={`/movie/${movie.id}`} className="group flex-shrink-0 w-40 md:w-48">
      <div className="relative aspect-[2/3] rounded overflow-hidden bg-gray-800 transition-transform duration-200 group-hover:scale-105 group-hover:z-10">
        <Image
          src={imageUrl(movie.poster_path, "w342")}
          alt={movie.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 160px, 192px"
        />
        <div className="absolute top-2 right-2 bg-black/80 rounded px-1.5 py-0.5 text-xs font-bold text-yellow-400">
          {movie.vote_average.toFixed(1)}
        </div>
      </div>
      <p className="mt-2 text-sm text-gray-200 line-clamp-2">{movie.title}</p>
    </Link>
  );
}
