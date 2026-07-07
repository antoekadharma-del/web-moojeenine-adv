import React from 'react';
import { Printer, Package, Megaphone, Gift, Layers, Check } from 'lucide-react';
import { SERVICES_DATA } from '../data';

// Dynamic Icon Mapping
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Printer,
  Package,
  Megaphone,
  Gift,
  Layers
};

export default function Services() {
  return (
    <section id="layanan" className="py-20 md:py-28 bg-brand-ivory-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-block bg-brand-orange-light text-brand-orange px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase border border-brand-orange/10">
            Layanan Kami
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-brand-charcoal">
            Solusi Desain & Cetak <br />
            <span className="text-brand-orange">Terbaik & Terpercaya</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
            Dari cetak personal hingga kebutuhan komersial skala besar, kami menghadirkan hasil pengerjaan terbaik dengan pendekatan kustom yang presisi dan penuh perhatian pada detail.
          </p>
        </div>

        {/* Services Grid (Bento Grid layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="services-grid">
          {SERVICES_DATA.map((service, index) => {
            const IconComponent = iconMap[service.iconName] || Printer;
            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 hover:border-brand-orange/30 hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div className="w-12 h-12 bg-brand-orange-light text-brand-orange rounded-xl flex items-center justify-center shadow-sm group-hover:bg-brand-orange group-hover:text-brand-ivory transition-colors duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {/* Title with Bento bar accent */}
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-charcoal group-hover:text-brand-orange transition-colors duration-200 flex items-center">
                    <span className="w-1.5 h-5 bg-brand-orange mr-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features Bullet */}
                  <ul className="space-y-2 pt-2 border-t border-gray-50" id={`service-features-${service.id}`}>
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-xs text-brand-charcoal/85">
                        <Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Small bottom CTA inside services (Bento Style Banner) */}
        <div className="mt-16 bg-white rounded-3xl p-8 border border-gray-100 shadow-sm text-center max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6" id="services-bottom-banner">
          <div className="text-left space-y-2 max-w-xl">
            <h4 className="font-serif text-lg sm:text-xl font-bold text-brand-charcoal flex items-center">
              <span className="w-2.5 h-5 bg-brand-orange mr-3 rounded-full"></span>
              Butuh cetakan dengan spesifikasi khusus?
            </h4>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed pl-5">
              Tim kami menerima pesanan kustom di luar daftar layanan di atas. Hubungi kami untuk membicarakan jenis kertas khusus, finishing foil timbul, cetak nomor seri, atau kebutuhan unik lainnya.
            </p>
          </div>
          <a
            href="#kontak"
            onClick={(e) => {
              e.preventDefault();
              const el = document.querySelector('#kontak');
              if (el) {
                const offset = 80;
                window.scrollTo({
                  top: el.getBoundingClientRect().top + window.pageYOffset - offset,
                  behavior: 'smooth'
                });
              }
            }}
            id="service-cta-link"
            className="whitespace-nowrap bg-brand-charcoal hover:bg-brand-orange text-brand-ivory hover:text-brand-ivory font-bold py-3.5 px-6 rounded-xl transition-all duration-300 shadow-md text-sm cursor-pointer"
          >
            Diskusikan Dengan Kami
          </a>
        </div>

      </div>
    </section>
  );
}
