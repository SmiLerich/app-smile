import { getSections } from "@/lib/data";
import { MovieGrid } from "@/components/MovieGrid";
import { HeroCarousel } from "@/components/HeroCarousel";

export default function HomePage() {
  const { trending, newAnime, picked, topSeries } = getSections();
  return (
    <div className="space-y-10">
      <HeroCarousel items={trending.slice(0, 5)} />
      <section>
        <h2 className="mb-4 text-xl font-semibold">🎬 Phim đang hot</h2>
        <MovieGrid movies={trending} />
      </section>
      <section>
        <h2 className="mb-4 text-xl font-semibold">🐉 Hoạt hình/Anime mới</h2>
        <MovieGrid movies={newAnime} />
      </section>
      <section>
        <h2 className="mb-4 text-xl font-semibold">⭐ Tuyển chọn</h2>
        <MovieGrid movies={picked} />
      </section>
      <section>
        <h2 className="mb-4 text-xl font-semibold">🏆 Top 10 phim bộ hôm nay</h2>
        <MovieGrid movies={topSeries} />
      </section>
    </div>
  );
}
