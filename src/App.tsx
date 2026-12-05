import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GENRES, Genre } from "./data/genres";
import { usePlayer } from "./hooks/usePlayer";
import StationSelector from "./components/StationSelector";
import NowPlaying from "./components/NowPlaying";
import PlayerControls from "./components/PlayerControls";
import UpNext from "./components/UpNext";
import History from "./components/History";
import SleepTimer from "./components/SleepTimer";

export default function App() {
  const player = usePlayer();
  const [showInfo, setShowInfo] = useState(false);

  const handleSelectGenre = useCallback(
    (genre: Genre) => {
      if (genre.id !== player.currentGenre?.id) {
        player.loadGenre(genre);
      }
    },
    [player]
  );

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-hidden relative">
      {/* Ambient background glow */}
      <div
        className="fixed inset-0 pointer-events-none transition-all duration-1000"
        style={{
          background: player.currentGenre
            ? `radial-gradient(ellipse at 50% 0%, ${player.currentGenre.glowColor} 0%, transparent 60%)`
            : "radial-gradient(ellipse at 50% 0%, rgba(245, 158, 11, 0.08) 0%, transparent 60%)",
        }}
      />

      {/* Subtle grid pattern */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center min-h-screen px-4 py-6 sm:py-10">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">
              OTRR
            </span>
            <span className="text-white/80 ml-2 text-2xl sm:text-3xl font-light">
              Radio
            </span>
          </h1>
          <p className="text-gray-500 text-sm mt-1 tracking-wide">
            Old Time Radio • 7 Stations • Endless Entertainment
          </p>
        </motion.header>

        {/* Station Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-4 w-full"
        >
          <StationSelector
            genres={GENRES}
            activeGenre={player.currentGenre}
            onSelect={handleSelectGenre}
            isLoading={player.isLoading}
          />
        </motion.div>

        {/* Surprise Me button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <button
            onClick={() => {
              const randomGenre = GENRES[Math.floor(Math.random() * GENRES.length)];
              // Always reload to get a fresh shuffle
              player.loadGenre(randomGenre);
            }}
            className="px-5 py-2 rounded-full text-sm font-medium bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
          >
            🎲 Surprise Me
          </button>
        </motion.div>

        {/* Genre description */}
        <AnimatePresence mode="wait">
          {player.currentGenre && (
            <motion.p
              key={player.currentGenre.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-gray-500 text-sm mb-6 italic"
            >
              {player.currentGenre.description}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Now Playing */}
        <div className="flex-1 flex flex-col items-center justify-center w-full max-w-2xl">
          <NowPlaying
            episode={player.currentEpisode}
            genre={player.currentGenre}
            isPlaying={player.isPlaying}
            isLoading={player.isLoading}
            error={player.error}
            episodeCount={player.episodeCount}
            loadingProgress={player.loadingProgress}
            loadingTotal={player.loadingTotal}
            loadingCurrent={player.loadingCurrent}
          />

          {/* Player Controls */}
          <div className="mt-6 w-full">
            <PlayerControls
              isPlaying={player.isPlaying}
              isLoading={player.isLoading}
              volume={player.volume}
              currentTime={player.currentTime}
              duration={player.duration}
              genre={player.currentGenre}
              onTogglePlay={player.togglePlay}
              onNext={player.playNext}
              onPrev={player.playPrev}
              onVolumeChange={player.setVolume}
              onSeek={player.seek}
            />
            {/* Sleep Timer */}
            <div className="flex justify-center mt-4">
              <SleepTimer onStop={() => player.togglePlay()} />
            </div>
          </div>

          {/* Up Next Queue */}
          {player.queue.length > 0 && player.currentGenre && (
            <UpNext
              queue={player.queue}
              currentIndex={player.queueIndex}
              genre={player.currentGenre}
            />
          )}

          {/* Recently Played History */}
          {player.history.length > 0 && (
            <History
              history={player.history}
              genre={player.currentGenre}
              onClear={player.clearHistory}
            />
          )}
        </div>

        {/* Footer */}
        <footer className="mt-auto pt-8 text-center">
          {/* Keyboard shortcuts hint */}
          <div className="hidden sm:flex items-center justify-center gap-4 mb-4 text-gray-600 text-xs">
            <span><kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-gray-500">Space</kbd> Play/Pause</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-gray-500">←→</kbd> Seek</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-gray-500">Shift+←→</kbd> Skip</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-gray-500">↑↓</kbd> Volume</span>
          </div>

          <button
            onClick={() => setShowInfo(!showInfo)}
            className="text-gray-600 hover:text-gray-400 text-xs transition-colors"
          >
            {showInfo ? "Hide info" : "About this app"}
          </button>

          <AnimatePresence>
            {showInfo && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 text-gray-500 text-xs max-w-md mx-auto leading-relaxed"
              >
                <p>
                  Streaming from the{" "}
                  <a
                    href="https://archive.org/details/oldtimeradio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-500 hover:text-amber-400 underline"
                  >
                    Internet Archive's Old Time Radio collection
                  </a>
                  . Curated by the Old Time Radio Researchers Group (OTRR).
                  Over 80,000 episodes from nearly 2,000 series.
                </p>
                <p className="mt-2">
                  All content is freely available. Episodes are shuffled randomly
                  and streamed directly — nothing is downloaded or stored.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </footer>
      </div>
    </div>
  );
}
