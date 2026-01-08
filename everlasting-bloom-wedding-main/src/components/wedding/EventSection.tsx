import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-react';

const EventSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const events = [
    {
      title: "Akad Nikah",
      icon: "💒",
      date: "Selasa, 11 November 2031",
      time: "08.00 WIB - Selesai",
      location: "Kediaman Mempelai Pria",
      address: "Kampung Gunung Waras",
      delay: 0.2
    },
    {
      title: "Resepsi",
      icon: "🎊",
      date: "Minggu, 16 November 2031",
      time: "08.00 WIB - Selesai",
      location: "Kediaman Mempelai Pria",
      address: "Kampung Gunung Waras",
      delay: 0.4
    }
  ];

  const googleMapsUrl = "https://maps.google.com/?q=Kampung+Gunung+Waras";

  return (
    <section 
      ref={ref}
      className="section-container bg-secondary/30"
      aria-label="Jadwal Acara"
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
            Waktu & Tempat
          </h2>
          <p className="text-muted-foreground">
            Dengan penuh kebahagiaan, kami mengundang Anda untuk hadir
          </p>
        </motion.div>

        {/* Event Cards */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {events.map((event) => (
            <motion.article
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: event.delay }}
              className="glass-card-strong p-6 md:p-8 text-center hover:shadow-xl transition-shadow duration-300"
            >
              {/* Icon */}
              <div className="text-5xl mb-4 float-animation" style={{ animationDelay: `${event.delay}s` }}>
                {event.icon}
              </div>

              {/* Title */}
              <h3 className="font-script text-2xl text-primary mb-4">
                {event.title}
              </h3>

              <div className="space-y-3">
                {/* Date */}
                <div className="flex items-center justify-center gap-2 text-foreground">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="font-medium">{event.date}</span>
                </div>

                {/* Time */}
                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>{event.time}</span>
                </div>

                {/* Location */}
                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>{event.location}</span>
                </div>

                {/* Address */}
                <p className="text-sm text-muted-foreground italic">
                  {event.address}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Maps Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-8"
        >
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wedding inline-flex items-center gap-2"
            aria-label="Buka Lokasi di Google Maps"
          >
            <MapPin className="w-4 h-4" />
            Lihat Lokasi
            <ExternalLink className="w-3 h-3" />
          </a>
        </motion.div>

        {/* Countdown */}
        <CountdownTimer targetDate="2031-11-11T08:00:00" isInView={isInView} />
      </div>
    </section>
  );
};

interface CountdownProps {
  targetDate: string;
  isInView: boolean;
}

const CountdownTimer = ({ targetDate, isInView }: CountdownProps) => {
  const [timeLeft, setTimeLeft] = React.useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  React.useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const timeUnits = [
    { value: timeLeft.days, label: "Hari" },
    { value: timeLeft.hours, label: "Jam" },
    { value: timeLeft.minutes, label: "Menit" },
    { value: timeLeft.seconds, label: "Detik" }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.8 }}
      className="mt-12"
    >
      <h3 className="text-center text-muted-foreground mb-4">Menghitung Hari</h3>
      <div className="flex justify-center gap-3 md:gap-4 flex-wrap">
        {timeUnits.map((unit, index) => (
          <div key={unit.label} className="countdown-box">
            <motion.span
              key={unit.value}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="block text-2xl md:text-3xl font-bold text-primary"
            >
              {String(unit.value).padStart(2, '0')}
            </motion.span>
            <span className="text-xs text-muted-foreground uppercase tracking-wider">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

import React from 'react';

export default EventSection;
