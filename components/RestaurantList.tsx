"use client";

import { motion } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";
import { restaurants } from "@/lib/restaurants";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function RestaurantList() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      variants={staggerContainer}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {restaurants.map((restaurant, index) => (
        <motion.div
          key={restaurant.id}
          variants={staggerItem}
          whileHover={{ y: -4, scale: 1.01 }}
          className="group relative p-5 rounded-2xl border border-green-200/40 bg-white/70 hover:bg-green-50 hover:border-green-300/50 transition-all duration-400 cursor-pointer backdrop-blur-sm"
        >
          <div className="absolute top-4 right-4">
            <span className="font-mono text-[11px] text-text-light/40 tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center shrink-0 group-hover:bg-green-200 transition-colors duration-300">
              <MapPin className="w-4 h-4 text-green-600" />
            </div>
            <div className="min-w-0">
              <h3 className="font-sans text-[15px] font-semibold text-green-900 leading-snug mb-1 truncate group-hover:text-green-600 transition-colors">
                {restaurant.name}
              </h3>
              <p className="font-mono text-[12px] text-text-muted truncate">
                {restaurant.address}
              </p>
              {restaurant.category && (
                <span className="inline-flex mt-2 px-2.5 py-0.5 rounded-full bg-green-100/60 font-mono text-[10px] tracking-wider uppercase text-green-700">
                  {restaurant.category}
                </span>
              )}
            </div>
          </div>

          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <ArrowUpRight className="w-4 h-4 text-green-500" />
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
