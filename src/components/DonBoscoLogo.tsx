import React, { useState } from 'react';
import donBoscoOfficialLogo from '../assets/don_bosco_logo_official.png';

interface DonBoscoLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const DonBoscoLogo: React.FC<DonBoscoLogoProps> = ({
  className,
  size = "md"
}) => {
  const [imgError, setImgError] = useState(false);

  const sizeMap = {
    sm: "w-8 h-8",
    md: "w-11 h-11",
    lg: "w-16 h-16",
    xl: "w-24 h-24"
  };

  const appliedClass = className || sizeMap[size];

  if (!imgError) {
    return (
      <div className={`relative flex items-center justify-center shrink-0 rounded-full bg-white p-0.5 shadow-sm ring-1 ring-blue-600/30 ${appliedClass}`}>
        <img
          src={donBoscoOfficialLogo || "https://donboscopoipet.org/wp-content/uploads/2025/04/cropped-DB-Poipet-Site-Logo.png"}
          alt="សាលាដុនបូស្កូប៉ោយប៉ែត Don Bosco Poipet Logo"
          className="w-full h-full object-contain rounded-full"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  return (
    <div className={`relative flex items-center justify-center shrink-0 ${appliedClass}`}>
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm select-none"
      >
        {/* Outer Gear Teeth (12 cogs) */}
        <g fill="#0033CC">
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30) * (Math.PI / 180);
            const cx = 100 + 88 * Math.cos(angle);
            const cy = 100 + 88 * Math.sin(angle);
            return (
              <rect
                key={i}
                x={cx - 9}
                y={cy - 9}
                width="18"
                height="18"
                rx="2"
                transform={`rotate(${i * 30} ${cx} ${cy})`}
              />
            );
          })}
        </g>

        {/* Outer White Background Circle */}
        <circle cx="100" cy="100" r="86" fill="#FFFFFF" stroke="#0033CC" strokeWidth="6" />
        <circle cx="100" cy="100" r="76" stroke="#0033CC" strokeWidth="2.5" fill="none" />

        {/* Top Arc Khmer Text: ក្រសួងអប់រំ យុវជន និងកីឡា */}
        <path id="topArcPath" d="M 28 100 A 72 72 0 0 1 172 100" fill="none" />
        <text fill="#0033CC" fontSize="10.5" fontWeight="bold" fontFamily="Kantumruy Pro, sans-serif">
          <textPath href="#topArcPath" startOffset="50%" textAnchor="middle">
            ក្រសួងអប់រំ យុវជន និងកីឡា
          </textPath>
        </text>

        {/* Bottom Arc Khmer Text: វិ.ចំណេះទូទៅ និងបច្ចេកទេសឯកជន "ដុនបូស្កូប៉ោយប៉ែត" */}
        <path id="bottomArcPath" d="M 174 100 A 74 74 0 0 1 26 100" fill="none" />
        <text fill="#0033CC" fontSize="8.5" fontWeight="bold" fontFamily="Kantumruy Pro, sans-serif">
          <textPath href="#bottomArcPath" startOffset="50%" textAnchor="middle">
            វិ.ចំណេះទូទៅ និងបច្ចេកទេសឯកជន "ដុនបូស្កូប៉ោយប៉ែត"
          </textPath>
        </text>

        {/* Side Flowers (Separators) */}
        <g fill="#0033CC" stroke="#0033CC" strokeWidth="0.5">
          <circle cx="28" cy="100" r="2.5" fill="#FFFFFF" />
          <circle cx="172" cy="100" r="2.5" fill="#FFFFFF" />
        </g>

        {/* Inner Octagon Border */}
        <polygon points="100,44 140,60 156,100 140,140 100,156 60,140 44,100 60,60" fill="#FFFFFF" stroke="#0033CC" strokeWidth="2.5" />

        {/* Sector Dividing Lines */}
        <line x1="100" y1="44" x2="100" y2="68" stroke="#0033CC" strokeWidth="2" />
        <line x1="51" y1="131" x2="72" y2="119" stroke="#0033CC" strokeWidth="2" />
        <line x1="149" y1="131" x2="128" y2="119" stroke="#0033CC" strokeWidth="2" />

        {/* Electrical Wave Circle (Top) */}
        <circle cx="100" cy="56" r="9" stroke="#0033CC" strokeWidth="1.5" fill="#FFFFFF" />
        <path d="M 94 56 L 96 53 L 98 59 L 100 53 L 102 59 L 104 53 L 106 56" stroke="#0033CC" strokeWidth="1.5" fill="none" />

        {/* Satellite Dish & Tower (Left) */}
        <g stroke="#0033CC" strokeWidth="1.5" fill="none">
          <polygon points="68,98 74,98 71,76" fill="#0033CC" opacity="0.1" />
          <line x1="62" y1="98" x2="80" y2="98" strokeWidth="2" />
          <line x1="66" y1="98" x2="71" y2="76" />
          <line x1="76" y1="98" x2="71" y2="76" />
          <line x1="68" y1="88" x2="74" y2="88" />
          <path d="M 60,72 Q 70,62 76,70" strokeWidth="2" />
          <line x1="68" y1="66" x2="74" y2="72" strokeWidth="1.5" />
        </g>

        {/* Piston Symbol (Right) */}
        <g stroke="#0033CC" strokeWidth="1.5" fill="#0033CC">
          <rect x="124" y="66" width="16" height="10" rx="1" />
          <line x1="132" y1="76" x2="142" y2="94" strokeWidth="2.5" />
          <circle cx="142" cy="94" r="4" fill="#FFFFFF" stroke="#0033CC" strokeWidth="2" />
        </g>

        {/* Center Portrait St. John Bosco */}
        <g fill="#0033CC">
          <circle cx="100" cy="92" r="16" />
          <path d="M 84,116 C 84,105 92,101 100,101 C 108,101 116,105 116,116 Z" />
          <circle cx="100" cy="90" r="12" fill="#FFFFFF" />
          <path d="M 96,86 C 96,82 104,82 104,86 C 104,92 96,92 96,86 Z" fill="#0033CC" />
        </g>

        {/* 3 Meshed Bottom Cogs */}
        <g fill="#0033CC">
          <circle cx="86" cy="145" r="5" stroke="#0033CC" strokeWidth="1.5" />
          <circle cx="100" cy="147" r="6" stroke="#0033CC" strokeWidth="1.5" />
          <circle cx="114" cy="145" r="5" stroke="#0033CC" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
};



