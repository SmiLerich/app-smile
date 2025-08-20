'use client';

import { useEffect, useRef } from "react";
import Hls from "hls.js";
import type { Subtitle } from "@/lib/types";

export function Player({ src, subtitles = [] as Subtitle[] }: { src: string, subtitles?: Subtitle[] }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current!;
    let hls: Hls | null = null;

    if (!video) return;

    // clean tracks
    while (video.firstChild) video.removeChild(video.firstChild);

    // Add subtitle tracks
    subtitles.forEach((s, idx) => {
      const track = document.createElement('track');
      track.kind = 'subtitles';
      track.label = s.label;
      track.srclang = s.lang;
      track.src = s.url;
      if (idx === 0) track.default = true;
      video.appendChild(track);
    });

    if (src.endsWith(".m3u8") && Hls.isSupported()) {
      hls = new Hls({ maxBufferLength: 30 });
      hls.loadSource(src);
      hls.attachMedia(video);
    } else {
      // Native HLS (Safari) hoặc MP4
      video.src = src;
    }

    // basic keyboard shortcuts
    const onKey = (e: KeyboardEvent) => {
      if (!video) return;
      switch (e.key.toLowerCase()) {
        case ' ':
          e.preventDefault();
          if (video.paused) video.play(); else video.pause();
          break;
        case 'arrowleft':
          video.currentTime = Math.max(0, video.currentTime - 10);
          break;
        case 'arrowright':
          video.currentTime = video.currentTime + 10;
          break;
        case 'f':
          if (document.fullscreenElement) document.exitFullscreen();
          else video.requestFullscreen().catch(() => {});
          break;
        case 'm':
          video.muted = !video.muted;
          break;
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      if (hls) hls.destroy();
    };
  }, [src, subtitles]);

  return (
    <div className="card overflow-hidden">
      <video ref={videoRef} className="w-full" controls playsInline />
    </div>
  );
}
