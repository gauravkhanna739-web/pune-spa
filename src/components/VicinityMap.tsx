import {SPA_INFO} from '../data/spaData';

export function VicinityMap() {
  return (
    <div className="relative bg-[#131210] border border-[#2B261D] overflow-hidden">
      <svg
        viewBox="0 0 640 360"
        className="w-full h-72 sm:h-80 block"
        role="img"
        aria-label="Vicinity map showing Bliss Spa Pune at Shop No.8 on Pune Nagar Road and Mundwa-Kharadi Road"
      >
        <rect width="640" height="360" fill="#0D0C0B" />

        {/* Subtle dark neighborhood blocks */}
        <rect x="40" y="34" width="170" height="96" fill="#161513" />
        <rect x="245" y="34" width="165" height="96" fill="#161513" />
        <rect x="445" y="34" width="155" height="96" fill="#161513" />
        <rect x="40" y="185" width="170" height="125" fill="#161513" />
        <rect x="245" y="185" width="165" height="125" fill="#1A1815" />
        <rect x="445" y="185" width="155" height="125" fill="#161513" />

        {/* Mula-Mutha River curve south of Mundwa */}
        <path
          d="M 0 336 Q 160 315 320 332 T 640 322"
          fill="none"
          stroke="#1D2220"
          strokeWidth="12"
        />

        {/* Secondary streets */}
        <line x1="228" y1="0" x2="228" y2="360" stroke="#221F19" strokeWidth="7" />
        <line x1="428" y1="0" x2="428" y2="360" stroke="#221F19" strokeWidth="7" />

        {/* Pune Nagar Road */}
        <path
          d="M 0 156 L 640 144"
          fill="none"
          stroke="#26221B"
          strokeWidth="14"
        />
        <path
          d="M 0 156 L 640 144"
          fill="none"
          stroke="#6A5934"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />

        {/* Mundwa - Kharadi Road */}
        <path
          d="M 326 0 L 314 360"
          fill="none"
          stroke="#26221B"
          strokeWidth="12"
        />

        {/* Junction roundabout */}
        <circle cx="321" cy="150" r="14" fill="#0D0C0B" stroke="#8C743F" strokeWidth="1.75" />

        {/* Road labels */}
        <text
          x="74"
          y="140"
          fill="#B6AD9C"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="500"
        >
          Pune Nagar Rd (Towards Viman Nagar &amp; Airport)
        </text>
        <text
          x="454"
          y="130"
          fill="#B6AD9C"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="500"
        >
          Wagholi Corridor
        </text>
        <text
          x="338"
          y="256"
          fill="#B6AD9C"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="500"
        >
          Mundwa – Kharadi Rd
        </text>
        <text
          x="466"
          y="246"
          fill="#8A8273"
          fontSize="10.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          EON / Kharadi IT Zone
        </text>
        <text
          x="64"
          y="246"
          fill="#8A8273"
          fontSize="10.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Kalyani Nagar / Koregaon Park
        </text>

        {/* Bliss Spa Pune Pin */}
        <g transform="translate(342, 166)">
          <circle cx="0" cy="0" r="22" fill="#D4AF37" fillOpacity="0.18" />
          <circle cx="0" cy="0" r="8.5" fill="#D4AF37" stroke="#0A0A09" strokeWidth="2.5" />
          <rect
            x="16"
            y="-18"
            width="156"
            height="36"
            rx="2"
            fill="#161513"
            stroke="#D4AF37"
            strokeWidth="1"
          />
          <text
            x="26"
            y="-3"
            fill="#F4EFE6"
            fontSize="11.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="600"
          >
            Bliss Spa Pune
          </text>
          <text
            x="26"
            y="11"
            fill="#D4AF37"
            fontSize="9.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Shop No.8 · Open 24h
          </text>
        </g>
      </svg>

      <div className="bg-[#131210] border-t border-[#2B261D] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-[#B6AD9C]">{SPA_INFO.fullAddress}</p>
        <a
          href={SPA_INFO.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-[#D4AF37] hover:text-[#E3C152] underline underline-offset-4 whitespace-nowrap shrink-0"
        >
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}
