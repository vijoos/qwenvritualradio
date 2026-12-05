import { motion } from "framer-motion";
import { Genre } from "../data/genres";

interface StationSelectorProps {
  genres: Genre[];
  activeGenre: Genre | null;
  onSelect: (genre: Genre) => void;
  isLoading: boolean;
}

export default function StationSelector({
  genres,
  activeGenre,
  onSelect,
  isLoading,
}: StationSelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3 w-full max-w-5xl mx-auto">
      {genres.map((genre) => {
        const isActive = activeGenre?.id === genre.id;
        return (
          <motion.button
            key={genre.id}
            onClick={() => onSelect(genre)}
            disabled={isLoading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-300 ${
              isActive
                ? "border-white/40 shadow-lg"
                : "border-white/10 hover:border-white/20"
            } ${isLoading && !isActive ? "opacity-40" : ""}`}
            style={{
              background: isActive
                ? `linear-gradient(135deg, ${genre.color}33, ${genre.color}11)`
                : "rgba(255,255,255,0.03)",
              boxShadow: isActive ? `0 0 30px ${genre.glowColor}` : "none",
            }}
          >
            {isActive && (
              <motion.div
                layoutId="activeStation"
                className="absolute inset-0 rounded-2xl"
                style={{
                  border: `2px solid ${genre.color}66`,
                  boxShadow: `0 0 20px ${genre.glowColor}, inset 0 0 20px ${genre.glowColor}`,
                }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="text-3xl mb-2">{genre.icon}</span>
            <span
              className="text-sm font-bold tracking-wide"
              style={{ color: isActive ? genre.color : "#ccc" }}
            >
              {genre.name}
            </span>
            {isActive && isLoading && (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="mt-2 w-4 h-4 border-2 border-t-transparent rounded-full"
                style={{ borderColor: `${genre.color} transparent ${genre.color} ${genre.color}` }}
              />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
