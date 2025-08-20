import Image from "next/image";
import Link from "next/link";
import type { Movie } from "@/lib/types";

export function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link href={`/phim/${movie.slug}`} className="group block">
      <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-card">
        <Image src={movie.poster} alt={movie.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />
        <div className="absolute left-2 top-2 rounded bg-black/70 px-2 py-1 text-xs">{movie.year}</div>
        {movie.rating && (
          <div className="absolute right-2 top-2 rounded bg-black/70 px-2 py-1 text-xs">⭐ {movie.rating}</div>
        )}
      </div>
      <div className="mt-2 line-clamp-1 text-sm">{movie.title}</div>
      <div className="text-xs text-text-muted line-clamp-1">{movie.genres.slice(0,3).join(" • ")}</div>
    </Link>
  );
}
