import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Video, Instagram, ExternalLink } from 'lucide-react';

const LiveStreamSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      ref={ref}
      className="section-container"
      aria-label="Live Streaming"
    >
      <div className="max-w-xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block p-4 rounded-full bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500 mb-4">
            <Video className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="font-script text-3xl md:text-4xl text-gold-gradient mb-3">
            Live Streaming
          </h2>
          
          <p className="text-muted-foreground mb-8">
            Tidak bisa hadir? Anda tetap bisa menyaksikan momen bahagia kami secara langsung melalui Instagram Live
          </p>

          <motion.a
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            href="https://instagram.com/yay_ferdiza"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 glass-card-strong px-8 py-4 hover:shadow-xl transition-shadow duration-300 group"
          >
            <div className="p-2 rounded-full bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500">
              <Instagram className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <p className="text-sm text-muted-foreground">Follow Instagram</p>
              <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                @yay_ferdiza
              </p>
            </div>
            <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </motion.a>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xs text-muted-foreground mt-6"
          >
            Live streaming akan dimulai pada hari H acara
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default LiveStreamSection;
