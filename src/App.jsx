import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import Home from './pages/Home';
import BookAppointment from './pages/BookAppointment';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Quote from './pages/Quote';
import About from './pages/About';
import MobileBottomNav from './components/MobileBottomNav';

function ScrollManager() {
  const { pathname } = useLocation();
  const positions = useRef({});

  // Continuously save scroll position for the current page
  useEffect(() => {
    const save = () => { positions.current[pathname] = window.scrollY; };
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, [pathname]);

  // On page change: restore saved position or go to top
  useEffect(() => {
    window.scrollTo(0, positions.current[pathname] ?? 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book" element={<BookAppointment />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/quote" element={<Quote />} />
      </Routes>
      <MobileBottomNav />
    </BrowserRouter>
  );
}

export default App;
