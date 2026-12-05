import { useState, useRef, useCallback, useEffect } from "react";
import { Episode, fetchAllEpisodesForGenre, shuffleArray } from "../services/archive";
import { Genre } from "../data/genres";

export interface PlayerState {
  currentEpisode: Episode | null;
  isPlaying: boolean;
  isLoading: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  currentGenre: Genre | null;
  queue: Episode[];
  queueIndex: number;
  error: string | null;
  episodeCount: number;
  history: Episode[];
  loadingProgress: number;
  loadingTotal: number;
  loadingCurrent: string;
}

export function usePlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const stateRef = useRef<PlayerState>({
    currentEpisode: null,
    isPlaying: false,
    isLoading: false,
    volume: 0.8,
    currentTime: 0,
    duration: 0,
    currentGenre: null,
    queue: [],
    queueIndex: -1,
    error: null,
    episodeCount: 0,
    history: [],
    loadingProgress: 0,
    loadingTotal: 0,
    loadingCurrent: "",
  });

  const [state, setState] = useState<PlayerState>(stateRef.current);

  const updateState = useCallback((partial: Partial<PlayerState>) => {
    stateRef.current = { ...stateRef.current, ...partial };
    setState(stateRef.current);
  }, []);

  // Core play-next logic (used by event listeners to avoid stale closures)
  const advanceToNext = useCallback(() => {
    const s = stateRef.current;
    
    // Add current episode to history
    const newHistory = s.currentEpisode
      ? [s.currentEpisode, ...s.history].slice(0, 20)
      : s.history;

    let nextIndex = s.queueIndex + 1;
    let newQueue = s.queue;

    // If we've reached the end, reshuffle and start over
    if (nextIndex >= s.queue.length) {
      newQueue = shuffleArray(s.queue);
      nextIndex = 0;
    }

    const nextEpisode = newQueue[nextIndex];
    if (nextEpisode && audioRef.current) {
      audioRef.current.src = nextEpisode.url;
      audioRef.current.load();
      audioRef.current.play().catch(() => {
        updateState({ isPlaying: false });
      });
    }

    updateState({
      queue: newQueue,
      queueIndex: nextIndex,
      currentEpisode: nextEpisode || null,
      isPlaying: !!nextEpisode,
      isLoading: !!nextEpisode,
      history: newHistory,
    });
  }, [updateState]);

  // Initialize audio element
  useEffect(() => {
    const audio = new Audio();
    audio.preload = "auto";
    audio.volume = 0.8;
    audioRef.current = audio;

    const onTimeUpdate = () => {
      updateState({ currentTime: audio.currentTime });
    };

    const onDurationChange = () => {
      updateState({ duration: audio.duration || 0 });
    };

    const onEnded = () => {
      advanceToNext();
    };

    const onError = () => {
      console.warn("Audio error, skipping to next...");
      updateState({ error: "Stream error, skipping..." });
      setTimeout(() => {
        updateState({ error: null });
        advanceToNext();
      }, 1500);
    };

    const onCanPlay = () => {
      updateState({ isLoading: false, error: null });
    };

    const onWaiting = () => {
      updateState({ isLoading: true });
    };

    const onPlay = () => {
      updateState({ isPlaying: true });
    };

    const onPause = () => {
      updateState({ isPlaying: false });
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("durationchange", onDurationChange);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);
    audio.addEventListener("canplay", onCanPlay);
    audio.addEventListener("waiting", onWaiting);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("durationchange", onDurationChange);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      audio.removeEventListener("canplay", onCanPlay);
      audio.removeEventListener("waiting", onWaiting);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.pause();
      audio.src = "";
    };
  }, [advanceToNext, updateState]);

  const loadGenre = useCallback(async (genre: Genre) => {
    updateState({
      isLoading: true,
      currentGenre: genre,
      error: null,
      currentEpisode: null,
      loadingProgress: 0,
      loadingTotal: genre.series.length,
      loadingCurrent: "Starting...",
    });

    try {
      const episodes = await fetchAllEpisodesForGenre(
        genre.series,
        (loaded, total, currentTitle) => {
          updateState({
            loadingProgress: loaded,
            loadingTotal: total,
            loadingCurrent: currentTitle,
          });
        }
      );

      if (episodes.length === 0) {
        updateState({
          isLoading: false,
          error: "No episodes found for this genre. Try another station!",
        });
        return;
      }

      const shuffled = shuffleArray(episodes);
      const firstEpisode = shuffled[0];

      updateState({
        queue: shuffled,
        queueIndex: 0,
        currentEpisode: firstEpisode,
        episodeCount: shuffled.length,
        isLoading: true,
      });

      if (audioRef.current && firstEpisode) {
        audioRef.current.src = firstEpisode.url;
        audioRef.current.load();
        const playPromise = audioRef.current.play();
        if (playPromise) {
          playPromise.catch(() => {
            // Retry after short delay (mobile browsers sometimes need this)
            setTimeout(() => {
              audioRef.current?.play().catch(() => {
                updateState({ isPlaying: false });
              });
            }, 100);
          });
        }
      }
    } catch (error) {
      console.error("Error loading genre:", error);
      updateState({
        isLoading: false,
        error: "Failed to load episodes. Check your connection.",
      });
    }
  }, [updateState]);

  const playNext = useCallback(() => {
    advanceToNext();
  }, [advanceToNext]);

  const playPrev = useCallback(() => {
    const s = stateRef.current;
    // If we're more than 3 seconds in, restart current track
    if (audioRef.current && audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
      return;
    }

    let prevIndex = s.queueIndex - 1;
    if (prevIndex < 0) {
      prevIndex = s.queue.length - 1;
    }

    const prevEpisode = s.queue[prevIndex];
    if (prevEpisode && audioRef.current) {
      audioRef.current.src = prevEpisode.url;
      audioRef.current.load();
      audioRef.current.play().catch(() => {});
    }

    updateState({
      queueIndex: prevIndex,
      currentEpisode: prevEpisode || null,
      isPlaying: !!prevEpisode,
      isLoading: !!prevEpisode,
    });
  }, [updateState]);

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return;

    if (stateRef.current.isPlaying) {
      audioRef.current.pause();
    } else {
      if (stateRef.current.currentEpisode) {
        audioRef.current.play().catch(() => {});
      } else if (stateRef.current.currentGenre) {
        loadGenre(stateRef.current.currentGenre);
      }
    }
  }, [loadGenre]);

  const setVolume = useCallback((vol: number) => {
    if (audioRef.current) {
      audioRef.current.volume = vol;
    }
    updateState({ volume: vol });
  }, [updateState]);

  const seek = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      updateState({ currentTime: time });
    }
  }, [updateState]);

  const skip = useCallback(() => {
    advanceToNext();
  }, [advanceToNext]);

  const clearHistory = useCallback(() => {
    updateState({ history: [] });
  }, [updateState]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      
      switch (e.code) {
        case "Space":
          e.preventDefault();
          togglePlay();
          break;
        case "ArrowRight":
          if (e.shiftKey) advanceToNext();
          else if (audioRef.current) {
            audioRef.current.currentTime = Math.min(
              audioRef.current.duration,
              audioRef.current.currentTime + 30
            );
          }
          break;
        case "ArrowLeft":
          if (e.shiftKey) playPrev();
          else if (audioRef.current) {
            audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 30);
          }
          break;
        case "ArrowUp":
          e.preventDefault();
          setVolume(Math.min(1, stateRef.current.volume + 0.1));
          break;
        case "ArrowDown":
          e.preventDefault();
          setVolume(Math.max(0, stateRef.current.volume - 0.1));
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [togglePlay, advanceToNext, playPrev, setVolume]);

  return {
    ...state,
    loadGenre,
    playNext,
    playPrev,
    togglePlay,
    setVolume,
    seek,
    skip,
    clearHistory,
  };
}
