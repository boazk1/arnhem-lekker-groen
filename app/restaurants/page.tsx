"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animations";
import RestaurantList from "@/components/RestaurantList";

const RestaurantMap = dynamic(() => import("@/components/RestaurantMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] rounded-2xl bg-green-100/50 animate-pulse flex items-center justify-center">
      <MapPin className="w-8 h-8 text-green-400/40 animate-bounce" />
    </div>
  ),
});

export default function RestaurantsPage() {
  return (
    <>
      {/* Header */}
      <section className="py-20 bg-gradient-to-b from-green-100 to-cream relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[400px] h-[400px] rounded-full bg-green-200/30 blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-3xl">
            <motion.span variants={staggerItem} className="font-mono text-[11px] tracking-[0.2em] uppercase text-green-600 mb-4 block">
              Aangesloten Restaurants
            </motion.span>
            <motion.h1 variants={staggerItem} className="font-display text-5xl md:text-6xl lg:text-7xl text-green-600 mb-4">
              Ontdek de deelnemers
            </motion.h1>
            <motion.p variants={staggerItem} className="font-sans text-xl font-semibold text-green-700 mb-4">
              Minder voedselverspilling, meer plantaardig.
            </motion.p>
            <motion.p variants={staggerItem} className="font-mono text-[14px] leading-relaxed text-text-body max-w-xl">
              Van gezellige koffiebars tot verfijnde restaurants — deze 26 Arnhemse horecazaken zetten zich in voor een duurzamere toekomst.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Map */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}>
            <RestaurantMap />
          </motion.div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex items-center gap-3 mt-8 mb-12">
            <div className="w-2 h-2 rounded-full bg-green-600 animate-pulse" />
            <span className="font-mono text-[12px] tracking-wider uppercase text-text-muted">26 restaurants aangesloten</span>
          </motion.div>
        </div>
      </section>

      {/* Foodsafari photo strip */}
      <section className="py-8 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {["/photos/foodsafari-1.jpg", "/photos/foodsafari-2.jpg", "/photos/deursticker-1.jpg", "/photos/event-foodvia-4.jpg", "/photos/event-jans-2.jpg", "/photos/foodsafari-4.jpg"].map((src, i) => (
              <div key={i} className="rounded-xl overflow-hidden h-24 md:h-32">
                <Image src={src} alt={`Restaurant impressie ${i+1}`} width={200} height={150} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 pb-32 bg-warm-white relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-green-300/30 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <RestaurantList />
        </div>
      </section>
    </>
  );
}
