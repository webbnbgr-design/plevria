import { motion } from "motion/react";
import { Scale, Heart, Shield, Scale as LawIcon, MessageSquare } from "lucide-react";

export const PracticeAreas = () => {
  const areas = [
    {
      title: "Αστικό & Οικογενειακό Δίκαιο",
      description: "Εξειδικευμένη διαχείριση υποθέσεων οικογενειακού δικαίου. Αναλαμβάνουμε συναινετικά και κατ' αντιδικία διαζύγια, ρυθμίσεις επιμέλειας και επικοινωνίας τέκνων, καθώς και διεκδικήσεις διατροφών. Παρέχουμε επίσης πλήρη υποστήριξη σε κληρονομικές διαφορές και εμπράγματο δίκαιο.",
      icon: <Heart className="w-8 h-8 text-brand-gold" />,
    },
    {
      title: "Ποινικό Δίκαιο",
      description: "Δυναμική υπεράσπιση και παράσταση σε κάθε στάδιο της ποινικής διαδικασίας. Από την προδικασία και τη σύνταξη υπομνημάτων έως την εκπροσώπηση στο ακροατήριο όλων των βαθμών δικαιοδοσίας. Εστίαση στην προστασία των δικαιωμάτων του κατηγορουμένου.",
      icon: <Shield className="w-8 h-8 text-brand-gold" />,
    },
    {
      title: "Εργατικό & Εμπορικό Δίκαιο",
      description: "Συμβουλευτική και δικαστική εκπροσώπηση σε θέματα εργασιακών σχέσεων, απολυμένων και διεκδίκησης δεδουλευμένων. Στο εμπορικό δίκαιο παρέχουμε υποστήριξη στη σύσταση εταιρειών, τη σύνταξη καταστατικών και τη διαχείριση εμπορικών διαφορών.",
      icon: <LawIcon className="w-8 h-8 text-brand-gold" />,
    },
    {
      title: "Νομικές Συμβουλές & Εξωδικαστικά",
      description: "Πιστεύουμε στην πρόληψη των νομικών διαφορών. Προσφέρουμε λεπτομερή συμβουλευτική για την αποφυγή δικαστικών εμπλοκών και προωθούμε την εξωδικαστική επίλυση διαφορών όπου αυτό είναι προς το συμφέρον του εντολέα μας, εξοικονομώντας χρόνο και πόρους.",
      icon: <MessageSquare className="w-8 h-8 text-brand-gold" />,
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-gold font-medium tracking-widest uppercase text-sm"
          >
            Εξειδίκευση
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif mt-4 text-brand-slate"
          >
            Τομείς Δραστηριότητας
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {areas.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 border border-slate-100 hover:border-brand-gold/30 transition-all duration-300 group hover:shadow-xl hover:shadow-brand-gold/5 bg-brand-paper/30"
              id={`service-card-${index}`}
            >
              <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                {area.icon}
              </div>
              <h3 className="text-xl font-serif mb-4 text-brand-slate group-hover:text-brand-gold transition-colors">
                {area.title}
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {area.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
