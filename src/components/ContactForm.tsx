import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { ContactFormData } from '../types';

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    serviceType: '',
    message: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const tempErrors: Partial<Record<keyof ContactFormData, string>> = {};

    if (!formData.name.trim()) {
      tempErrors.name = 'Nama lengkap wajib diisi.';
    } else if (formData.name.trim().length < 3) {
      tempErrors.name = 'Nama minimal terdiri dari 3 karakter.';
    }

    if (!formData.email.trim()) {
      tempErrors.email = 'Alamat email wajib diisi.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Format alamat email tidak valid.';
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = 'Nomor WhatsApp wajib diisi.';
    } else {
      const cleaned = formData.phone.replace(/[^0-9]/g, '');
      if (cleaned.length < 9 || cleaned.length > 15) {
        tempErrors.phone = 'Nomor WhatsApp tidak valid (9-15 digit angka).';
      }
    }

    if (!formData.serviceType) {
      tempErrors.serviceType = 'Silakan pilih salah satu kategori layanan cetak.';
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'Pesan wajib diisi.';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Pesan terlalu singkat (minimal 10 karakter).';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate server side email/database delivery
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        serviceType: '',
        message: ''
      });
    }, 1500);
  };

  const handleReset = () => {
    setIsSuccess(false);
  };

  return (
    <section id="kontak" className="py-20 md:py-28 bg-brand-ivory relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-block bg-brand-orange-light text-brand-orange px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase border border-brand-orange/10">
            Hubungi Kami
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-brand-charcoal">
            Mulai Proyek Cetak <span className="text-brand-orange">Anda Hari Ini</span>
          </h2>
          <p className="text-sm sm:text-base text-brand-charcoal/80 leading-relaxed">
            Punya ide atau file siap cetak? Beritahu kami kebutuhan Anda. Tim kami siap memberikan penawaran harga terbaik dan solusi pengerjaan kustom yang efisien.
          </p>
        </div>

        {/* Form and Info Container (Bento Grid tiles) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch" id="contact-container">
          
          {/* Left Column: Office info Bento Box */}
          <div className="lg:col-span-5 bg-brand-charcoal text-brand-ivory p-8 md:p-12 flex flex-col justify-between space-y-12 rounded-3xl border border-gray-800 shadow-sm" id="contact-info-panel">
            <div className="space-y-6">
              <h3 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-brand-ivory">
                moojeenine<span className="text-brand-orange">.adv</span>
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Kami adalah studio percetakan rumahan terintegrasi dengan layanan berkelas industri. Silakan berkunjung ke workshop kami atau hubungi kami melalui platform favorit Anda.
              </p>
            </div>

            {/* Icons Info List */}
            <div className="space-y-6 text-left" id="contact-details-list">
              {/* WhatsApp */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-brand-orange text-brand-ivory rounded-xl shrink-0 shadow-sm">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-orange">WhatsApp & Hotline</h4>
                  <p className="text-sm sm:text-base font-semibold text-brand-ivory">+62 8133 0596 212</p>
                  <p className="text-[10px] text-gray-400">Respons cepat, tersedia konsultasi langsung via WA.</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-brand-orange text-brand-ivory rounded-xl shrink-0 shadow-sm">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-orange">Email Kantor</h4>
                  <p className="text-sm sm:text-base font-semibold text-brand-ivory">halo@moojeenine.com</p>
                  <p className="text-[10px] text-gray-400">Kirimkan file siap cetak format PDF/AI/PSD di sini.</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-brand-orange text-brand-ivory rounded-xl shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-orange">Lokasi Workshop</h4>
                  <p className="text-xs sm:text-sm text-brand-ivory font-semibold leading-relaxed">
                    Jl. Kebon Jeruk Raya No. 99, Palmerah, <br />
                    Jakarta Barat, DKI Jakarta, 11530
                  </p>
                  <p className="text-[10px] text-gray-400">Studio rumahan, silakan buat janji temu terlebih dahulu.</p>
                </div>
              </div>

              {/* Opening hours */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-brand-orange text-brand-ivory rounded-xl shrink-0 shadow-sm">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-orange">Jam Operasional</h4>
                  <p className="text-xs sm:text-sm text-brand-ivory font-semibold">Senin - Sabtu: 08.00 - 18.00 WIB</p>
                  <p className="text-xs text-brand-ivory font-semibold">Minggu & Libur Nasional: Tutup</p>
                </div>
              </div>
            </div>

            {/* Bottom Brand Slogan */}
            <div className="border-t border-white/10 pt-6 text-left">
              <p className="text-[11px] font-mono text-brand-orange font-bold uppercase tracking-wider">
                Sentuhan Personal • Presisi Maksimal
              </p>
            </div>
          </div>

          {/* Right Column: Contact form Bento Box */}
          <div className="lg:col-span-7 bg-white p-8 md:p-12 flex flex-col justify-center rounded-3xl border border-gray-100 shadow-sm" id="contact-form-panel">
            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-6 text-left" id="main-contact-form">
                
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-brand-charcoal/90 uppercase tracking-wider mb-2">
                    Nama Lengkap <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Contoh: Hendra Wijaya"
                    className={`w-full px-4 py-3 bg-brand-ivory border rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 ${
                      errors.name ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-200 focus:border-brand-orange focus:ring-brand-orange/20'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500 font-medium" id="name-error-label">{errors.name}</p>
                  )}
                </div>

                {/* Email and Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-brand-charcoal/90 uppercase tracking-wider mb-2">
                      Alamat Email <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="hendra@perusahaan.com"
                      className={`w-full px-4 py-3 bg-brand-ivory border rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 ${
                        errors.email ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-200 focus:border-brand-orange focus:ring-brand-orange/20'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-500 font-medium" id="email-error-label">{errors.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-brand-charcoal/90 uppercase tracking-wider mb-2">
                      Nomor WhatsApp <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Contoh: 081234567890"
                      className={`w-full px-4 py-3 bg-brand-ivory border rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 ${
                        errors.phone ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-200 focus:border-brand-orange focus:ring-brand-orange/20'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-500 font-medium" id="phone-error-label">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Service Dropdown */}
                <div>
                  <label htmlFor="contact-serviceType" className="block text-xs font-semibold text-brand-charcoal/90 uppercase tracking-wider mb-2">
                    Layanan Yang Anda Minati <span className="text-brand-orange">*</span>
                  </label>
                  <select
                    id="contact-serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-brand-ivory border rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 ${
                      errors.serviceType ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-200 focus:border-brand-orange focus:ring-brand-orange/20'
                    }`}
                  >
                    <option value="">-- Pilih Salah Satu Layanan --</option>
                    <option value="Cetak Digital & Offset">Cetak Digital & Offset</option>
                    <option value="Kemasan & Box Premium">Kemasan & Box Premium</option>
                    <option value="Media Promosi & Display">Media Promosi & Display</option>
                    <option value="Merchandise & Gift Korporat">Merchandise & Gift Korporat</option>
                    <option value="Jasa Desain & Pra-Cetak">Jasa Desain & Pra-Cetak</option>
                    <option value="Pesanan Kustom Lainnya">Pesanan Kustom Lainnya</option>
                  </select>
                  {errors.serviceType && (
                    <p className="mt-1 text-xs text-red-500 font-medium" id="servicetype-error-label">{errors.serviceType}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-brand-charcoal/90 uppercase tracking-wider mb-2">
                    Detail Kebutuhan Cetak Anda <span className="text-brand-orange">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Contoh: Saya membutuhkan 500 pcs boks kemasan kustom bahan kraf coklat, finishing foil oranye, dengan ukuran dalam 10x10x5 cm. Desain pisau pond sudah ada."
                    className={`w-full px-4 py-3 bg-brand-ivory border rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 resize-none ${
                      errors.message ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-200 focus:border-brand-orange focus:ring-brand-orange/20'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-500 font-medium" id="message-error-label">{errors.message}</p>
                  )}
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    id="submit-contact-btn"
                    className="w-full sm:w-auto bg-brand-orange hover:bg-brand-orange-hover text-brand-ivory font-bold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2.5 cursor-pointer disabled:opacity-80 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Mengirim Pesan...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Kirim Pesan Penawaran</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-12 space-y-6" id="contact-success-screen">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-brand-charcoal tracking-tight">
                    Pesan Berhasil Terkirim!
                  </h3>
                  <p className="text-sm text-brand-charcoal/80 max-w-md mx-auto leading-relaxed">
                    Terima kasih telah berkirim pesan kepada <strong className="text-brand-orange">moojeenine.adv</strong>. Tim kami akan segera meninjau detail kebutuhan cetak Anda dan menghubungi Anda via WhatsApp/Email dalam maksimal 1 x 24 jam.
                  </p>
                </div>
                <div>
                  <button
                    onClick={handleReset}
                    id="contact-reset-btn"
                    className="bg-brand-charcoal hover:bg-brand-dark text-brand-ivory font-semibold px-6 py-2.5 rounded-xl transition-colors duration-200 shadow-md hover:shadow-lg cursor-pointer"
                  >
                    Kirim Pesan Lainnya
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
