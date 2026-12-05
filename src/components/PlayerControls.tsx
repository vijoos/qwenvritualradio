import { motion } from "framer-motion";
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from "lucide-react";
import { Genre } from "../data/genres";

interface PlayerControlsProps {
  isPlaying: boolean;
  isLoading: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  genre: Genre | null;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onVolumeChange: (vol: number) => void;
  onSeek: (time: number) => void;
}

function formatTime(seconds: number): string {
  if (!seconds || isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export default function PlayerControls({
  isPlaying,
  isLoading,
  volume,
  currentTime,
  duration,
  genre,
  onTogglePlay,
  onNext,
  onPrev,
  onVolumeChange,
  onSeek,
}: PlayerControlsProps) {
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const accentColor = genre?.color || "#F59E0B";

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      {/* Progress bar */}
      <div className="mb-6">
        <div
          className="relative w-full h-2 bg-white/10 rounded-full overflow-hidden cursor-pointer group"
          onClick={(e) => {
            if (duration > 0) {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - rect.left) / rect.width;
              onSeek(x * duration);
            }
          }}
        >
          <motion.div
            className="absolute left-0 top-0 h-full rounded-full"
            style={{
              width: `${progress}%`,
              background: `linear-gradient(90deg, ${accentColor}, ${accentColor}cc)`,
            }}
            transition={{ duration: 0.1 }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
            style={{
              left: `calc(${progress}% - 8px)`,
              backgroundColor: accentColor,
              boxShadow: `0 0 10px ${accentColor}88`,
            }}
          />
        </div>
        <div className="flex justify-between mt-1.5 text-xs text-gray-500">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6">
        {/* Previous */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onPrev}
          className="p-3 rounded-full text-gray-400 hover:text-white transition-colors"
        >
          <SkipBack size={24} />
        </motion.button>

        {/* Play/Pause */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          onClick={onTogglePlay}
          disabled={isLoading}
          className="relative p-5 rounded-full text-white transition-all"
          style={{
            background: `linear-gradient(135deg, ${accentColor}, ${accentColor}99)`,
            boxShadow: `0 0 30px ${accentColor}44`,
          }}
        >
          {isLoading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="w-7 h-7 border-3 border-white/30 border-t-white rounded-full"
            />
          ) : isPlaying ? (
            <Pause size={28} fill="white" />
          ) : (
            <Play size={28} fill="white" className="ml-0.5" />
          )}
        </motion.button>

        {/* Next */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onNext}
          className="p-3 rounded-full text-gray-400 hover:text-white transition-colors"
        >
          <SkipForward size={24} />
        </motion.button>
      </div>

      {/* Volume */}
      <div className="flex items-center justify-center gap-3 mt-6">
        <button
          onClick={() => onVolumeChange(volume > 0 ? 0 : 0.8)}
          className="text-gray-400 hover:text-white transition-colors"
        >
          {volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
          className="w-24 h-1.5 rounded-full appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, ${accentColor} ${volume * 100}%, rgba(255,255,255,0.1) ${volume * 100}%)`,
          }}
        />
      </div>
    </div>
  );
}
