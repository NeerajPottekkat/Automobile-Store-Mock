import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Services() {
  const location = useLocation();

  // Scroll to #quote when arriving from another page with that hash
  useEffect(() => {
    if (location.hash === '#quote') {
      // Small delay lets the page paint first
      const t = setTimeout(() => scrollTo('quote'), 80);
      return () => clearTimeout(t);
    }
  }, [location]);

  return (
    <div className="bg-background text-on-background font-sans overflow-x-hidden pb-20 md:pb-0">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="relative py-20 px-4 md:px-[64px] bg-primary-container text-on-primary overflow-hidden">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-radial from-primary via-transparent to-transparent opacity-30"></div>
            <div className="grid grid-cols-12 h-full w-full">
              {[...Array(11)].map((_, i) => (
                <div key={i} className="border-r border-white/5 h-full"></div>
              ))}
            </div>
          </div>
          <div className="max-w-[1280px] mx-auto relative z-10">
            <span className="text-[12px] font-semibold tracking-[0.05em] text-on-primary-container mb-4 block uppercase">
              PREMIUM AUTOMOTIVE CARE
            </span>
            <h1 className="text-[48px] leading-[56px] font-bold tracking-tight mb-6 max-w-2xl">
              Advanced Care for Modern Vehicles
            </h1>
            <p className="text-[18px] leading-[28px] text-on-primary-container/80 max-w-xl mb-10">
              From traditional combustion engines to the latest EV technology, our Red Seal certified technicians provide precision service with digital transparency.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo('quote')}
                className="bg-secondary text-on-secondary px-8 py-4 rounded-lg font-bold text-lg hover:opacity-90 transition-colors"
              >
                Request a Quote
              </button>
              <button
                onClick={() => scrollTo('services')}
                className="border border-on-primary-container text-on-primary-container px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/5 transition-colors"
              >
                View All Services
              </button>
            </div>
          </div>
        </section>

        {/* Service Bento Grid */}
        <section id="services" className="py-24 px-4 md:px-[64px] max-w-[1280px] mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-[32px] leading-[40px] font-bold tracking-tight text-on-surface mb-4">
              Our Service Specialties
            </h2>
            <div className="h-1 w-20 bg-primary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Mechanical Repair — wide */}
            <div className="md:col-span-2 bg-surface-container-lowest rounded-xl p-8 border border-outline-variant flex flex-col md:flex-row gap-8 items-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="flex-1">
                <span className="material-symbols-outlined text-primary text-5xl mb-4 block">engineering</span>
                <h3 className="text-[24px] leading-[32px] font-semibold mb-4 text-on-surface">Mechanical Repair</h3>
                <p className="text-on-surface-variant text-body-md mb-6">
                  Expert engine diagnostics, brake systems, transmission service, and drivetrain repairs. We use genuine parts and advanced techniques to ensure your vehicle performs at peak efficiency.
                </p>
                <ul className="grid grid-cols-2 gap-2 text-on-surface-variant text-sm">
                  {['Engine Tuning', 'Brake Systems', 'Suspension', 'Cooling Systems'].map(item => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="w-full md:w-64 h-64 rounded-lg overflow-hidden shrink-0">
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA58az-EfanxmSTsF-Z2XNCJE3vrOlDiGnCM7Megoqby-dd2xrSSAcrfwaqvd4Fk_ri_KIPcwh3SR2HVPPh-WFg-SliS1kjbv03bLSDOewP6xAzi_W9a5xl6vX1j2sJ-iHA-28bMZW1umhE5OXCq4NzEqIkuvBHVcAw-hHQC3jbYvzT_TyEyGtaj9TZrMwsxPAPiIk-2LhCRW0MD_KRu40t1fOR4JNudk42obAMK6tBPsEu7WZTORZ_-g8EPd89rSz03wpPhRQPLuE"
                  alt="Mechanical engine repair"
                />
              </div>
            </div>

            {/* EV & Hybrid */}
            <div className="bg-primary text-on-primary rounded-xl p-8 border border-outline-variant flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div>
                <span className="material-symbols-outlined text-primary-fixed text-5xl mb-4 block">electric_car</span>
                <h3 className="text-[24px] leading-[32px] font-semibold mb-4">EV &amp; Hybrid Specialist</h3>
                <p className="text-on-primary/80 text-body-md">
                  Certified high-voltage technicians specialized in Tesla, BMW i, and hybrid drivetrain maintenance and battery diagnostics.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-white/10">
                <span className="text-[12px] font-semibold tracking-[0.05em] text-primary-fixed uppercase">
                  EQUIPPED FOR THE FUTURE
                </span>
              </div>
            </div>

            {/* Diagnostics */}
            <div className="bg-surface-container-lowest rounded-xl p-8 border border-outline-variant flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <span className="material-symbols-outlined text-primary text-5xl mb-4 block">query_stats</span>
              <h3 className="text-[24px] leading-[32px] font-semibold mb-4 text-on-surface">Advanced Diagnostics</h3>
              <p className="text-on-surface-variant text-body-md mb-6">
                Dealer-level diagnostic software for European, Domestic, and Japanese manufacturers. We find the root cause, not just the symptoms.
              </p>
              <div className="mt-auto h-40 bg-surface-container rounded border border-outline-variant overflow-hidden relative">
                <div className="absolute inset-0 p-4 font-mono text-xs text-primary/40">
                  01010110 01001000 01001001 01000011 01001100 01000101<br />
                  STATUS: OK<br />
                  MODULE 07: COMM ACTIVE<br />
                  SENSORS: NOMINAL<br />
                  DTC: NONE FOUND
                </div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-primary"></div>
              </div>
            </div>

            {/* Tires — wide */}
            <div className="md:col-span-2 bg-surface-container-lowest rounded-xl p-8 border border-outline-variant flex flex-col md:flex-row-reverse gap-8 items-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="flex-1">
                <span className="material-symbols-outlined text-primary text-5xl mb-4 block">tire_repair</span>
                <h3 className="text-[24px] leading-[32px] font-semibold mb-4 text-on-surface">Tires &amp; Suspension</h3>
                <p className="text-on-surface-variant text-body-md mb-6">
                  Precision alignment, high-performance tire mounting, and custom suspension tuning for track and street applications.
                </p>
                <div className="flex gap-4 flex-wrap">
                  {['ALIGNMENT', 'BALANCING', 'STORAGE'].map(tag => (
                    <span key={tag} className="bg-surface-container-high px-4 py-2 rounded text-[12px] font-semibold tracking-[0.05em] text-on-surface">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="w-full md:w-64 h-64 rounded-lg overflow-hidden shrink-0">
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgYRacXCjtNryHaGKFdbkRE-EQbuBDjVUHYw8OHpqbkyk59VxZzsbZVvWV5S-EBoCnyn1IZRk9T1bY7PqaszadsxBbmsvpc7ePxLNHpm3VQ0SavcoyX32Br55GAqjhMUjrBRtt1Sx954fUXPDSbzRqrgloVAcxY_kJ_yWxlvnMuKxLac5996GBV1op3vwPOuQEc32_2JmakxvzoqATH7p-QtquklLA20w203YRQjL09l2SBR2YtbrYNvpPZmm1Ob-EnP4kQOxJAu8"
                  alt="Tire and wheel service"
                />
              </div>
            </div>
          </div>
        </section>

        {/* DVI Section */}
        <section className="bg-surface-container-low py-24">
          <div className="max-w-[1280px] mx-auto px-4 md:px-[64px] grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-[12px] font-semibold tracking-[0.05em] text-primary mb-4 block uppercase">
                TRANSPARENCY DRIVEN
              </span>
              <h2 className="text-[32px] leading-[40px] font-bold tracking-tight text-on-surface mb-6">
                Digital Vehicle Inspections (DVI)
              </h2>
              <p className="text-[18px] leading-[28px] text-on-surface-variant mb-8 leading-relaxed">
                Stop guessing about your vehicle's health. Our DVI reports provide a transparent look into your car's condition, delivered directly to your phone with high-definition photos and technician notes.
              </p>
              <div className="space-y-6">
                {[
                  { n: 1, title: 'Visual Evidence', desc: 'We photograph every issue we find so you can see exactly what our technicians see.' },
                  { n: 2, title: 'Clear Categorization', desc: 'Items are color-coded by urgency: Green (Good), Yellow (Monitor), and Red (Urgent).' },
                  { n: 3, title: 'Interactive Approval', desc: 'Approve or defer services with a single tap directly from the digital report.' },
                ].map(({ n, title, desc }) => (
                  <div key={n} className="flex gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 font-bold">
                      {n}
                    </div>
                    <div>
                      <h4 className="font-bold text-on-surface mb-1">{title}</h4>
                      <p className="text-on-surface-variant">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* DVI Report Mockup */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-primary/5 rounded-3xl blur-2xl group-hover:bg-primary/10 transition-all"></div>
              <div className="relative bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-primary-container p-4 flex justify-between items-center">
                  <span className="text-on-primary font-bold">DVI REPORT #8821-XP</span>
                  <span className="text-on-primary/70 text-xs">MAY 24, 2024</span>
                </div>
                <div className="p-6 space-y-6">
                  <div className="border-l-4 border-error pl-4 py-2">
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="font-bold text-on-surface">Brake Pads &amp; Rotors</h5>
                      <span className="bg-error-container text-on-error-container text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Urgent</span>
                    </div>
                    <p className="text-sm text-on-surface-variant mb-3">Front pads at 2mm. Immediate replacement required for safety.</p>
                    <div className="h-32 w-full rounded bg-surface-container overflow-hidden">
                      <img
                        className="w-full h-full object-cover grayscale-[0.5] hover:grayscale-0 transition-all"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqGRM724ooKZY7yGuRmeXWfE_KTgLC5ZcwRNrYA9tdOaZqC4pT0QAaCKxnhs0UtgA6WSL-Wa3aiEgHMhCekmpBjd01SVeEOCEu2RXC2mJUXnAy8Bdur2F-2faLsLZ3kmf-3ftUugRmfIDKIAnB7E6Jd0U7fBQ02kPjoBEE0Wbu5W9V3Wd2LN8b4lPgv1gERNjiDqXgws8ROl2AprDqeaHt2XPFRYeh9ENK5pDqFMVfwQ2xq3amtKjP9EPnD3_I2Ju8fXzI5U3pau0"
                        alt="Worn brake component"
                      />
                    </div>
                  </div>
                  <div className="border-l-4 border-[#FFB300] pl-4 py-2 opacity-80">
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="font-bold text-on-surface">Engine Air Filter</h5>
                      <span className="bg-[#FFF8E1] text-[#7F6000] text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Monitor</span>
                    </div>
                    <p className="text-sm text-on-surface-variant">Accumulated debris. Recommend replacement within 3,000 km.</p>
                  </div>
                  <div className="border-l-4 border-[#388E3C] pl-4 py-2 opacity-60">
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="font-bold text-on-surface">Suspension System</h5>
                      <span className="bg-[#E8F5E9] text-[#1B5E20] text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Healthy</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Get a Quote */}
        <section id="quote" className="py-24 px-4 md:px-[64px] max-w-[1280px] mx-auto">
          <div className="bg-primary-container rounded-3xl overflow-hidden flex flex-col lg:flex-row shadow-2xl">
            <div className="lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center">
              <h2 className="text-[32px] leading-[40px] font-bold text-on-primary mb-6">Need a Quote?</h2>
              <p className="text-[18px] leading-[28px] text-on-primary-container mb-8">
                Not sure what's wrong? Our techs can give you a preliminary estimate remotely. Text us a photo of your dashboard lights or the symptom you're experiencing.
              </p>
              <div className="flex items-center gap-6 p-6 bg-white/5 rounded-2xl border border-white/10 mb-10">
                <span className="material-symbols-outlined text-on-primary text-4xl">smartphone</span>
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.05em] text-on-primary-container mb-1 uppercase">SMS DIAGNOSTICS</p>
                  <p className="text-xl font-bold text-on-primary">TEXT: +1 519-719-9447</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-on-primary-container/70">
                <span className="material-symbols-outlined">info</span>
                <p className="text-sm">Response time typically under 30 minutes during business hours.</p>
              </div>
            </div>

            <div className="lg:w-1/2 bg-surface-container-lowest p-12 lg:p-20">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[12px] font-semibold tracking-[0.05em] text-on-surface-variant mb-2 uppercase">NAME</label>
                    <input
                      className="w-full h-12 px-4 rounded border border-outline focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
                      placeholder="John Doe"
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold tracking-[0.05em] text-on-surface-variant mb-2 uppercase">PHONE NUMBER</label>
                    <input
                      className="w-full h-12 px-4 rounded border border-outline focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
                      placeholder="+1 519-719-9447"
                      type="tel"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[12px] font-semibold tracking-[0.05em] text-on-surface-variant mb-2 uppercase">VEHICLE YEAR/MAKE/MODEL</label>
                  <input
                    className="w-full h-12 px-4 rounded border border-outline focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
                    placeholder="2022 Tesla Model 3"
                    type="text"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold tracking-[0.05em] text-on-surface-variant mb-2 uppercase">SYMPTOMS OR DASHBOARD LIGHTS</label>
                  <textarea
                    className="w-full px-4 py-3 rounded border border-outline focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none text-sm"
                    placeholder="Describe the sound or issue..."
                    rows={4}
                  />
                </div>
                <button
                  className="w-full bg-secondary text-on-secondary py-4 rounded-lg font-bold text-lg hover:opacity-90 transition-all shadow-lg shadow-secondary/20"
                  type="submit"
                >
                  Send Request
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
