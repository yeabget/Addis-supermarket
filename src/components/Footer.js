import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-100 dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white font-bold">A</div>
            <span className="text-lg font-bold">Addis Mart</span>
          </div>
          <p className="text-neutral-500 dark:text-neutral-400 max-w-sm">
            The most advanced supermarket in Addis Ababa. We provide high-quality local and imported products with exceptional service.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-neutral-500 dark:text-neutral-400">
            <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +251 911 000 000</li>
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Bole Road, Addis Ababa</li>
            <li className="flex items-center gap-2"><Clock className="w-4 h-4" /> 24 Hours / 7 Days</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-neutral-500 dark:text-neutral-400">
            <li><a href="#" className="hover:text-orange-600">About Us</a></li>
            <li><a href="#" className="hover:text-orange-600">Delivery Info</a></li>
            <li><a href="#" className="hover:text-orange-600">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800 text-center text-xs text-neutral-500">
        © 2026 Addis Advanced Mart. All rights reserved. Built for Ethiopia.
      </div>
    </footer>
  );
}
