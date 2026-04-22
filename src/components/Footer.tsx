import { Facebook, Instagram, Phone, MapPin, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-brand-slate text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex flex-col mb-6">
              <span className="font-serif text-3xl tracking-tight text-white">
                Μαίρη Πλευριά-Σακκά
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-brand-gold font-medium">
                Δικηγορικό Γραφείο
              </span>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed mb-8">
              Παροχή εξειδικευμένων νομικών υπηρεσιών με συνέπεια, επαγγελματισμό και απόλυτη σεβασμό στον εντολέα. Στην υπηρεσία της δικαιοσύνης στην Καλαμάτα.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-brand-gold transition-all">
                <Facebook className="w-5 h-5 text-slate-400 hover:text-brand-gold" />
              </a>
              <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-brand-gold transition-all">
                <Instagram className="w-5 h-5 text-slate-400 hover:text-brand-gold" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6 text-white italic">Γρήγοροι Σύνδεσμοι</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-brand-gold transition-colors">Αρχική</a></li>
              <li><a href="#services" className="hover:text-brand-gold transition-colors">Υπηρεσίες</a></li>
              <li><a href="#about" className="hover:text-brand-gold transition-colors">Το Γραφείο</a></li>
              <li><a href="#contact" className="hover:text-brand-gold transition-colors">Επικοινωνία</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6 text-white italic">Στοιχεία</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-gold" />
                <a href="tel:2721082850" className="hover:text-white">27210 82850</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-gold flex-shrink-0 mt-1" />
                <span>Αντωνοπούλου 10, <br /> Καλαμάτα, 24100</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-gold" />
                <a href="mailto:info@lawplevria.gr" className="hover:text-white italic">info@lawplevria.gr</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-[10px] uppercase tracking-widest font-bold">
          <p>© {new Date().getFullYear()} Mary Plevria-Sakka Law Office. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
