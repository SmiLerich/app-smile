'use client';

import { useSearchParams, useParams, useRouter } from "next/navigation";
import { getMovieBySlug } from "@/lib/data";
import { Player } from "@/components/Player";
import { EpisodeList } from "@/components/EpisodeList";
import { useMemo, useState } from "react";

export default function WatchPage() {
  const params = useParams<{ slug: string }>();
  const sp = useSearchParams();
  const router = useRouter();
  const movie = getMovieBySlug(params.slug);
  const epNumParam = Number(sp.get('ep') || 1);
  const activeEpisode = useMemo(() => movie?.episodes?.find(e => e.number === epNumParam) ?? movie?.episodes?.[0], [movie, epNumParam]);
  const [serverIndex, setServerIndex] = useState(0);

  if (!movie || !activeEpisode) return <div>Không tìm thấy phim hoặc tập.</div>;
  const sources = activeEpisode.serverSources || [];
  const src = sources[serverIndex]?.url ?? "";

  return (
    <div className="grid gap-6 md:grid-cols-[1fr,320px]">
      <div className="space-y-4">
        <Player src={src} subtitles={sources[serverIndex]?.subtitles} />
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-text-muted">Server:</span>
          {sources.map((s, idx) => (
            <button key={s.id} onClick={() => setServerIndex(idx)}
              className={`rounded-lg px-3 py-1 ${idx === serverIndex ? 'bg-primary text-black' : 'bg-card hover:ring-1 hover:ring-primary'}`}>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <aside className="space-y-3">
        <h2 className="text-lg font-semibold">{movie.title}</h2>
        <EpisodeList
          episodes={movie.episodes || []}
          currentNumber={activeEpisode.number}
          onSelect={(n) => router.push(`/xem/${movie.slug}?ep=${n}`)}
        />
      </aside>
    </div>
  );
}
