'use client';

import { useState } from 'react';
import { getBookingUrl } from '@/lib/config';

interface QuickBookWidgetProps {
  locations: { name: string; slug: string }[];
}

export default function QuickBookWidget({ locations }: QuickBookWidgetProps) {
  const [vehicle, setVehicle] = useState('Scooty (from ₹299/day)');
  const [pickup, setPickup] = useState('Varanasi Cantt Station');
  const [duration, setDuration] = useState('1');

  const handleBook = () => {
    const url = getBookingUrl({
      vehicle,
      location: pickup,
      duration,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-dark-200/90 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
      <div className="text-xs font-semibold uppercase tracking-wider text-dark-500 mb-3 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-dark-900">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Find Your Ride
        </span>
        <span className="text-primary-700 font-medium">Compare local partners</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Vehicle Select */}
        <div>
          <label htmlFor="qb-vehicle" className="block text-[11px] font-semibold text-dark-600 uppercase mb-1">
            I Need A
          </label>
          <select
            id="qb-vehicle"
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            className="w-full bg-dark-50 border border-dark-200/80 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-dark-900 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all cursor-pointer"
          >
            <option value="Scooty (from ₹299/day)">🛵 Scooty • from ₹299/day</option>
            <option value="Motorcycle (from ₹499/day)">🏍️ Motorcycle • from ₹499/day</option>
            <option value="Royal Enfield (from ₹799/day)">🏍️ Royal Enfield • from ₹799/day</option>
            <option value="Car">🚗 Car • rates on request</option>
          </select>
        </div>

        {/* Pickup Hub Select */}
        <div>
          <label htmlFor="qb-pickup" className="block text-[11px] font-semibold text-dark-600 uppercase mb-1">
            Pickup Area
          </label>
          <select
            id="qb-pickup"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            className="w-full bg-dark-50 border border-dark-200/80 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-dark-900 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all cursor-pointer"
          >
            <option value="Varanasi Cantt Station">📍 Varanasi Cantt Station</option>
            <option value="Assi Ghat">📍 Assi Ghat</option>
            <option value="BHU Lanka">📍 BHU Lanka</option>
            <option value="Sigra Central">📍 Sigra Central</option>
            <option value="Godowlia Temple Area">📍 Godowlia Temple Area</option>
            <option value="Mahmoorganj">📍 Mahmoorganj</option>
            <option value="Sarnath Circuit">📍 Sarnath Circuit</option>
            <option value="Hotel Doorstep Delivery">🏨 Hotel Doorstep Delivery</option>
          </select>
        </div>

        {/* Duration Select & Book Button */}
        <div className="flex gap-2 items-end">
          <div className="w-24 sm:w-28 flex-shrink-0">
            <label htmlFor="qb-days" className="block text-[11px] font-semibold text-dark-600 uppercase mb-1">
              Days
            </label>
            <select
              id="qb-days"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full bg-dark-50 border border-dark-200/80 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium text-dark-900 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all cursor-pointer"
            >
              <option value="1">1 Day</option>
              <option value="2">2 Days</option>
              <option value="3">3 Days</option>
              <option value="5">5 Days</option>
              <option value="7">7 Days (Week)</option>
              <option value="15">15 Days</option>
              <option value="30">1 Month</option>
            </select>
          </div>

          <button
            onClick={handleBook}
            className="flex-1 btn-primary text-xs sm:text-sm py-2.5 px-3 rounded-xl justify-center font-semibold whitespace-nowrap"
          >
            <span>Compare Rates</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
