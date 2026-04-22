import { motion } from "motion/react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-brand-paper relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-gold font-medium uppercase tracking-[0.3em] text-xs">Επικοινωνία</span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-slate mt-4">
            Στοιχεία <span className="italic">Επικοινωνίας</span>
          </h2>
          <p className="text-slate-600 mt-6 max-w-2xl mx-auto">
            Βρισκόμαστε στην καρδιά της Καλαμάτας, έτοιμοι να σας προσφέρουμε τη νομική υποστήριξη που χρειάζεστε. Μπορείτε να επικοινωνήσετε μαζί μας τηλεφωνικά για τον προγραμματισμό του ραντεβού σας.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mb-20">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="bg-white p-10 shadow-xl border-b-4 border-brand-gold text-center group"
          >
             <div className="w-16 h-16 bg-brand-paper rounded-full flex items-center justify-center text-brand-gold mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Phone className="w-7 h-7" />
             </div>
             <h4 className="font-serif text-xl text-brand-slate mb-4">Τηλέφωνο</h4>
             <a href="tel:2721082850" className="text-2xl font-bold text-brand-slate hover:text-brand-gold transition-colors">27210 82850</a>
             <p className="text-sm text-slate-400 mt-2">Άμεση εξυπηρέτηση</p>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="bg-white p-10 shadow-xl border-b-4 border-brand-gold text-center group"
          >
             <div className="w-16 h-16 bg-brand-paper rounded-full flex items-center justify-center text-brand-gold mx-auto mb-6 group-hover:scale-110 transition-transform">
                <MapPin className="w-7 h-7" />
             </div>
             <h4 className="font-serif text-xl text-brand-slate mb-4">Διεύθυνση</h4>
             <p className="text-lg font-medium text-brand-slate">Αντωνοπούλου 10,</p>
             <p className="text-slate-600">Καλαμάτα, 241 00</p>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="bg-white p-10 shadow-xl border-b-4 border-brand-gold text-center group"
          >
             <div className="w-16 h-16 bg-brand-paper rounded-full flex items-center justify-center text-brand-gold mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Clock className="w-7 h-7" />
             </div>
             <h4 className="font-serif text-xl text-brand-slate mb-4">Ωράριο</h4>
             <p className="text-lg font-medium text-brand-slate">Δευτ - Παρ</p>
             <p className="text-slate-600">09:00 - 14:00 & 18:00 - 21:00</p>
             <p className="text-xs text-slate-400 mt-2 italic">Σάββατο: Κατόπιν Ραντεβού</p>
          </motion.div>
        </div>

        <div className="w-full h-[500px] bg-slate-200 relative overflow-hidden shadow-2xl">
          {/* Map Section */}
          <div className="absolute inset-0 bg-brand-slate/5 border border-slate-100 flex items-center justify-center p-12 text-center">
             <div className="max-w-md z-10 bg-white/90 backdrop-blur p-8 shadow-xl">
               <MapPin className="w-12 h-12 text-brand-gold mx-auto mb-6" />
               <h3 className="font-serif text-3xl text-brand-slate mb-4 italic">Βρείτε μας στον χάρτη</h3>
               <p className="text-slate-600 mb-8">Το γραφείο μας βρίσκεται στην καρδιά της νομικής αγοράς, σε κεντρικό σημείο για την εύκολη πρόσβασή σας.</p>
               <a 
                 href="https://www.google.com/maps/search/Αντωνοπούλου+10+Καλαμάτα" 
                 target="_blank"
                 className="inline-block px-12 py-4 bg-brand-gold text-white font-bold uppercase tracking-widest text-xs hover:bg-brand-slate transition-all duration-300 shadow-lg shadow-brand-gold/20"
               >
                  Οδηγίες Πλοήγησης
               </a>
             </div>
          </div>
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #D4AF37 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>
      </div>
    </section>
  );
};
