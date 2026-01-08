import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const FooterSection = () => {
  return (
    <footer className="section-container bg-secondary/50 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-lg mx-auto"
      >
        {/* Thank You Message */}
        <h2 className="font-script text-3xl md:text-4xl text-gold-gradient mb-4">
          Terima Kasih
        </h2>
        
        <p className="text-muted-foreground leading-relaxed mb-6">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila 
          Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kami.
        </p>

        {/* Couple Names */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="ornament-line" />
          <Heart className="w-5 h-5 text-primary fill-primary animate-heartbeat" />
          <span className="ornament-line" />
        </div>

        <p className="font-script text-2xl text-foreground mb-2">
          Arnof & Regina
        </p>

        {/* Wassalam */}
        <p className="text-muted-foreground text-sm italic mb-8">
          Wassalamu'alaikum Warahmatullahi Wabarakatuh
        </p>

        {/* Copyright */}
        <div className="pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground">
            Made with <Heart className="w-3 h-3 inline text-primary fill-primary" /> for Arnof & Regina
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            © 2031 - All Rights Reserved
          </p>
        </div>
      </motion.div>
    </footer>
  );
};

export default FooterSection;
