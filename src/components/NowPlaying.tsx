import { motion, AnimatePresence } from "framer-motion";
import { Episode } from "../services/archive";
import { Genre } from "../data/genres";

interface NowPlayingProps {
  episode: Episode | null;
  genre: Genre | null;
  isPlaying: boolean;
  isLoading: boolean;
  error: string | null;
  episodeCount: number;
  loadingProgress?: number;
  loadingTotal?: number;
  loadingCurrent?: string;
}

export default function NowPlaying({
  episode,
  genre,
  isPlaying,
  isLoading,
  error,
  episodeCount,
  loadingProgress = 0,
  loadingTotal = 0,
  loadingCurrent = "",
}: NowPlayingProps) {
  if (!episode && !isLoading) {
    return (
      <div className="text-center py-12">
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-6xl mb-4"
        >
          📻
        </motion.div>
        <p className="text-gray-400 text-lg">Select a station to start listening</p>
        <p className="text-gray-500 text-sm mt-2">
          7 genre stations • 80,000+ episodes • Endless entertainment
        </p>
      </div>
    );
  }

  if (isLoading && !episode) {
    const progressPercent = loadingTotal > 0 ? (loadingProgress / loadingTotal) * 100 : 0;
    return (
      <div className="text-center py-12">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="text-6xl mb-4 inline-block"
        >
          📡
        </motion.div>
        <p className="text-gray-300 text-lg">Tuning in to {genre?.name} Radio...</p>
        
        {/* Progress bar */}
        {loadingTotal > 0 && (
          <div className="mt-4 max-w-xs mx-auto">
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  width: `${progressPercent}%`,
                  backgroundColor: genre?.color || "#F59E0B",
                }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <p className="text-gray-500 text-xs mt-2">
              Loading {loadingProgress} of {loadingTotal} series...
            </p>
            {loadingCurrent && loadingCurrent !== "Done!" && (
              <p className="text-gray-600 text-xs mt-1 truncate">
                📂 {loadingCurrent}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="text-center py-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={episode?.id || "empty"}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {/* Station badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-sm font-medium"
            style={{
              background: `${genre?.color}22`,
              color: genre?.color,
              border: `1px solid ${genre?.color}44`,
            }}
          >
            <span>{genre?.icon}</span>
            <span>{genre?.name} Radio</span>
          </div>

          {/* Show title */}
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 px-4">
            {episode?.seriesTitle || "Loading..."}
          </h2>

          {/* Episode title */}
          <p className="text-gray-400 text-lg px-4 max-w-lg mx-auto">
            &ldquo;{episode?.title || "..."}&rdquo;
          </p>

          {/* Episode counter */}
          <p className="text-gray-600 text-xs mt-3">
            {episodeCount > 0
              ? `${episodeCount.toLocaleString()} episodes in rotation`
              : ""}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="mt-4 px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm"
          >
            ⚠️ {error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Playing indicator */}
      {isPlaying && (
        <div className="flex items-center justify-center gap-1 mt-4">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                height: [4, 16 + Math.random() * 12, 4],
              }}
              transition={{
                repeat: Infinity,
                duration: 0.8 + Math.random() * 0.4,
                delay: i * 0.1,
              }}
              className="w-1 rounded-full"
              style={{ backgroundColor: genre?.color || "#fff" }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
