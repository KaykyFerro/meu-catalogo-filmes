"use client";
import { useRef } from "react";
import type { Movie } from "@/lib/types";
import MovieCard from "./MovieCard";

export default function MovieRow({ title, movies }: { title: string; movies: Movie[] }) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!ref.current) return;
    const amount = ref.current.clientWidth * 0.8;
    ref.current.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section className="mb-10">
      <h2 className="text-xl md:text-2xl font-bold px-6 mb-3">{title}</h2>
      <div className="relative group">
        <button
          onClick={() => scroll("left")}
          aria-label="Rolar para esquerda"
          className="absolute left-0 inset-y-0 z-10 w-12 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-3xl"
        >
          ‹
        </button>
        <div
          ref={ref}
          className="flex gap-3 overflow-x-scroll px-6 scrollbar-hide scroll-smooth"
        >
          {movies.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
        <button
          onClick={() => scroll("right")}
          aria-label="Rolar para direita"
          className="absolute right-0 inset-y-0 z-10 w-12 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-3xl"
        >
          ›
        </button>
      </div>
    </section>
  );
}
