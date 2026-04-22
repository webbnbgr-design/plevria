import { motion } from "motion/react";
import { Check } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-24 bg-brand-paper">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="relative aspect-square md:aspect-auto md:h-[600px] border-8 border-white shadow-2xl overflow-hidden"
        >
          {/* Conceptual Image Representation since we can't use real photos */}
          <div className="absolute inset-0 bg-brand-slate flex flex-col items-center justify-center p-12 text-center">
             <div className="w-32 h-px bg-brand-gold mb-10" />
             <h3 className="text-white font-serif text-4xl mb-6">Αφοσίωση στη <span className="italic text-brand-gold underline decoration-brand-gold/30">Λεπτομέρεια</span></h3>
             <p className="text-slate-400 max-w-xs text-sm uppercase tracking-widest">Δικηγορικό Γραφείο Μαίρη Πλευριά-Σακκά</p>
             <div className="mt-auto flex gap-4 w-full justify-between items-baseline opacity-30">
                <div className="h-64 w-1 bg-white/20" />
                <div className="h-48 w-1 bg-white/20" />
                <div className="h-80 w-1 bg-brand-gold" />
                <div className="h-40 w-1 bg-white/20" />
                <div className="h-56 w-1 bg-white/20" />
             </div>
          </div>
          {/* Golden Corner Accents */}
          <div className="absolute top-0 right-0 w-24 h-24 border-t-2 border-r-2 border-brand-gold shadow-[10px_-10px_0_0_white]" />
          <div className="absolute bottom-0 left-0 w-24 h-24 border-b-2 border-l-2 border-brand-gold shadow-[-10px_10px_0_0_white]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-gold font-medium uppercase tracking-[0.3em] text-xs">Η Φιλοσοφία μας</span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-slate mt-4 mb-8">
            Προσωπική Σχέση & <br />
            <span className="italic">Επαγγελματική Συμβουλευτική</span>
          </h2>
          
          <div className="space-y-6 text-slate-600 leading-relaxed">
            <p>
              Το δικηγορικό γραφείο της Μαίρης Πλευριά-Σακκά εδρεύει στην καρδιά της Καλαμάτας, επί της οδού Αντωνοπούλου 10, και αποτελεί πρότυπο νομικής εκπροσώπησης.
            </p>
            <p>
              Η φιλοσοφία μας βασίζεται στην οικοδόμηση σχέσεων εμπιστοσύνης. Πιστεύουμε ότι κάθε υπόθεση είναι μοναδική και απαιτεί εξατομικευμένη προσέγγιση, απόλυτη διαφάνεια και άμεση επικοινωνία.
            </p>
            <p>
              Με πολυετή εμπειρία και συνεχή ενημέρωση για τις νομοθετικές εξελίξεις, στόχος μας είναι να προσφέρουμε λύσεις που εξασφαλίζουν το βέλτιστο αποτέλεσμα για τους εντολείς μας, προλαβαίνοντας προβλήματα πριν αυτά διογκωθούν.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12">
            {[
              "Άμεση & Διαφανής Επικοινωνία",
              "Εξειδικευμένη Μελέτη Υπόθεσης",
              "Στρατηγική Νομική Υποστήριξη",
              "Απόλυτη Εχεμύθεια",
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-gold/10 flex items-center justify-center flex-shrink-0">
                   <Check className="w-5 h-5 text-brand-gold" />
                </div>
                <span className="text-brand-slate font-medium text-sm">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
