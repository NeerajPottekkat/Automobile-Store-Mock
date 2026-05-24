import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const DIRECTIONS_URL = 'https://www.google.com/maps/dir/?api=1&destination=2117+Aldersbrook+Rd+Unit+4,+London,+ON+N6G+3X1';
const EMBED_URL = 'https://maps.google.com/maps?q=2117+Aldersbrook+Rd+Unit+4,+London,+ON+N6G+3X1&output=embed&z=15';

export default function Contact() {
  return (
    <div className="bg-background text-on-background font-sans">

      {/* ── Viewport-locked section (navbar + content) ── */}
      <div className="md:h-screen flex flex-col pb-20 md:pb-0">
        <Navbar />

        <main className="md:flex-1 md:min-h-0 max-w-[1280px] w-full mx-auto px-4 md:px-[64px] py-8 flex flex-col">
          <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">

            {/* ── Left: Contact info fills all height ── */}
            <div className="lg:col-span-5 flex flex-col justify-between">

              <div>
                <h1 className="text-[32px] leading-[40px] font-bold tracking-tight text-primary mb-3">
                  Conveniently Located in London
                </h1>
                <p className="text-[15px] leading-[24px] text-on-surface-variant">
                  Expert automotive care at your doorstep. We specialize in complex diagnostics, mechanical repairs, and EV/Hybrid maintenance.
                </p>
              </div>

              <div className="flex flex-col justify-between flex-1 mt-6 min-h-0">
                {/* Address */}
                <div className="flex items-start gap-5 group py-4 border-b border-outline-variant">
                  <div className="bg-surface-container-high p-3 rounded-lg text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors shrink-0">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                  </div>
                  <div>
                    <h3 className="text-[16px] leading-[22px] font-semibold text-on-surface mb-1">Visit Our Shop</h3>
                    <p className="text-[14px] leading-[20px] text-on-surface-variant">
                      2117 Aldersbrook Rd Unit #4<br />London, ON N6G 3X1, Canada
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-5 group py-4 border-b border-outline-variant">
                  <div className="bg-surface-container-high p-3 rounded-lg text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors shrink-0">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>schedule</span>
                  </div>
                  <div>
                    <h3 className="text-[16px] leading-[22px] font-semibold text-on-surface mb-1">Service Hours</h3>
                    <div className="grid grid-cols-2 gap-x-6 text-[14px] leading-[22px] text-on-surface-variant">
                      <span>Mon – Fri</span> <span>8:00 AM – 5:30 PM</span>
                      <span>Saturday</span>   <span>9:00 AM – 2:00 PM</span>
                      <span>Sunday</span>     <span>Closed</span>
                    </div>
                  </div>
                </div>

                {/* After-hours drop */}
                <div className="flex items-start gap-5 group py-4 border-b border-outline-variant">
                  <div className="bg-surface-container-high p-3 rounded-lg text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors shrink-0">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>key</span>
                  </div>
                  <div>
                    <h3 className="text-[16px] leading-[22px] font-semibold text-on-surface mb-1">24/7 After-Hours Drop</h3>
                    <p className="text-[14px] leading-[20px] text-on-surface-variant">
                      Secure key drop-off box available for your convenience anytime, day or night.
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-5 group py-4">
                  <div className="bg-surface-container-high p-3 rounded-lg text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors shrink-0">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>call</span>
                  </div>
                  <div>
                    <h3 className="text-[16px] leading-[22px] font-semibold text-on-surface mb-1">Concierge Booking</h3>
                    <a href="tel:+15197199447" className="text-secondary font-bold text-[22px] leading-[28px] hover:underline">
                      +1 519-719-9447
                    </a>
                  </div>
                </div>
              </div>

            </div>

            {/* ── Right: Map rectangle + Get Directions ── */}
            <div className="lg:col-span-7 flex flex-col gap-4">

              <div className="h-[340px] w-full rounded-xl overflow-hidden border-2 border-primary"
                style={{ boxShadow: '0 4px 20px rgba(18, 20, 23, 0.08)' }}>
                <iframe
                  src={EMBED_URL}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="JKL Automobiles location"
                />
              </div>

              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-on-primary px-6 py-5 rounded-lg font-bold text-[16px] hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 w-full"
              >
                Get Directions
                <span className="material-symbols-outlined">directions</span>
              </a>

            </div>

          </div>
        </main>
      </div>

      {/* ── Footer below the fold ── */}
      <Footer />
    </div>
  );
}
