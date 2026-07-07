import { TEAM_DATA } from '../data';
import { Award, Heart, CheckCircle2, Home } from 'lucide-react';

export default function AboutUs() {
  return (
    <section id="tentang-kami" className="py-20 md:py-28 bg-brand-ivory-dark relative overflow-hidden">
      
      {/* Background Decorators */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Studio Image Showcase */}
          <div className="lg:col-span-5 relative" id="about-image-container">
            <div className="relative border border-gray-100 rounded-3xl shadow-sm overflow-hidden aspect-[4/3] bg-white p-2">
              <div className="w-full h-full rounded-2xl overflow-hidden relative">
                <img
                  src="/src/assets/images/agency_studio_1783251390777.jpg"
                  alt="Studio workshop desain dan percetakan kustom moojeenine.adv"
                  className="w-full h-full object-cover scale-102 hover:scale-105 transition-transform duration-700 select-none"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                
                {/* Bottom tag on image */}
                <div className="absolute bottom-4 left-4 right-4 bg-brand-charcoal/90 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-brand-ivory">
                    <Home className="w-5 h-5 text-brand-orange shrink-0" />
                    <span className="text-xs font-bold font-serif tracking-tight">Studio Percetakan Kami</span>
                  </div>
                  <span className="text-[10px] font-mono text-brand-orange font-bold uppercase tracking-wider">Jakarta, Indonesia</span>
                </div>
              </div>
            </div>
          </div>

          {/* Story Writing */}
          <div className="lg:col-span-7 space-y-6 text-left" id="about-story-text">
            <div className="inline-block bg-brand-orange-light text-brand-orange px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase border border-brand-orange/10">
              Tentang Kami
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-brand-charcoal">
              Sentuhan Rumahan, <br />
              <span className="text-brand-orange">Kualitas Sekelas Korporasi</span>
            </h2>
            
            <p className="text-sm text-gray-500 leading-relaxed">
              Mulai dirintis sebagai studio desain grafis rumahan yang bersahaja, <strong className="text-brand-orange font-semibold">moojeenine.adv</strong> tumbuh dengan keyakinan sederhana: <strong>setiap karya cetak adalah perwakilan dari reputasi klien kami.</strong> Kami mendedikasikan diri untuk merancang dan memproduksi hasil cetakan yang presisi, kaya warna, dan memiliki visual elegan.
            </p>
            
            <p className="text-sm text-gray-500 leading-relaxed">
              Sebagai percetakan rumahan, kami memiliki kebebasan untuk mengontrol kualitas secara ekstrem. Kami tidak menuntut kuantitas jutaan lembar dalam sekejap; sebaliknya, kami menyayangi setiap lembar kertas, setiap potongan sudut boks, dan setiap sapuan warna tinta yang keluar dari mesin kami. Di sini, Anda berkonsultasi langsung dengan sang pengrajin cetak.
            </p>

            {/* Quick Metrics styled as individual small Bento boxes */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100" id="about-stats">
              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm text-center">
                <p className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-orange">15+</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Thn Pengalaman</p>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm text-center">
                <p className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-orange">2.5K+</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Proyek Sukses</p>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm text-center">
                <p className="font-serif text-2xl sm:text-3xl font-extrabold text-brand-orange">100%</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Dedikasi</p>
              </div>
            </div>
          </div>

        </div>

        {/* Team Section */}
        <div className="space-y-12">
          {/* Sub Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-charcoal">
              Para Pengrajin di Balik Layar
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              Kenali tim kecil kami yang berdedikasi tinggi untuk memberikan pelayanan maksimal dan hasil cetak yang memuaskan untuk Anda.
            </p>
          </div>

          {/* Team Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="team-grid">
            {TEAM_DATA.map((member) => (
              <div
                key={member.id}
                id={`team-card-${member.id}`}
                className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center space-y-4 group"
              >
                {/* Photo frame */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-brand-ivory-dark group-hover:border-brand-orange/40 transition-colors duration-300 shadow-sm">
                  <img
                    src={member.photoUrl}
                    alt={member.name}
                    className="w-full h-full object-cover scale-102 group-hover:scale-108 transition-transform duration-500 select-none"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="space-y-1">
                  <h4 className="font-serif text-lg sm:text-xl font-bold text-brand-charcoal group-hover:text-brand-orange transition-colors duration-150">
                    {member.name}
                  </h4>
                  <p className="text-[10px] font-bold text-brand-orange uppercase tracking-wider">
                    {member.role}
                  </p>
                </div>

                <p className="text-xs text-gray-500 leading-relaxed max-w-xs">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
