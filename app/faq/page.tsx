"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { staggerContainer, staggerItem } from "@/lib/animations";

const faqItems = [
  { q: "Wat is Arnhem Lekker & Groen?", a: "Arnhem Lekker & Groen is een initiatief dat Arnhemse horecaondernemers ondersteunt bij het verduurzamen van hun bedrijfsvoering. We richten ons op het verminderen van voedselverspilling en het promoten van plantaardige opties op het menu." },
  { q: "Hoe kan mijn restaurant meedoen?", a: "Elk horecabedrijf in Arnhem kan meedoen! Neem contact met ons op via het contactformulier en we plannen een kennismakingsgesprek. Deelname is gratis en brengt veel voordelen met zich mee." },
  { q: "Kost deelname geld?", a: "Nee, deelname aan Arnhem Lekker & Groen is volledig kosteloos. Het project wordt mede mogelijk gemaakt door Gemeente Arnhem en andere partners." },
  { q: "Welke voordelen krijg ik als deelnemer?", a: "Deelnemers krijgen: vermelding op onze interactieve kaart, marketingmateriaal, toegang tot workshops, advies over duurzaam ondernemen, en een netwerk van gelijkgestemde ondernemers." },
  { q: "Moet ik meteen mijn hele menu aanpassen?", a: "Absoluut niet. We geloven in stapsgewijze verandering. Zelfs één plantaardig gerecht toevoegen of één maatregel tegen voedselverspilling is al een geweldige start." },
  { q: "Hoe wordt de impact gemeten?", a: "We meten samen met deelnemers de voortgang op het gebied van voedselverspilling en het aandeel plantaardige gerechten. Resultaten delen we in periodieke rapportages." },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <section className="py-20 bg-gradient-to-b from-green-100 to-cream relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[400px] h-[400px] rounded-full bg-green-200/30 blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-3xl">
            <motion.span variants={staggerItem} className="font-mono text-[11px] tracking-[0.2em] uppercase text-green-600 mb-4 block">Veelgestelde Vragen</motion.span>
            <motion.h1 variants={staggerItem} className="font-display text-5xl md:text-6xl lg:text-7xl text-green-600 mb-4">FAQ</motion.h1>
            <motion.p variants={staggerItem} className="font-sans text-xl font-semibold text-green-700">Minder voedselverspilling, meer plantaardig.</motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-cream">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer} className="space-y-3">
            {faqItems.map((item, i) => (
              <motion.div key={i} variants={staggerItem} className="rounded-2xl border border-green-200/40 bg-white/70 overflow-hidden backdrop-blur-sm">
                <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full flex items-center justify-between p-6 text-left group">
                  <span className="font-sans text-[15px] font-medium text-green-900 pr-4 group-hover:text-green-600 transition-colors">{item.q}</span>
                  <motion.div animate={{ rotate: openIndex === i ? 180 : 0 }} transition={{ duration: 0.3 }} className="shrink-0">
                    <ChevronDown className="w-5 h-5 text-text-muted" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}>
                      <div className="px-6 pb-6"><p className="font-mono text-[13px] leading-relaxed text-text-body">{item.a}</p></div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="mt-16 p-8 rounded-2xl bg-green-50 border border-green-200/40 text-center">
            <p className="font-display text-2xl text-green-600 mb-2">Nog vragen?</p>
            <p className="font-mono text-[13px] text-text-muted mb-6">We helpen je graag verder.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-mono text-[12px] tracking-wider uppercase rounded-full hover:bg-green-700 transition-colors">
              Neem contact op →
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
