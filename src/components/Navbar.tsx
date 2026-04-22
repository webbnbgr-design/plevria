import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone } from "lucide-react";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { title: "Αρχική", href: "#" },
    { title: "Υπηρεσίες", href: "#services" },
    { title: "Το Γραφείο", href: "#about" },
    { title: "Επικοινωνία", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <span className={`font-serif text-2xl tracking-tight transition-colors ${
            isScrolled ? "text-brand-slate" : "text-brand-slate"
          }`}>
            Μαίρη Πλευριά-Σακκά
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-brand-gold font-medium">
            Δικηγορικό Γραφείο
          </span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a
              key={link.title}
              href={link.href}
              className="text-sm font-medium text-brand-slate hover:text-brand-gold transition-colors relative group"
            >
              {link.title}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="tel:2721082850"
            className="flex items-center gap-2 bg-brand-gold text-white px-5 py-2.5 rounded-none text-sm font-medium hover:bg-brand-slate transition-all duration-300 shadow-lg shadow-brand-gold/20"
          >
            <Phone className="w-4 h-4" />
            27210 82850
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-brand-slate"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          id="mobile-menu-toggle"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-serif text-brand-slate hover:text-brand-gold"
                >
                  {link.title}
                </a>
              ))}
              <a
                href="tel:2721082850"
                className="flex items-center gap-3 text-brand-gold font-medium pt-4 border-t border-slate-100"
              >
                <Phone className="w-5 h-5" />
                27210 82850
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
