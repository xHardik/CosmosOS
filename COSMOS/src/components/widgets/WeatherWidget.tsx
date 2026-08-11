import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wind, Droplets, Eye } from 'lucide-react';

const CITIES = [
  { name: 'Mumbai',    temp: 28, condition: 'Partly Cloudy', humidity: 78, wind: 14, visibility: 8,  icon: '⛅' },
  { name: 'Delhi',     temp: 35, condition: 'Sunny',         humidity: 42, wind: 8,  visibility: 10, icon: '☀️' },
  { name: 'London',    temp: 14, condition: 'Overcast',      humidity: 84, wind: 22, visibility: 5,  icon: '☁️' },
  { name: 'New York',  temp: 22, condition: 'Clear',         humidity: 55, wind: 18, visibility: 12, icon: '🌤️' },
  { name: 'Tokyo',     temp: 25, condition: 'Light Rain',    humidity: 70, wind: 10, visibility: 7,  icon: '🌦️' },
];

export const WeatherWidget: React.FC<{ dragConstraints?: React.RefObject<HTMLElement> }> = ({ dragConstraints }) => {
  const [cityIdx, setCityIdx] = useState(0);
  const city = CITIES[cityIdx];

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragConstraints={dragConstraints}
      className="w-52 rounded-2xl overflow-hidden bg-black/45 backdrop-blur-xl border border-white/10 shadow-2xl select-none cursor-grab active:cursor-grabbing"
    >
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600/40 to-indigo-800/40 px-4 pt-4 pb-3">
        <div className="flex items-start justify-between mb-1">
          <div>
            <p className="text-white font-bold text-base">{city.name}</p>
            <p className="text-white/50 text-xs">{city.condition}</p>
          </div>
          <span className="text-3xl leading-none">{city.icon}</span>
        </div>
        <p className="text-white text-4xl font-light mt-1">{city.temp}°<span className="text-xl text-white/60">C</span></p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-0 divide-x divide-white/10 border-t border-white/10">
        <div className="flex flex-col items-center py-2.5 gap-1">
          <Droplets size={12} className="text-blue-400" />
          <p className="text-white text-xs font-semibold">{city.humidity}%</p>
          <p className="text-white/30 text-[9px]">Humidity</p>
        </div>
        <div className="flex flex-col items-center py-2.5 gap-1">
          <Wind size={12} className="text-cyan-400" />
          <p className="text-white text-xs font-semibold">{city.wind} km/h</p>
          <p className="text-white/30 text-[9px]">Wind</p>
        </div>
        <div className="flex flex-col items-center py-2.5 gap-1">
          <Eye size={12} className="text-purple-400" />
          <p className="text-white text-xs font-semibold">{city.visibility} km</p>
          <p className="text-white/30 text-[9px]">Visibility</p>
        </div>
      </div>

      {/* City switcher */}
      <div className="flex gap-1 p-2 border-t border-white/10 justify-center flex-wrap">
        {CITIES.map((c, i) => (
          <button key={c.name} onClick={() => setCityIdx(i)}
            className={`text-[9px] px-2 py-0.5 rounded-full transition-colors ${i === cityIdx ? 'bg-blue-500 text-white' : 'text-white/30 hover:text-white hover:bg-white/10'}`}
          >
            {c.name}
          </button>
        ))}
      </div>
    </motion.div>
  );
};
