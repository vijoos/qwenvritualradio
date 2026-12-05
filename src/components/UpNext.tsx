import { motion, AnimatePresence } from "framer-motion";
import { Episode } from "../services/archive";
import { Genre } from "../data/genres";
import { Music } from "lucide-react";

interface UpNextProps {
  queue: Episode[];
  currentIndex: number;
  genre: Genre | null;
}

export default function UpNext({ queue, currentIndex, genre }: UpNextProps) {
  // Get next 3 episodes after current
  const upcoming: Episode[] = [];
  for (let i = 1; i <= 3; i++) {
    const idx = currentIndex + i;
    if (idx < queue.length) {
      upcoming.push(queue[idx]);
    }
  }

  if (upcoming.length === 0) return null;

  return (
    <div className="w-full max-w-md mx-auto mt-8">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
        <Music size={12} />
        Up Next
      </h3>
      <div className="space-y-2">
        <AnimatePresence>
          {upcoming.map((ep, i) => (
            <motion.div
              key={ep.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1 - i * 0.2, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/[0.02] border border-white/[0.04]"
            >
              <span className="text-gray-600 text-xs font-mono w-4">
                {i + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-400 truncate">
                  {ep.seriesTitle}
                </p>
                <p className="text-xs text-gray-600 truncate">
                  {ep.title}
                </p>
              </div>
              {ep.duration ? (
                <span className="text-xs text-gray-600 font-mono shrink-0">
                  {Math.round(ep.duration / 60)}m
                </span>
              ) : null}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
