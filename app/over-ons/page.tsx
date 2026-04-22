"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { TrendingDown, Sprout, Leaf, Megaphone, ArrowRight, Users, Heart } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animations";

const pillars = [
  { icon: TrendingDown, title: "Voedselverspilling Tegengaan", desc: "Tot 40% van horeca-inkopen belandt in de prullenbak. Wij helpen ondernemers dit te verminderen — goed voor de portemonnee én de planeet.", color: "bg-amber-50 border-amber-200/50", iconColor: "text-amber-600 bg-amber-100" },
  { icon: Sprout, title: "Meer Plantaardig op het Menu", desc: "Plantaardige gerechten op het menu plaatsen hoeft niet moeilijk te zijn. Wij inspireren met recepten, workshops en succesverhalen.", color: "bg-emerald-50 border-emerald-200/50", iconColor: "text-emerald-600 bg-emerald-100" },
  { icon: Leaf, title: "Arnhem als Groene Stad", desc: "Arnhem staat bekend als groene stad. Onze horeca versterkt die identiteit met duurzame keuzes die gasten waarderen.", color: "bg-teal-50 border-teal-200/50", iconColor: "text-teal-600 bg-teal-100" },
  { icon: Megaphone, title: "Campagne & Marketing Support", desc: "Aangesloten restaurants krijgen marketingmateriaal, social media support en een plek op onze kaart. Samen zijn we sterker.", color: "bg-sky-50 border-sky-200/50", iconColor: "text-sky-600 bg-sky-100" },
];

const values = [
  { icon: Heart, title: "Passie", text: "We geloven dat duurzaamheid begint met liefde voor eten en de stad." },
  { icon: Users, title: "Samen", text: "Niet alleen, maar als collectief. We delen kennis, recepten en successen." },
  { icon: Leaf, title: "Eerlijk", text: "Transparant over impact, open over uitdagingen, eerlijk over resultaten." },
];

export default function OverOnsPage() {
  return (
    <>
      {/* Header */}
      <section className="py-20 bg-gradient-to-b from-green-100 to-cream relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[400px] h-[400px] rounded-full bg-green-200/30 blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-3xl">
            <motion.span variants={staggerItem} className="font-mono text-[11px] tracking-[0.2em] uppercase text-green-600 mb-4 block">
              Over het project
            </motion.span>
            <motion.h1 variants={staggerItem} className="font-display text-5xl md:text-6xl lg:text-7xl text-green-600 mb-4">
              Wie is Arnhem Lekker &amp; Groen?
            </motion.h1>
            <motion.p variants={staggerItem} className="font-sans text-xl font-semibold text-green-700 mb-4">
              Minder voedselverspilling, meer plantaardig.
            </motion.p>
            <motion.p variants={staggerItem} className="font-mono text-[14px] leading-relaxed text-text-body max-w-xl">
              Een initiatief dat de Arnhemse horeca helpt verduurzamen — stap voor stap,
              gerecht voor gerecht, restaurant voor restaurant.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Mission with real photos */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div variants={staggerItem} className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-green-900/10">
                <Image src="/photos/intentieverklaring-2.jpg" alt="Intentieverklaring ondertekening" width={700} height={500} className="w-full h-auto" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-40 h-40 rounded-2xl overflow-hidden shadow-lg border-4 border-cream">
                <Image src="/photos/routekaart-1.jpg" alt="Routekaart" width={200} height={200} className="w-full h-full object-cover" />
              </div>
            </motion.div>
            <motion.div variants={staggerItem}>
              <h2 className="font-display text-3xl md:text-4xl text-green-600 mb-6">Onze missie</h2>
              <div className="space-y-4 font-mono text-[14px] leading-relaxed text-text-body">
                <p>De horeca speelt een sleutelrol in de duurzaamheidstransitie. Restaurants en cafés hebben dagelijks contact met duizenden gasten en beïnvloeden hun eetgedrag.</p>
                <p>Arnhem Lekker & Groen ondersteunt horecaondernemers met concrete tools, inspiratie en een groeiend netwerk. We richten ons op twee kernpijlers: voedselverspilling tegengaan en meer plantaardig op het menu.</p>
                <p>Dit doen we niet met het vingertje, maar met enthousiasme, smaak en ondernemersgeest. Want duurzaam eten moet vooral lekker zijn.</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-24 bg-warm-white relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-green-300/30 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mb-14">
            <motion.h2 variants={staggerItem} className="font-display text-4xl md:text-5xl text-green-600 mb-4">Onze pijlers</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {pillars.map((p, i) => (
              <motion.div key={i} variants={staggerItem} whileHover={{ y: -4 }}
                className={`p-8 rounded-2xl border ${p.color} transition-all duration-500 hover:shadow-lg`}>
                <div className={`w-12 h-12 rounded-xl ${p.iconColor} flex items-center justify-center mb-6`}>
                  <p.icon className="w-5 h-5" />
                </div>
                <h3 className="font-sans text-xl font-semibold text-text-dark mb-3">{p.title}</h3>
                <p className="font-mono text-[13px] leading-relaxed text-text-body">{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-24 bg-green-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }} />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-16">
            <motion.h2 variants={staggerItem} className="font-display text-4xl md:text-5xl mb-4">
              Onze <span className="text-green-300">waarden</span>
            </motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {values.map((v, i) => (
              <motion.div key={i} variants={staggerItem}
                className="text-center p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="w-14 h-14 rounded-2xl bg-green-500/20 flex items-center justify-center mx-auto mb-5">
                  <v.icon className="w-6 h-6 text-green-300" />
                </div>
                <h3 className="font-sans text-xl font-semibold mb-3">{v.title}</h3>
                <p className="font-mono text-[13px] text-green-200/60">{v.text}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Photo Gallery from real pics */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.h3 variants={staggerItem} className="font-mono text-[11px] tracking-[0.2em] uppercase text-green-300/50 mb-8 text-center">Impressies</motion.h3>
            <motion.div variants={staggerItem} className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {["/photos/event-foodvia-2.jpg", "/photos/event-museum-1.jpg", "/photos/foodsafari-3.jpg", "/photos/event-rijnijssel-1.jpg"].map((src, i) => (
                <div key={i} className="rounded-2xl overflow-hidden h-48 shadow-lg">
                  <Image src={src} alt={`Impressie ${i + 1}`} width={400} height={300} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-cream">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.h2 variants={staggerItem} className="font-display text-3xl md:text-4xl text-green-600 mb-6">Wil je meedoen?</motion.h2>
            <motion.p variants={staggerItem} className="font-mono text-[13px] text-text-muted mb-8">Minder voedselverspilling, meer plantaardig — samen maken we het verschil.</motion.p>
            <motion.div variants={staggerItem}>
              <Link href="/doe-mee" className="inline-flex items-center gap-2 px-8 py-3.5 bg-green-600 text-white font-mono text-[12px] tracking-wider uppercase rounded-full hover:bg-green-700 transition-colors shadow-lg shadow-green-600/20">
                Neem contact op <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
