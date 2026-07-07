import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, Calendar, PhoneCall, Loader2 } from 'lucide-react';
import { ConsultationFormData } from '../types';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [formData, setFormData] = useState<ConsultationFormData>({
    name: '',
    phone: '',
    businessType: '',
    needs: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ConsultationFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = () => {
    const tempErrors: Partial<Record<keyof ConsultationFormData, string>> = {};
    
    if (!formData.name.trim()) {
      tempErrors.name = 'Nama lengkap wajib diisi.';
    } else if (formData.name.trim().length < 3) {
      tempErrors.name = 'Nama minimal terdiri dari 3 karakter.';
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = 'Nomor WhatsApp wajib diisi.';
    } else {
      const cleanedPhone = formData.phone.replace(/[^0-9]/g, '');
      if (cleanedPhone.length < 9 || cleanedPhone.length > 15) {
        tempErrors.phone = 'Nomor WhatsApp tidak valid (9-15 digit angka).';
      }
    }

    if (!formData.businessType.trim()) {
      tempErrors.businessType = 'Jenis usaha/bidang wajib diisi.';
    }

    if (!formData.needs.trim()) {
      tempErrors.needs = 'Mohon sebutkan kebutuhan cetak Anda.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ConsultationFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        phone: '',
        businessType: '',
        needs: ''
      });
    }, 1500);
  };

  const handleReset = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-charcoal"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            id="consultation-modal-card"
            className="relative w-full max-w-lg bg-brand-ivory rounded-2xl shadow-2xl overflow-hidden border border-brand-orange/10 z-10"
          >
            {/* Header */}
            <div className="bg-brand-charcoal text-brand-ivory px-6 py-5 flex items-center justify-between border-b border-brand-orange/20">
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-brand-orange" id="modal-calendar-icon" />
                <h3 className="font-serif text-xl font-bold tracking-tight">Konsultasi Desain & Cetak</h3>
              </div>
              <button
                onClick={onClose}
                className="text-brand-ivory/70 hover:text-brand-orange transition-colors duration-200 p-1 rounded-full hover:bg-brand-ivory/5"
                aria-label="Tutup Modal"
                id="close-modal-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8">
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-4" id="consultation-form">
                  <p className="text-sm text-brand-charcoal/80 leading-relaxed mb-4">
                    Isi formulir singkat di bawah ini. Tim ahli kami akan menghubungi Anda melalui WhatsApp untuk menjadwalkan sesi konsultasi gratis terkait konsep desain, pemilihan kertas, dan estimasi harga.
                  </p>

                  {/* Name Input */}
                  <div>
                    <label htmlFor="modal-name" className="block text-xs font-semibold text-brand-charcoal/90 uppercase tracking-wider mb-1.5">
                      Nama Lengkap <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      type="text"
                      id="modal-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Contoh: Hendra Wijaya"
                      className={`w-full px-4 py-2.5 bg-white border rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 ${
                        errors.name ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-300 focus:border-brand-orange focus:ring-brand-orange/20'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-500 font-medium" id="modal-name-error">{errors.name}</p>
                    )}
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label htmlFor="modal-phone" className="block text-xs font-semibold text-brand-charcoal/90 uppercase tracking-wider mb-1.5">
                      Nomor WhatsApp <span className="text-brand-orange">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium border-r pr-2 border-gray-200">+62</span>
                      <input
                        type="tel"
                        id="modal-phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="81234567890"
                        className={`w-full pl-16 pr-4 py-2.5 bg-white border rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 ${
                          errors.phone ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-300 focus:border-brand-orange focus:ring-brand-orange/20'
                        }`}
                      />
                    </div>
                    {errors.phone ? (
                      <p className="mt-1 text-xs text-red-500 font-medium" id="modal-phone-error">{errors.phone}</p>
                    ) : (
                      <p className="mt-1 text-[10px] text-gray-500">Nomor aktif untuk dihubungi via WA (tanpa angka 0 atau kode +62 di depan).</p>
                    )}
                  </div>

                  {/* Business Type Input */}
                  <div>
                    <label htmlFor="modal-businessType" className="block text-xs font-semibold text-brand-charcoal/90 uppercase tracking-wider mb-1.5">
                      Jenis Usaha / Brand <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      type="text"
                      id="modal-businessType"
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleChange}
                      placeholder="Contoh: Kuliner (Coffee Shop), Fashion, Startup Tech"
                      className={`w-full px-4 py-2.5 bg-white border rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 ${
                        errors.businessType ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-300 focus:border-brand-orange focus:ring-brand-orange/20'
                      }`}
                    />
                    {errors.businessType && (
                      <p className="mt-1 text-xs text-red-500 font-medium" id="modal-business-error">{errors.businessType}</p>
                    )}
                  </div>

                  {/* Needs Input */}
                  <div>
                    <label htmlFor="modal-needs" className="block text-xs font-semibold text-brand-charcoal/90 uppercase tracking-wider mb-1.5">
                      Apa yang ingin Anda konsultasikan? <span className="text-brand-orange">*</span>
                    </label>
                    <textarea
                      id="modal-needs"
                      name="needs"
                      value={formData.needs}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Contoh: Desain boks kemasan kopi kustom ukuran 100g, butuh saran bahan ramah lingkungan."
                      className={`w-full px-4 py-2.5 bg-white border rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 resize-none ${
                        errors.needs ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-300 focus:border-brand-orange focus:ring-brand-orange/20'
                      }`}
                    />
                    {errors.needs && (
                      <p className="mt-1 text-xs text-red-500 font-medium" id="modal-needs-error">{errors.needs}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      id="submit-consultation-btn"
                      className="w-full bg-brand-orange hover:bg-brand-orange-hover text-brand-ivory font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-80 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Memproses Jadwal...</span>
                        </>
                      ) : (
                        <>
                          <PhoneCall className="w-4 h-4" />
                          <span>Kirim Permintaan Konsultasi</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-4"
                  id="modal-success-screen"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full mb-2">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-brand-charcoal tracking-tight">Permintaan Terkirim!</h4>
                  <p className="text-sm text-brand-charcoal/80 leading-relaxed max-w-sm mx-auto">
                    Terima kasih telah mempercayai <strong className="text-brand-orange">moojeenine.adv</strong>. Tim kami akan segera menghubungi Anda via WhatsApp dalam waktu maksimal 1-2 jam kerja.
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={handleReset}
                      id="modal-ok-btn"
                      className="bg-brand-charcoal hover:bg-brand-dark text-brand-ivory font-semibold px-6 py-2.5 rounded-lg transition-colors duration-200 cursor-pointer shadow-md hover:shadow-lg"
                    >
                      Selesai
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
