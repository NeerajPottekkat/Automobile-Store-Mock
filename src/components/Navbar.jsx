import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const onBookOrQuote = location.pathname === '/book' || location.pathname === '/quote';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Spacer that holds the layout space the fixed header occupies */}
      <div className={`w-full transition-all duration-300 ${scrolled ? 'py-2' : 'py-4'}`} aria-hidden="true">
        <div className="h-9 md:h-11" />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-surface border-b border-outline-variant transition-all duration-300 ${
          scrolled ? 'py-2 shadow-md' : 'py-4 shadow-sm'
        }`}
      >
        <nav className="flex justify-between items-center w-full px-4 md:px-[64px] max-w-[1280px] mx-auto">

          {/* Brand */}
          <Link to="/" className="shrink-0">
            <span className="text-xl md:text-2xl font-bold text-primary tracking-tight">JKL Automobiles</span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className={`text-body-md font-medium transition-colors duration-200 pb-1 ${location.pathname === '/' ? 'text-primary border-b-2 border-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}>Home</Link>
            <Link to="/services" className={`text-body-md font-medium transition-colors duration-200 pb-1 ${location.pathname === '/services' ? 'text-primary border-b-2 border-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}>Services</Link>
            <Link to="/about" className={`text-body-md font-medium transition-colors duration-200 pb-1 ${location.pathname === '/about' ? 'text-primary border-b-2 border-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}>About</Link>
            <Link to="/contact" className={`text-body-md font-medium transition-colors duration-200 pb-1 ${location.pathname === '/contact' ? 'text-primary border-b-2 border-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}>Contact</Link>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-4">
            {/* Desktop: phone + location */}
            <div className="hidden lg:flex flex-col items-end mr-4">
              <div className="flex items-center text-primary font-bold">
                <span className="material-symbols-outlined mr-1 text-base">call</span>
                <span className="text-sm font-semibold tracking-wide">519-719-9447</span>
              </div>
              <div className="flex items-center text-on-surface-variant text-xs">
                <span className="material-symbols-outlined text-sm mr-1">location_on</span>
                <span>London, ON</span>
              </div>
            </div>

            {/* Desktop: Book Appointment button */}
            <Link to="/book" className="hidden md:inline-flex bg-secondary text-on-secondary px-6 py-2 rounded-lg font-bold hover:opacity-90 transition-all active:scale-95 text-body-md">
              Book Appointment
            </Link>

            {/* Mobile: Home icon on /book or /quote, else Book Appt button */}
            {onBookOrQuote ? (
              <Link to="/" className="md:hidden flex items-center justify-center bg-surface-container-high text-primary w-10 h-10 rounded-lg hover:bg-surface-container transition-all active:scale-95">
                <span className="material-symbols-outlined text-[22px]">home</span>
              </Link>
            ) : (
              <Link to="/book" className="md:hidden bg-secondary text-on-secondary px-4 py-2 rounded-lg font-bold hover:opacity-90 transition-all active:scale-95 text-sm whitespace-nowrap">
                Book Appt
              </Link>
            )}
          </div>

        </nav>
      </header>
    </>
  );
}
