import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

export const Reviews = () => {
  const reviews = [
    {
      name: "Νικόλαος Γ.",
      text: "Εξαιρετική επαγγελματίας με βαθιά γνώση του αντικειμένου. Μας καθοδήγησε σε μια δύσκολη υπόθεση με ειλικρίνεια και αποτελεσματικότητα.",
      stars: 5,
    },
    {
      name: "Μαρία Κ.",
      text: "Άμεση ανταπόκριση και πολύ ανθρώπινη προσέγγιση. Αισθάνθηκα ασφάλεια από την πρώτη στιγμή που μπήκα στο γραφείο της.",
      stars: 5,
    },
    {
      name: "Γιώργος Π.",
      text: "Συνέπεια και επαγγελματισμός. Η καλύτερη επιλογή για νομική εκπροσώπηση στην Καλαμάτα.",
      stars: 5,
    },
    {
      name: "Ελένη Σ.",
      text: "Η κ. Πλευριά είναι μια εξαιρετική νομικός. Η εμπειρία της στο οικογενειακό δίκαιο είναι εμφανής από το πρώτο κιόλας ραντεβού.",
      stars: 5,
    },
    {
      name: "Δημήτρης Χ.",
      text: "Πολύ καλή οργάνωση και καθαρή στρατηγική. Μας βοήθησε να επιλύσουμε μια εμπορική διαφορά που χρονίζε για χρόνια.",
      stars: 5,
    },
    {
      name: "Αναστασία Μ.",
      text: "Συνιστώ το γραφείο ανεπιφύλακτα. Η εχεμύθεια και η σοβαρότητα είναι τα κύρια χαρακτηριστικά της δουλειάς τους.",
      stars: 5,
    },
  ];

  return (
    <section className="py-24 bg-brand-slate text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div>
            <h2 className="text-4xl font-serif mb-4 italic text-brand-gold">
              Η Εμπιστοσύνη των Εντολέων μας
            </h2>
            <p className="text-slate-300 max-w-md">
              Η αναγνώριση του έργου μας από τους ίδιους τους πελάτες μας αποτελεί τη μεγαλύτερη εγγύηση για την ποιότητα των υπηρεσιών μας.
            </p>
          </div>
          <div className="flex items-center gap-6 bg-white/5 p-6 border border-white/10 backdrop-blur">
             <div className="text-center">
               <div className="text-4xl font-serif font-bold text-brand-gold italic">4.8</div>
               <div className="text-[10px] uppercase tracking-widest text-slate-400">Google Score</div>
             </div>
             <div className="w-px h-12 bg-white/20" />
             <div className="text-center">
               <div className="text-4xl font-serif font-bold text-brand-gold italic">26+</div>
               <div className="text-[10px] uppercase tracking-widest text-slate-400">Reviews</div>
             </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative p-10 bg-white/5 border border-white/10 hover:border-brand-gold/40 transition-colors"
            >
              <Quote className="absolute top-6 left-6 w-8 h-8 text-white/5" />
              <div className="flex gap-1 mb-6">
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-brand-gold fill-brand-gold" />
                ))}
              </div>
              <p className="text-slate-300 italic mb-8 relative z-10 text-sm leading-loose">"{review.text}"</p>
              <div className="h-px w-8 bg-brand-gold mb-4" />
              <p className="font-medium text-white">{review.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
