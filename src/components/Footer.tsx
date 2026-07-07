import React from 'react';
import { Phone, Mail, MapPin, Printer } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer id="footer" className="bg-brand-charcoal text-brand-ivory border-t border-brand-orange/20 pt-16 pb-8 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-brand-ivory/10">
          
          {/* Logo and brief */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center space-x-2 group inline-block"
              id="footer-logo"
            >
              <div className="w-8 h-8 bg-brand-orange rounded-lg flex items-center justify-center font-bold text-brand-ivory text-base shadow-md group-hover:scale-105 transition-all duration-300">
                m9
              </div>
              <span className="font-serif text-lg font-bold tracking-tight text-brand-ivory group-hover:text-brand-orange transition-colors duration-200">
                moojeenine<span className="text-brand-orange font-sans">.adv</span>
              </span>
            </a>
            <p className="text-xs sm:text-sm text-brand-ivory/60 leading-relaxed max-w-sm">
              Agensi percetakan rumahan terintegrasi dengan kualitas premium kelas industri. Kami mendedikasikan pengerjaan terbaik demi reputasi brand Anda yang memukau.
            </p>
            <div className="flex items-center space-x-2.5 text-xs text-brand-orange font-mono">
              <Printer className="w-4 h-4" />
              <span>SENTUHAN PERSONAL • PRESISI MAKSIMAL</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-base font-bold tracking-tight text-brand-orange">
              Peta Situs
            </h4>
            <ul className="space-y-2 text-sm text-brand-ivory/70" id="footer-links-list">
              <li>
                <a
                  href="#layanan"
                  onClick={(e) => handleLinkClick(e, '#layanan')}
                  className="hover:text-brand-orange transition-colors duration-200"
                >
                  Layanan Kami
                </a>
              </li>
              <li>
                <a
                  href="#portofolio"
                  onClick={(e) => handleLinkClick(e, '#portofolio')}
                  className="hover:text-brand-orange transition-colors duration-200"
                >
                  Portofolio Hasil Cetak
                </a>
              </li>
              <li>
                <a
                  href="#tentang-kami"
                  onClick={(e) => handleLinkClick(e, '#tentang-kami')}
                  className="hover:text-brand-orange transition-colors duration-200"
                >
                  Tentang & Tim Kami
                </a>
              </li>
              <li>
                <a
                  href="#testimoni"
                  onClick={(e) => handleLinkClick(e, '#testimoni')}
                  className="hover:text-brand-orange transition-colors duration-200"
                >
                  Testimoni Mitra
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => handleLinkClick(e, '#faq')}
                  className="hover:text-brand-orange transition-colors duration-200"
                >
                  Tanya Jawab (FAQ)
                </a>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-base font-bold tracking-tight text-brand-orange">
              Hubungi Kami
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm text-brand-ivory/70" id="footer-contact-list">
              <li className="flex items-start space-x-2.5">
                <Phone className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span>+62 8133 0596 212 (whatsApp)</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <Mail className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span>halo@moojeenine.com</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Jl. Kebon Jeruk Raya No. 99, Palmerah, <br />
                  Jakarta Barat, DKI Jakarta, 11530
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-ivory/40 gap-4" id="footer-bottom">
          <p>© {currentYear} moojeenine.adv. Hak Cipta Dilindungi.</p>
          <p className="flex items-center space-x-1">
            <span>Dibuat dengan standar presisi warna tertinggi</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
