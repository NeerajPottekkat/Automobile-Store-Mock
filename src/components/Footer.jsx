export default function Footer() {
  return (
    <footer className="bg-inverse-surface text-surface-container-low pt-20 pb-8 border-t border-white/5">
      <div className="max-w-[1280px] mx-auto px-4 md:px-[64px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20">
          <div className="md:col-span-1">
            <span className="font-bold text-2xl text-white mb-6 block">JKL Automobiles</span>
            <p className="text-outline-variant text-sm mb-6 leading-relaxed">
              Red Seal Certified. Providing elite automotive care and digital transparency to the London community since 2012.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all"
              >
                <span className="material-symbols-outlined text-sm">public</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all"
              >
                <span className="material-symbols-outlined text-sm">share</span>
              </a>
            </div>
          </div>

          <div>
            <h5 className="font-bold text-xs text-white mb-6 uppercase tracking-wider">Business Hours</h5>
            <ul className="space-y-3 text-outline-variant text-sm">
              <li className="flex justify-between"><span>Mon - Fri</span> <span className="text-white">8:00 AM - 5:30 PM</span></li>
              <li className="flex justify-between"><span>Saturday</span> <span className="text-white">9:00 AM - 2:00 PM</span></li>
              <li className="flex justify-between"><span>Sunday</span> <span className="text-white">Closed</span></li>
              <li className="pt-2 text-secondary-fixed-dim italic">Holiday Hours: Dec 24-26 Closed</li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-xs text-white mb-6 uppercase tracking-wider">Quick Links</h5>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-outline-variant hover:text-white transition-all">Mechanical Services</a></li>
              <li><a href="#" className="text-outline-variant hover:text-white transition-all">EV &amp; Hybrid</a></li>
              <li><a href="#" className="text-outline-variant hover:text-white transition-all">DVI Reports</a></li>
              <li><a href="#" className="text-outline-variant hover:text-white transition-all">Warranty Info</a></li>
              <li><a href="#" className="text-outline-variant hover:text-white transition-all">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-xs text-white mb-6 uppercase tracking-wider">Contact</h5>
            <p className="text-outline-variant text-sm mb-4">
              2117 Aldersbrook Rd Unit #4<br />
              London, ON N6G 3X1
            </p>
            <p className="text-outline-variant text-sm font-bold mb-1">+1 519-719-9447</p>
            <p className="text-outline-variant text-sm">service@jklautomobiles.ca</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-outline-variant text-xs">
            © 2024 JKL Automobiles. Red Seal Certified. Licensed Automotive Service Provider.
          </p>
        </div>
      </div>
    </footer>
  );
}
