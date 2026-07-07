import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, ShieldCheck, Award, ThumbsUp } from 'lucide-react';

interface HeroProps {
  onOpenConsultation: () => void;
}

export default function Hero({ onOpenConsultation }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 50, damping: 15 } }
  };

  return (
    <section
      id="hero"
      className="relative pt-28 pb-10 md:pt-36 md:pb-16 bg-brand-ivory overflow-hidden"
    >
      {/* Decorative subtle vector shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-brand-orange/5 rounded-full blur-2xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Bento Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch" id="hero-bento-grid">
          
          {/* Bento Card 1: MAIN HERO TEXT (Col span 8) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-gray-100 shadow-sm flex flex-col justify-center relative overflow-hidden"
            id="hero-main-card"
          >
            {/* Subtle graphic accent */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-orange opacity-5 -mr-20 -mt-20 rounded-full pointer-events-none" />
            
            <div className="z-10 space-y-6">
              <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-brand-orange-light text-brand-orange px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase border border-brand-orange/15 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-brand-orange" />
                <span>Agensi Percetakan Rumahan Kelas Premium</span>
              </motion.div>

              <motion.h1
                variants={itemVariants}
                className="font-serif text-3xl sm:text-4.5xl lg:text-5.5xl font-extrabold leading-tight text-brand-charcoal"
              >
                Kreativitas Tanpa Batas, <br />
                <span className="text-brand-orange">Kualitas Cetak</span> Tanpa Kompromi.
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="text-sm sm:text-base text-gray-500 leading-relaxed max-w-2xl"
              >
                Wujudkan identitas brand Anda dengan layanan percetakan kustom terlengkap dari <strong className="text-brand-orange font-semibold">moojeenine.adv</strong>. Kami memadukan presisi mesin cetak industri, kemudahan konsultasi kustom, serta pengerjaan detail yang penuh ketelitian demi menghadirkan hasil akhir yang memukau.
              </motion.p>

              {/* Badges / USP List */}
              <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pb-2 pt-1 border-t border-gray-50" id="hero-usp-list">
                <div className="flex items-center space-x-2.5 text-xs sm:text-sm text-gray-600">
                  <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                  <span>Kalibrasi Warna Digital CMYK 99.8% Akurat</span>
                </div>
                <div className="flex items-center space-x-2.5 text-xs sm:text-sm text-gray-600">
                  <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                  <span>Tersedia Layanan Desain & Sampel Fisik</span>
                </div>
                <div className="flex items-center space-x-2.5 text-xs sm:text-sm text-gray-600">
                  <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                  <span>Pilihan Bahan / Kertas Premium Terlengkap</span>
                </div>
                <div className="flex items-center space-x-2.5 text-xs sm:text-sm text-gray-600">
                  <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                  <span>Pengerjaan Cepat & Bisa Cetak Satuan</span>
                </div>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <button
                  onClick={onOpenConsultation}
                  id="hero-primary-cta"
                  className="bg-brand-orange hover:bg-brand-orange-hover text-brand-ivory font-bold px-8 py-4 rounded-xl shadow-lg shadow-brand-orange/15 hover:shadow-xl hover:shadow-brand-orange/20 transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2 text-base group"
                >
                  <span>Konsultasi Gratis</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
                </button>
                <a
                  href="#layanan"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.querySelector('#layanan');
                    if (el) {
                      const offset = 80;
                      window.scrollTo({
                        top: el.getBoundingClientRect().top + window.pageYOffset - offset,
                        behavior: 'smooth'
                      });
                    }
                  }}
                  id="hero-secondary-cta"
                  className="bg-brand-ivory-dark hover:bg-brand-orange-light text-brand-charcoal hover:text-brand-orange font-bold px-8 py-4 rounded-xl transition-all duration-300 text-center text-base border border-brand-orange/10"
                >
                  Lihat Layanan Kami
                </a>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT SIDE CONTAINER FOR BENTO CARDS 2 & 3 (Col span 4) */}
          <div className="lg:col-span-4 flex flex-col gap-6" id="hero-right-column">
            
            {/* Bento Card 2: FOUNDER QUOTE (Row span 2, Col span 4) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 50, damping: 15, delay: 0.25 }}
              className="bg-brand-charcoal text-white rounded-3xl p-8 border border-gray-800 shadow-sm relative overflow-hidden flex flex-col justify-between flex-1"
              id="hero-founder-card"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange opacity-10 -mr-16 -mt-16 rounded-full" />
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3.5">
                  <div className="w-12 h-12 rounded-full border-2 border-brand-orange overflow-hidden shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop"
                      alt="Mujianto (Moojee)"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wide">Mujianto (Moojee)</h4>
                    <p className="text-[11px] text-gray-400 font-mono">Founder & Master Printer</p>
                  </div>
                </div>
                
                <p className="text-xs sm:text-sm italic text-gray-300 leading-relaxed font-sans font-light">
                  "Kami percaya setiap brand memiliki cerita unik yang layak ditampilkan dengan visual cetak terbaik, meskipun dimulai dari workshop rumahan yang personal."
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-brand-orange uppercase tracking-wider">
                <span>Handcrafted Quality</span>
                <span>Est. 2011</span>
              </div>
            </motion.div>

            {/* Bento Card 3: CORE PRINTING MACHINERY IMAGE (Row span 2, Col span 4) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 40, damping: 15, delay: 0.35 }}
              className="relative rounded-3xl shadow-md overflow-hidden aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto flex-1 min-h-[180px] border border-gray-100 group"
              id="hero-machinery-card"
            >
              <img
                src="/src/assets/images/hero_printing_1783251347574.jpg"
                alt="Mesin cetak digital modern moojeenine.adv sedang beroperasi"
                className="w-full h-full object-cover select-none group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Bottom Badge inside card */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm px-3.5 py-2.5 rounded-2xl border border-brand-orange/15 flex items-center space-x-3.5 shadow-md">
                <div className="p-2 bg-brand-orange-light text-brand-orange rounded-xl shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Presisi Industri</p>
                  <p className="text-xs font-bold text-brand-charcoal">Warna CMYK 99.8% Akurat</p>
                </div>
              </div>
            </motion.div>

          </div>
          
        </div>
      </div>
    </section>
  );
}
