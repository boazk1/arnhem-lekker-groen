"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Over Ons", href: "/over-ons" },
  { label: "Restaurants", href: "/restaurants" },
  { label: "Nieuws", href: "/nieuws" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }} animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-cream/90 backdrop-blur-xl shadow-[0_1px_0_0_rgba(0,0,0,0.06)]" : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                <Image src="/logo.png" alt="Arnhem Lekker & Groen" width={180} height={50} className="h-11 w-auto" priority />
              </motion.div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link key={item.label} href={item.href}
                    className={`relative px-4 py-2 font-mono text-[12px] tracking-wider uppercase transition-colors duration-300 group ${
                      isActive ? "text-green-600 font-bold" : "text-text-body hover:text-green-600"
                    }`}>
                    {item.label}
                    <span className={`absolute bottom-0 left-4 right-4 h-[2px] bg-green-600 transition-transform duration-300 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`} />
                  </Link>
                );
              })}
            </div>

            {/* CTA */}
            <div className="hidden lg:block">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <Link href="/doe-mee"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-green-600 text-white font-mono text-[12px] tracking-wider uppercase rounded-full animate-pulse-glow hover:bg-green-700 transition-colors duration-300 shadow-lg shadow-green-600/25">
                  <span>Doe Mee</span>
                  <span className="text-[10px]">→</span>
                </Link>
              </motion.div>
            </div>

            {/* Mobile */}
            <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden relative z-50 p-2 text-text-dark" aria-label="Menu">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-green-50/98 backdrop-blur-2xl lg:hidden">
            <motion.nav initial="hidden" animate="visible" exit="hidden"
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
              className="flex flex-col items-center justify-center h-full gap-6">
              {navItems.map((item) => (
                <motion.div key={item.label} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                  <Link href={item.href} className={`font-display text-3xl transition-colors ${
                    pathname === item.href ? "text-green-600" : "text-text-dark hover:text-green-600"
                  }`}>
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                <Link href="/doe-mee" className="mt-4 inline-flex items-center gap-2 px-8 py-3 bg-green-600 text-white font-mono text-sm tracking-wider uppercase rounded-full">
                  Doe Mee →
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
