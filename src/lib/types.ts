export type MovieType = 'movie' | 'series' | 'anime';

export interface Subtitle {
  lang: string;       // "vi", "en"
  label: string;      // "Vietsub", "English"
  url: string;        // .vtt
}

export interface ServerSource {
  id: string;
  label: string;      // "CDN 1", "Backup"
  type: 'hls' | 'mp4';
  url: string;        // m3u8/mp4
  subtitles?: Subtitle[];
}

export interface Episode {
  id: string;
  title: string;
  number: number;
  duration?: number;
  serverSources: ServerSource[];
}

export interface Movie {
  id: string;
  slug: string;
  title: string;
  year: number;
  country: string[];
  genres: string[];
  poster: string;
  backdrop?: string;
  rating?: number;
  type: MovieType;
  description?: string;
  episodes?: Episode[]; // series only
}
