import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Instagram } from 'lucide-react';
import groomPhoto from '@/assets/groom.jpg';
import bridePhoto from '@/assets/bride.jpg';

const CoupleSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const coupleData = [
    {
      name: "Arnof Dwi Ferdiza",
      fullTitle: "Mempelai Pria",
      parent: "Putra kedua dari Bpk. Rudi Hartono & Ibu Elvi Purba",
      photo: groomPhoto,
      instagram: "@yay_ferdiza",
      delay: 0.2
    },
    {
      name: "Regina Juni Agustin",
      fullTitle: "Mempelai Wanita",
      parent: "Putri pertama dari Bpk. Sudirman & Ibu Rina Yunita",
      photo: bridePhoto,
      instagram: "@regina_juni",
      delay: 0.4
    }
  ];

  return (
    <section 
      ref={ref}
      className="section-container"
      aria-label="Profil Mempelai"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-script text-3xl md:text-4xl text-gold-gradient mb-3">
            Bismillahirrahmanirrahim
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud 
            menyelenggarakan pernikahan putra-putri kami
          </p>
        </motion.div>

        {/* Couple Cards */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {coupleData.map((person, index) => (
            <motion.article
              key={person.name}
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: person.delay }}
              className="text-center"
            >
              <div className="glass-card-strong p-6 md:p-8">
                {/* Photo */}
                <div className="relative mx-auto mb-6 w-40 h-40 md:w-48 md:h-48">
                  <div className="image-frame rounded-full w-full h-full overflow-hidden">
                    <img 
                      src={person.photo}
                      alt={`Foto ${person.name}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  {/* Decorative Ring */}
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30 animate-spin" 
                       style={{ animationDuration: '20s' }} />
                </div>

                {/* Title */}
                <p className="text-sm text-primary uppercase tracking-widest mb-2">
                  {person.fullTitle}
                </p>

                {/* Name */}
                <h3 className="font-script text-2xl md:text-3xl text-foreground mb-3">
                  {person.name}
                </h3>

                {/* Parents */}
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {person.parent}
                </p>

                {/* Instagram */}
                <a 
                  href={`https://instagram.com/${person.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
                  aria-label={`Instagram ${person.name}`}
                >
                  <Instagram className="w-4 h-4" />
                  <span className="text-sm">{person.instagram}</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Heart Connector */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex justify-center mt-8"
        >
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-gold-light flex items-center justify-center shadow-lg pulse-glow">
            <span className="text-2xl">💍</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CoupleSection;
