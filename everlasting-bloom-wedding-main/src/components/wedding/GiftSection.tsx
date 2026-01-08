import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Gift, Copy, Check, CreditCard, MapPin } from 'lucide-react';

const GiftSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const bankAccounts = [
    {
      bank: "Bank BRI",
      accountNumber: "1234567890123456",
      accountName: "Arnof Dwi Ferdiza",
      icon: "🏦"
    },
    {
      bank: "Bank BCA",
      accountNumber: "0987654321",
      accountName: "Regina Juni Agustin",
      icon: "🏧"
    }
  ];

  const address = {
    name: "Arnof Dwi Ferdiza",
    address: "Kampung Gunung Waras, Kecamatan Pakuan Ratu, Lampung Utara",
    phone: "08xxxxxxxxxx"
  };

  const handleCopy = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <section 
      ref={ref}
      className="section-container bg-secondary/30"
      aria-label="Wedding Gift"
    >
      <div className="max-w-2xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-block p-4 rounded-full bg-primary/10 mb-4">
            <Gift className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-script text-3xl md:text-4xl text-gold-gradient mb-3">
            Wedding Gift
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Kehadiran dan doa restu Anda sudah menjadi hadiah terindah bagi kami. 
            Namun jika Anda ingin memberikan tanda kasih, kami menyediakan beberapa pilihan.
          </p>
        </motion.div>

        {/* Bank Accounts */}
        <div className="space-y-4 mb-8">
          {bankAccounts.map((account, index) => (
            <motion.div
              key={account.bank}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="glass-card-strong p-5 md:p-6"
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl">{account.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <CreditCard className="w-4 h-4 text-primary" />
                    <span className="font-medium text-foreground">{account.bank}</span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-2">
                    a.n. {account.accountName}
                  </p>
                  <div className="flex items-center gap-2">
                    <code className="bg-secondary px-3 py-1.5 rounded-lg text-foreground font-mono text-sm">
                      {account.accountNumber}
                    </code>
                    <button
                      onClick={() => handleCopy(account.accountNumber, index)}
                      className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
                      aria-label={`Salin nomor rekening ${account.bank}`}
                    >
                      {copiedIndex === index ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Gift Address */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-card-strong p-5 md:p-6"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-full bg-primary/10">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-foreground mb-1">Kirim Hadiah</h3>
              <p className="text-sm text-muted-foreground mb-2">
                {address.name}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {address.address}
              </p>
              <button
                onClick={() => handleCopy(address.address, 99)}
                className="mt-3 inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
              >
                {copiedIndex === 99 ? (
                  <>
                    <Check className="w-4 h-4" />
                    Tersalin!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Salin Alamat
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Thank You Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center text-muted-foreground text-sm mt-8"
        >
          Terima kasih atas doa, restu, dan tanda kasih Anda 🙏
        </motion.p>
      </div>
    </section>
  );
};

export default GiftSection;
