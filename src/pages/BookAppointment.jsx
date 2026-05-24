import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

/* ── Mobile-only sub-components ─────────────────────────────────────── */
const MOBILE_SERVICES = [
  { icon: 'oil_barrel',              cat: 'Maintenance', label: 'Synthetic Oil & Filter Change' },
  { icon: 'minor_crash',             cat: 'Brakes',      label: 'Brake Pad Replacement' },
  { icon: 'monitoring',              cat: 'Inspection',  label: 'Full Vehicle Diagnostic' },
  { icon: 'tire_repair',             cat: 'Tires',       label: 'Tire Rotation & Balance' },
  { icon: 'ac_unit',                 cat: 'HVAC',        label: 'A/C Diagnostic & Recharge' },
  { icon: 'electric_car',            cat: 'EV / Hybrid', label: 'EV Battery Health Check' },
];

const MOBILE_TIMES = ['08:00 AM', '09:30 AM', '11:00 AM', '01:30 PM', '03:00 PM'];

function MobileCalendar({ selected, onSelect }) {
  const [view, setView] = useState(new Date());
  const y = view.getFullYear(), m = view.getMonth();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const firstDay    = new Date(y, m, 1).getDay();
  const today       = new Date(); today.setHours(0,0,0,0);
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const cells = [...Array(firstDay).fill(null), ...Array.from({length:daysInMonth},(_,i)=>i+1)];
  const fmt = d => `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
  const isPast = d => new Date(y,m,d) < today;
  const isSel  = d => selected === fmt(d);
  return (
    <div className="bg-white border border-outline-variant rounded-xl p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <span className="font-bold text-primary text-[15px]">{months[m]} {y}</span>
        <div className="flex gap-1">
          <button onClick={()=>setView(new Date(y,m-1))} className="text-on-surface-variant hover:text-primary p-1">
            <span className="material-symbols-outlined text-[20px]">chevron_left</span>
          </button>
          <button onClick={()=>setView(new Date(y,m+1))} className="text-on-surface-variant hover:text-primary p-1">
            <span className="material-symbols-outlined text-[20px]">chevron_right</span>
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-on-surface-variant mb-2">
        {['S','M','T','W','T','F','S'].map((d,i)=><div key={i}>{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((d,i) => (
          <div key={i} className="flex items-center justify-center">
            {d ? (
              <button disabled={isPast(d)} onClick={()=>onSelect(fmt(d))}
                className={`w-8 h-8 text-sm rounded-lg font-medium transition-all ${
                  isPast(d) ? 'text-outline-variant cursor-not-allowed' :
                  isSel(d)  ? 'bg-primary text-white font-bold' :
                  'hover:bg-primary-container/20 text-on-surface'
                }`}>{d}</button>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

const STEPS = [
  { id: 1, label: 'VEHICLE' },
  { id: 2, label: 'SERVICE' },
  { id: 3, label: 'TIME' },
  { id: 4, label: 'CONFIRM' },
];

const SERVICE_TYPES = [
  { icon: 'oil_barrel',            label: 'OIL SERVICE' },
  { icon: 'minor_crash',           label: 'BRAKE CHECK' },
  { icon: 'ac_unit',               label: 'HVAC DIAG' },
  { icon: 'electric_car',          label: 'EV SERVICE' },
  { icon: 'tire_repair',           label: 'TIRE SERVICE' },
  { icon: 'build',                 label: 'GENERAL REPAIR' },
  { icon: 'battery_charging_full', label: 'BATTERY TEST' },
  { icon: 'settings',              label: 'FULL INSPECTION' },
];

const TIME_WINDOWS = [
  'Early Morning (8AM – 10AM)',
  'Midday (10AM – 2PM)',
  'Late Afternoon (2PM – 5PM)',
];

const REVIEWS = [
  { initials: 'JW', name: 'James Whitaker', stars: 5,
    text: '"The DVI report was eye-opening. I\'ve never seen such transparency from a mechanic. Professional and thorough service every time."' },
  { initials: 'SK', name: 'Sarah K.', stars: 4.5,
    text: '"Texted them about a weird noise, got a quote in 5 minutes and booked same day. Easiest car repair experience I\'ve ever had."' },
  { initials: 'RM', name: 'Raj M.', stars: 5,
    text: '"Red Seal certified techs who actually explain what they\'re doing. The 24/40 warranty seals the deal. My whole family brings their cars here."' },
];

function StarRating({ rating }) {
  return (
    <div className="flex text-secondary">
      {[1,2,3,4,5].map(i => (
        <span key={i} className="material-symbols-outlined text-lg"
          style={{ fontVariationSettings: `'FILL' ${i <= Math.floor(rating) ? 1 : i - 0.5 === rating ? 1 : 0}` }}>
          {i - 0.5 === rating ? 'star_half' : 'star'}
        </span>
      ))}
    </div>
  );
}

function formatDate(d) {
  if (!d) return '—';
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const [y, m, day] = d.split('-');
  return `${months[parseInt(m)-1]} ${parseInt(day)}, ${y}`;
}

function NavButton({ children, onClick, disabled, left }) {
  if (left) return (
    <button onClick={onClick}
      className="flex items-center gap-1.5 px-6 py-2.5 rounded-lg font-bold border border-outline text-on-surface-variant hover:bg-surface-container transition-all text-sm">
      <span className="material-symbols-outlined text-base">arrow_back</span> {children}
    </button>
  );
  return (
    <button onClick={onClick} disabled={disabled}
      className={`flex items-center gap-1.5 px-8 py-2.5 rounded-lg font-bold text-sm transition-all ${
        disabled
          ? 'bg-surface-container text-on-surface-variant cursor-not-allowed'
          : 'bg-secondary text-on-secondary hover:opacity-90 shadow-lg shadow-secondary/20 active:scale-95'
      }`}>
      {children} <span className="material-symbols-outlined text-base">arrow_forward</span>
    </button>
  );
}

export default function BookAppointment() {
  const [step, setStep]           = useState(1);
  const [confirmed, setConfirmed] = useState(false);
  const [reviewIdx, setReviewIdx] = useState(0);

  const [year, setYear]   = useState('');
  const [make, setMake]   = useState('');
  const [model, setModel] = useState('');

  const [search, setSearch]                       = useState('');
  const [selectedServices, setSelectedServices]   = useState(new Set());
  const [shuttle, setShuttle]                     = useState(false);
  const [loaner, setLoaner]                       = useState(false);

  const [date, setDate]             = useState('');
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[0]);

  // Mobile-specific state
  const [mobileStep, setMobileStep]   = useState(1);
  const [mobileConfirmed, setMobileConfirmed] = useState(false);
  const [mobileServices, setMobileServices]   = useState(new Set());
  const [mobileTime, setMobileTime]   = useState('');
  const toggleMobileService = (label) => setMobileServices(prev => {
    const n = new Set(prev); n.has(label) ? n.delete(label) : n.add(label); return n;
  });
  const mobileCanNext1 = year.trim() && make.trim() && model.trim();
  const mobileCanNext2 = mobileServices.size > 0;
  const mobileCanConfirm = date !== '' && mobileTime !== '';

  // ── Animated height refs ──────────────────────────────────────────────────
  const animRef  = useRef(null);   // wraps just the step content area
  const prevH    = useRef(null);   // height captured before state change

  // Capture height, THEN change state
  function goToStep(n) {
    if (animRef.current) prevH.current = animRef.current.offsetHeight;
    setStep(n);
  }
  function doConfirm() {
    if (animRef.current) prevH.current = animRef.current.offsetHeight;
    setConfirmed(true);
  }
  function resetAll() {
    if (animRef.current) prevH.current = animRef.current.offsetHeight;
    setStep(1); setConfirmed(false);
    setYear(''); setMake(''); setModel('');
    setSelectedServices(new Set()); setSearch('');
    setShuttle(false); setLoaner(false);
    setDate(''); setTimeWindow(TIME_WINDOWS[0]);
  }

  // After React updates the DOM, animate from prevH → new scrollHeight
  useLayoutEffect(() => {
    const el = animRef.current;
    if (!el || prevH.current === null) return;

    const from = prevH.current;
    prevH.current = null;

    // Measure new natural height
    el.style.transition = 'none';
    el.style.height     = 'auto';
    const to = el.scrollHeight;

    if (Math.abs(from - to) < 2) return;

    // Snap to old height, force reflow, then animate
    el.style.overflow   = 'hidden';
    el.style.height     = `${from}px`;
    void el.offsetHeight; // force reflow

    requestAnimationFrame(() => {
      el.style.transition = 'height 0.38s cubic-bezier(0.4, 0, 0.2, 1)';
      el.style.height     = `${to}px`;

      const onEnd = () => {
        el.style.height     = 'auto';
        el.style.overflow   = '';
        el.style.transition = '';
        el.removeEventListener('transitionend', onEnd);
      };
      el.addEventListener('transitionend', onEnd);
    });
  }, [step, confirmed]);

  // ── Auto-rotate reviews every 8 s ────────────────────────────────────────
  useEffect(() => {
    const t = setInterval(() => setReviewIdx(i => (i + 1) % REVIEWS.length), 8000);
    return () => clearInterval(t);
  }, []);

  function toggleService(label) {
    setSelectedServices(prev => {
      const next = new Set(prev);
      next.has(label) ? next.delete(label) : next.add(label);
      return next;
    });
  }

  const canNext1    = year.trim() && make.trim() && model.trim();
  const canNext2    = selectedServices.size > 0;
  const canNext3    = date !== '';
  const serviceList = [...selectedServices].join(', ');

  const stepSubtitle = {
    1: 'Tell us about your vehicle to get started.',
    2: 'Select one or more services — or describe your issue below.',
    3: 'Pick a date and time that works for you.',
    4: 'Everything look right? Confirm to lock it in.',
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="bg-background text-on-background font-sans">
      <Navbar />

      {/* ── MOBILE LAYOUT ── */}
      <div className="md:hidden pb-32 min-h-screen">
        <main className="px-4 pt-6 max-w-xl mx-auto">

          {/* Progress stepper */}
          {!mobileConfirmed && (
            <div className="flex justify-between items-center mb-8 px-2">
              {[{n:1,label:'Vehicle'},{n:2,label:'Service'},{n:3,label:'Details'}].map(({n,label},i,arr) => (
                <div key={n} className="flex items-center flex-1 last:flex-none">
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                      mobileStep > n ? 'bg-tertiary-container text-on-tertiary-container' :
                      mobileStep === n ? 'bg-primary text-on-primary' :
                      'bg-surface-container-high text-on-surface-variant'}`}>
                      {mobileStep > n ? <span className="material-symbols-outlined text-sm">check</span> : n}
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${mobileStep >= n ? 'text-primary' : 'text-on-surface-variant'}`}>{label}</span>
                  </div>
                  {i < arr.length - 1 && <div className={`flex-1 h-[2px] mx-2 mb-4 ${mobileStep > n ? 'bg-primary' : 'bg-outline-variant/30'}`} />}
                </div>
              ))}
            </div>
          )}

          {/* Step 1: Vehicle Identity */}
          {!mobileConfirmed && mobileStep === 1 && (
            <div>
              <div>
                <div className="mb-5">
                  <h2 className="text-[26px] leading-[34px] font-bold text-primary mb-1">Vehicle Identity</h2>
                  <p className="text-[14px] text-on-surface-variant">Tell us what you're driving so our experts can prepare.</p>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold text-on-surface-variant mb-1 ml-1 uppercase tracking-widest">Year</label>
                    <input className="w-full bg-white border border-outline-variant rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none text-[16px]"
                      placeholder="e.g. 2022" type="number" value={year} onChange={e => setYear(e.target.value)} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-on-surface-variant mb-1 ml-1 uppercase tracking-widest">Make</label>
                      <input className="w-full bg-white border border-outline-variant rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none text-[16px]"
                        placeholder="e.g. BMW" type="text" value={make} onChange={e => setMake(e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-on-surface-variant mb-1 ml-1 uppercase tracking-widest">Model</label>
                      <input className="w-full bg-white border border-outline-variant rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none text-[16px]"
                        placeholder="e.g. M340i" type="text" value={model} onChange={e => setModel(e.target.value)} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <button disabled={!mobileCanNext1} onClick={() => { setMobileStep(2); window.scrollTo({top:0}); }}
                  className={`flex items-center gap-2 font-bold px-8 py-4 rounded-xl shadow-lg active:scale-95 transition-all ${mobileCanNext1 ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant cursor-not-allowed'}`}>
                  Select Services <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Service Menu */}
          {!mobileConfirmed && mobileStep === 2 && (
            <div>
              <div className="mb-6">
                <h2 className="text-[28px] leading-[36px] font-bold text-primary mb-2">Service Menu</h2>
                <p className="text-[16px] text-on-surface-variant">Select the maintenance or repair services your vehicle requires.</p>
              </div>
              <div className="flex flex-col gap-3">
                {MOBILE_SERVICES.map(({icon,cat,label}) => {
                  const active = mobileServices.has(label);
                  return (
                    <div key={label} onClick={() => toggleMobileService(label)}
                      className={`p-4 bg-white border rounded-xl flex items-center gap-4 cursor-pointer transition-all active:scale-[0.98] ${active ? 'border-primary bg-primary/5' : 'border-outline-variant hover:border-primary'}`}>
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${active ? 'bg-primary text-white' : 'bg-primary-container/20 text-primary'}`}>
                        <span className="material-symbols-outlined">{icon}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-bold text-secondary uppercase tracking-tighter">{cat}</p>
                        <h3 className="font-semibold text-[15px] text-on-surface leading-tight">{label}</h3>
                      </div>
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-all ${active ? 'bg-primary border-primary' : 'border-outline-variant'}`}>
                        {active && <span className="material-symbols-outlined text-white text-[13px]">check</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-8">
                <h3 className="text-[14px] font-bold text-on-surface mb-4 uppercase tracking-wider">Premium Convenience</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[{icon:'directions_bus',label:'Shuttle Service',state:shuttle,set:setShuttle},{icon:'car_rental',label:'Loaner Car',state:loaner,set:setLoaner}].map(({icon,label,state,set}) => (
                    <div key={label} onClick={() => set(!state)}
                      className={`p-3 border rounded-xl text-center cursor-pointer transition-all active:scale-95 ${state ? 'border-primary bg-primary/5' : 'border-outline-variant'}`}>
                      <span className={`material-symbols-outlined mb-1 ${state ? 'text-primary' : 'text-on-surface-variant'}`}>{icon}</span>
                      <p className="text-xs font-bold text-on-surface">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8 flex justify-between">
                <button onClick={() => { setMobileStep(1); window.scrollTo({top:0}); }}
                  className="border border-primary text-primary font-bold px-6 py-4 rounded-xl flex items-center gap-2 active:scale-95 transition-all">
                  <span className="material-symbols-outlined">arrow_back</span> Back
                </button>
                <button disabled={!mobileCanNext2} onClick={() => { setMobileStep(3); window.scrollTo({top:0}); }}
                  className={`flex items-center gap-2 font-bold px-8 py-4 rounded-xl shadow-lg active:scale-95 transition-all ${mobileCanNext2 ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant cursor-not-allowed'}`}>
                  Pick Time <span className="material-symbols-outlined">event</span>
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Schedule Slot */}
          {!mobileConfirmed && mobileStep === 3 && (
            <div>
              <div className="mb-6">
                <h2 className="text-[28px] leading-[36px] font-bold text-primary mb-2">Schedule Slot</h2>
                <p className="text-[16px] text-on-surface-variant">Select your preferred date and time for service in London, Ontario.</p>
              </div>
              <MobileCalendar selected={date} onSelect={setDate} />
              <div className="grid grid-cols-3 gap-2 mb-8">
                {MOBILE_TIMES.map(t => (
                  <button key={t} onClick={() => setMobileTime(t)}
                    className={`py-3 rounded-lg text-sm font-bold border transition-all active:scale-95 ${mobileTime === t ? 'bg-primary text-white border-primary' : 'border-outline-variant hover:border-primary'}`}>
                    {t}
                  </button>
                ))}
              </div>
              <button disabled={!mobileCanConfirm} onClick={() => setMobileConfirmed(true)}
                className={`w-full py-5 rounded-xl text-lg font-bold flex items-center justify-center gap-3 transition-all active:scale-95 ${mobileCanConfirm ? 'bg-secondary text-on-secondary shadow-lg' : 'bg-surface-container text-on-surface-variant cursor-not-allowed'}`}>
                Confirm Appointment
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              </button>
              <p className="mt-4 text-center text-xs text-on-surface-variant px-4">
                By confirming, you agree to our professional service terms. A technician will contact you shortly.
              </p>
              <div className="mt-6 flex justify-start">
                <button onClick={() => { setMobileStep(2); window.scrollTo({top:0}); }}
                  className="border border-primary text-primary font-bold px-6 py-3 rounded-xl flex items-center gap-2 active:scale-95 transition-all text-sm">
                  <span className="material-symbols-outlined text-[18px]">arrow_back</span> Back
                </button>
              </div>
            </div>
          )}

          {/* Confirmed */}
          {mobileConfirmed && (
            <div className="flex flex-col items-center text-center py-16">
              <div className="w-24 h-24 bg-tertiary-container rounded-full flex items-center justify-center mb-6 shadow-xl">
                <span className="material-symbols-outlined text-tertiary text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              </div>
              <h2 className="text-[28px] font-bold text-primary mb-2">Request Sent!</h2>
              <p className="text-[16px] text-on-surface-variant max-w-xs mx-auto mb-8">
                Our technicians at JKL Automobiles are reviewing your vehicle details. We'll text you a confirmation shortly.
              </p>
              <Link to="/" className="bg-primary text-on-primary font-bold px-10 py-4 rounded-xl shadow-lg active:scale-95 transition-all">
                Go Home
              </Link>
            </div>
          )}

        </main>
      </div>

      {/* ── DESKTOP LAYOUT ── */}
      <div className="hidden md:flex flex-col" style={{ height: 'calc(100vh - 76px)', overflow: 'hidden' }}>

      {/* Main — flex row so sidebar can stretch to full height */}
      <div className="flex-1 min-h-0 px-4 md:px-[64px] py-5 flex gap-5 overflow-hidden">

        {/* LEFT — self-start so form card hugs its own content height */}
        <div className="flex-[8] min-w-0 self-start">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm p-7">

            {/* Static header */}
            <div className="mb-4">
              <h1 className="text-[26px] leading-[34px] font-bold tracking-tight text-on-surface">
                {confirmed ? 'Booking Confirmed!' : 'Schedule Your Visit'}
              </h1>
              {!confirmed && (
                <p className="text-on-surface-variant text-sm mt-1">{stepSubtitle[step]}</p>
              )}
            </div>

            {/* Static progress bar */}
            {!confirmed && (
              <div className="flex items-center mb-6">
                {STEPS.map((s, i) => (
                  <div key={s.id} className="flex items-center flex-1 last:flex-none">
                    <div className="flex flex-col items-center gap-1 shrink-0">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                        step > s.id  ? 'bg-primary text-on-primary'
                        : step===s.id ? 'bg-primary text-on-primary ring-4 ring-primary/20'
                        : 'bg-surface-container text-on-surface-variant'}`}>
                        {step > s.id
                          ? <span className="material-symbols-outlined text-sm">check</span>
                          : s.id}
                      </div>
                      <span className={`text-[11px] font-bold tracking-wider ${step>=s.id ? 'text-primary' : 'text-on-surface-variant'}`}>
                        {s.label}
                      </span>
                    </div>
                    {i < STEPS.length-1 && (
                      <div className={`flex-1 h-[2px] mx-2 mb-5 transition-all duration-300 ${step>s.id ? 'bg-primary' : 'bg-outline-variant'}`} />
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* ── ANIMATED CONTENT AREA ── */}
            <div ref={animRef}>

              {/* STEP 1 */}
              {!confirmed && step === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    {[['YEAR',year,setYear,'e.g. 2022'],['MAKE',make,setMake,'e.g. BMW'],['MODEL',model,setModel,'e.g. M3']].map(([lbl,val,set,ph]) => (
                      <div key={lbl} className="space-y-1.5">
                        <label className="block text-[11px] font-bold tracking-widest text-on-surface-variant uppercase">{lbl}</label>
                        <input className="w-full h-11 px-4 border border-outline rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm transition-all"
                          placeholder={ph} value={val} onChange={e => set(e.target.value)} />
                      </div>
                    ))}
                  </div>
                  {(year||make||model) && (
                    <div className="p-3 bg-surface-container rounded-lg border border-outline-variant flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary text-xl">directions_car</span>
                      <span className="text-sm font-semibold">{[year,make,model].filter(Boolean).join(' ')}</span>
                    </div>
                  )}
                  <div className="flex justify-end pt-1">
                    <NavButton disabled={!canNext1} onClick={() => goToStep(2)}>Next</NavButton>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {!confirmed && step === 2 && (
                <div className="space-y-4">
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl">search</span>
                    <input className="w-full h-11 pl-11 pr-4 border border-outline rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm"
                      placeholder="Describe the issue, e.g. 'squeaking brakes'…"
                      value={search} onChange={e => setSearch(e.target.value)} />
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {SERVICE_TYPES.map(({ icon, label }) => {
                      const active = selectedServices.has(label);
                      return (
                        <button key={label} onClick={() => toggleService(label)}
                          className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all relative ${
                            active ? 'border-secondary bg-secondary/5 text-secondary'
                                   : 'border-outline-variant hover:border-secondary hover:bg-surface-container text-on-surface-variant'}`}>
                          {active && (
                            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-secondary text-on-secondary rounded-full flex items-center justify-center">
                              <span className="material-symbols-outlined text-[10px]">check</span>
                            </span>
                          )}
                          <span className={`material-symbols-outlined text-2xl ${active ? 'text-secondary' : ''}`}>{icon}</span>
                          <span className="text-[10px] font-bold tracking-wide text-center leading-tight">{label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {selectedServices.size > 0 && (
                    <div className="flex flex-wrap gap-2 p-3 bg-surface-container rounded-lg border border-outline-variant">
                      {[...selectedServices].map(s => (
                        <span key={s} className="flex items-center gap-1 text-[11px] font-bold bg-secondary/10 text-secondary px-2.5 py-1 rounded-full">
                          {s}
                          <button onClick={() => toggleService(s)} className="hover:opacity-70">
                            <span className="material-symbols-outlined text-[12px]">close</span>
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      {id:'shuttle',state:shuttle,set:setShuttle,title:'Shuttle Service',sub:'Free within 15km'},
                      {id:'loaner', state:loaner, set:setLoaner, title:'Loaner Car',      sub:'Subject to availability'},
                    ].map(({id,state,set,title,sub}) => (
                      <div key={id} onClick={() => set(!state)}
                        className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                          state ? 'bg-secondary/5 border-secondary' : 'border-outline-variant hover:border-secondary'}`}>
                        <div className={`w-5 h-5 border-2 rounded flex items-center justify-center shrink-0 transition-all ${state ? 'bg-secondary border-secondary' : 'border-outline-variant'}`}>
                          {state && <span className="material-symbols-outlined text-white text-xs">check</span>}
                        </div>
                        <div>
                          <p className="font-bold text-on-surface text-sm">{title}</p>
                          <p className="text-xs text-on-surface-variant">{sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between pt-1">
                    <NavButton left onClick={() => goToStep(1)}>Back</NavButton>
                    <NavButton disabled={!canNext2} onClick={() => goToStep(3)}>Next</NavButton>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {!confirmed && step === 3 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-bold tracking-widest text-on-surface-variant uppercase">Preferred Date</label>
                      <input className="w-full h-11 px-4 border border-outline rounded-lg focus:border-primary outline-none text-sm"
                        type="date" value={date} onChange={e => setDate(e.target.value)} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-bold tracking-widest text-on-surface-variant uppercase">Preferred Window</label>
                      <select className="w-full h-11 px-4 border border-outline rounded-lg focus:border-primary outline-none bg-surface-container-lowest text-sm"
                        value={timeWindow} onChange={e => setTimeWindow(e.target.value)}>
                        {TIME_WINDOWS.map(w => <option key={w}>{w}</option>)}
                      </select>
                    </div>
                  </div>
                  {date && (
                    <div className="p-4 bg-surface-container rounded-xl border border-outline-variant flex items-center gap-4">
                      <div className="bg-primary text-on-primary w-12 h-12 rounded-lg flex flex-col items-center justify-center shrink-0">
                        <span className="text-[9px] font-bold uppercase">{new Date(date+'T12:00:00').toLocaleString('en',{month:'short'})}</span>
                        <span className="text-lg font-bold leading-none">{new Date(date+'T12:00:00').getDate()}</span>
                      </div>
                      <div>
                        <p className="font-bold text-on-surface">{formatDate(date)}</p>
                        <p className="text-sm text-on-surface-variant">{timeWindow}</p>
                      </div>
                    </div>
                  )}
                  <div className="flex justify-between pt-1">
                    <NavButton left onClick={() => goToStep(2)}>Back</NavButton>
                    <NavButton disabled={!canNext3} onClick={() => goToStep(4)}>Review Booking</NavButton>
                  </div>
                </div>
              )}

              {/* STEP 4 */}
              {!confirmed && step === 4 && (
                <div className="space-y-3">
                  {[
                    {icon:'directions_car', label:'Vehicle',     main:`${year} ${make} ${model}`},
                    {icon:'build',          label:'Service',     main:serviceList,
                      extra:(shuttle||loaner) && (
                        <div className="flex gap-2 mt-1.5">
                          {shuttle && <span className="text-[11px] font-bold bg-secondary/10 text-secondary px-2.5 py-0.5 rounded-full">Shuttle</span>}
                          {loaner  && <span className="text-[11px] font-bold bg-secondary/10 text-secondary px-2.5 py-0.5 rounded-full">Loaner Car</span>}
                        </div>
                      )},
                    {icon:'calendar_month', label:'Appointment', main:formatDate(date), sub:timeWindow},
                    {icon:'location_on',    label:'Location',    main:'2117 Aldersbrook Rd Unit #4', sub:'London, ON N6G 3X1'},
                  ].map(({icon,label,main,sub,extra}) => (
                    <div key={label} className="flex items-start gap-4 p-4 bg-surface-container rounded-xl border border-outline-variant">
                      <div className="bg-primary/10 text-primary w-10 h-10 rounded-lg flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-lg">{icon}</span>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold tracking-widest text-on-surface-variant uppercase mb-0.5">{label}</p>
                        <p className="font-bold text-on-surface">{main}</p>
                        {sub   && <p className="text-sm text-on-surface-variant">{sub}</p>}
                        {extra}
                      </div>
                    </div>
                  ))}
                  <div className="flex justify-between pt-2">
                    <NavButton left onClick={() => goToStep(3)}>Back</NavButton>
                    <button onClick={doConfirm}
                      className="flex items-center gap-2 bg-secondary text-on-secondary px-8 py-2.5 rounded-lg font-bold hover:opacity-90 shadow-lg shadow-secondary/20 transition-all active:scale-95 text-sm">
                      <span className="material-symbols-outlined text-lg">check_circle</span>
                      Confirm Booking
                    </button>
                  </div>
                </div>
              )}

              {/* CONFIRMED */}
              {confirmed && (
                <div className="text-center py-4">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="material-symbols-outlined text-on-primary text-3xl" style={{fontVariationSettings:"'FILL' 1"}}>check_circle</span>
                  </div>
                  <h2 className="text-2xl font-bold text-on-surface mb-1">You're all set!</h2>
                  <p className="text-on-surface-variant text-sm mb-5">Our team will confirm within 30 minutes during business hours.</p>
                  <div className="max-w-sm mx-auto space-y-2 text-left mb-6">
                    {[['Vehicle',`${year} ${make} ${model}`],['Service',serviceList],['Date',formatDate(date)],['Time',timeWindow]].map(([k,v]) => (
                      <div key={k} className="flex justify-between p-3 bg-surface-container rounded-lg">
                        <span className="text-on-surface-variant text-sm">{k}</span>
                        <span className="font-bold text-sm text-right max-w-[60%]">{v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-3 justify-center">
                    <Link to="/" className="px-6 py-2.5 border border-outline rounded-lg font-bold text-on-surface-variant hover:bg-surface-container transition-all text-sm">Go Home</Link>
                    <button onClick={resetAll} className="px-6 py-2.5 bg-primary text-on-primary rounded-lg font-bold hover:opacity-90 transition-all text-sm">Book Another</button>
                  </div>
                </div>
              )}

            </div>{/* end animRef */}
          </div>
        </div>

        {/* RIGHT — stretches to full flex height */}
        <aside className="flex-[4] flex flex-col gap-4">

          {/* Quick Quote — flex-1 so it fills remaining space between reviews+DVI */}
          <div className="flex-1 bg-primary-container rounded-xl p-6 border border-primary/20 flex flex-col">
            {/* Icon + heading */}
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-primary/20 text-primary w-11 h-11 rounded-lg flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined">smartphone</span>
              </div>
              <div>
                <p className="font-bold text-on-primary text-base leading-tight">Need a Quick Quote?</p>
                <p className="text-on-primary-container text-sm mt-1 leading-snug">
                  Describe your issue and get a remote estimate from our techs — no visit needed.
                </p>
              </div>
            </div>

            {/* SMS number — grows to fill space */}
            <div className="flex-1 flex flex-col justify-center">
              <div className="bg-white/10 rounded-xl p-5 border border-white/10 text-center space-y-1">
                <p className="text-[11px] font-bold tracking-widest text-on-primary-container uppercase">SMS Diagnostics</p>
                <p className="text-xl font-bold text-on-primary tracking-wide">+1 519-719-9447</p>
                <p className="text-xs text-on-primary-container/70">Response under 30 min during business hours</p>
              </div>
            </div>

            {/* CTA button — styled identical to nav "Book Appointment" */}
            <Link
              to="/services#quote"
              className="mt-5 w-full flex items-center justify-center gap-2 bg-secondary text-on-secondary px-6 py-2.5 rounded-lg font-bold hover:opacity-90 active:scale-95 transition-all text-sm"
            >
              Get a Free Quote
            </Link>
          </div>

          {/* Reviews carousel — auto height */}
          <div className="bg-white border border-outline-variant rounded-xl p-5 shadow-sm">
            <h3 className="text-[11px] font-bold tracking-widest text-secondary uppercase mb-3">Customer Experiences</h3>
            <div key={reviewIdx} className="space-y-3">
              <StarRating rating={REVIEWS[reviewIdx].stars} />
              <p className="italic text-on-surface text-sm leading-relaxed">{REVIEWS[reviewIdx].text}</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center font-bold text-xs shrink-0">
                  {REVIEWS[reviewIdx].initials}
                </div>
                <span className="font-bold text-sm">{REVIEWS[reviewIdx].name}</span>
              </div>
            </div>
            <div className="flex justify-center gap-1.5 mt-4">
              {REVIEWS.map((_,i) => (
                <button key={i} onClick={() => setReviewIdx(i)}
                  className={`rounded-full transition-all duration-300 ${i===reviewIdx ? 'w-5 h-2 bg-primary' : 'w-2 h-2 bg-outline-variant hover:bg-outline'}`} />
              ))}
            </div>
          </div>


        </aside>
      </div>
      </div>{/* end desktop wrapper */}
    </div>
  );
}
