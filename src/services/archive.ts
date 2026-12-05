export interface ArchiveFile {
  name: string;
  source: string;
  format: string;
  size?: string;
  length?: string;
  title?: string;
}

export interface ArchiveMetadata {
  identifier: string;
  title: string;
  description?: string;
  files: ArchiveFile[];
}

export interface Episode {
  id: string;
  seriesId: string;
  seriesTitle: string;
  title: string;
  url: string;
  duration?: number;
  size?: number;
}

const IA_BASE = "https://archive.org";
const DOWNLOAD_BASE = `${IA_BASE}/download`;
const METADATA_BASE = `${IA_BASE}/metadata`;

// Cache for metadata responses
const metadataCache = new Map<string, ArchiveMetadata>();
const episodeCache = new Map<string, Episode[]>();

export async function fetchMetadata(seriesId: string): Promise<ArchiveMetadata | null> {
  if (metadataCache.has(seriesId)) {
    return metadataCache.get(seriesId)!;
  }

  try {
    const response = await fetch(`${METADATA_BASE}/${encodeURIComponent(seriesId)}`);
    if (!response.ok) {
      console.warn(`Failed to fetch metadata for ${seriesId}: ${response.status}`);
      return null;
    }
    const data = await response.json();
    metadataCache.set(seriesId, data);
    return data;
  } catch (error) {
    console.error(`Error fetching metadata for ${seriesId}:`, error);
    return null;
  }
}

export async function fetchEpisodes(
  seriesId: string,
  seriesTitle: string
): Promise<Episode[]> {
  const cacheKey = seriesId;
  if (episodeCache.has(cacheKey)) {
    return episodeCache.get(cacheKey)!;
  }

  const metadata = await fetchMetadata(seriesId);
  if (!metadata) return [];

  const episodes: Episode[] = metadata.files
    .filter((file) => {
      const isAudio =
        file.format?.toLowerCase().includes("mp3") ||
        file.name?.toLowerCase().endsWith(".mp3");
      const isOriginal = file.source === "original";
      return isAudio && isOriginal;
    })
    .map((file) => {
      const title =
        file.title ||
        file.name
          ?.replace(/\.[^.]+$/, "")
          .replace(/[_-]/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase()) ||
        "Unknown Episode";

      return {
        id: `${seriesId}/${file.name}`,
        seriesId,
        seriesTitle,
        title,
        url: `${DOWNLOAD_BASE}/${encodeURIComponent(seriesId)}/${encodeURIComponent(file.name)}`,
        duration: file.length ? parseFloat(file.length) : undefined,
        size: file.size ? parseInt(file.size) : undefined,
      };
    });

  episodeCache.set(cacheKey, episodes);
  return episodes;
}

export async function fetchAllEpisodesForGenre(
  seriesList: { id: string; title: string }[],
  onProgress?: (loaded: number, total: number, currentTitle: string) => void
): Promise<Episode[]> {
  const allEpisodes: Episode[] = [];
  const total = seriesList.length;

  // Fetch series one at a time to show progress
  for (let i = 0; i < seriesList.length; i++) {
    const series = seriesList[i];
    if (onProgress) {
      onProgress(i, total, series.title);
    }

    try {
      const episodes = await fetchEpisodes(series.id, series.title);
      if (episodes.length > 0) {
        allEpisodes.push(...episodes);
      }
    } catch (e) {
      console.warn(`Failed to fetch episodes for ${series.title}:`, e);
    }
  }

  if (onProgress) {
    onProgress(total, total, "Done!");
  }

  return allEpisodes;
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
