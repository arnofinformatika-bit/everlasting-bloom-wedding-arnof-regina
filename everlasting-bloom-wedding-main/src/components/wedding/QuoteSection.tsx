import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const QuoteSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      ref={ref}
      className="section-container bg-secondary/30"
      aria-label="Ayat Al-Quran"
    >
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="glass-card p-8 md:p-12 floral-corner"
        >
          {/* Opening Quote Mark */}
          <span className="quote-mark font-serif">"</span>
          
          {/* Arabic Text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl md:text-3xl font-arabic leading-relaxed text-foreground/90 mb-6 font-medium"
            dir="rtl"
          >
            وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
          </motion.p>

          {/* Translation */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-muted-foreground leading-relaxed mb-6 italic"
          >
            "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu 
            istri-istri dari jenismu sendiri, supaya kamu cenderung dan merasa 
            tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang."
          </motion.p>

          {/* Reference */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-primary font-semibold"
          >
            Q.S. Ar-Rum : 21
          </motion.p>

          {/* Closing Quote Mark */}
          <span className="quote-mark font-serif rotate-180 inline-block">"</span>
        </motion.div>
      </div>
    </section>
  );
};

export default QuoteSection;
