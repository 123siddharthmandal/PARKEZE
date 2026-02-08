import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Menu, X, Zap, LogIn, Ticket } from "lucide-react";
import { useClerk, useUser, UserButton } from "@clerk/clerk-react";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Live Parking", path: "/live-parking" },
  { name: "Book Slot", path: "/book-slot" },
  { name: "FASTag", path: "/fastag" },
  { name: "EV Charging", path: "/ev-charging" },
  { name: "AI Recommendation", path: "/ai-recommendation" },
  { name: "Features", path: "/features" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const { user } = useUser();
  const { openSignIn } = useClerk();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 ${
        isScrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="glass-card flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-[var(--neon-green)]" />
            <span className="text-2xl font-bold neon-text">Parkeze</span>
          </Link>

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <span
                  className={`text-sm ${
                    location.pathname === item.path
                      ? "text-[var(--neon-green)]"
                      : "text-gray-300 hover:text-[var(--neon-cyan)]"
                  }`}
                >
                  {item.name}
                </span>
              </Link>
            ))}

            {!user ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => openSignIn()}
                className="neon-glow px-5 py-2 rounded-full text-black font-semibold flex items-center gap-2"
              >
                <LogIn size={18} />
                Login
              </motion.button>
            ) : (
              <UserButton
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    avatarBox: "w-9 h-9",
                  },
                }}
              />
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-gray-300"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
