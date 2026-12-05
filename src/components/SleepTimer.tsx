import { useState, useEffect, useCallback, useRef } from "react";
import { Moon, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SleepTimerProps {
  onStop: () => void;
}

const TIMER_OPTIONS = [
  { label: "15m", minutes: 15 },
  { label: "30m", minutes: 30 },
  { label: "45m", minutes: 45 },
  { label: "1h", minutes: 60 },
  { label: "2h", minutes: 120 },
];

export default function SleepTimer({ onStop }: SleepTimerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTimer, setActiveTimer] = useState<number | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setActiveTimer(null);
    setRemaining(null);
  }, []);

  const startTimer = useCallback(
    (minutes: number) => {
      clearTimer();
      setActiveTimer(minutes);
      setRemaining(minutes * 60);

      intervalRef.current = setInterval(() => {
        setRemaining((prev) => {
          if (prev === null || prev <= 1) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            onStop();
            setActiveTimer(null);
            return null;
          }
          return prev - 1;
        });
      }, 1000);
    },
    [clearTimer, onStop]
  );

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const formatRemaining = (seconds: number | null) => {
    if (seconds === null) return "";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="relative">
      {/* Timer button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
          remaining !== null
            ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
            : "bg-white/5 text-gray-400 border border-white/10 hover:text-white hover:bg-white/10"
        }`}
      >
        <Moon size={12} />
        {remaining !== null ? formatRemaining(remaining) : "Sleep"}
        {remaining !== null && (
          <span
            onClick={(e) => {
              e.stopPropagation();
              clearTimer();
            }}
            className="ml-1 hover:text-white"
          >
            <X size={10} />
          </span>
        )}
      </button>

      {/* Timer dropdown */}
      <AnimatePresence>
        {isOpen && remaining === null && (
          <motion.div
            initial={{ opacity: 0, y: 5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.95 }}
            className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-[#1a1a2e] border border-white/10 rounded-xl p-3 shadow-xl z-50"
          >
            <p className="text-xs text-gray-500 mb-2 text-center">
              Stop after...
            </p>
            <div className="flex gap-1.5">
              {TIMER_OPTIONS.map((opt) => (
                <button
                  key={opt.minutes}
                  onClick={() => {
                    startTimer(opt.minutes);
                    setIsOpen(false);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-amber-500/20 text-gray-400 hover:text-amber-400 text-xs font-medium transition-all"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
