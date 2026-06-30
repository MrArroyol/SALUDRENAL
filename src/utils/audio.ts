export interface PlaybackControl {
  stop: () => void;
  pause: () => void;
  resume: () => void;
  getDuration: () => number;
  getCurrentTime: () => number;
  onEnded: (callback: () => void) => void;
}

/**
 * Decodes 16-bit Signed Little-Endian PCM base64 audio and plays it back at 24000 Hz.
 */
export function playPCMBase64(
  base64Data: string,
  sampleRate = 24000,
  onProgress?: (progress: number, currentTime: number) => void
): PlaybackControl {
  const binaryString = window.atob(base64Data);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }

  // 16-bit PCM means 2 bytes per sample
  const numSamples = len / 2;
  const floatData = new Float32Array(numSamples);
  const dataView = new DataView(bytes.buffer);

  for (let i = 0; i < numSamples; i++) {
    // 16-bit signed little-endian PCM
    const sample = dataView.getInt16(i * 2, true);
    floatData[i] = sample / 32768.0; // Normalize between -1.0 and 1.0
  }

  // Create AudioContext at 24000 Hz
  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
  const audioCtx = new AudioContextClass({ sampleRate });
  
  const audioBuffer = audioCtx.createBuffer(1, numSamples, sampleRate);
  audioBuffer.getChannelData(0).set(floatData);

  const duration = audioBuffer.duration;
  let source: AudioBufferSourceNode | null = null;
  let startTime = 0;
  let pausedTime = 0;
  let isPlaying = false;
  let endCallback: (() => void) | null = null;
  let intervalId: any = null;

  const startPlayback = (offset = 0) => {
    if (source) {
      try {
        source.stop();
      } catch (e) {}
    }

    source = audioCtx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioCtx.destination);
    
    // Set up onended callback
    source.onended = () => {
      // Only trigger if we reached the end naturally and not due to a pause/stop
      const current = getCurrentTime();
      if (isPlaying && current >= duration - 0.1) {
        cleanup();
        if (endCallback) endCallback();
      }
    };

    isPlaying = true;
    startTime = audioCtx.currentTime - offset;
    source.start(0, offset);

    // Track progress
    if (intervalId) clearInterval(intervalId);
    intervalId = setInterval(() => {
      if (isPlaying && onProgress) {
        const current = getCurrentTime();
        const progress = Math.min((current / duration) * 100, 100);
        onProgress(progress, current);
      }
    }, 100);
  };

  const getCurrentTime = () => {
    if (!isPlaying) return pausedTime;
    return audioCtx.currentTime - startTime;
  };

  const pause = () => {
    if (isPlaying && source) {
      pausedTime = getCurrentTime();
      isPlaying = false;
      try {
        source.stop();
      } catch (e) {}
      source = null;
      if (intervalId) clearInterval(intervalId);
    }
  };

  const resume = () => {
    if (!isPlaying) {
      // If pausedTime is near the end, reset to 0
      const offset = pausedTime >= duration - 0.1 ? 0 : pausedTime;
      startPlayback(offset);
    }
  };

  const stop = () => {
    cleanup();
  };

  const cleanup = () => {
    isPlaying = false;
    if (source) {
      try {
        source.stop();
      } catch (e) {}
      source = null;
    }
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
    try {
      if (audioCtx.state !== "closed") {
        audioCtx.close();
      }
    } catch (e) {}
  };

  // Start immediately
  startPlayback(0);

  return {
    stop,
    pause,
    resume,
    getDuration: () => duration,
    getCurrentTime,
    onEnded: (callback: () => void) => {
      endCallback = callback;
    }
  };
}
