import { useState } from 'react';
import Navbar from '../components/Navbar';

export default function Quote() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  }

  if (submitted) {
    return (
      <div className="bg-background text-on-surface font-sans min-h-screen pb-32">
        <Navbar />
        <div className="flex flex-col items-center justify-center text-center px-6 py-20">
          <div className="w-20 h-20 bg-tertiary-container rounded-full flex items-center justify-center mb-6 shadow-xl">
            <span className="material-symbols-outlined text-tertiary text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          </div>
          <h2 className="text-[28px] font-bold text-primary mb-2">Request Sent!</h2>
          <p className="text-[16px] text-on-surface-variant max-w-xs mx-auto mb-8">
            Our technicians will review your details and reply with a precise estimate within 24 hours.
          </p>
          <button onClick={() => setSubmitted(false)}
            className="bg-primary text-on-primary font-bold px-10 py-4 rounded-xl shadow-lg active:scale-95 transition-all">
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background text-on-surface font-sans min-h-screen pb-32">
      <Navbar />

      <main className="px-4 pt-6 max-w-2xl mx-auto">

        {/* Hero */}
        <section className="py-3 mb-6">
          <h2 className="text-[28px] leading-[36px] font-bold text-on-surface mb-2">Get a Free Quote</h2>
          <p className="text-[16px] text-on-surface-variant">Tell us what's wrong, and our expert technicians in London will provide a precision estimate.</p>
        </section>

        {/* Form */}
        <section>
          <div className="bg-surface border border-outline-variant/30 rounded-xl p-6" style={{ boxShadow: '0 4px 20px rgba(18,20,23,0.08)' }}>
            <form className="space-y-5" onSubmit={handleSubmit}>

              {/* Contact info */}
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-1">
                  <label className="text-[12px] font-medium text-on-surface-variant ml-1">Full Name</label>
                  <input required className="w-full h-12 px-4 rounded-lg border border-outline-variant bg-white focus:ring-2 focus:ring-primary focus:border-primary transition-all text-[16px] outline-none"
                    placeholder="John Doe" type="text" />
                </div>
                <div className="space-y-1">
                  <label className="text-[12px] font-medium text-on-surface-variant ml-1">Phone Number</label>
                  <input required className="w-full h-12 px-4 rounded-lg border border-outline-variant bg-white focus:ring-2 focus:ring-primary focus:border-primary transition-all text-[16px] outline-none"
                    placeholder="(519) 000-0000" type="tel" />
                </div>
              </div>

              {/* Vehicle */}
              <div className="pt-2 border-t border-outline-variant/20">
                <label className="text-[14px] font-bold text-primary mb-3 block tracking-wide uppercase">Vehicle Information</label>
                <div className="space-y-1">
                  <label className="text-[12px] font-medium text-on-surface-variant ml-1">Year / Make / Model</label>
                  <input required className="w-full h-12 px-4 rounded-lg border border-outline-variant bg-white focus:ring-2 focus:ring-primary focus:border-primary transition-all text-[16px] outline-none"
                    placeholder="e.g. 2018 Honda Civic" type="text" />
                </div>
              </div>

              {/* Issue */}
              <div className="pt-2">
                <div className="space-y-1">
                  <label className="text-[12px] font-medium text-on-surface-variant ml-1">Describe the Issue</label>
                  <textarea required rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-white focus:ring-2 focus:ring-primary focus:border-primary transition-all text-[16px] outline-none resize-none"
                    placeholder="Describe any noises, dashboard lights, or performance issues..." />
                </div>
              </div>

              {/* Submit */}
              <button type="submit" disabled={loading}
                className="w-full h-[56px] bg-primary text-on-primary rounded-lg font-bold text-[20px] shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Quote Request</span>
                    <span className="material-symbols-outlined">send</span>
                  </>
                )}
              </button>

            </form>
          </div>
        </section>

        {/* Trust indicators */}
        <section className="mt-8 flex items-center justify-center gap-6 py-4">
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-tertiary-container text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
            <span className="text-[12px] text-on-surface-variant mt-1">Licensed Techs</span>
          </div>
          <div className="h-8 w-px bg-outline-variant/30" />
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-tertiary-container text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>timer</span>
            <span className="text-[12px] text-on-surface-variant mt-1">24hr Turnaround</span>
          </div>
          <div className="h-8 w-px bg-outline-variant/30" />
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-tertiary-container text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
            <span className="text-[12px] text-on-surface-variant mt-1">London Local</span>
          </div>
        </section>

      </main>
    </div>
  );
}
