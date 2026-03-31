import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock } from 'lucide-react';
import sup from '../Asset/sup.avif';
export default function Hero() {
  return (
    <header className="relative h-[400px] overflow-hidden">
      <img 
        src={sup} 
        alt="Addis Ababa" 
        className="w-full h-full object-cover brightness-50"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight"
        >
          ADDIS  MART
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-neutral-200 max-w-2xl"
        >
          Shop from a wide range of organic vegetables, premium teff, and daily essentials from AddisBasket. Your local favorite, now online.
        </motion.p>
        <div className="mt-8 flex gap-4">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white text-sm">
            <MapPin className="w-4 h-4 text-orange-500" /> Bole, Addis Ababa
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white text-sm">
            <Clock className="w-4 h-4 text-orange-500" /> Open 24/7
          </div>
        </div>
      </div>
    </header>
  );
}
