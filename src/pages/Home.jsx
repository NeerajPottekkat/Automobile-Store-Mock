import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Home() {
  const dviCardsRef = useRef(null);

  useEffect(() => {
    const cards = document.querySelectorAll('.dvi-card-border-error, .dvi-card-border-warning');
    cards.forEach(card => {
      const enter = () => card.classList.add('-translate-y-1', 'shadow-2xl');
      const leave = () => card.classList.remove('-translate-y-1', 'shadow-2xl');
      card.addEventListener('mouseenter', enter);
      card.addEventListener('mouseleave', leave);
    });
  }, []);

  return (
    <div className="bg-surface text-on-surface font-sans scroll-smooth pb-20 md:pb-0">
      <Navbar />

      {/* ── MOBILE LAYOUT ── */}
      <div className="md:hidden bg-background text-on-surface">

        {/* Hero */}
        <section className="relative h-[80vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTzn3DVSHEQYDPnj8mEJVskKhiDa4FAOC5mCgh1oQeXvr63Tg_F8R5f4CgwhwdEc2mkZ-hrJDvJvPKsow_Az1snSi-hIGDjsnodD9gFtPwu-zrnWSODhjFPt-aihijlU5BWrjzZhom_iXDKI5zcAPAaSEY43YHM7exhRVbemde90GuUKD09NktgiOAg5zydgOfsC_PhCfNl7h-ecEZjMMJmm8sQ4yUUWivPSjoXiort0r_AUheFdWyGR1-x_iVD-JWTleh6pOSXgY"
              alt="Professional automotive workshop"
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(255,248,248,0.05) 0%, rgba(255,248,248,0.97) 100%)' }} />
          </div>
          <div className="relative z-10 px-4 pb-12 w-full">
            <span className="inline-block px-3 py-1 bg-secondary/10 border border-secondary/20 rounded text-secondary text-[10px] font-bold uppercase tracking-widest mb-4 font-mono">
              Red Seal Certified Expertise
            </span>
            <h2 className="text-[28px] leading-[36px] font-bold text-primary mb-4">
              Premium Auto Care with Industrial Integrity.
            </h2>
            <p className="text-[16px] leading-[24px] text-on-surface-variant mb-6 max-w-sm">
              Precision engineering and transparent service. We treat every vehicle with the rigor of industrial standards.
            </p>
            <Link to="/services" className="inline-block px-8 py-4 bg-primary text-on-primary rounded-lg font-semibold text-[16px] shadow-lg active:scale-95 transition-transform">
              Explore Services
            </Link>
          </div>
        </section>

        {/* Core Services */}
        <section className="px-4 mt-12">
          <div className="flex flex-col mb-6 border-l-4 border-secondary pl-4">
            <h3 className="text-[24px] font-semibold text-primary">Core Services</h3>
            <p className="text-[11px] text-secondary uppercase mt-1 font-bold tracking-wider" style={{ fontFamily: 'monospace' }}>Maintenance &amp; Repair</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: 'oil_barrel',               title: 'Oil & Fluids',   sub: 'Industrial grade fluids' },
              { icon: 'minor_crash',              title: 'Brake Systems',  sub: 'Rotors & Hydraulics' },
              { icon: 'monitoring',               title: 'Diagnostics',    sub: 'System-wide scanning' },
              { icon: 'tire_repair',              title: 'Tire Service',   sub: 'Balance & Alignment' },
              { icon: 'thermostat',               title: 'HVAC Repair',    sub: 'Climate control' },
              { icon: 'settings_input_component', title: 'Suspension',     sub: 'Stability control' },
            ].map(({ icon, title, sub }) => (
              <div key={title} className="bg-white border border-outline-variant p-5 rounded-xl flex flex-col gap-3 active:scale-95 cursor-pointer" style={{ boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}>
                <div className="w-12 h-12 rounded-lg bg-primary-container flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[28px]">{icon}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-[15px] text-on-surface">{title}</h4>
                  <p className="text-[11px] text-on-surface-variant" style={{ fontFamily: 'monospace' }}>{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* JKL Standard */}
        <section className="px-4 mt-12">
          <div className="bg-surface-container-highest rounded-xl p-7 border border-outline-variant">
            <h3 className="text-[22px] font-semibold text-primary mb-5">The JKL Standard.</h3>
            <div className="space-y-5 mb-7">
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-secondary shrink-0">gpp_good</span>
                <div>
                  <h5 className="font-semibold text-on-surface">Industry-Leading Warranty</h5>
                  <p className="text-[14px] text-on-surface-variant mt-0.5">24-Month guarantee on precision parts and expert labor.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-secondary shrink-0">summarize</span>
                <div>
                  <h5 className="font-semibold text-on-surface">Comprehensive Reports</h5>
                  <p className="text-[14px] text-on-surface-variant mt-0.5">Detailed digital inspections with photographic evidence of every fix.</p>
                </div>
              </div>
            </div>
            <div className="aspect-video rounded-lg overflow-hidden border border-outline-variant">
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyy063tgKZsXl2JUtQoaDPhfvjWYyy2iDGgfeQyn2UkJNVphmz-lWQN-mC4_cpRXe7wlZ98yTJySwswTmp3rZg3QndBGWE-bXTt9joXgwcRvzMe63s5GHc3OsSDm_1uuqJlazW_vJG0Jhu5TiQSIFd9Hj-tYJYalshbBZyDO-va0Dp7Q9dhO9lZ7YYnPUb--ZWAfa6_tDzhJYwSEqJ-FwuTjEQ5U53HY7gU8X6zxbuj7C0TpoGEIZGsVBASgMFzNAnK0fTjn_eb7E"
                alt="Modern diagnostic tools"
              />
            </div>
          </div>
        </section>

        {/* Find Us */}
        <section className="px-4 mt-12 pb-6">
          <div className="flex flex-col mb-6 border-l-4 border-secondary pl-4">
            <h3 className="text-[24px] font-semibold text-primary">Find Us</h3>
            <p className="text-[11px] text-secondary uppercase mt-1 font-bold tracking-wider" style={{ fontFamily: 'monospace' }}>Visit Our Facility</p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="rounded-xl overflow-hidden h-[220px] border border-outline-variant" style={{ boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}>
              <iframe
                src="https://maps.google.com/maps?q=2117+Aldersbrook+Rd+Unit+4,+London,+ON+N6G+3X1&output=embed&z=15"
                width="100%" height="100%" style={{ border: 0 }}
                allowFullScreen="" loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Shop location"
              />
            </div>
            <div className="bg-white border border-outline-variant p-6 rounded-xl space-y-4" style={{ boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}>
              <div>
                <h5 className="font-semibold text-primary mb-1">Service Hours</h5>
                <p className="text-[14px] text-on-surface-variant">Mon – Fri: 8:00 AM – 5:30 PM</p>
                <p className="text-[14px] text-on-surface-variant">Saturday: 9:00 AM – 2:00 PM</p>
                <p className="text-[14px] text-on-surface-variant">Sunday: Closed</p>
              </div>
              <div className="border-t border-outline-variant pt-4">
                <h5 className="font-semibold text-primary mb-1">Location</h5>
                <p className="text-[14px] text-on-surface-variant">2117 Aldersbrook Rd Unit #4<br />London, ON N6G 3X1</p>
              </div>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=2117+Aldersbrook+Rd+Unit+4,+London,+ON+N6G+3X1"
                target="_blank" rel="noopener noreferrer"
                className="block w-full text-center bg-primary text-on-primary px-6 py-3 rounded-lg font-semibold text-[15px] hover:opacity-90 transition-all active:scale-[0.98]"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* ── DESKTOP LAYOUT ── */}
      <div className="hidden md:block">
      <main>
        {/* Hero Section */}
        <section className="relative bg-inverse-surface overflow-hidden py-24 md:py-32">
          <div className="absolute inset-0 opacity-40">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZ15N_Pe6b3dz_BDRjDZ1gPoY3PWxuaVhk1Kbba1Osbt5N5kE_ArIZND_FIiLzcYY35PB5cD5WC681AbkYcNcfkf01duKOHmVt-aOtWjE058liCNxm6L_iS5aXjpj4A09YTooi32Fu6mT7zGau9EKiUTS520no_YjJHCC9H-TBTu8mzBx9DDxi8dwZDHd5iUyoZOjsH7hFTfKdWphWI9lNhAHx9VgsngmPsTh7YUXHqAsrxNyo4wVTcSSL-BZya-UonZl5TPWCMgM"
              alt="Automotive service bay"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-inverse-surface via-[#372e30cc] to-transparent"></div>
          <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-[64px]">
            <div className="max-w-2xl">
              <span className="inline-block bg-secondary text-on-secondary px-4 py-1 rounded-full font-bold text-xs mb-6 animate-pulse">
                SEASONAL SPECIAL
              </span>
              <h1 className="text-[48px] leading-[56px] font-bold tracking-tight text-white mb-6">
                Fall/Winter Readiness
              </h1>
              <p className="text-[18px] leading-[28px] text-outline-variant mb-10">
                Don't get caught in the cold. Ensure your vehicle is prepared for the harsh Ontario winter with our precision diagnostic checks and changeover services.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 flex flex-col items-center text-center">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-4xl mb-2">ac_unit</span>
                  <span className="text-white font-bold text-body-md">Winter Tire Changeover</span>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 flex flex-col items-center text-center">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-4xl mb-2">battery_charging_full</span>
                  <span className="text-white font-bold text-body-md">Battery Performance Test</span>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 flex flex-col items-center text-center">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-4xl mb-2">shield</span>
                  <span className="text-white font-bold text-body-md">Rust Management</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/book"
                  className="bg-secondary text-on-secondary px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all shadow-lg active:scale-95"
                >
                  Schedule Service Now
                </Link>
                <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all">
                  View Winter Packages
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Service Scope */}
        <section id="services" className="py-24 bg-surface">
          <div className="max-w-[1280px] mx-auto px-4 md:px-[64px] text-center">
            <h2 className="text-[32px] leading-[40px] font-bold tracking-tight mb-4">
              Precision Care for Every Drive
            </h2>
            <p className="text-[18px] leading-[28px] text-on-surface-variant max-w-3xl mx-auto mb-16">
              Full-Service Mechanical, Diagnostics &amp; Tires for All Makes &amp; Models — Domestic, Imports, Hybrids, and EVs.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Bento Card 1 */}
              <div className="md:col-span-2 bg-white p-8 rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow group flex flex-col items-start text-left">
                <div className="bg-surface-container p-3 rounded-lg mb-6 group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined text-3xl">precision_manufacturing</span>
                </div>
                <h3 className="text-[24px] leading-[32px] font-semibold mb-3">Mechanical Mastery</h3>
                <p className="text-on-surface-variant mb-6">
                  From engine rebuilds to brake service, our Red Seal technicians handle complex repairs with surgical precision.
                </p>
                <ul className="space-y-2 mb-8 text-sm font-medium">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                    Brake Systems &amp; Rotors
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                    Steering &amp; Suspension
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                    Engine &amp; Transmission
                  </li>
                </ul>
                <div className="mt-auto">
                  <a href="#" className="text-primary font-bold flex items-center gap-2 group-hover:underline">
                    Explore Services <span className="material-symbols-outlined">arrow_forward</span>
                  </a>
                </div>
              </div>

              {/* Bento Card 2 */}
              <div className="md:col-span-2 bg-primary text-on-primary p-8 rounded-xl shadow-lg relative overflow-hidden flex flex-col justify-end min-h-[300px]">
                <div className="absolute top-0 right-0 p-8 opacity-20">
                  <span className="material-symbols-outlined text-9xl">ev_station</span>
                </div>
                <h3 className="text-[24px] leading-[32px] font-semibold mb-3">EV &amp; Hybrid Specialized</h3>
                <p className="text-primary-fixed-dim mb-6">
                  Certified experts in high-voltage systems and battery diagnostics for the next generation of automotive technology.
                </p>
                <span className="inline-block bg-secondary text-on-secondary px-4 py-1 rounded-full text-xs font-bold">
                  Advanced Training
                </span>
              </div>

              {/* Bento Card 3 */}
              <div className="bg-white p-8 rounded-xl border border-outline-variant shadow-sm flex flex-col items-center text-center">
                <div className="bg-surface-container p-3 rounded-lg mb-6">
                  <span className="material-symbols-outlined text-3xl text-primary">tire_repair</span>
                </div>
                <h4 className="font-bold text-lg mb-2">Tire Center</h4>
                <p className="text-on-surface-variant text-sm">Mounting, balancing, and alignment for all seasonal needs.</p>
              </div>

              {/* Bento Card 4 */}
              <div className="bg-white p-8 rounded-xl border border-outline-variant shadow-sm flex flex-col items-center text-center">
                <div className="bg-surface-container p-3 rounded-lg mb-6">
                  <span className="material-symbols-outlined text-3xl text-primary">troubleshoot</span>
                </div>
                <h4 className="font-bold text-lg mb-2">Diagnostic Labs</h4>
                <p className="text-on-surface-variant text-sm">Factory-level scanning for all European and Domestic makes.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section id="about" className="py-20 bg-surface-container-low border-y border-outline-variant">
          <div className="max-w-[1280px] mx-auto px-4 md:px-[64px]">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
              <div className="flex flex-col gap-2">
                <span className="font-bold text-xs text-primary uppercase tracking-widest">WHY JKL AUTOMOBILES?</span>
                <h2 className="text-[32px] leading-[40px] font-bold tracking-tight">
                  Built on Expertise, <br />Backed by Warranty.
                </h2>
              </div>
              <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex flex-col gap-4">
                  <div className="text-primary font-bold text-4xl">24/40</div>
                  <p className="font-bold">Nationwide Warranty</p>
                  <p className="text-on-surface-variant text-sm">
                    24 Months or 40,000 KM coverage across North America for peace of mind.
                  </p>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="text-primary font-bold text-4xl">4.9 ★</div>
                  <p className="font-bold">Google Reviews</p>
                  <p className="text-on-surface-variant text-sm">
                    Based on over 64 verified customer experiences in the London area.
                  </p>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <img
                      className="w-12 h-12 object-contain"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDNjdcuABXsXmUfJbK_7Zpc7O9X5oECdtb7_LAk-zvTGFw9tiZwLFS7nbgn4P5WZdFR2UAhyVumU6HmDR31G4MK_YW5LwcPFrz7szqdPVJLy_mf7TimBuUoFJrdu7G0Kstjjg1GSwcuXf8zJRhv8WjXoOl2u6JVYA0RItdVPr_TdR3tuppVr5qP0NPIRWJU0sFUSh9jHno2hDhlfb912zqFmTwufFTZdIh_-x6GIXIvV4YBv4Qjp2xXohxZkY_hdFDovt1mqbAJvE"
                      alt="Red Seal Certification"
                    />
                    <div className="text-primary font-bold text-xl leading-tight">Red Seal Certified</div>
                  </div>
                  <p className="font-bold">Licensed Masters</p>
                  <p className="text-on-surface-variant text-sm">
                    Every technician on our floor is fully licensed and factory-trained.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DVI Section */}
        <section className="py-24 bg-surface">
          <div className="max-w-[1280px] mx-auto px-4 md:px-[64px]">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="lg:w-1/2">
                <h2 className="text-[32px] leading-[40px] font-bold tracking-tight mb-6">
                  Transparent Digital Inspections (DVI)
                </h2>
                <p className="text-[18px] leading-[28px] text-on-surface-variant mb-8">
                  No more guessing. See what our technicians see with our state-of-the-art digital reports sent directly to your phone.
                </p>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="bg-surface-container text-primary p-2 rounded-lg h-fit">
                      <span className="material-symbols-outlined">photo_camera</span>
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Visual Proof</h4>
                      <p className="text-on-surface-variant text-sm">High-resolution photos and videos of your vehicle's health issues.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-surface-container text-primary p-2 rounded-lg h-fit">
                      <span className="material-symbols-outlined">analytics</span>
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Color-Coded Urgency</h4>
                      <p className="text-on-surface-variant text-sm">Clear Green/Yellow/Red status reporting for easy decision making.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-surface-container text-primary p-2 rounded-lg h-fit">
                      <span className="material-symbols-outlined">cloud_done</span>
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Instant Approval</h4>
                      <p className="text-on-surface-variant text-sm">Review, ask questions, and approve work orders with a single tap.</p>
                    </div>
                  </div>
                </div>
                <button className="mt-12 bg-primary text-on-primary px-8 py-4 rounded-xl font-bold flex items-center gap-3 hover:opacity-90 transition-all active:scale-95">
                  Sample DVI Report <span className="material-symbols-outlined">open_in_new</span>
                </button>
              </div>

              <div className="lg:w-1/2 relative">
                <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
                <div className="space-y-4" ref={dviCardsRef}>
                  <div className="bg-white p-6 rounded-xl shadow-xl border border-outline-variant dvi-card-border-error transform translate-x-4 transition-transform duration-200 cursor-pointer">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xs font-bold text-error bg-error-container px-2 py-0.5 rounded">URGENT ATTENTION</span>
                      <span className="text-on-surface-variant text-xs">ID: #4928</span>
                    </div>
                    <div className="flex gap-4">
                      <img
                        className="w-24 h-24 rounded-lg object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIxBvIl4aNhFqwfalsqjO13OwcmtsO5QEdzwXRMNCeHfir3lN2VlnQEBQyEQngYOGFocpir1DeiZRdF7jGK_aQqDQDFr8bqMJX0qlnGxlWIwt0_u1u-wK33GC6FiiPPYoBkljjtAEUmcg-aoFScY5kubng7YQWUa_M_6TSp38rHN02vrWTUJiprkdP8ZW48k_lYm7aO9ga6B6qZJlwd_DEoLzBnW80x-gU2S0aMglMAu7YrlHOLo0qHFAVtMl3Pwo7E6fZlwUIbmo"
                        alt="Worn brake pads"
                      />
                      <div>
                        <h5 className="font-bold">Brake Pads - Front</h5>
                        <p className="text-xs text-on-surface-variant mb-2">Measured at 2mm. Replacement required for safety.</p>
                        <button className="bg-secondary text-on-secondary text-xs px-3 py-1.5 rounded-full font-bold">
                          Approve $249.00
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-xl shadow-xl border border-outline-variant dvi-card-border-warning -translate-x-4 transition-transform duration-200 cursor-pointer">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xs font-bold text-on-secondary-container bg-secondary-container px-2 py-0.5 rounded text-white">MONITOR SOON</span>
                      <span className="text-on-surface-variant text-xs">ID: #4929</span>
                    </div>
                    <div className="flex gap-4">
                      <img
                        className="w-24 h-24 rounded-lg object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-i7saBAsMz3F7BTHbyqZyJ7ZQRr4BOVjt9TbRS1LN1KopmSIiGtT6DKJvP8JxdMAb42VYfLNdmC2NH2nKZHP9PgPQfhFIK468njNQB8nOjZBdLrq7jC8Bc8GpX6p4M_yZhuCEdfzIWeNC1sFAUtrDKKNAuLul20yk-uHk-skjXT8GCfmH8JsoUWwZdPguZp2d2GFg9UvvtKOAW_1-pfvukFShExDitN709npuQ3nzTX_7VfxdF0m7eOAvloxOg64JoqGIajTylEs"
                        alt="Battery test"
                      />
                      <div>
                        <h5 className="font-bold">Battery Condition</h5>
                        <p className="text-xs text-on-surface-variant mb-2">Cold cranking amps at 65%. Recommended before winter.</p>
                        <button className="border border-outline text-xs px-3 py-1.5 rounded-full font-bold">
                          Remind Me Next Visit
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Get a Quote */}
        <section className="py-24 px-4 md:px-[64px] bg-surface">
          <div className="max-w-[1280px] mx-auto">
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
          </div>
        </section>

        {/* Map & CTA Section */}
        <section id="contact" className="py-24 bg-surface-container-low border-t border-outline-variant overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-4 md:px-[64px] grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-[32px] leading-[40px] font-bold tracking-tight text-on-surface mb-8">
                Conveniently Located in London
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary mt-1">location_on</span>
                  <div>
                    <p className="font-bold text-on-surface">2117 Aldersbrook Rd Unit #4</p>
                    <p className="text-on-surface-variant">London, ON N6G 3X1</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary mt-1">history</span>
                  <div>
                    <p className="font-bold text-on-surface">Secure After-Hours Drop</p>
                    <p className="text-on-surface-variant">Secure after-hours key box available for your convenience.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary mt-1">call</span>
                  <div>
                    <p className="font-bold text-on-surface">Emergency Support</p>
                    <p className="text-on-surface-variant">Concierge booking: +1 519-719-9447</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary mt-1">schedule</span>
                  <div>
                    <p className="font-bold text-on-surface">Service Hours</p>
                    <p className="text-on-surface-variant">Mon – Fri: 8:00 AM – 5:30 PM</p>
                    <p className="text-on-surface-variant">Saturday: 9:00 AM – 2:00 PM</p>
                    <p className="text-on-surface-variant">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="h-80 rounded-xl overflow-hidden border-2 border-primary shadow-lg">
                <iframe
                  src="https://maps.google.com/maps?q=2117+Aldersbrook+Rd+Unit+4,+London,+ON+N6G+3X1&output=embed&z=15"
                  width="100%" height="100%" style={{ border: 0 }}
                  allowFullScreen="" loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Shop location"
                />
              </div>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=2117+Aldersbrook+Rd+Unit+4,+London,+ON+N6G+3X1"
                target="_blank" rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-primary text-on-primary py-4 rounded-xl font-bold text-[16px] hover:opacity-90 transition-all active:scale-[0.98] shadow-md"
              >
                <span className="material-symbols-outlined">directions</span>
                Get Directions
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* FAB */}
      <Link
        to="/book"
        className="fixed bottom-8 right-8 bg-secondary text-on-secondary w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all z-40 group"
      >
        <span className="material-symbols-outlined text-3xl">calendar_month</span>
        <span className="absolute right-full mr-4 bg-inverse-surface text-white px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-sm pointer-events-none">
          Book Now
        </span>
      </Link>
      </div>{/* end desktop wrapper */}
    </div>
  );
}
