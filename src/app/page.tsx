import { tmdbFetch, tmdbImage } from "@/lib/tmdb";
import Image from "next/image";
import Link from "next/link";

export default async function HomePage() {
  // Trending phim tuần
  const data = await tmdbFetch("/trending/movie/week");
  const items = data?.results?.slice(0, 12) ?? [];

  return (
    <div className="space-y-10">
      <section>
        <h2 className="mb-4 text-xl font-semibold">🔥 Trending</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {items.map((m: any) => (
            <Link key={m.id} href="#" className="group block">
              <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-card">
                <Image src={tmdbImage(m.poster_path) ?? "/fallback.jpg"} alt={m.title || m.name} fill className="object-cover group-hover:scale-105 transition-transform"/>
              </div>
              <div className="mt-2 line-clamp-1 text-sm">{m.title || m.name}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
