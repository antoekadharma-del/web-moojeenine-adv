import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import AboutUs from './components/AboutUs';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  const handleOpenConsultation = () => {
    setIsConsultationOpen(true);
  };

  const handleCloseConsultation = () => {
    setIsConsultationOpen(false);
  };

  return (
    <div className="min-h-screen bg-brand-ivory text-brand-charcoal selection:bg-brand-orange selection:text-brand-ivory font-sans relative antialiased scroll-smooth">
      {/* Navigation Sticky Bar */}
      <Navbar onOpenConsultation={handleOpenConsultation} />

      {/* Main Page Sections */}
      <main id="main-content">
        {/* Hero Section */}
        <Hero onOpenConsultation={handleOpenConsultation} />

        {/* Layanan Kami (Our Services) Section */}
        <Services />

        {/* Portofolio/Hasil Kerja (Portfolio) Section */}
        <Portfolio />

        {/* Tim/Tentang Kami (About Us & Team) Section */}
        <AboutUs />

        {/* Testimoni Klien (Client Testimonials) Section */}
        <Testimonials />

        {/* Tanya Jawab (FAQ) Section */}
        <FAQ />

        {/* Formulir Kontak (Contact Form) Section */}
        <ContactForm />
      </main>

      {/* Footer Section */}
      <Footer />

      {/* Dynamic Pop-up Consultation Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={handleCloseConsultation}
      />
    </div>
  );
}
