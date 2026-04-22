"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { TrendingDown, Sprout, MapPin, ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { restaurants } from "@/lib/restaurants";

const highlights = [
  {
    icon: TrendingDown, stat: "−40%", title: "Minder Verspilling",
    text: "Horeca-ondernemers besparen kosten én helpen de planeet door slimmer om te gaan met voedsel.",
    color: "bg-amber-50 border-amber-200/60 text-amber-700", iconBg: "bg-amber-100",
  },
  {
    icon: Sprout, stat: "2×", title: "Meer Plantaardig",
    text: "Plantaardige gerechten zijn trending. We helpen bij receptontwikkeling en menupresentatie.",
    color: "bg-emerald-50 border-emerald-200/60 text-emerald-700", iconBg: "bg-emerald-100",
  },
  {
    icon: MapPin, stat: "26+", title: "Aangesloten Partners",
    text: "Van gezellige koffiebars tot verfijnde restaurants — het netwerk groeit elke week.",
    color: "bg-sky-50 border-sky-200/60 text-sky-700", iconBg: "bg-sky-100",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Highlights */}
      <section className="py-24 bg-warm-white relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-green-300/30 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer}>
            <motion.span variants={staggerItem} className="font-mono text-[11px] tracking-[0.2em] uppercase text-green-600 mb-4 block">
              Waarom meedoen?
            </motion.span>
            <motion.h2 variants={staggerItem} className="font-display text-4xl md:text-5xl text-green-600 mb-14">
              Impact in cijfers
            </motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {highlights.map((h, i) => (
              <motion.div key={i} variants={staggerItem} whileHover={{ y: -6 }}
                className={`group p-8 rounded-2xl border ${h.color} transition-all duration-500 hover:shadow-lg`}>
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-12 h-12 rounded-xl ${h.iconBg} flex items-center justify-center`}>
                    <h.icon className="w-5 h-5" />
                  </div>
                  <span className="font-sans text-3xl font-bold">{h.stat}</span>
                </div>
                <h3 className="font-sans text-lg font-semibold text-text-dark mb-2">{h.title}</h3>
                <p className="font-mono text-[13px] leading-relaxed text-text-body">{h.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Photo Story Section with real photos */}
      <section className="py-24 bg-green-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }} />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={staggerItem}>
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-green-100/70 mb-4 block">Het verhaal</span>
              <h2 className="font-display text-4xl md:text-5xl mb-6">
                Minder verspilling,
                <br />
                <span className="text-green-200">meer smaak</span>
              </h2>
              <p className="font-mono text-[14px] leading-relaxed text-green-100/80 mb-4 max-w-md">
                Arnhem staat bekend als groene stad. Onze horeca versterkt die identiteit met duurzame keuzes die gasten waarderen.
              </p>
              <p className="font-mono text-[14px] leading-relaxed text-green-100/80 mb-8 max-w-md">
                Van lokale ingrediënten tot creatieve plantaardige gerechten — samen zetten we Arnhem op de kaart als dé stad waar duurzaam eten vanzelfsprekend is.
              </p>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link href="/over-ons" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-green-600 font-mono text-[12px] tracking-wider uppercase rounded-full hover:bg-green-50 transition-colors font-bold">
                  Lees ons verhaal <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>
            <motion.div variants={staggerItem} className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-2xl overflow-hidden h-48 shadow-xl">
                    <Image src="/photos/intentieverklaring-2.jpg" alt="Intentieverklaring" width={400} height={300} className="w-full h-full object-cover" />
                  </div>
                  <div className="rounded-2xl overflow-hidden h-32 shadow-xl">
                    <Image src="/photos/toolkit-1.jpg" alt="Toolkit" width={400} height={200} className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="rounded-2xl overflow-hidden h-32 shadow-xl">
                    <Image src="/photos/gerecht-salade.jpg" alt="Plantaardig gerecht" width={400} height={200} className="w-full h-full object-cover" />
                  </div>
                  <div className="rounded-2xl overflow-hidden h-48 shadow-xl">
                    <Image src="/photos/event-jans-1.jpg" alt="Event bij JANS" width={400} height={300} className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="py-16 bg-warm-white relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-text-muted text-center mb-8">
            In samenwerking met
          </p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-60">
            <Image src="/logos/khn.svg" alt="KHN" width={80} height={80} className="h-16 w-auto" />
            <Image src="/logos/gemeente-arnhem.png" alt="Gemeente Arnhem" width={120} height={40} className="h-12 w-auto grayscale hover:grayscale-0 transition-all" />
            <Image src="/logos/rabobank.png" alt="Rabobank" width={120} height={40} className="h-10 w-auto grayscale hover:grayscale-0 transition-all" />
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="py-24 bg-cream relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer} className="text-center mb-14">
            <motion.span variants={staggerItem} className="font-mono text-[11px] tracking-[0.2em] uppercase text-green-600 mb-4 block">
              Aangesloten
            </motion.span>
            <motion.h2 variants={staggerItem} className="font-display text-4xl md:text-5xl text-green-600 mb-4">
              Ontdek onze restaurants
            </motion.h2>
            <motion.p variants={staggerItem} className="font-mono text-[13px] text-text-muted max-w-lg mx-auto">
              Een greep uit de 26 Arnhemse horecazaken die meedoen.
            </motion.p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {restaurants.slice(0, 8).map((r, i) => (
              <motion.div key={r.id} variants={staggerItem} whileHover={{ y: -4, scale: 1.02 }}
                className="group p-5 rounded-2xl bg-white/70 border border-green-200/40 hover:bg-green-50 hover:border-green-300/50 transition-all duration-300 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="font-mono text-[10px] text-text-light tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-sans text-[15px] font-semibold text-green-900 leading-snug mb-1 group-hover:text-green-600 transition-colors">{r.name}</h3>
                <p className="font-mono text-[11px] text-text-muted">{r.address}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link href="/restaurants" className="inline-flex items-center gap-2 px-8 py-3.5 bg-green-600 text-white font-mono text-[12px] tracking-wider uppercase rounded-full hover:bg-green-700 transition-colors shadow-lg shadow-green-600/20">
                Bekijk alle 26 restaurants <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)`,
          backgroundSize: '20px 20px',
        }} />
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.h2 variants={staggerItem} className="font-display text-3xl md:text-5xl mb-6">
              Is jouw restaurant klaar voor groen?
            </motion.h2>
            <motion.p variants={staggerItem} className="font-mono text-[14px] text-white/70 mb-4">
              Minder voedselverspilling, meer plantaardig.
            </motion.p>
            <motion.p variants={staggerItem} className="font-mono text-[13px] text-white/50 mb-10 max-w-lg mx-auto">
              Sluit je aan bij het netwerk. Gratis deelname, marketingsupport, en een plek op onze kaart.
            </motion.p>
            <motion.div variants={staggerItem}>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <Link href="/doe-mee" className="inline-flex items-center gap-2 px-10 py-4 bg-white text-green-600 font-mono text-[13px] tracking-wider uppercase rounded-full hover:bg-green-50 transition-colors shadow-xl font-bold">
                  Doe mee <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
