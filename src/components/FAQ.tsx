import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS_DATA } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-brand-ivory-dark relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-block bg-brand-orange-light text-brand-orange px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase border border-brand-orange/10">
            Tanya Jawab
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-charcoal">
            Pertanyaan Yang <span className="text-brand-orange">Sering Diajukan</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
            Punya pertanyaan mengenai cara kerja kami? Temukan jawaban cepat mengenai proses cetak, material, file pra-desain, dan pengiriman di bawah ini.
          </p>
        </div>

        {/* Accordions Container (Bento Items) */}
        <div className="space-y-4" id="faq-accordions">
          {FAQS_DATA.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                id={`faq-item-${idx}`}
                className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Header Button */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full text-left p-5 md:p-6 flex items-center justify-between space-x-4 focus:outline-none cursor-pointer group"
                >
                  <div className="flex items-center space-x-3.5">
                    <HelpCircle className="w-5 h-5 text-brand-orange shrink-0 group-hover:scale-105 transition-transform" />
                    <span className="font-serif text-base sm:text-lg font-bold text-brand-charcoal group-hover:text-brand-orange transition-colors">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-charcoal/65 group-hover:text-brand-orange transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 text-brand-orange' : ''
                    }`}
                  />
                </button>

                {/* Answer Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-5 md:px-6 md:pb-6 text-xs sm:text-sm text-gray-500 leading-relaxed border-t border-gray-50 pt-4 bg-brand-ivory/20">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
