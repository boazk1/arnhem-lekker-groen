"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Calendar, ArrowUpRight, Clock } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animations";

const newsItems = [
  { date: "15 Apr 2025", category: "Evenement", title: "Kick-off Event: Arnhem Lekker & Groen", excerpt: "De officiële lancering met workshops, proeverijen en netwerkmomenten voor Arnhemse horecaondernemers.", featured: true },
  { date: "22 Mrt 2025", category: "Nieuws", title: "Vijf nieuwe restaurants sluiten zich aan", excerpt: "Van vegan sushi tot klassieke bistro — het netwerk groeit richting de 30 deelnemers.", featured: false },
  { date: "10 Mrt 2025", category: "Workshop", title: "Workshop: Plantaardig Menu Design", excerpt: "Leer hoe je plantaardige gerechten aantrekkelijk op je kaart zet.", featured: false },
  { date: "28 Feb 2025", category: "Rapport", title: "Eerste resultaten: 30% minder verspilling", excerpt: "De eerste deelnemende restaurants laten indrukwekkende resultaten zien.", featured: false },
  { date: "14 Feb 2025", category: "Evenement", title: "Netwerk Borrel bij Molenplaats Sonsbeek", excerpt: "Ontmoet andere groene ondernemers en deel ervaringen.", featured: false },
  { date: "1 Feb 2025", category: "Blog", title: "5 tips om voedselverspilling te verminderen", excerpt: "Praktische adviezen die je vandaag nog kunt toepassen.", featured: false },
];

const agenda = [
  { date: "15 Mei 2025", title: "Seizoensopening Terras Festival", location: "Jansplein, Arnhem" },
  { date: "2 Jun 2025", title: "Workshop: Nul Afval Keuken", location: "Online Webinar" },
  { date: "20 Jun 2025", title: "Zomer Netwerk BBQ", location: "Park Sonsbeek" },
];

export default function NieuwsPage() {
  return (
    <>
      <section className="py-20 bg-gradient-to-b from-green-100 to-cream relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[400px] h-[400px] rounded-full bg-green-200/30 blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-3xl">
            <motion.span variants={staggerItem} className="font-mono text-[11px] tracking-[0.2em] uppercase text-green-600 mb-4 block">Nieuws & Agenda</motion.span>
            <motion.h1 variants={staggerItem} className="font-display text-5xl md:text-6xl lg:text-7xl text-green-600 mb-4">Laatste updates</motion.h1>
            <motion.p variants={staggerItem} className="font-sans text-xl font-semibold text-green-700 mb-4">Minder voedselverspilling, meer plantaardig.</motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-20">
            {newsItems.map((item, i) => (
              <motion.article key={i} variants={staggerItem} whileHover={{ y: -3 }}
                className={`group relative rounded-2xl border border-green-200/40 bg-white/70 p-8 transition-all duration-400 hover:shadow-lg hover:border-green-300/50 cursor-pointer backdrop-blur-sm ${
                  item.featured ? "lg:row-span-2 flex flex-col justify-between" : ""}`}>
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-green-100 font-mono text-[10px] tracking-wider uppercase text-green-600">{item.category}</span>
                    <span className="flex items-center gap-1 font-mono text-[11px] text-text-muted"><Clock className="w-3 h-3" />{item.date}</span>
                  </div>
                  <h3 className={`font-sans font-semibold text-green-900 mb-3 group-hover:text-green-600 transition-colors ${item.featured ? "text-2xl md:text-3xl tracking-tight" : "text-lg"}`}>{item.title}</h3>
                  <p className={`font-mono text-text-body leading-relaxed ${item.featured ? "text-sm" : "text-[13px]"}`}>{item.excerpt}</p>
                </div>
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-green-100">
                  <span className="font-mono text-[11px] tracking-wider uppercase text-text-muted group-hover:text-green-600 transition-colors">Lees meer</span>
                  <ArrowUpRight className="w-4 h-4 text-green-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.article>
            ))}
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.h2 variants={staggerItem} className="font-display text-3xl md:text-4xl text-green-600 mb-8">Agenda</motion.h2>
            <motion.div variants={staggerItem} className="space-y-4">
              {agenda.map((event, i) => (
                <motion.div key={i} whileHover={{ x: 4 }}
                  className="flex items-center gap-6 p-6 rounded-2xl bg-green-50 border border-green-200/40 hover:bg-green-100/50 transition-all cursor-pointer group">
                  <div className="w-20 shrink-0 text-center">
                    <Calendar className="w-5 h-5 text-green-600 mx-auto mb-1" />
                    <span className="font-mono text-[11px] text-green-600 font-bold">{event.date}</span>
                  </div>
                  <div className="border-l-2 border-green-300/50 pl-6">
                    <h3 className="font-sans font-semibold text-green-900 group-hover:text-green-600 transition-colors">{event.title}</h3>
                    <p className="font-mono text-[12px] text-text-muted">{event.location}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Event Photo Gallery */}
      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-green-300/50 mb-8 text-center">Foto Impressie</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {["/photos/event-foodvia-3.jpg", "/photos/event-jans-3.jpg", "/photos/event-museum-2.jpg", "/photos/event-rijnijssel-2.jpg"].map((src, i) => (
              <div key={i} className="h-48 rounded-2xl overflow-hidden shadow-lg">
                <Image src={src} alt={`Event foto ${i+1}`} width={400} height={300} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
