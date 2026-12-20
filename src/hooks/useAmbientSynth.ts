import { useEffect, useRef, useState } from 'react';
import { AMBIENT_TRACKS } from '../data/portfolioData';

/**
 * Generates a gentle, low-volume ambient synth chord pad via Web Audio API
 * so the portfolio's music toggle works offline with zero external audio dependencies.
 */
export function useAmbientSynth() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.2);

  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const oscsRef = useRef<OscillatorNode[]>([]);
  const pulseTimerRef = useRef<number | null>(null);

  const activeTrack = AMBIENT_TRACKS[trackIndex];

  function stopVoices() {
    if (pulseTimerRef.current !== null) {
      window.clearInterval(pulseTimerRef.current);
      pulseTimerRef.current = null;
    }
    for (const osc of oscsRef.current) {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already-stopped oscillators
      }
    }
    oscsRef.current = [];
  }

  function startVoices(track = activeTrack, currentVolume = volume) {
    stopVoices();
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(currentVolume * 0.18, ctx.currentTime);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(720, ctx.currentTime);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);
    gainRef.current = masterGain;

    const created: OscillatorNode[] = [];
    for (let i = 0; i < track.notes.length; i++) {
      const osc = ctx.createOscillator();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(track.notes[i], ctx.currentTime);
      osc.detune.setValueAtTime((i - 1.5) * 4, ctx.currentTime);
      osc.connect(filter);
      osc.start();
      created.push(osc);
    }
    oscsRef.current = created;

    // Gentle breathing filter modulation synced to track BPM
    let beat = 0;
    const stepMs = Math.round((60 / track.bpm) * 1000);
    pulseTimerRef.current = window.setInterval(() => {
      if (!ctxRef.current) return;
      beat += 1;
      const targetFreq = beat % 2 === 0 ? 860 : 540;
      filter.frequency.setTargetAtTime(targetFreq, ctxRef.current.currentTime, 0.35);
    }, stepMs);
  }

  function togglePlay() {
    if (isPlaying) {
      stopVoices();
      setIsPlaying(false);
    } else {
      startVoices(activeTrack, volume);
      setIsPlaying(true);
    }
  }

  function nextTrack() {
    const nextIdx = (trackIndex + 1) % AMBIENT_TRACKS.length;
    setTrackIndex(nextIdx);
    if (isPlaying) {
      startVoices(AMBIENT_TRACKS[nextIdx], volume);
    }
  }

  function updateVolume(nextVol: number) {
    setVolume(nextVol);
    if (gainRef.current && ctxRef.current) {
      gainRef.current.gain.setTargetAtTime(nextVol * 0.18, ctxRef.current.currentTime, 0.08);
    }
  }

  useEffect(() => {
    return () => {
      stopVoices();
      if (ctxRef.current) {
        void ctxRef.current.close();
        ctxRef.current = null;
      }
    };
  }, []);

  return {
    isPlaying,
    activeTrack,
    volume,
    togglePlay,
    nextTrack,
    updateVolume,
  };
}
