import Image from "next/image";
import Link from "next/link";
import { getMovieBySlug } from "@/lib/data";
import { notFound } from "next/navigation";

export default function DetailPage({ params }: { params: { slug: string } }) {
  const movie = getMovieBySlug(params.slug);
  if (!movie) return notFound();

  return (
    <div className="grid gap-6 md:grid-cols-[280px,1fr]">
      <div className="card overflow-hidden">
        <div className="relative aspect-[2/3]">
          <Image src={movie.poster} alt={movie.title} fill className="object-cover" />
        </div>
      </div>
      <div className="space-y-3">
        <h1 className="text-2xl font-bold">{movie.title} <span className="text-text-muted font-normal">({movie.year})</span></h1>
        <div className="text-sm text-text-muted">{movie.genres.join(" • ")} • {movie.country.join(", ")}</div>
        {movie.rating && <div className="text-sm">⭐ {movie.rating}/10</div>}
        {movie.description && <p className="mt-2 text-sm leading-6">{movie.description}</p>}

        {movie.episodes && movie.episodes.length > 0 && (
          <div className="mt-4">
            <h3 className="mb-2 font-semibold">Tập / Phần</h3>
            <div className="flex flex-wrap gap-2">
              {movie.episodes.map(ep => (
                <Link key={ep.id} className="rounded-lg bg-card px-3 py-2 text-sm hover:ring-1 hover:ring-primary"
                  href={`/xem/${movie.slug}?ep=${ep.number}`}>
                  Tập {ep.number}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="pt-4">
          <Link href={`/xem/${movie.slug}`} className="inline-flex items-center rounded-xl bg-primary px-4 py-2 font-semibold text-black">
            ▶ Xem ngay
          </Link>
        </div>
      </div>
    </div>
  );
}
