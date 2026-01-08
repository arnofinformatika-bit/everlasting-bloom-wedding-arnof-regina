import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Send, MessageCircle, User, Check } from 'lucide-react';

interface Wish {
  id: number;
  name: string;
  message: string;
  attendance: string;
  timestamp: Date;
}

const RSVPSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [attendance, setAttendance] = useState('hadir');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [wishes, setWishes] = useState<Wish[]>([
    {
      id: 1,
      name: "Budi Santoso",
      message: "Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Aamiin.",
      attendance: "hadir",
      timestamp: new Date(2031, 9, 15)
    },
    {
      id: 2,
      name: "Siti Rahayu",
      message: "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Selamat ya!",
      attendance: "hadir",
      timestamp: new Date(2031, 9, 20)
    },
    {
      id: 3,
      name: "Ahmad Hidayat",
      message: "Semoga pernikahan ini membawa berkah dan kebahagiaan yang abadi. Selamat berbahagia!",
      attendance: "belum pasti",
      timestamp: new Date(2031, 10, 1)
    }
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newWish: Wish = {
      id: Date.now(),
      name: name.trim(),
      message: message.trim(),
      attendance,
      timestamp: new Date()
    };

    setWishes(prev => [newWish, ...prev]);
    setName('');
    setMessage('');
    setAttendance('hadir');
    setIsSubmitting(false);
    setIsSubmitted(true);

    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section 
      ref={ref}
      className="section-container"
      aria-label="RSVP dan Ucapan"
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
            Kirim Ucapan
          </h2>
          <p className="text-muted-foreground">
            Berikan doa dan ucapan terbaik Anda untuk kami
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="glass-card-strong p-6 md:p-8 mb-8"
        >
          {/* Name Input */}
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
              Nama Anda
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan nama Anda"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-background border border-input focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-foreground placeholder:text-muted-foreground"
                required
              />
            </div>
          </div>

          {/* Attendance */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-foreground mb-2">
              Konfirmasi Kehadiran
            </label>
            <div className="flex flex-wrap gap-3">
              {[
                { value: 'hadir', label: 'Hadir', emoji: '✓' },
                { value: 'tidak hadir', label: 'Tidak Hadir', emoji: '✗' },
                { value: 'belum pasti', label: 'Belum Pasti', emoji: '?' }
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setAttendance(option.value)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    attendance === option.value
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-accent'
                  }`}
                >
                  {option.emoji} {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <div className="mb-6">
            <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
              Ucapan & Doa
            </label>
            <div className="relative">
              <MessageCircle className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tulis ucapan dan doa untuk kedua mempelai..."
                rows={4}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-background border border-input focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-foreground placeholder:text-muted-foreground resize-none"
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-wedding w-full flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="animate-spin">⏳</span>
            ) : isSubmitted ? (
              <>
                <Check className="w-4 h-4" />
                Terkirim!
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Kirim Ucapan
              </>
            )}
          </button>
        </motion.form>

        {/* Wishes List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-center text-muted-foreground mb-6">
            {wishes.length} Ucapan
          </h3>
          <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar pr-2">
            {wishes.map((wish, index) => (
              <motion.article
                key={wish.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass-card p-4 md:p-5"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-gold-light flex items-center justify-center text-primary-foreground font-semibold flex-shrink-0">
                    {wish.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-medium text-foreground">{wish.name}</h4>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        wish.attendance === 'hadir' 
                          ? 'bg-green-100 text-green-700'
                          : wish.attendance === 'tidak hadir'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {wish.attendance}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm mt-1 leading-relaxed">
                      {wish.message}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RSVPSection;
