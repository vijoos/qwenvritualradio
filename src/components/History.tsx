import { motion, AnimatePresence } from "framer-motion";
import { Episode } from "../services/archive";
import { Genre } from "../data/genres";
import { Clock, X } from "lucide-react";

interface HistoryProps {
  history: Episode[];
  genre: Genre | null;
  onClear: () => void;
}

export default function History({ history, genre, onClear }: HistoryProps) {
  if (history.length === 0) return null;

  return (
    <div className="w-full max-w-md mx-auto mt-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
          <Clock size={12} />
          Recently Played
        </h3>
        <button
          onClick={onClear}
          className="text-gray-600 hover:text-gray-400 transition-colors"
        >
          <X size={12} />
        </button>
      </div>
      <div className="space-y-1.5">
        <AnimatePresence>
          {history.slice(0, 5).map((ep, i) => (
            <motion.div
              key={ep.id + i}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 0.6 - i * 0.1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-center gap-3 px-3 py-1.5 rounded-lg bg-white/[0.01]"
            >
              <span className="text-xs" style={{ color: genre?.color || "#666" }}>
                {genre?.icon}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 truncate">
                  {ep.seriesTitle} — {ep.title}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
