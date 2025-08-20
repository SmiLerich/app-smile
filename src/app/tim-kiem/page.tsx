'use client';

import { useSearchParams } from "next/navigation";
import { searchMovies } from "@/lib/data";
import { useMemo } from "react";
import { MovieGrid } from "@/components/MovieGrid";

export default function SearchPage() {
  const sp = useSearchParams();
  const q = sp.get('q') ?? '';
  const results = useMemo(() => searchMovies(q), [q]);

  return (
    <div>
      <h1 className="mb-4 text-xl font-semibold">Kết quả cho: <span className="text-primary">{q}</span></h1>
      {results.length === 0 ? (
        <div className="text-text-muted">Không tìm thấy. Thử từ khoá khác: "anime", "2024", "China"…</div>
      ) : (
        <MovieGrid movies={results} />
      )}
    </div>
  );
}
