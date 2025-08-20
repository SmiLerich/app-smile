'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Film, Search } from "lucide-react";

export function Header() {
  const router = useRouter();
  const [q, setQ] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/tim-kiem?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur">
      <div className="container flex h-14 items-center gap-4">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <Film className="h-5 w-5 text-primary" />
          <span>Smilefiz</span>
        </Link>

        <nav className="hidden md:flex gap-4 text-sm text-text-muted">
          <Link href="/">Trang chủ</Link>
          <Link href="/tim-kiem?q=anime">Anime</Link>
          <Link href="/tim-kiem?q=series">Phim bộ</Link>
          <Link href="/tim-kiem?q=2024">Năm 2024</Link>
        </nav>

        <form onSubmit={onSubmit} className="ml-auto flex items-center gap-2 rounded-2xl bg-card px-3 py-1.5">
          <Search className="h-4 w-4 text-text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Tìm kiếm phim..."
            className="w-48 bg-transparent text-sm outline-none placeholder:text-text-muted md:w-72"
          />
        </form>

        <Link href="#" className="hidden rounded-xl bg-primary px-3 py-1.5 text-sm font-semibold text-black md:block">
          Đăng nhập
        </Link>
      </div>
    </header>
  );
}
