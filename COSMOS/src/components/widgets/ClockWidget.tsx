import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const ClockWidget: React.FC<{ dragConstraints?: React.RefObject<HTMLElement> }> = ({ dragConstraints }) => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const h = now.getHours();
  const m = now.getMinutes();
  const s = now.getSeconds();

  // Analog clock angles
  const secDeg  = s * 6;
  const minDeg  = m * 6 + s * 0.1;
  const hourDeg = (h % 12) * 30 + m * 0.5;

  const pad = (n: number) => String(n).padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12  = h % 12 || 12;

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragConstraints={dragConstraints}
      className="w-44 rounded-2xl bg-black/45 backdrop-blur-xl border border-white/10 shadow-2xl select-none overflow-hidden cursor-grab active:cursor-grabbing"
    >
      {/* Analog clock */}
      <div className="flex items-center justify-center py-5">
        <svg width="96" height="96" viewBox="0 0 100 100">
          {/* Face */}
          <circle cx="50" cy="50" r="48" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
          {/* Hour ticks */}
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * 30 - 90) * (Math.PI / 180);
            return (
              <line key={i}
                x1={50 + 40 * Math.cos(a)} y1={50 + 40 * Math.sin(a)}
                x2={50 + 44 * Math.cos(a)} y2={50 + 44 * Math.sin(a)}
                stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round"
              />
            );
          })}
          {/* Hour hand */}
          <line x1="50" y1="50"
            x2={50 + 25 * Math.cos((hourDeg - 90) * Math.PI / 180)}
            y2={50 + 25 * Math.sin((hourDeg - 90) * Math.PI / 180)}
            stroke="white" strokeWidth="3" strokeLinecap="round"
          />
          {/* Minute hand */}
          <line x1="50" y1="50"
            x2={50 + 35 * Math.cos((minDeg - 90) * Math.PI / 180)}
            y2={50 + 35 * Math.sin((minDeg - 90) * Math.PI / 180)}
            stroke="rgba(255,255,255,0.8)" strokeWidth="2" strokeLinecap="round"
          />
          {/* Second hand */}
          <line x1="50" y1="50"
            x2={50 + 38 * Math.cos((secDeg - 90) * Math.PI / 180)}
            y2={50 + 38 * Math.sin((secDeg - 90) * Math.PI / 180)}
            stroke="#f97316" strokeWidth="1" strokeLinecap="round"
          />
          {/* Center dot */}
          <circle cx="50" cy="50" r="3" fill="#f97316"/>
        </svg>
      </div>

      {/* Digital time */}
      <div className="text-center pb-4">
        <p className="text-white text-2xl font-bold tracking-wider">
          {pad(h12)}:{pad(m)}:{pad(s)}
          <span className="text-white/40 text-sm ml-1">{ampm}</span>
        </p>
        <p className="text-white/30 text-[11px] mt-0.5">
          {now.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}
        </p>
      </div>
    </motion.div>
  );
};
