import { Link } from 'react-router-dom';
import { Zap, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-[#0a0a1a] to-[#000000] border-t border-[var(--glass-border)] mt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-8 h-8 text-[var(--neon-green)]" fill="currentColor" />
              <span className="text-2xl font-bold neon-text">Parkeze</span>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Smart parking solutions powered by AI. Park smarter, move faster.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-[var(--neon-green)] hover:text-black transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-[var(--neon-cyan)] hover:text-black transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-[var(--neon-green)] hover:text-black transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-[var(--neon-blue)] hover:text-black transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[var(--neon-cyan)]">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-[var(--neon-green)] transition-colors text-sm">Home</Link></li>
              <li><Link to="/live-parking" className="text-gray-400 hover:text-[var(--neon-green)] transition-colors text-sm">Live Parking</Link></li>
              <li><Link to="/book-slot" className="text-gray-400 hover:text-[var(--neon-green)] transition-colors text-sm">Book Slot</Link></li>
              <li><Link to="/features" className="text-gray-400 hover:text-[var(--neon-green)] transition-colors text-sm">Features</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[var(--neon-cyan)]">Services</h3>
            <ul className="space-y-2">
              <li><Link to="/fastag" className="text-gray-400 hover:text-[var(--neon-green)] transition-colors text-sm">FASTag Entry</Link></li>
              <li><Link to="/ev-charging" className="text-gray-400 hover:text-[var(--neon-green)] transition-colors text-sm">EV Charging</Link></li>
              <li><Link to="/ai-recommendation" className="text-gray-400 hover:text-[var(--neon-green)] transition-colors text-sm">AI Recommendations</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[var(--neon-cyan)]">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-[var(--neon-green)]" />
                hello@parkeze.com
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-[var(--neon-green)]" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-[var(--neon-green)]" />
                Smart City, AI District
              </li>
            </ul>
          </div>
        </div>

        {/* App Store Buttons */}
        <div className="mt-12 pt-8 border-t border-[var(--glass-border)] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex gap-4">
            <button className="glass-card px-6 py-3 rounded-lg hover:glow-border transition-all flex items-center gap-3">
              <div className="w-8 h-8 bg-[var(--neon-green)] rounded-lg flex items-center justify-center text-black">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
              </div>
              <div className="text-left">
                <div className="text-xs text-gray-400">Download on the</div>
                <div className="text-sm font-semibold text-white">App Store</div>
              </div>
            </button>
            <button className="glass-card px-6 py-3 rounded-lg hover:glow-border transition-all flex items-center gap-3">
              <div className="w-8 h-8 bg-[var(--neon-cyan)] rounded-lg flex items-center justify-center text-black">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                </svg>
              </div>
              <div className="text-left">
                <div className="text-xs text-gray-400">Get it on</div>
                <div className="text-sm font-semibold text-white">Google Play</div>
              </div>
            </button>
          </div>

          <div className="text-gray-500 text-sm">
            © 2026 Parkeze. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
