import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Section Components
import HeroSection from '@/components/wedding/HeroSection';
import QuoteSection from '@/components/wedding/QuoteSection';
import CoupleSection from '@/components/wedding/CoupleSection';
import EventSection from '@/components/wedding/EventSection';
import LoveStorySection from '@/components/wedding/LoveStorySection';
import GallerySection from '@/components/wedding/GallerySection';
import RSVPSection from '@/components/wedding/RSVPSection';
import GiftSection from '@/components/wedding/GiftSection';
import LiveStreamSection from '@/components/wedding/LiveStreamSection';
import FooterSection from '@/components/wedding/FooterSection';
import Navigation from '@/components/wedding/Navigation';
import MusicPlayer from '@/components/wedding/MusicPlayer';

const Index = () => {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element for background music
    audioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleOpenInvitation = () => {
    setIsInvitationOpen(true);
    // Auto play music when invitation opens
    if (audioRef.current) {
      audioRef.current.play().catch(console.error);
      setIsMusicPlaying(true);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      {/* JSON-LD Structured Data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Event",
          "name": "Pernikahan Arnof Dwi Ferdiza & Regina Juni Agustin",
          "startDate": "2031-11-11T08:00:00+07:00",
          "endDate": "2031-11-11T14:00:00+07:00",
          "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
          "eventStatus": "https://schema.org/EventScheduled",
          "location": {
            "@type": "Place",
            "name": "Kediaman Mempelai Pria",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Kampung Gunung Waras",
              "addressRegion": "Lampung",
              "addressCountry": "ID"
            }
          },
          "organizer": {
            "@type": "Person",
            "name": "Arnof Dwi Ferdiza"
          },
          "description": "Undangan pernikahan Arnof Dwi Ferdiza & Regina Juni Agustin"
        })
      }} />

      <AnimatePresence mode="wait">
        {!isInvitationOpen ? (
          /* Cover / Hero Section */
          <motion.div
            key="cover"
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
          >
            <div id="home">
              <HeroSection onOpenInvitation={handleOpenInvitation} />
            </div>
          </motion.div>
        ) : (
          /* Main Invitation Content */
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Navigation */}
            <Navigation />

            {/* Music Player */}
            <MusicPlayer isPlaying={isMusicPlaying} onToggle={toggleMusic} />

            {/* Sections */}
            <div id="home">
              <HeroSection onOpenInvitation={() => {}} />
            </div>

            <QuoteSection />

            <div id="couple">
              <CoupleSection />
            </div>

            <div id="event">
              <EventSection />
            </div>

            <div id="story">
              <LoveStorySection />
            </div>

            <div id="gallery">
              <GallerySection />
            </div>

            <LiveStreamSection />

            <div id="gift">
              <GiftSection />
            </div>

            <div id="rsvp">
              <RSVPSection />
            </div>

            <FooterSection />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Index;
