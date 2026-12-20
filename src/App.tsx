import { MotionConfig } from 'motion/react';
import { AboutMusicBento } from './components/AboutMusicBento';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { KineticMarquee } from './components/KineticMarquee';
import { LabsShowcase } from './components/LabsShowcase';
import { Navbar } from './components/Navbar';
import { TechStackSection } from './components/TechStackSection';
import { useAmbientSynth } from './hooks/useAmbientSynth';

export function App() {
  const { isPlaying, activeTrack, volume, togglePlay, nextTrack, updateVolume } =
    useAmbientSynth();

  return (
    <MotionConfig reducedMotion="user">
      <div className="spatial-grid min-h-screen bg-[#0C0C0C] text-[#F5F5F7]">
        <Navbar isMusicPlaying={isPlaying} onToggleMusic={togglePlay} />
        <main>
          <HeroSection />
          <KineticMarquee />
          <AboutMusicBento
            isPlaying={isPlaying}
            activeTrack={activeTrack}
            volume={volume}
            onTogglePlay={togglePlay}
            onNextTrack={nextTrack}
            onVolumeChange={updateVolume}
          />
          <TechStackSection />
          <LabsShowcase />
        </main>
        <ContactSection />
      </div>
    </MotionConfig>
  );
}

export default App;
