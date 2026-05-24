import { Link, useLocation } from 'react-router-dom';

const DIRECTIONS_URL = 'https://www.google.com/maps/dir/?api=1&destination=2117+Aldersbrook+Rd+Unit+4,+London,+ON+N6G+3X1';

export default function MobileBottomNav() {
  const { pathname } = useLocation();

  const item = (isActive) =>
    isActive
      ? 'flex flex-col items-center justify-center gap-0.5 text-primary'
      : 'flex flex-col items-center justify-center gap-0.5 text-on-surface-variant hover:text-primary transition-colors active:scale-90';

  const label = 'text-[10px] font-bold uppercase tracking-wider';

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-surface/95 backdrop-blur-md border-t border-outline-variant shadow-lg">
      <div className="grid grid-cols-4 w-full h-[68px] max-w-7xl mx-auto">

        {/* Call Shop */}
        <a href="tel:+15197199447" className={item(false)}>
          <span className="material-symbols-outlined text-[24px]">call</span>
          <span className={label}>Call Shop</span>
        </a>

        {/* Directions */}
        <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className={item(false)}>
          <span className="material-symbols-outlined text-[24px]">directions</span>
          <span className={label}>Directions</span>
        </a>

        {/* Book Appt */}
        <Link to="/book" className={item(pathname === '/book')}>
          <span
            className="material-symbols-outlined text-[24px]"
            style={pathname === '/book' ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            calendar_month
          </span>
          <span className={label}>Book Appt</span>
        </Link>

        {/* Free Quote */}
        <Link to="/quote" className={item(pathname === '/quote')}>
          <span
            className="material-symbols-outlined text-[24px]"
            style={pathname === '/quote' ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            request_quote
          </span>
          <span className={label}>Free Quote</span>
        </Link>

      </div>
    </nav>
  );
}
