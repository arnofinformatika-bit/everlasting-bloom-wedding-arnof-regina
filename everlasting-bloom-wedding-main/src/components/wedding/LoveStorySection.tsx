import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Heart } from 'lucide-react';

const LoveStorySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stories = [
    {
      date: "2025",
      title: "Awal Bertemu",
      description: "Baru pertama jadi siswi SMA di SMA Negeri 01 Pakuan Ratu. Di sinilah takdir mempertemukan kami untuk pertama kalinya.",
      icon: "👀",
      position: "left"
    },
    {
      date: "14 Juli 2025",
      title: "Resmi Berpacaran",
      description: "Setelah mengenal lebih dekat, kami memutuskan untuk memulai hubungan yang lebih serius.",
      icon: "💕",
      position: "right"
    },
    {
      date: "16 September 2031",
      title: "Lamaran",
      description: "Dengan restu kedua orang tua, kami melangkah ke tahap yang lebih serius menuju jenjang pernikahan.",
      icon: "💍",
      position: "left"
    },
    {
      date: "11 November 2031",
      title: "Hari Bahagia",
      description: "Hari yang kami nantikan untuk bersama selamanya dengan ridho Allah SWT.",
      icon: "💒",
      position: "right"
    }
  ];

  return (
    <section 
      ref={ref}
      className="section-container"
      aria-label="Love Story"
    >
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-script text-3xl md:text-4xl text-gold-gradient mb-3">
            Love Story
          </h2>
          <p className="text-muted-foreground">
            Perjalanan cinta kami hingga ke pelaminan
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary opacity-50" />

          {/* Stories */}
          <div className="space-y-12">
            {stories.map((story, index) => (
              <motion.div
                key={story.title}
                initial={{ 
                  opacity: 0, 
                  x: story.position === 'left' ? -50 : 50 
                }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative flex items-center gap-4 ${
                  story.position === 'left' 
                    ? 'md:flex-row flex-col' 
                    : 'md:flex-row-reverse flex-col'
                }`}
              >
                {/* Content Card */}
                <div className={`flex-1 ${story.position === 'left' ? 'md:text-right' : 'md:text-left'} text-center`}>
                  <div className="glass-card p-5 md:p-6 inline-block">
                    <span className="text-3xl mb-3 block">{story.icon}</span>
                    <span className="text-xs text-primary font-medium tracking-wider uppercase block mb-1">
                      {story.date}
                    </span>
                    <h3 className="font-script text-xl text-foreground mb-2">
                      {story.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {story.description}
                    </p>
                  </div>
                </div>

                {/* Center Dot */}
                <div className="absolute left-1/2 -translate-x-1/2 z-10">
                  <div className="w-4 h-4 rounded-full bg-primary shadow-lg pulse-glow" />
                </div>

                {/* Empty Space for alignment */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>

          {/* End Heart */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 1 }}
            className="absolute left-1/2 -translate-x-1/2 -bottom-6"
          >
            <Heart className="w-8 h-8 text-primary fill-primary animate-heartbeat" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LoveStorySection;
