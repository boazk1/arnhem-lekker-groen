"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function ContactPage() {
  return (
    <>
      <section className="py-20 bg-gradient-to-b from-green-100 to-cream relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[400px] h-[400px] rounded-full bg-green-200/30 blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-3xl">
            <motion.span variants={staggerItem} className="font-mono text-[11px] tracking-[0.2em] uppercase text-green-600 mb-4 block">Contact</motion.span>
            <motion.h1 variants={staggerItem} className="font-display text-5xl md:text-6xl lg:text-7xl text-green-600 mb-4">Neem contact op</motion.h1>
            <motion.p variants={staggerItem} className="font-sans text-xl font-semibold text-green-700">Minder voedselverspilling, meer plantaardig.</motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={staggerContainer}>
              <motion.h2 variants={staggerItem} className="font-display text-3xl text-green-600 mb-8">Laten we praten</motion.h2>
              <motion.div variants={staggerContainer} className="space-y-5 mb-12">
                {[
                  { icon: Mail, label: "E-mail", value: "info@arnhemlekkerengroen.nl" },
                  { icon: Phone, label: "Telefoon", value: "+31 (0)26 123 4567" },
                  { icon: MapPin, label: "Adres", value: "Arnhem, Gelderland" },
                ].map((item, i) => (
                  <motion.div key={i} variants={staggerItem} className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors">
                      <item.icon className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] tracking-[0.15em] uppercase text-text-muted">{item.label}</span>
                      <span className="block font-sans text-sm text-green-900 font-medium">{item.value}</span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1], delay: 0.2 }}>
              <form className="p-8 md:p-10 rounded-2xl bg-white/80 border border-green-200/40 shadow-xl shadow-green-900/5 backdrop-blur-sm">
                <h3 className="font-display text-2xl text-green-600 mb-6">Stuur ons een bericht</h3>
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-mono text-[10px] tracking-[0.15em] uppercase text-text-muted mb-2">Naam</label>
                      <input type="text" placeholder="Je naam" className="w-full px-4 py-3 rounded-xl border border-green-200/60 bg-cream font-sans text-sm text-green-900 placeholder:text-text-light focus:outline-none focus:border-green-600/50 focus:ring-2 focus:ring-green-600/10 transition-all" />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] tracking-[0.15em] uppercase text-text-muted mb-2">Restaurant</label>
                      <input type="text" placeholder="Naam horecazaak" className="w-full px-4 py-3 rounded-xl border border-green-200/60 bg-cream font-sans text-sm text-green-900 placeholder:text-text-light focus:outline-none focus:border-green-600/50 focus:ring-2 focus:ring-green-600/10 transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.15em] uppercase text-text-muted mb-2">E-mail</label>
                    <input type="email" placeholder="je@email.nl" className="w-full px-4 py-3 rounded-xl border border-green-200/60 bg-cream font-sans text-sm text-green-900 placeholder:text-text-light focus:outline-none focus:border-green-600/50 focus:ring-2 focus:ring-green-600/10 transition-all" />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.15em] uppercase text-text-muted mb-2">Bericht</label>
                    <textarea rows={4} placeholder="Vertel ons over je interesse..." className="w-full px-4 py-3 rounded-xl border border-green-200/60 bg-cream font-sans text-sm text-green-900 placeholder:text-text-light focus:outline-none focus:border-green-600/50 focus:ring-2 focus:ring-green-600/10 transition-all resize-none" />
                  </div>
                  <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 px-8 py-3.5 bg-green-600 text-white font-mono text-[12px] tracking-wider uppercase rounded-xl hover:bg-green-700 transition-colors shadow-lg shadow-green-600/20">
                    Verstuur bericht <ArrowUpRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
