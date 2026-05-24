import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function About() {
  return (
    <div className="bg-surface text-on-surface font-sans">
      <Navbar />

      <main>

        {/* ── Hero / Bio ── */}
        <section className="py-24 px-4 md:px-[64px] max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left */}
            <div>
              <span className="text-[12px] font-bold tracking-widest uppercase text-primary mb-4 block">
                Expert Automotive Care
              </span>
              <h1 className="text-[48px] leading-[56px] font-bold tracking-tight text-on-surface mb-6">
                London's Choice for Precision Service
              </h1>
              <p className="text-[18px] leading-[28px] text-on-surface-variant mb-8">
                Founded on the principles of mechanical integrity and local trust, JKL Automobiles has served the community with excellence. Our shop is staffed exclusively by <strong className="text-on-surface">Red Seal Certified technicians</strong> who treat every vehicle like it belongs to our own family. We bridge the gap between traditional craftsmanship and modern diagnostic technology.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-surface-container-low px-4 py-3 rounded-lg border border-outline-variant">
                  <span className="material-symbols-outlined text-primary">verified</span>
                  <span className="font-bold text-on-surface">Red Seal Certified</span>
                </div>
                <div className="flex items-center gap-2 bg-surface-container-low px-4 py-3 rounded-lg border border-outline-variant">
                  <span className="material-symbols-outlined text-primary">handyman</span>
                  <span className="font-bold text-on-surface">Expert Diagnostics</span>
                </div>
              </div>
            </div>

            {/* Right — image + quote overlay */}
            <div className="relative">
              <div className="aspect-video rounded-xl overflow-hidden shadow-xl border border-outline-variant">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC76Ynqk4wYANMXZyrMoKumIPqbi8l-v-Cu-Udyu6wCoCxG14_Klm8WZeOdPnhVEW0FVWNQh_pVZ_FZwid1hLEedOJ4djp_ARsgLlvRPM9bkqNBADIMyUcGIlXUHlHDVOHEzAe0ZjTzoIDxuXgXGAXKs3bbUHeVEXFRIa_ldACOw8NwDN04SIEpu3sUgiTJ76XCaDgTF-DAQZS2063XHLDTA_BrcF132eGLw7gdPTRvCH4c9QZ4HHn7sqoBmSg6x0I9cItpld0IkLE"
                  alt="Professional Auto Shop"
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="absolute -bottom-6 -left-6 p-6 rounded-xl border border-outline-variant shadow-lg hidden md:block max-w-xs"
                style={{ background: 'rgba(255,248,248,0.85)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
              >
                <p className="text-[24px] leading-[32px] font-semibold text-primary italic">"Quality is not an act, it is a habit."</p>
                <p className="text-on-surface-variant mt-2">— The JKL Automobiles Family</p>
              </div>
            </div>

          </div>
        </section>

        {/* ── Warranty / Peace of Mind ── */}
        <section className="bg-primary-container py-24">
          <div className="px-4 md:px-[64px] max-w-[1280px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-[48px] leading-[56px] font-bold tracking-tight text-on-primary mb-4">
                Nationwide Peace of Mind
              </h2>
              <p className="text-[18px] leading-[28px] text-on-primary-container max-w-2xl mx-auto">
                We don't just fix cars; we guarantee our work with one of the most robust protections in the industry.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: 'calendar_month', title: '24-Month Protection', body: 'Every repair we perform is covered for two full years. We stand behind our parts and labor without hesitation.' },
                { icon: 'speed',          title: '40,000 KM Range',     body: 'Whether you\'re commuting in London or driving across the province, our 40,000 KM warranty travels with you.' },
                { icon: 'map',            title: 'Nationwide Network',  body: 'Travel with confidence. Our warranty is honored at over 1,000 affiliated locations across North America.' },
              ].map(({ icon, title, body }) => (
                <div key={title} className="bg-white/10 border border-on-primary-container/20 p-8 rounded-xl hover:-translate-y-1 transition-transform">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-white text-3xl">{icon}</span>
                  </div>
                  <h3 className="text-[24px] leading-[32px] font-semibold text-on-primary mb-2">{title}</h3>
                  <p className="text-on-primary-container">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── DVI / Transparency ── */}
        <section className="py-24 px-4 md:px-[64px] max-w-[1280px] mx-auto overflow-hidden">
          <div className="flex flex-col lg:flex-row gap-16 items-center">

            {/* Phone mockups */}
            <div className="flex-1 order-2 lg:order-1">
              <div className="relative flex gap-4 justify-center">
                {/* Mockup 1 */}
                <div className="w-64 bg-white rounded-[2rem] border-[8px] border-primary-container shadow-2xl overflow-hidden shrink-0 rotate-[-5deg]">
                  <div className="bg-primary p-4 text-white text-center font-bold">Health Report</div>
                  <div className="p-4 space-y-4">
                    <div className="dvi-card-border-error p-3 bg-surface-container-low rounded">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-bold">Brake Pads</span>
                        <span className="text-[10px] bg-error/10 text-error px-2 rounded">Urgent</span>
                      </div>
                      <div className="h-2 bg-surface-container rounded-full overflow-hidden">
                        <div className="w-[15%] h-full bg-error" />
                      </div>
                    </div>
                    <div className="dvi-card-border-warning p-3 bg-surface-container-low rounded">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-bold">Tire Pressure</span>
                        <span className="text-[10px] bg-secondary-container/10 text-secondary px-2 rounded">Monitor</span>
                      </div>
                      <div className="h-2 bg-surface-container rounded-full overflow-hidden">
                        <div className="w-[65%] h-full bg-secondary" />
                      </div>
                    </div>
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdxD9n6Kxr9bSOvrZmpz8gnVwhD0T2Cij5RQxAFQzV8ISvR5B1SAjHCnLdSdoiOl_JXzy7X5SpZks2C4nW93gHyPwDoAdGRPxKa8UmG6TEYtig5ZBRZ-hGGlTvsC-WhE-gfCfIiKZujyylJPqFGQG0nAteDBXrguzecC_Xzsvmx7nKevNRtj0tlYBsdEbtygnHg9DypZafjLoADVNUonR5i6akWivDIT0p4CCYAPz2ZNFPC2MKrH8iFk47w0wl33N2do3tcTikKno"
                      alt="Brake pad inspection"
                      className="rounded-lg w-full h-24 object-cover"
                    />
                  </div>
                </div>
                {/* Mockup 2 */}
                <div className="w-64 bg-white rounded-[2rem] border-[8px] border-primary-container shadow-2xl overflow-hidden shrink-0 translate-y-12 rotate-[5deg]">
                  <div className="bg-primary-container p-4 text-white text-center font-bold">Tech Notes</div>
                  <div className="p-4">
                    <p className="text-[10px] text-on-surface-variant mb-4">"Technician ID: 402 — Observed significant thinning on rear rotors. Safety recommendation: Immediate replacement."</p>
                    <div className="dvi-card-border-success p-3 bg-surface-container-low rounded mb-4">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold">Engine Oil</span>
                        <span className="material-symbols-outlined text-on-tertiary-container text-sm">check_circle</span>
                      </div>
                    </div>
                    <div className="p-4 bg-primary text-white rounded-lg text-center font-bold text-xs">Approve All Recommended Services</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="flex-1 order-1 lg:order-2">
              <span className="text-[12px] font-bold tracking-widest uppercase text-primary mb-4 block">No Surprises</span>
              <h2 className="text-[48px] leading-[56px] font-bold tracking-tight text-on-surface mb-6">
                Digital Vehicle Inspections (DVI)
              </h2>
              <p className="text-[18px] leading-[28px] text-on-surface-variant mb-8">
                We believe you should see what we see. After every diagnostic, you'll receive a comprehensive digital report directly to your phone. It includes:
              </p>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0">camera_alt</span>
                  <div>
                    <strong className="block text-on-surface">High-Res Photos &amp; Video</strong>
                    <span className="text-on-surface-variant">Actual images of your vehicle's components, not stock photos.</span>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0">traffic</span>
                  <div>
                    <strong className="block text-on-surface">Color-Coded Priority</strong>
                    <span className="text-on-surface-variant">Green for healthy, Yellow for monitor, Red for safety concerns.</span>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary shrink-0">edit_document</span>
                  <div>
                    <strong className="block text-on-surface">Instant Approvals</strong>
                    <span className="text-on-surface-variant">Choose which services to perform and sign electronically from anywhere.</span>
                  </div>
                </li>
              </ul>
            </div>

          </div>
        </section>

        {/* ── Find Us ── */}
        <section className="py-24 bg-surface-container-low border-y border-outline-variant">
          <div className="px-4 md:px-[64px] max-w-[1280px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

              {/* Left */}
              <div>
                <h2 className="text-[48px] leading-[56px] font-bold tracking-tight text-on-surface mb-6">Find Us in London</h2>
                <div className="space-y-6 mb-8">
                  <div className="flex gap-4">
                    <span className="material-symbols-outlined text-primary shrink-0">pin_drop</span>
                    <div>
                      <p className="font-bold text-on-surface">Address</p>
                      <p className="text-on-surface-variant">2117 Aldersbrook Rd Unit #4, London, ON N6G 3X1</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="material-symbols-outlined text-primary shrink-0">schedule</span>
                    <div>
                      <p className="font-bold text-on-surface">Service Hours</p>
                      <p className="text-on-surface-variant">Mon – Fri: 8:00 AM – 5:30 PM</p>
                      <p className="text-on-surface-variant">Sat: 9:00 AM – 2:00 PM</p>
                      <p className="text-on-surface-variant">Sunday: Closed</p>
                    </div>
                  </div>
                  <div className="bg-primary/5 border border-primary/20 p-6 rounded-xl">
                    <div className="flex gap-4 mb-2">
                      <span className="material-symbols-outlined text-primary shrink-0">key</span>
                      <p className="font-bold text-on-surface">24/7 After-Hours Key Drop Box</p>
                    </div>
                    <p className="text-on-surface-variant text-sm leading-relaxed">
                      Dropping off for a winter service? Use our secure 24/7 key drop box located at our Aldersbrook Rd location. Simply fill out an envelope, insert your key, and slide it into the vault. We'll text you as soon as we check it in.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right — real map + directions */}
              <div className="flex flex-col gap-4">
                <div className="h-[450px] rounded-xl overflow-hidden border-2 border-primary shadow-md">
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
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
