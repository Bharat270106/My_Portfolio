import { useEffect, useRef, useState } from 'react';
import { AMBIENT_TRACKS } from '../data/portfolioData';

/**
 * Controls the Retro Audio Deck MP3 playlist via HTMLAudioElement
 * with explicit power-cord state, pickarm/transport play-pause, seeking, and volume.
 */
export function useAmbientSynth() {
  const [isPowered, setIsPowered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const trackIndexRef = useRef(0);
  const volumeRef = useRef(0.5);
  const isPlayingRef = useRef(false);
  const isPoweredRef = useRef(false);

  const activeTrack = AMBIENT_TRACKS[trackIndex];

  function getAudio(): HTMLAudioElement {
    if (!audioRef.current) {
      const audio = new Audio(AMBIENT_TRACKS[trackIndexRef.current].src);
      audio.preload = 'metadata';
      audio.volume = volumeRef.current;
      audioRef.current = audio;
    }
    return audioRef.current;
  }

  function playIndex(idx: number) {
    if (!isPoweredRef.current) return;
    const audio = getAudio();
    const targetTrack = AMBIENT_TRACKS[idx];
    if (!audio.src.endsWith(targetTrack.src)) {
      audio.src = targetTrack.src;
      audio.currentTime = 0;
      setCurrentTime(0);
      setDuration(0);
    }
    audio.volume = volumeRef.current;
    void audio
      .play()
      .then(() => {
        isPlayingRef.current = true;
        setIsPlaying(true);
      })
      .catch(() => {
        isPlayingRef.current = false;
        setIsPlaying(false);
      });
  }

  function play() {
    if (!isPoweredRef.current) return;
    playIndex(trackIndexRef.current);
  }

  function pause() {
    const audio = getAudio();
    audio.pause();
    isPlayingRef.current = false;
    setIsPlaying(false);
  }

  function togglePlay() {
    if (!isPoweredRef.current) return;
    if (isPlayingRef.current) {
      pause();
    } else {
      play();
    }
  }

  function connectPower() {
    isPoweredRef.current = true;
    setIsPowered(true);
  }

  function disconnectPower() {
    pause();
    isPoweredRef.current = false;
    setIsPowered(false);
  }

  function togglePower() {
    if (isPoweredRef.current) {
      disconnectPower();
    } else {
      connectPower();
    }
  }

  function toggleFromNavbar() {
    if (!isPoweredRef.current) {
      connectPower();
      play();
      return;
    }
    togglePlay();
  }

  function selectTrack(idx: number) {
    if (!isPoweredRef.current) return;
    const bounded = ((idx % AMBIENT_TRACKS.length) + AMBIENT_TRACKS.length) % AMBIENT_TRACKS.length;
    trackIndexRef.current = bounded;
    setTrackIndex(bounded);
    setCurrentTime(0);
    setDuration(0);

    const audio = getAudio();
    audio.src = AMBIENT_TRACKS[bounded].src;
    audio.currentTime = 0;

    if (isPlayingRef.current) {
      playIndex(bounded);
    }
  }

  function nextTrack() {
    selectTrack(trackIndexRef.current + 1);
  }

  function prevTrack() {
    selectTrack(trackIndexRef.current - 1);
  }

  function seek(timeSec: number) {
    if (!isPoweredRef.current) return;
    const audio = getAudio();
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      const clamped = Math.max(0, Math.min(timeSec, audio.duration));
      audio.currentTime = clamped;
      setCurrentTime(clamped);
    }
  }

  function updateVolume(nextVol: number) {
    volumeRef.current = nextVol;
    setVolume(nextVol);
    if (audioRef.current) {
      audioRef.current.volume = nextVol;
    }
  }

  useEffect(() => {
    const audio = getAudio();

    function handleTimeUpdate() {
      setCurrentTime(audio.currentTime || 0);
    }

    function handleLoadedMetadata() {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    }

    function handleEnded() {
      if (!isPoweredRef.current) return;
      const nextIdx = (trackIndexRef.current + 1) % AMBIENT_TRACKS.length;
      trackIndexRef.current = nextIdx;
      setTrackIndex(nextIdx);
      setCurrentTime(0);
      setDuration(0);
      playIndex(nextIdx);
    }

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('durationchange', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('durationchange', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, []);

  return {
    isPowered,
    isPlaying,
    activeTrack,
    trackIndex,
    volume,
    currentTime,
    duration,
    play,
    pause,
    togglePlay,
    connectPower,
    disconnectPower,
    togglePower,
    toggleFromNavbar,
    nextTrack,
    prevTrack,
    selectTrack,
    seek,
    updateVolume,
  };
}
