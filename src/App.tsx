import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutMusicBento } from './components/AboutMusicBento';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { KineticMarquee } from './components/KineticMarquee';
import { LabsShowcase } from './components/LabsShowcase';
import { Navbar } from './components/Navbar';
import { ResumeModal } from './components/ResumeModal';
import { ResumeSection } from './components/ResumeSection';
import { TechStackSection } from './components/TechStackSection';
import { useAmbientSynth } from './hooks/useAmbientSynth';

export function App() {
  const {
    isPowered,
    isPlaying,
    activeTrack,
    trackIndex,
    volume,
    currentTime,
    duration,
    togglePower,
    togglePlay,
    toggleFromNavbar,
    nextTrack,
    prevTrack,
    selectTrack,
    seek,
    updateVolume,
  } = useAmbientSynth();
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="spatial-grid min-h-screen bg-[#0C0C0C] text-[#F5F5F7]">
        <Navbar
          isMusicPlaying={isPlaying}
          onToggleMusic={toggleFromNavbar}
          onOpenResume={() => setIsResumeOpen(true)}
        />
        <main>
          <HeroSection onOpenResume={() => setIsResumeOpen(true)} />
          <KineticMarquee />
          <AboutMusicBento
            isPowered={isPowered}
            isPlaying={isPlaying}
            activeTrack={activeTrack}
            trackIndex={trackIndex}
            volume={volume}
            currentTime={currentTime}
            duration={duration}
            onTogglePower={togglePower}
            onTogglePlay={togglePlay}
            onNextTrack={nextTrack}
            onPrevTrack={prevTrack}
            onSelectTrack={selectTrack}
            onSeek={seek}
            onVolumeChange={updateVolume}
          />
          <TechStackSection />
          <LabsShowcase />
          <ResumeSection onOpenResume={() => setIsResumeOpen(true)} />
        </main>
        <ContactSection onOpenResume={() => setIsResumeOpen(true)} />
        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
