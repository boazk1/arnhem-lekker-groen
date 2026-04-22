"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Sprout, Utensils, Leaf } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-[95vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-green-50 to-cream" />
      <motion.div style={{ y }} className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-green-200/40 blur-3xl" />
      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [0, 80]) }} className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full bg-green-300/20 blur-3xl" />
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.15) 1px, transparent 1px)`,
        backgroundSize: '32px 32px',
      }} />

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            {/* Badge: Voor horeca ondernemers */}
            <motion.div variants={staggerItem} className="mb-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-600/10 border border-green-600/20">
                <Utensils className="w-3.5 h-3.5 text-green-600" />
                <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-green-600 font-bold">
                  Voor Arnhemse horecaondernemers
                </span>
              </span>
            </motion.div>

            {/* KHN partner badge */}
            <motion.div variants={staggerItem} className="mb-6">
              <div className="flex items-center gap-3">
                <Image src="/logos/khn.svg" alt="Koninklijke Horeca Nederland" width={36} height={44} className="h-9 w-auto" />
                <span className="font-mono text-[10px] tracking-wider uppercase text-text-muted">
                  In samenwerking met KHN
                </span>
              </div>
            </motion.div>

            {/* Heading with Lobster */}
            <motion.h1 variants={staggerItem} className="font-display text-5xl md:text-6xl lg:text-[72px] leading-[1.05] text-green-600 mb-4">
              Arnhem
              <br />
              Lekker &amp; Groen!
            </motion.h1>

            {/* Slogan */}
            <motion.div variants={staggerItem} className="mb-8">
              <p className="font-sans text-xl md:text-2xl font-semibold text-green-700 tracking-tight">
                Minder voedselverspilling, meer plantaardig.
              </p>
            </motion.div>

            <motion.p variants={staggerItem} className="font-mono text-[14px] leading-relaxed text-text-body max-w-md mb-10">
              Samen verduurzamen we de Arnhemse horeca. Ontdek hoe 26 restaurants
              het verschil maken — en sluit je aan.
            </motion.p>

            {/* Stats */}
            <motion.div variants={staggerItem} className="flex flex-wrap gap-3 mb-10">
              {[
                { icon: Utensils, label: "26", sub: "Restaurants" },
                { icon: Sprout, label: "100%", sub: "Plantaardig" },
                { icon: Leaf, label: "#1", sub: "Groene stad" },
              ].map((s, i) => (
                <motion.div key={i} whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/60 border border-green-200/50 backdrop-blur-sm cursor-default">
                  <s.icon className="w-4 h-4 text-green-600" />
                  <div>
                    <span className="block font-sans text-sm font-bold text-green-600 leading-tight">{s.label}</span>
                    <span className="block font-mono text-[10px] tracking-wider uppercase text-text-muted">{s.sub}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={staggerItem} className="flex flex-wrap gap-4">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link href="/restaurants" className="inline-flex items-center gap-2 px-8 py-3.5 bg-green-600 text-white font-mono text-[12px] tracking-wider uppercase rounded-full hover:bg-green-700 transition-colors shadow-xl shadow-green-600/25">
                  Ontdek restaurants →
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link href="/doe-mee" className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-green-600/30 text-green-600 font-mono text-[12px] tracking-wider uppercase rounded-full hover:border-green-600 hover:bg-green-50 transition-all">
                  Doe mee
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Column: Real photos */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-[4/5]">
              <div className="absolute top-0 right-0 w-[80%] h-[60%] rounded-3xl overflow-hidden shadow-2xl shadow-green-900/15">
                <Image src="/photos/event-foodvia-1.jpg" alt="Horeca event bij FoodVia" fill className="object-cover" />
              </div>
              <div className="absolute bottom-0 left-0 w-[55%] h-[50%] rounded-3xl overflow-hidden shadow-2xl shadow-green-900/15 border-4 border-cream">
                <Image src="/photos/foodsafari-1.jpg" alt="Foodsafari Arnhem" fill className="object-cover" />
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[52%] right-[5%] px-5 py-3 rounded-2xl bg-white/90 backdrop-blur-sm shadow-lg border border-green-100"
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-600 animate-pulse" />
                  <span className="font-mono text-[11px] tracking-wider uppercase text-green-600 font-bold">Live & Groeiend</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-text-muted">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown className="w-4 h-4 text-text-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}
