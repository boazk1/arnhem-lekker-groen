"use client";

import { motion } from "framer-motion";
import { Check, ArrowUpRight, Leaf, Megaphone, MapPin, Users } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animations";

const benefits = [
  { icon: MapPin, text: "Vermelding op onze interactieve kaart met 26+ restaurants" },
  { icon: Megaphone, text: "Marketingmateriaal en social media support" },
  { icon: Users, text: "Toegang tot workshops en netwerkevenementen" },
  { icon: Leaf, text: "Advies op maat over duurzaam ondernemen" },
];

export default function DoeMeePage() {
  return (
    <>
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)`,
          backgroundSize: '20px 20px',
        }} />
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-green-400/20 blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-3xl">
            <motion.span variants={staggerItem} className="font-mono text-[11px] tracking-[0.2em] uppercase text-green-200/70 mb-4 block">Word partner</motion.span>
            <motion.h1 variants={staggerItem} className="font-display text-5xl md:text-6xl lg:text-7xl mb-4">
              Doe mee met Lekker &amp; Groen!
            </motion.h1>
            <motion.p variants={staggerItem} className="font-sans text-xl font-semibold text-green-200 mb-4">
              Minder voedselverspilling, meer plantaardig.
            </motion.p>
            <motion.p variants={staggerItem} className="font-mono text-[14px] leading-relaxed text-white/70 max-w-xl">
              Gratis deelname, direct zichtbaarheid, en samen werken aan een groener Arnhem. In 3 stappen ben je erbij.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer}>
              <motion.h2 variants={staggerItem} className="font-display text-3xl md:text-4xl text-green-600 mb-8">Wat krijg je als deelnemer?</motion.h2>
              <motion.div variants={staggerContainer} className="space-y-4 mb-12">
                {benefits.map((b, i) => (
                  <motion.div key={i} variants={staggerItem} whileHover={{ x: 4 }}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-green-50 border border-green-200/40 hover:bg-green-100/50 transition-all">
                    <div className="w-10 h-10 rounded-xl bg-green-200/50 flex items-center justify-center shrink-0">
                      <b.icon className="w-5 h-5 text-green-600" />
                    </div>
                    <p className="font-mono text-[13px] leading-relaxed text-text-body pt-2">{b.text}</p>
                  </motion.div>
                ))}
              </motion.div>
              <motion.div variants={staggerItem}>
                <h3 className="font-display text-2xl text-green-600 mb-5">Hoe werkt het?</h3>
                <div className="space-y-4">
                  {[
                    { step: "01", text: "Vul het aanmeldformulier in" },
                    { step: "02", text: "We plannen een kennismakingsgesprek" },
                    { step: "03", text: "Je bent partner — welkom bij het netwerk!" },
                  ].map((s, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <span className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-mono text-[12px] font-bold shrink-0">{s.step}</span>
                      <span className="font-mono text-[13px] text-text-body">{s.text}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1], delay: 0.2 }} className="lg:sticky lg:top-28">
              <form className="p-8 md:p-10 rounded-2xl bg-white/80 border border-green-200/40 shadow-xl shadow-green-900/5 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center">
                    <Leaf className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-display text-2xl text-green-600">Aanmelden</h3>
                </div>
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-mono text-[10px] tracking-[0.15em] uppercase text-text-muted mb-2">Naam *</label>
                      <input type="text" placeholder="Je volledige naam" required className="w-full px-4 py-3 rounded-xl border border-green-200/60 bg-cream font-sans text-sm text-green-900 placeholder:text-text-light focus:outline-none focus:border-green-600/50 focus:ring-2 focus:ring-green-600/10 transition-all" />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] tracking-[0.15em] uppercase text-text-muted mb-2">Restaurant *</label>
                      <input type="text" placeholder="Naam horecazaak" required className="w-full px-4 py-3 rounded-xl border border-green-200/60 bg-cream font-sans text-sm text-green-900 placeholder:text-text-light focus:outline-none focus:border-green-600/50 focus:ring-2 focus:ring-green-600/10 transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.15em] uppercase text-text-muted mb-2">E-mail *</label>
                    <input type="email" placeholder="je@email.nl" required className="w-full px-4 py-3 rounded-xl border border-green-200/60 bg-cream font-sans text-sm text-green-900 placeholder:text-text-light focus:outline-none focus:border-green-600/50 focus:ring-2 focus:ring-green-600/10 transition-all" />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.15em] uppercase text-text-muted mb-2">Telefoon</label>
                    <input type="tel" placeholder="+31 6..." className="w-full px-4 py-3 rounded-xl border border-green-200/60 bg-cream font-sans text-sm text-green-900 placeholder:text-text-light focus:outline-none focus:border-green-600/50 focus:ring-2 focus:ring-green-600/10 transition-all" />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.15em] uppercase text-text-muted mb-2">Motivatie</label>
                    <textarea rows={3} placeholder="Waarom wil je meedoen?" className="w-full px-4 py-3 rounded-xl border border-green-200/60 bg-cream font-sans text-sm text-green-900 placeholder:text-text-light focus:outline-none focus:border-green-600/50 focus:ring-2 focus:ring-green-600/10 transition-all resize-none" />
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-green-50 border border-green-200/40">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <p className="font-mono text-[11px] text-text-muted leading-relaxed">Deelname is 100% gratis. Je ontvangt na aanmelding een bevestiging per e-mail.</p>
                  </div>
                  <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-green-600 text-white font-mono text-[13px] tracking-wider uppercase rounded-xl hover:bg-green-700 transition-colors shadow-lg shadow-green-600/20 font-bold">
                    Aanmelden <ArrowUpRight className="w-4 h-4" />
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
