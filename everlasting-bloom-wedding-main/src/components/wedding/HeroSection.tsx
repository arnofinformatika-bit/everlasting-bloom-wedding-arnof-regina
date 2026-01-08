import { motion } from 'framer-motion';
import { Heart, ChevronDown } from 'lucide-react';
import weddingBg from '@/assets/wedding-bg.jpg';
import coupleTogether from '@/assets/couple-together.png';

interface HeroSectionProps {
  onOpenInvitation: () => void;
}

const HeroSection = ({ onOpenInvitation }: HeroSectionProps) => {
  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Halaman Pembuka Undangan"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${weddingBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/20 to-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase mb-2">
            Undangan Pernikahan
          </p>
          <div className="ornament-line mx-auto" />
        </motion.div>

        {/* Couple Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto mb-8 w-48 h-64 md:w-56 md:h-72"
        >
          <div className="image-frame w-full h-full">
            <img 
              src={coupleTogether}
              alt="Foto Arnof & Regina"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
          {/* Decorative Heart */}
          <motion.div 
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-card p-2 rounded-full shadow-lg"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Heart className="w-5 h-5 text-primary fill-primary" />
          </motion.div>
        </motion.div>

        {/* Names */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-8"
        >
          <h1 className="font-script text-4xl md:text-5xl lg:text-6xl text-gold-gradient mb-2">
            Arnof & Regina
          </h1>
          <div className="flex items-center justify-center gap-3">
            <span className="ornament-line" />
            <span className="text-primary text-xl">♥</span>
            <span className="ornament-line" />
          </div>
        </motion.div>

        {/* Date */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-foreground/80 mb-10 text-lg"
        >
          Selasa, 11 November 2031
        </motion.p>

        {/* Open Invitation Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          onClick={onOpenInvitation}
          className="btn-wedding group"
          aria-label="Buka Undangan"
        >
          <span className="relative z-10 flex items-center gap-2">
            <Heart className="w-4 h-4" />
            Buka Undangan
          </span>
        </motion.button>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ 
            opacity: { delay: 1.2 },
            y: { duration: 2, repeat: Infinity }
          }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-primary/60" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
