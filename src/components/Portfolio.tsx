import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, X, ZoomIn } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';
import { PortfolioItem } from '../types';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [activeLightboxItem, setActiveLightboxItem] = useState<PortfolioItem | null>(null);

  const categories = ['Semua', 'Stationery', 'Packaging', 'Media Promosi', 'Merchandise'];

  const filteredItems = selectedCategory === 'Semua'
    ? PORTFOLIO_DATA
    : PORTFOLIO_DATA.filter(item => item.category === selectedCategory);

  return (
    <section id="portofolio" className="py-20 md:py-28 bg-brand-ivory relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-block bg-brand-orange-light text-brand-orange px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase border border-brand-orange/10">
            Hasil Kerja Kami
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-brand-charcoal">
            Portofolio <span className="text-brand-orange">Mahakarya Cetak</span> moojeenine
          </h2>
          <p className="text-sm sm:text-base text-brand-charcoal/80 leading-relaxed">
            Intip beberapa proyek cetak dan branding yang telah selesai kami kerjakan dengan ketelitian tingkat tinggi untuk klien-klien istimewa kami.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12" id="portfolio-filters">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                selectedCategory === category
                  ? 'bg-brand-orange text-brand-ivory shadow-md shadow-brand-orange/20 scale-105'
                  : 'bg-white text-brand-charcoal/80 hover:bg-brand-orange-light hover:text-brand-orange border border-brand-orange/5'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          id="portfolio-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                id={`portfolio-card-${item.id}`}
                className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col h-full"
              >
                {/* Image Wrap */}
                <div className="relative aspect-[4/3] overflow-hidden bg-brand-ivory-dark shrink-0">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-charcoal/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button
                      onClick={() => setActiveLightboxItem(item)}
                      className="bg-brand-ivory text-brand-charcoal hover:bg-brand-orange hover:text-brand-ivory p-3.5 rounded-full transition-colors duration-200 cursor-pointer shadow-lg transform translate-y-4 group-hover:translate-y-0 duration-300"
                      title="Perbesar Gambar"
                    >
                      <ZoomIn className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="absolute top-4 left-4 bg-brand-orange/95 text-brand-ivory text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    {item.category}
                  </div>
                </div>

                {/* Info */}
                <div className="p-6 md:p-8 flex flex-col justify-between flex-grow space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-charcoal group-hover:text-brand-orange transition-colors duration-200">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  
                  <div className="pt-2 border-t border-gray-50">
                    <button
                      onClick={() => setActiveLightboxItem(item)}
                      className="inline-flex items-center space-x-2 text-xs font-bold text-brand-orange hover:text-brand-orange-hover transition-colors duration-150 cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Detail Spesifikasi Produk</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox / Detail Modal */}
        <AnimatePresence>
          {activeLightboxItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveLightboxItem(null)}
                className="absolute inset-0 bg-brand-charcoal"
              />

              {/* Lightbox Content Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: 'spring', duration: 0.5 }}
                className="relative bg-white rounded-2xl overflow-hidden max-w-2xl w-full border border-brand-orange/15 shadow-2xl z-10"
              >
                <button
                  onClick={() => setActiveLightboxItem(null)}
                  className="absolute top-4 right-4 z-20 bg-brand-charcoal/70 hover:bg-brand-orange text-brand-ivory p-2 rounded-full transition-colors duration-200 cursor-pointer"
                  aria-label="Tutup Detail"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="aspect-[16/11] w-full overflow-hidden bg-brand-ivory-dark">
                  <img
                    src={activeLightboxItem.imageUrl}
                    alt={activeLightboxItem.title}
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="p-6 md:p-8 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="bg-brand-orange-light text-brand-orange text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                      {activeLightboxItem.category}
                    </span>
                    <span className="text-xs font-mono text-gray-500">Moojeenine Printing Studio</span>
                  </div>
                  
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-brand-charcoal tracking-tight">
                    {activeLightboxItem.title}
                  </h3>
                  
                  <p className="text-sm text-brand-charcoal/80 leading-relaxed">
                    {activeLightboxItem.description}
                  </p>

                  <div className="bg-brand-ivory-dark p-4 rounded-xl border border-brand-orange/5 space-y-2">
                    <p className="text-xs font-bold uppercase text-brand-charcoal tracking-wider">Spesifikasi Standard Produksi:</p>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-brand-charcoal/80">
                      <div>• Material: Premium Ivory 310gsm / Textured Fancy Card</div>
                      <div>• Finishing: Foil Emas / Spot UV 3D / Embossed</div>
                      <div>• Akurasi Warna: Bersertifikasi CMYK (Fogra 39)</div>
                      <div>• Teknik Cetak: Digital Inkjet 2400dpi / Offset S-Master</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
