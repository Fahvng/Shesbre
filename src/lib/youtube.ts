// Pulls the newest uploads from YouTube's public RSS feed at build time.
// The site rebuilds daily (see .github/workflows/refresh.yml), so new uploads
// appear without anyone touching the site. If YouTube can't be reached during
// a build, we fall back to the last known list so the build never breaks.
import site from '../data/site.json';
import fallback from '../data/videos-fallback.json';

export type Video = {
  id: string;
  title: string;
  published: string;
  views: number;
  short: boolean;
  description: string;
};

const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

// "WAS IT MORGAN💔 Part 5 #youtubeshorts #awareness" -> "WAS IT MORGAN💔 Part 5"
export const cleanTitle = (t: string) => t.replace(/\s*#[\p{L}\p{N}_]+/gu, '').replace(/\s+/g, ' ').trim();

let cache: Video[] | null = null;

export async function getVideos(): Promise<Video[]> {
  if (cache) return cache;
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${site.youtubeChannelId}`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(String(res.status));
    const xml = await res.text();
    const entries = xml.split('<entry>').slice(1);
    const list = entries.map((e) => {
      const pick = (re: RegExp) => decode(e.match(re)?.[1] ?? '');
      return {
        id: pick(/<yt:videoId>([^<]+)/),
        title: cleanTitle(pick(/<title>([^<]+)/)),
        published: pick(/<published>([^<]+)/),
        views: Number(pick(/views="(\d+)"/) || 0),
        short: /\/shorts\//.test(e),
        description: pick(/<media:description>([\s\S]*?)<\/media:description>/).split('\n')[0],
      };
    });
    if (!list.length) throw new Error('empty feed');
    cache = list;
  } catch (err) {
    console.warn('[youtube] using fallback list:', (err as Error).message);
    cache = (fallback as Video[]).map((v) => ({ ...v, title: cleanTitle(v.title) }));
  }
  return cache;
}

export const thumb = (id: string, size: 'hq' | 'maxres' = 'hq') =>
  `https://i.ytimg.com/vi/${id}/${size === 'hq' ? 'hqdefault' : 'maxresdefault'}.jpg`;
