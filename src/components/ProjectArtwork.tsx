import type { ProjectItem } from '../data/portfolioData';

interface ProjectArtworkProps {
  theme: ProjectItem['previewTheme'];
  accent: string;
  className?: string;
}

export function ProjectArtwork({ theme, accent, className = '' }: ProjectArtworkProps) {
  if (theme === 'fixmate') {
    return (
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className={`h-full w-full block ${className}`}
        aria-hidden="true"
      >
        <rect width="800" height="500" fill="#0B0E11" />
        <circle cx="650" cy="110" r="220" fill={accent} fillOpacity="0.08" />
        <rect
          x="70"
          y="55"
          width="300"
          height="410"
          rx="28"
          fill="#13171D"
          stroke="rgba(244,245,240,0.14)"
        />
        <rect x="94" y="90" width="120" height="12" rx="6" fill={accent} />
        <rect x="94" y="114" width="210" height="10" rx="5" fill="rgba(244,245,240,0.22)" />
        <rect
          x="94"
          y="152"
          width="252"
          height="92"
          rx="16"
          fill="#1A2028"
          stroke="rgba(184,255,59,0.3)"
        />
        <circle cx="132" cy="198" r="22" fill="rgba(184,255,59,0.18)" />
        <rect x="168" y="182" width="130" height="10" rx="5" fill="#F4F5F0" />
        <rect x="168" y="202" width="95" height="8" rx="4" fill="#8E928B" />
        <rect x="94" y="264" width="118" height="82" rx="14" fill="#171B22" />
        <rect x="228" y="264" width="118" height="82" rx="14" fill="#171B22" />
        <rect x="94" y="366" width="252" height="52" rx="26" fill={accent} />
        <rect
          x="420"
          y="95"
          width="315"
          height="185"
          rx="20"
          fill="#12161B"
          stroke="rgba(244,245,240,0.12)"
        />
        <path
          d="M450 235 C495 150, 560 220, 615 160 S690 190, 705 140"
          fill="none"
          stroke={accent}
          strokeWidth="3"
          strokeDasharray="6 6"
        />
        <circle cx="450" cy="235" r="7" fill="#F4F5F0" />
        <circle cx="705" cy="140" r="9" fill={accent} />
        <rect
          x="420"
          y="305"
          width="315"
          height="125"
          rx="20"
          fill="#12161B"
          stroke="rgba(244,245,240,0.12)"
        />
        <rect x="448" y="335" width="140" height="12" rx="6" fill="#F4F5F0" />
        <rect x="448" y="362" width="240" height="8" rx="4" fill="#646963" />
        <rect x="448" y="382" width="180" height="8" rx="4" fill="#646963" />
      </svg>
    );
  }

  if (theme === 'tradepay') {
    return (
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className={`h-full w-full block ${className}`}
        aria-hidden="true"
      >
        <rect width="800" height="500" fill="#090C10" />
        <circle cx="200" cy="120" r="240" fill={accent} fillOpacity="0.08" />
        <rect
          x="65"
          y="65"
          width="670"
          height="370"
          rx="24"
          fill="#11151B"
          stroke="rgba(244,245,240,0.12)"
        />
        <rect x="95" y="100" width="170" height="14" rx="7" fill="rgba(244,245,240,0.2)" />
        <rect x="95" y="132" width="260" height="28" rx="8" fill="#F4F5F0" fillOpacity="0.9" />
        <rect
          x="95"
          y="190"
          width="380"
          height="190"
          rx="16"
          fill="#0B0E12"
          stroke="rgba(244,245,240,0.08)"
        />
        <path
          d="M120 330 L175 290 L230 308 L295 245 L360 262 L440 210"
          fill="none"
          stroke={accent}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <rect
          x="500"
          y="110"
          width="205"
          height="125"
          rx="16"
          fill="#171C24"
          stroke="rgba(99,230,190,0.35)"
        />
        <rect x="522" y="135" width="80" height="10" rx="5" fill={accent} />
        <rect x="522" y="162" width="150" height="18" rx="6" fill="#F4F5F0" />
        <rect x="500" y="255" width="205" height="125" rx="16" fill="#171C24" />
        <rect x="522" y="285" width="160" height="42" rx="21" fill={accent} />
      </svg>
    );
  }

  if (theme === 'homequest') {
    return (
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className={`h-full w-full block ${className}`}
        aria-hidden="true"
      >
        <rect width="800" height="500" fill="#0B0D10" />
        <path
          d="M0 140 H800 M0 280 H800 M0 400 H800 M190 0 V500 M410 0 V500 M620 0 V500"
          stroke="rgba(244,245,240,0.05)"
          strokeWidth="1"
        />
        <polygon
          points="400,115 570,210 400,305 230,210"
          fill="#161B21"
          stroke={accent}
          strokeWidth="2"
        />
        <polygon
          points="230,210 400,305 400,395 230,300"
          fill="#101419"
          stroke="rgba(244,245,240,0.18)"
        />
        <polygon
          points="570,210 400,305 400,395 570,300"
          fill="#1A2028"
          stroke="rgba(244,245,240,0.18)"
        />
        <rect
          x="65"
          y="75"
          width="215"
          height="90"
          rx="16"
          fill="rgba(17,20,24,0.9)"
          stroke="rgba(184,255,59,0.4)"
        />
        <rect x="85" y="98" width="110" height="10" rx="5" fill={accent} />
        <rect x="85" y="122" width="165" height="12" rx="6" fill="#F4F5F0" />
        <rect
          x="520"
          y="340"
          width="215"
          height="95"
          rx="16"
          fill="rgba(17,20,24,0.9)"
          stroke="rgba(244,245,240,0.15)"
        />
        <rect x="542" y="366" width="140" height="10" rx="5" fill="#F4F5F0" />
        <rect x="542" y="390" width="95" height="8" rx="4" fill="#8E928B" />
      </svg>
    );
  }

  if (theme === 'medislot') {
    return (
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className={`h-full w-full block ${className}`}
        aria-hidden="true"
      >
        <rect width="800" height="500" fill="#090C11" />
        <circle cx="620" cy="360" r="220" fill={accent} fillOpacity="0.08" />
        <rect
          x="105"
          y="65"
          width="590"
          height="370"
          rx="26"
          fill="#12161E"
          stroke="rgba(244,245,240,0.12)"
        />
        <rect x="145" y="105" width="44" height="44" rx="12" fill="rgba(116,192,252,0.18)" />
        <path
          d="M167 117 V137 M157 127 H177"
          stroke={accent}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <rect x="208" y="112" width="175" height="12" rx="6" fill="#F4F5F0" />
        <rect x="208" y="134" width="115" height="8" rx="4" fill="#646963" />
        <rect
          x="145"
          y="185"
          width="150"
          height="70"
          rx="14"
          fill="#191F2A"
          stroke={accent}
          strokeWidth="1.5"
        />
        <rect x="315" y="185" width="150" height="70" rx="14" fill="#191F2A" />
        <rect x="485" y="185" width="150" height="70" rx="14" fill="#191F2A" />
        <rect
          x="145"
          y="280"
          width="490"
          height="110"
          rx="18"
          fill="#0D1016"
          stroke="rgba(244,245,240,0.08)"
        />
        <rect x="175" y="315" width="210" height="12" rx="6" fill="#F4F5F0" />
        <rect x="175" y="340" width="150" height="8" rx="4" fill="#8E928B" />
        <rect x="480" y="312" width="125" height="42" rx="21" fill={accent} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className={`h-full w-full block ${className}`}
      aria-hidden="true"
    >
      <rect width="800" height="500" fill="#0A0A0B" />
      <circle cx="400" cy="250" r="185" fill={accent} fillOpacity="0.07" />
      <rect
        x="120"
        y="60"
        width="250"
        height="380"
        rx="20"
        fill="#161618"
        stroke="rgba(244,245,240,0.14)"
      />
      <circle cx="245" cy="200" r="68" fill="#202024" stroke={accent} strokeOpacity="0.4" />
      <rect x="155" y="315" width="180" height="14" rx="7" fill="#F4F5F0" />
      <rect x="155" y="344" width="110" height="10" rx="5" fill="#8E928B" />
      <rect x="155" y="380" width="180" height="36" rx="18" fill={accent} />
      <rect
        x="415"
        y="105"
        width="265"
        height="135"
        rx="18"
        fill="#141416"
        stroke="rgba(244,245,240,0.12)"
      />
      <rect x="445" y="140" width="140" height="12" rx="6" fill="#F4F5F0" />
      <rect x="445" y="168" width="195" height="8" rx="4" fill="#646963" />
      <rect
        x="415"
        y="265"
        width="265"
        height="135"
        rx="18"
        fill="#141416"
        stroke="rgba(244,245,240,0.12)"
      />
      <rect
        x="445"
        y="305"
        width="90"
        height="34"
        rx="17"
        fill="rgba(255,212,59,0.18)"
        stroke={accent}
      />
    </svg>
  );
}
