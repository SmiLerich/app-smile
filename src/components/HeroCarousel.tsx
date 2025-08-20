'use client';

import Image from "next/image";
import Link from "next/link";
import type { Movie } from "@/lib/types";
import { useRef } from "react";

export function HeroCarousel({ items }: { items: Movie[] }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div className="relative overflow-x-auto">
      <div ref={ref} className="flex snap-x snap-mandatory gap-4">
        {items.map((m) => (
          <Link key={m.id} href={`/phim/${m.slug}`} className="relative h-48 w-[85%] flex-shrink-0 snap-start overflow-hidden rounded-2xl bg-card sm:h-64 sm:w-[65%] md:h-80 md:w-[60%]">
            <Image src={m.backdrop || m.poster} alt={m.title} fill className="object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <h3 className="text-xl font-bold">{m.title}</h3>
              <p className="text-sm text-text-muted">{m.genres.slice(0,3).join(" • ")} • {m.year}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
