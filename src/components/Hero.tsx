import { motion } from "motion/react";
import { ArrowRight, Award, Star } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-height-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-gold/5 -skew-x-12 transform origin-top-right -z-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 border-l border-b border-brand-gold/10 -z-10 mx-10 mb-10" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="h-px w-8 bg-brand-gold" />
            <span className="text-brand-gold uppercase tracking-[0.3em] text-xs font-semibold">
              Δικηγόρος Καλαμάτα
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif leading-[1.1] text-brand-slate mb-8">
            Ολοκληρωμένες <br />
            <span className="text-brand-gold italic">Νομικές Υπηρεσίες</span> <br />
            & Συμβουλευτική
          </h1>
          
          <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
            Προσφέρουμε εξειδικευμένη νομική υποστήριξη με απόλυτη εχεμύθεια, διαφάνεια και αφοσίωση στην επιτυχία των υποθέσεων των εντολέων μας.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="group flex items-center justify-center gap-3 bg-brand-slate text-white px-8 py-4 rounded-none transition-all duration-300 hover:bg-brand-gold hover:shadow-xl hover:shadow-brand-gold/20"
            >
              Ζητήστε Νομική Συμβουλή
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#services"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-none border border-slate-200 text-brand-slate font-medium hover:bg-white hover:border-brand-gold transition-all duration-300"
            >
              Οι Υπηρεσίες μας
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="aspect-[4/5] bg-slate-200 border border-white shadow-2xl relative overflow-hidden group">
             {/* Textural background since we can't use image generation */}
             <div className="absolute inset-0 bg-gradient-to-br from-brand-paper to-white flex items-center justify-center p-12">
               <div className="text-center">
                 <div className="inline-block p-4 rounded-full bg-brand-gold/10 mb-6">
                    <Award className="w-16 h-16 text-brand-gold" />
                 </div>
                 <h3 className="font-serif text-3xl text-brand-slate mb-4 italic">
                   "Η δικαιοσύνη είναι η σταθερή και διαρκής θέληση να αποδίδεται στον καθένα το δίκαιό του."
                 </h3>
                 <p className="text-brand-gold uppercase tracking-widest text-sm">— Mary Plevria-Sakka</p>
               </div>
             </div>
             {/* Golden accent lines */}
             <div className="absolute top-0 left-0 w-full h-full border-[20px] border-white/50 pointer-events-none" />
             <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur shadow-lg">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center">
                      <Star className="text-white fill-white w-6 h-6" />
                   </div>
                   <div>
                      <p className="text-brand-slate font-bold">26+ Google Reviews</p>
                      <div className="flex gap-1">
                        {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 text-brand-gold fill-brand-gold" />)}
                      </div>
                   </div>
                </div>
             </div>
          </div>
          
          {/* Decorative floating badge */}
          <div className="absolute -top-6 -right-6 bg-brand-gold text-white p-6 shadow-xl transform rotate-12 flex flex-col items-center">
            <span className="text-[10px] uppercase font-bold tracking-tighter">Χρυσή Εταιρεία</span>
            <span className="text-2xl font-serif font-bold italic">2025</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
