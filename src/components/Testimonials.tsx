import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data';

export default function Testimonials() {
  return (
    <section id="testimoni" className="py-20 md:py-28 bg-brand-ivory relative overflow-hidden">
      
      {/* Decorative vectors */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-block bg-brand-orange-light text-brand-orange px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase border border-brand-orange/10">
            Apresiasi Klien
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-brand-charcoal">
            Apa Kata <span className="text-brand-orange">Mitra Bisnis</span> Kami?
          </h2>
          <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
            Kepuasan pelanggan adalah prioritas mutlak kami. Simak cerita dari para pelaku usaha dan korporasi yang telah merasakan komitmen kualitas cetak dari kami.
          </p>
        </div>

        {/* Testimonials Grid (Bento cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="testimonials-grid">
          {TESTIMONIALS_DATA.map((testimonial, idx) => (
            <div
              key={idx}
              id={`testimonial-card-${idx}`}
              className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 relative flex flex-col justify-between"
            >
              {/* Quote Mark Decorator */}
              <div className="absolute top-6 right-8 text-brand-orange/10 pointer-events-none">
                <Quote className="w-10 h-10 rotate-180" />
              </div>

              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex items-center space-x-1 text-amber-500">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 stroke-none" />
                  ))}
                </div>

                {/* Text Content */}
                <p className="text-xs sm:text-sm text-gray-500 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 mt-6 border-t border-gray-50 flex items-center space-x-3">
                <div className="w-10 h-10 bg-brand-orange-light text-brand-orange rounded-full flex items-center justify-center font-bold text-xs select-none shrink-0">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-serif text-sm sm:text-base font-bold text-brand-charcoal">
                    {testimonial.name}
                  </h4>
                  <p className="text-[10px] font-bold text-brand-orange uppercase tracking-wider">
                    {testimonial.company}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
