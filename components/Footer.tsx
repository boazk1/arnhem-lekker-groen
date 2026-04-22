"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animations";

const IconInstagram = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
const IconLinkedin = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" />
  </svg>
);
const IconFacebook = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const partners = ["Gemeente Arnhem", "Koninklijke Horeca Nederland", "Rabobank", "Visit Arnhem"];

const footerLinks = [
  { title: "Pagina's", links: [{ label: "Home", href: "/" }, { label: "Over Ons", href: "/over-ons" }, { label: "Restaurants", href: "/restaurants" }, { label: "Nieuws", href: "/nieuws" }] },
  { title: "Meer", links: [{ label: "FAQ", href: "/faq" }, { label: "Contact", href: "/contact" }, { label: "Doe Mee", href: "/doe-mee" }, { label: "Privacy", href: "#" }] },
];

const socialLinks = [
  { icon: IconInstagram, href: "#", label: "Instagram" },
  { icon: IconLinkedin, href: "#", label: "LinkedIn" },
  { icon: IconFacebook, href: "#", label: "Facebook" },
];

export default function Footer() {
  return (
    <footer className="relative bg-green-600 text-white overflow-hidden">
      {/* Partner Marquee */}
      <div className="border-b border-white/10 py-5 overflow-hidden bg-green-700/30">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...partners, ...partners, ...partners, ...partners].map((p, i) => (
            <span key={i} className="inline-flex items-center mx-8 font-mono text-[13px] tracking-wider uppercase text-green-100/70">
              <span className="w-2 h-2 rounded-full bg-green-200/50 mr-3" />{p}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <motion.div variants={staggerItem} className="lg:col-span-2">
            <Image src="/logo.png" alt="Arnhem Lekker & Groen" width={200} height={56} className="h-14 w-auto mb-4 brightness-0 invert" />
            <p className="font-sans text-lg font-semibold text-white mb-2">Minder voedselverspilling, meer plantaardig.</p>
            <p className="font-mono text-[13px] leading-relaxed text-green-100/80 max-w-md mb-8">
              Samen maken we de Arnhemse horeca duurzamer — met trots op onze groene stad.
            </p>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link href="/doe-mee" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-green-600 font-mono text-[12px] tracking-wider uppercase rounded-full hover:bg-green-50 transition-colors font-bold">
                Doe mee <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>

          {footerLinks.map((group) => (
            <motion.div key={group.title} variants={staggerItem}>
              <h4 className="font-mono text-[11px] tracking-[0.2em] uppercase text-white/50 mb-6">{group.title}</h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="font-sans text-sm text-white/70 hover:text-white transition-colors duration-300">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Partner logos */}
        <div className="mt-16 pt-12 border-t border-white/20">
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-white/80 mb-6 text-center">Partners</p>
          <div className="flex flex-wrap items-center justify-center gap-10 opacity-80">
            <Image src="/logos/khn.svg" alt="KHN" width={50} height={50} className="h-10 w-auto" />
            <Image src="/logos/gemeente-arnhem.png" alt="Gemeente Arnhem" width={80} height={30} className="h-8 w-auto brightness-0 invert" />
            <Image src="/logos/rabobank.png" alt="Rabobank" width={80} height={30} className="h-7 w-auto brightness-0 invert" />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-white/60 tracking-wide">© 2025 Arnhem Lekker & Groen. Alle rechten voorbehouden.</p>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, href, label }, i) => (
              <motion.a key={i} href={href} aria-label={label}
                whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-all duration-300">
                <Icon className="w-4 h-4" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
