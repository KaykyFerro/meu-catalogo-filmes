"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) router.push(`/buscar?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-colors ${
        scrolled
          ? "bg-[#141414] shadow-lg"
          : "bg-gradient-to-b from-black/90 to-transparent"
      }`}
    >
      <div className="flex items-center gap-6 px-6 py-4">
        <Link href="/" className="text-red-600 font-black text-2xl tracking-tight">
          CINEFLIX
        </Link>
        <Link href="/" className="text-sm hover:text-gray-300">
          Início
        </Link>
        <Link href="/classicos" className="text-sm hover:text-gray-300">
          Domínio Público
        </Link>
        <form onSubmit={submit} className="ml-auto">
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar filmes..."
            className="bg-black/70 border border-gray-600 px-4 py-1.5 rounded text-sm w-56 md:w-64 focus:outline-none focus:border-white"
          />
        </form>
      </div>
    </nav>
  );
}
