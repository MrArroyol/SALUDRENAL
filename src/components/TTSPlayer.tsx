import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, Square, Sparkles, Volume2, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AVAILABLE_VOICES } from "../data";
import { VoiceConfig } from "../types";
import { playPCMBase64, PlaybackControl } from "../utils/audio";

interface TTSPlayerProps {
  text: string;
  label?: string;
  className?: string;
  promptInstruction?: string;
}

// Global cache for TTS results to avoid redundant API requests
const ttsCache = new Map<string, string>();

export default function TTSPlayer({
  text,
  label = "Lector de Audio con IA",
  className = "",
  promptInstruction = "Lee de manera natural, pausada y con excelente dicción médica en español:"
}: TTSPlayerProps) {
  const [selectedVoice, setSelectedVoice] = useState<VoiceConfig>(AVAILABLE_VOICES[0]);
  const [isFetching, setIsFetching] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const playbackRef = useRef<PlaybackControl | null>(null);

  // Stop playback when component unmounts or text changes
  useEffect(() => {
    return () => {
      if (playbackRef.current) {
        playbackRef.current.stop();
      }
    };
  }, [text]);

  const handleVoiceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const voiceId = e.target.value;
    const voice = AVAILABLE_VOICES.find((v) => v.id === voiceId);
    if (voice) {
      setSelectedVoice(voice);
      // If playing, stop it so they can play with the new voice
      handleStop();
    }
  };

  const fetchAndPlay = async () => {
    setIsFetching(true);
    setErrorMessage(null);

    const cacheKey = `${selectedVoice.name}:${text}`;
    let base64Audio = ttsCache.get(cacheKey);

    try {
      if (!base64Audio) {
        const response = await fetch("/api/tts", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            text,
            voiceName: selectedVoice.name,
            promptInstruction
          })
        });

        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.error || "Error al generar la voz.");
        }

        const data = await response.json();
        base64Audio = data.audio;
        if (base64Audio) {
          ttsCache.set(cacheKey, base64Audio);
        }
      }

      if (!base64Audio) {
        throw new Error("No se recibió audio válido.");
      }

      setIsFetching(false);
      startAudio(base64Audio);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "Error al conectar con el servidor de voz.");
      setIsFetching(false);
    }
  };

  const startAudio = (base64Data: string) => {
    // Stop any existing playback
    if (playbackRef.current) {
      playbackRef.current.stop();
    }

    const control = playPCMBase64(base64Data, 24000, (prog, curTime) => {
      setProgress(prog);
      setCurrentTime(curTime);
    });

    setDuration(control.getDuration());
    setIsPlaying(true);
    setIsPaused(false);
    playbackRef.current = control;

    control.onEnded(() => {
      setIsPlaying(false);
      setIsPaused(false);
      setProgress(100);
    });
  };

  const handlePlayPause = () => {
    if (isFetching) return;

    if (!isPlaying) {
      fetchAndPlay();
    } else if (isPaused) {
      // Resume
      if (playbackRef.current) {
        playbackRef.current.resume();
        setIsPaused(false);
      }
    } else {
      // Pause
      if (playbackRef.current) {
        playbackRef.current.pause();
        setIsPaused(true);
      }
    }
  };

  const handleStop = () => {
    if (playbackRef.current) {
      playbackRef.current.stop();
      playbackRef.current = null;
    }
    setIsPlaying(false);
    setIsPaused(false);
    setProgress(0);
    setCurrentTime(0);
  };

  const formatTime = (timeInSecs: number) => {
    const mins = Math.floor(timeInSecs / 60);
    const secs = Math.floor(timeInSecs % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div id="tts-player" className={`bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-shadow duration-300 ${className}`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <span className="text-xs font-semibold text-teal-600 tracking-wider uppercase flex items-center gap-1.5 mb-1">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            {label}
          </span>
          <p className="text-xs text-slate-500 font-medium">Lector asistido por Inteligencia Artificial</p>
        </div>

        {/* Voice Selector */}
        <div className="flex items-center gap-2">
          <label htmlFor="voice-select" className="text-xs text-slate-500 font-medium whitespace-nowrap">
            Seleccionar voz:
          </label>
          <select
            id="voice-select"
            value={selectedVoice.id}
            onChange={handleVoiceChange}
            disabled={isFetching || isPlaying}
            className="text-xs font-medium bg-slate-50 hover:bg-slate-100 disabled:opacity-50 border border-slate-200 text-slate-700 rounded-lg py-1.5 px-3 focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer transition-colors"
          >
            {AVAILABLE_VOICES.map((voice) => (
              <option key={voice.id} value={voice.id}>
                {voice.displayName} ({voice.gender} - {voice.accent})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Control Panel */}
      <div className="bg-slate-50 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4">
        <div className="flex items-center gap-2.5">
          {/* Play/Pause Button */}
          <button
            id="btn-play-pause-tts"
            onClick={handlePlayPause}
            disabled={isFetching}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
              isFetching
                ? "bg-slate-200 text-slate-400"
                : isPlaying && !isPaused
                ? "bg-amber-500 hover:bg-amber-600 text-white shadow-sm"
                : "bg-teal-600 hover:bg-teal-700 text-white shadow-sm"
            } cursor-pointer`}
            title={isPlaying && !isPaused ? "Pausar" : "Escuchar"}
          >
            {isFetching ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : isPlaying && !isPaused ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </button>

          {/* Stop Button */}
          <button
            id="btn-stop-tts"
            onClick={handleStop}
            disabled={!isPlaying && !isFetching}
            className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${
              isPlaying || isFetching
                ? "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 cursor-pointer"
                : "border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed"
            }`}
            title="Detener"
          >
            <Square className="w-4.5 h-4.5 fill-current" />
          </button>
        </div>

        {/* Progress & Waveform Visualizer */}
        <div className="flex-1 w-full">
          {isFetching ? (
            <div className="flex items-center gap-2 py-2">
              <span className="text-xs text-teal-600 font-medium">Generando audio con Inteligencia Artificial...</span>
            </div>
          ) : (
            <div className="flex flex-col gap-1.5 w-full">
              {/* Progress Bar & Timeline */}
              <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-teal-600 rounded-full transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration || 0)}</span>
              </div>
            </div>
          )}
        </div>

        {/* Mini Wave Animation */}
        <AnimatePresence>
          {isPlaying && !isPaused && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center gap-1 h-6 px-1.5"
            >
              <div className="w-1 h-4 bg-teal-500 rounded-full animate-wave-bar" style={{ animationDelay: "0.1s" }} />
              <div className="w-1 h-6 bg-teal-600 rounded-full animate-wave-bar" style={{ animationDelay: "0.3s" }} />
              <div className="w-1 h-5 bg-teal-500 rounded-full animate-wave-bar" style={{ animationDelay: "0.2s" }} />
              <div className="w-1 h-3 bg-teal-400 rounded-full animate-wave-bar" style={{ animationDelay: "0.4s" }} />
              <Volume2 className="w-4 h-4 text-teal-600 ml-1" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="text-xs text-slate-400 mt-2 font-medium italic">
        * Voz de {selectedVoice.displayName}: {selectedVoice.description}
      </p>

      {/* Error Message */}
      {errorMessage && (
        <div className="mt-3 text-xs bg-red-50 text-red-600 p-2.5 rounded-lg border border-red-100">
          {errorMessage}
        </div>
      )}
    </div>
  );
}
