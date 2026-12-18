"use client";
import { useState } from "react";

export default function TrailerModal({ videoKey, title }: { videoKey: string; title: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="bg-white text-black px-6 py-3 rounded font-bold hover:bg-gray-200 transition"
      >
        ▶ Assistir Trailer
      </button>
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube.com/embed/${videoKey}?autoplay=1`}
              title={`Trailer de ${title}`}
              className="w-full h-full rounded"
              allow="autoplay; encrypted-media; fullscreen"
              allowFullScreen
            />
            <button
              onClick={() => setOpen(false)}
              aria-label="Fechar"
              className="absolute -top-10 right-0 text-3xl text-white"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}
