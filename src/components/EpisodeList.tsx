import type { Episode } from "@/lib/types";

export function EpisodeList({
  episodes,
  currentNumber,
  onSelect
}: {
  episodes: Episode[];
  currentNumber?: number;
  onSelect?: (num: number) => void;
}) {
  return (
    <div className="card p-3">
      <div className="mb-2 text-sm text-text-muted">Danh sách tập</div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {episodes.map((e) => (
          <button
            key={e.id}
            onClick={() => onSelect?.(e.number)}
            className={`rounded-lg px-3 py-2 text-sm ${e.number === currentNumber ? 'bg-primary text-black' : 'bg-bg hover:ring-1 hover:ring-primary'}`}
          >
            Tập {e.number}
          </button>
        ))}
      </div>
    </div>
  );
}
