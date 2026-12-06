import React from 'react';

/**
 * Minimalist Apple-gallery geometric visual glyph representing each topic's core mechanism.
 * Uses only #1d1d1f (ink), #0066cc (Action Blue), #7a7a7a (muted), and #e0e0e0 (hairline).
 */
export const TopicGlyph: React.FC<{ topicId: string; dark?: boolean }> = ({ topicId, dark = false }) => {
  const ink = dark ? '#ffffff' : '#1d1d1f';
  const blue = dark ? '#2997ff' : '#0066cc';
  const muted = dark ? '#8e8e93' : '#7a7a7a';
  const soft = dark ? '#3a3a3c' : '#e0e0e0';

  const renderShape = () => {
    switch (topicId) {
      case 'mimetic-desire':
        return (
          <g>
            <polygon points="48,18 20,72 76,72" fill="none" stroke={soft} strokeWidth="2" />
            <line x1="25" y1="67" x2="45" y2="25" stroke={blue} strokeWidth="2.2" />
            <line x1="51" y1="25" x2="71" y2="67" stroke={ink} strokeWidth="2.2" />
            <circle cx="48" cy="18" r="6" fill={blue} />
            <circle cx="20" cy="72" r="5" fill={ink} />
            <circle cx="76" cy="72" r="5" fill="none" stroke={ink} strokeWidth="2" />
          </g>
        );
      case 'game-theory':
        return (
          <g>
            <rect x="20" y="20" width="56" height="56" rx="6" fill="none" stroke={ink} strokeWidth="2" />
            <line x1="48" y1="20" x2="48" y2="76" stroke={soft} strokeWidth="1.8" />
            <line x1="20" y1="48" x2="76" y2="48" stroke={soft} strokeWidth="1.8" />
            <rect x="52" y="52" width="20" height="20" rx="3" fill={blue} opacity="0.18" />
            <circle cx="62" cy="62" r="4" fill={blue} />
            <circle cx="34" cy="34" r="4" fill={ink} />
          </g>
        );
      case 'psychology-of-status':
        return (
          <g>
            <rect x="22" y="56" width="14" height="20" rx="2" fill={soft} />
            <rect x="41" y="40" width="14" height="36" rx="2" fill={muted} />
            <rect x="60" y="20" width="14" height="56" rx="2" fill={blue} />
            <circle cx="67" cy="13" r="3.5" fill={ink} />
          </g>
        );
      case 'how-money-is-created':
        return (
          <g>
            <rect x="18" y="26" width="24" height="50" rx="4" fill="none" stroke={ink} strokeWidth="2" />
            <rect x="54" y="26" width="24" height="50" rx="4" fill={blue} opacity="0.14" stroke={blue} strokeWidth="2" />
            <path d="M44 42h8M49 38l4 4-4 4" fill="none" stroke={blue} strokeWidth="2" strokeLinecap="round" />
            <line x1="23" y1="36" x2="37" y2="36" stroke={muted} strokeWidth="2" />
            <line x1="59" y1="36" x2="73" y2="36" stroke={blue} strokeWidth="2" />
            <line x1="59" y1="46" x2="73" y2="46" stroke={blue} strokeWidth="2" />
          </g>
        );
      case 'incentive-design':
      case 'law-of-unintended-consequences':
        return (
          <g>
            <path d="M18 64 C32 64, 34 30, 48 30 C62 30, 64 64, 78 26" fill="none" stroke={blue} strokeWidth="2.5" strokeLinecap="round" />
            <line x1="18" y1="74" x2="78" y2="74" stroke={soft} strokeWidth="1.8" />
            <circle cx="48" cy="30" r="4" fill={ink} />
            <circle cx="78" cy="26" r="4" fill={blue} />
          </g>
        );
      case 'how-cults-gain-followers':
      case 'worlds-disappearing-languages':
      case 'how-perfume-is-made':
      case 'origins-of-surnames':
        return (
          <g>
            <polygon points="48,18 20,74 76,74" fill="none" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
            <line x1="39" y1="36" x2="57" y2="36" stroke={blue} strokeWidth="2" />
            <line x1="31" y1="52" x2="65" y2="52" stroke={muted} strokeWidth="1.8" />
            <line x1="25" y1="64" x2="71" y2="64" stroke={soft} strokeWidth="1.8" />
            <circle cx="48" cy="27" r="3" fill={blue} />
          </g>
        );
      case 'evolution-of-cooperation':
      case 'how-myths-survive':
        return (
          <g>
            <circle cx="48" cy="48" r="24" fill="none" stroke={soft} strokeWidth="2" />
            <path d="M48 24 A24 24 0 0 1 72 48" fill="none" stroke={blue} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M48 72 A24 24 0 0 1 24 48" fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="48" cy="24" r="4" fill={blue} />
            <circle cx="48" cy="72" r="4" fill={ink} />
          </g>
        );
      case 'economics-of-attention':
      case 'magic-tricks-exploit-attention':
        return (
          <g>
            <path d="M16 48 C28 28, 68 28, 80 48 C68 68, 28 68, 16 48 Z" fill="none" stroke={ink} strokeWidth="2" />
            <circle cx="48" cy="48" r="10" fill="none" stroke={blue} strokeWidth="2.2" />
            <circle cx="48" cy="48" r="4" fill={blue} />
          </g>
        );
      case 'power-laws':
        return (
          <g>
            <line x1="20" y1="20" x2="20" y2="76" stroke={soft} strokeWidth="2" />
            <line x1="20" y1="76" x2="78" y2="76" stroke={soft} strokeWidth="2" />
            <path d="M24 22 C26 56, 36 68, 76 72" fill="none" stroke={blue} strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="25" cy="25" r="3.5" fill={ink} />
          </g>
        );
      case 'why-civilizations-collapse':
      case 'anatomy-of-a-financial-bubble':
      case 'dutch-tulip-bubble':
      case 'japans-lost-decades':
        return (
          <g>
            <line x1="18" y1="74" x2="78" y2="74" stroke={soft} strokeWidth="1.8" />
            <path d="M18 68 L34 58 L48 22 L58 64 L76 66" fill="none" stroke={blue} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx="48" cy="22" r="4" fill={ink} />
          </g>
        );
      case 'psychology-of-risk':
        return (
          <g>
            <line x1="48" y1="16" x2="48" y2="80" stroke={soft} strokeWidth="1.6" />
            <line x1="16" y1="48" x2="80" y2="48" stroke={soft} strokeWidth="1.6" />
            <path d="M48 48 C56 32, 66 28, 78 26" fill="none" stroke={blue} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M48 48 C42 66, 32 74, 20 77" fill="none" stroke={ink} strokeWidth="2.8" strokeLinecap="round" />
          </g>
        );
      case 'fermi-paradox':
        return (
          <g>
            <circle cx="48" cy="48" r="28" fill="none" stroke={soft} strokeWidth="1.6" strokeDasharray="4 4" />
            <circle cx="48" cy="48" r="18" fill="none" stroke={muted} strokeWidth="1.8" />
            <circle cx="48" cy="48" r="7" fill={blue} />
            <circle cx="71" cy="31" r="2.5" fill={ink} />
          </g>
        );
      case 'history-of-timekeeping':
        return (
          <g>
            <circle cx="48" cy="48" r="27" fill="none" stroke={ink} strokeWidth="2.2" />
            <circle cx="48" cy="48" r="21" fill="none" stroke={soft} strokeWidth="1.2" />
            <line x1="48" y1="48" x2="48" y2="30" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
            <line x1="48" y1="48" x2="62" y2="54" stroke={blue} strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="48" cy="48" r="3" fill={blue} />
          </g>
        );
      case 'history-of-cartography':
        return (
          <g>
            <circle cx="48" cy="48" r="27" fill="none" stroke={ink} strokeWidth="2" />
            <ellipse cx="48" cy="48" rx="13" ry="27" fill="none" stroke={blue} strokeWidth="1.8" />
            <line x1="21" y1="48" x2="75" y2="48" stroke={muted} strokeWidth="1.6" />
            <line x1="25" y1="35" x2="71" y2="35" stroke={soft} strokeWidth="1.4" />
            <line x1="25" y1="61" x2="71" y2="61" stroke={soft} strokeWidth="1.4" />
          </g>
        );
      case 'history-of-espionage':
        return (
          <g>
            <rect x="24" y="42" width="48" height="32" rx="6" fill="none" stroke={ink} strokeWidth="2" />
            <path d="M34 42 V32 A14 14 0 0 1 62 32 V42" fill="none" stroke={blue} strokeWidth="2.2" />
            <circle cx="48" cy="57" r="4" fill={blue} />
          </g>
        );
      case 'silk-road':
        return (
          <g>
            <path d="M18 62 Q34 26 48 48 T78 32" fill="none" stroke={blue} strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="18" cy="62" r="4.5" fill={ink} />
            <circle cx="48" cy="48" r="5" fill={blue} />
            <circle cx="78" cy="32" r="4.5" fill={ink} />
          </g>
        );
      case 'history-of-your-own-family':
        return (
          <g>
            <circle cx="48" cy="70" r="4.5" fill={blue} />
            <line x1="48" y1="65" x2="32" y2="46" stroke={ink} strokeWidth="1.8" />
            <line x1="48" y1="65" x2="64" y2="46" stroke={ink} strokeWidth="1.8" />
            <circle cx="32" cy="44" r="4" fill={ink} />
            <circle cx="64" cy="44" r="4" fill={ink} />
            <line x1="32" y1="40" x2="22" y2="24" stroke={muted} strokeWidth="1.5" />
            <line x1="32" y1="40" x2="40" y2="24" stroke={muted} strokeWidth="1.5" />
            <line x1="64" y1="40" x2="56" y2="24" stroke={muted} strokeWidth="1.5" />
            <line x1="64" y1="40" x2="74" y2="24" stroke={muted} strokeWidth="1.5" />
            <circle cx="22" cy="22" r="3" fill={muted} />
            <circle cx="40" cy="22" r="3" fill={muted} />
            <circle cx="56" cy="22" r="3" fill={muted} />
            <circle cx="74" cy="22" r="3" fill={muted} />
          </g>
        );
      case 'how-cities-shape-behaviour':
        return (
          <g>
            <rect x="20" y="22" width="22" height="22" rx="3" fill="none" stroke={ink} strokeWidth="2" />
            <rect x="54" y="22" width="22" height="22" rx="3" fill={blue} opacity="0.16" stroke={blue} strokeWidth="2" />
            <rect x="20" y="54" width="22" height="22" rx="3" fill={blue} opacity="0.16" stroke={blue} strokeWidth="2" />
            <rect x="54" y="54" width="22" height="22" rx="3" fill="none" stroke={ink} strokeWidth="2" />
          </g>
        );
      case 'business-behind-formula-1':
      case 'how-airports-make-money':
      case 'economics-of-restaurants':
        return (
          <g>
            <circle cx="48" cy="48" r="25" fill="none" stroke={soft} strokeWidth="7" />
            <path d="M48 23 A25 25 0 0 1 73 48" fill="none" stroke={blue} strokeWidth="7" strokeLinecap="round" />
            <path d="M73 48 A25 25 0 0 1 32 67" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" />
          </g>
        );
      case 'stoicism-beyond-instagram':
        return (
          <g>
            <circle cx="48" cy="48" r="27" fill="none" stroke={soft} strokeWidth="2" strokeDasharray="4 3" />
            <circle cx="48" cy="48" r="14" fill={blue} opacity="0.14" stroke={blue} strokeWidth="2.2" />
            <circle cx="48" cy="48" r="4" fill={blue} />
          </g>
        );
      case 'how-auction-houses-work':
        return (
          <g>
            <rect x="22" y="66" width="52" height="6" rx="3" fill={ink} />
            <rect x="34" y="26" width="26" height="14" rx="3" transform="rotate(-25 47 33)" fill={blue} />
            <line x1="48" y1="38" x2="64" y2="58" stroke={ink} strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'medici-family':
      case 'renaissance-patronage':
      case 'famous-art-forgeries':
        return (
          <g>
            <rect x="24" y="20" width="48" height="56" rx="4" fill="none" stroke={ink} strokeWidth="2" />
            <rect x="31" y="27" width="34" height="42" rx="2" fill="none" stroke={blue} strokeWidth="1.8" />
            <circle cx="48" cy="44" r="8" fill={blue} opacity="0.2" stroke={blue} strokeWidth="1.8" />
          </g>
        );
      case 'how-memory-rewrites-itself':
        return (
          <g>
            <path d="M20 34 H58 L52 44 H20" fill="none" stroke={muted} strokeWidth="2" strokeLinecap="round" />
            <path d="M20 52 H74" fill="none" stroke={blue} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M20 66 H62" fill="none" stroke={soft} strokeWidth="2" strokeLinecap="round" />
            <circle cx="74" cy="52" r="4" fill={blue} />
          </g>
        );
      case 'psychology-of-crowds':
        return (
          <g>
            <circle cx="26" cy="56" r="4.5" fill={blue} />
            <circle cx="40" cy="48" r="4.5" fill={blue} />
            <circle cx="54" cy="40" r="4.5" fill={blue} />
            <circle cx="68" cy="32" r="4.5" fill={ink} />
            <path d="M26 56 L68 32" fill="none" stroke={blue} strokeWidth="1.8" strokeDasharray="3 3" />
            <circle cx="54" cy="64" r="4" fill={soft} />
            <circle cx="68" cy="64" r="4" fill={soft} />
          </g>
        );
      case 'science-of-expertise':
        return (
          <g>
            <path d="M18 72 C28 68, 36 32, 78 24" fill="none" stroke={blue} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M18 72 C32 54, 46 52, 78 52" fill="none" stroke={muted} strokeWidth="2" strokeDasharray="4 3" />
            <circle cx="78" cy="24" r="3.5" fill={blue} />
          </g>
        );
      case 'history-of-propaganda':
      case 'how-advertising-creates-desire':
      case 'art-of-persuasion':
        return (
          <g>
            <polygon points="22,42 54,26 54,70 22,54" fill="none" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
            <path d="M62 38 A14 14 0 0 1 62 58" fill="none" stroke={blue} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M69 31 A22 22 0 0 1 69 65" fill="none" stroke={blue} strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
          </g>
        );
      case 'why-people-obey-authority':
        return (
          <g>
            <circle cx="48" cy="24" r="7" fill={blue} />
            <line x1="48" y1="31" x2="48" y2="54" stroke={ink} strokeWidth="2.2" />
            <line x1="26" y1="54" x2="70" y2="54" stroke={ink} strokeWidth="2" />
            <circle cx="26" cy="70" r="5" fill="none" stroke={ink} strokeWidth="2" />
            <circle cx="48" cy="70" r="5" fill="none" stroke={ink} strokeWidth="2" />
            <circle cx="70" cy="70" r="5" fill="none" stroke={ink} strokeWidth="2" />
          </g>
        );
      case 'how-taste-develops':
      case 'psychology-of-self-deception':
        return (
          <g>
            <rect x="20" y="20" width="56" height="56" rx="8" fill="none" stroke={soft} strokeWidth="1.8" />
            <line x1="48" y1="20" x2="48" y2="76" stroke={soft} strokeWidth="1.4" />
            <line x1="20" y1="48" x2="76" y2="48" stroke={soft} strokeWidth="1.4" />
            <circle cx="62" cy="34" r="7" fill={blue} />
            <circle cx="34" cy="62" r="5" fill={ink} />
          </g>
        );
      case 'history-of-coffeehouses':
        return (
          <g>
            <circle cx="48" cy="48" r="10" fill={blue} />
            <circle cx="24" cy="30" r="5" fill="none" stroke={ink} strokeWidth="2" />
            <circle cx="72" cy="30" r="5" fill="none" stroke={ink} strokeWidth="2" />
            <circle cx="24" cy="66" r="5" fill="none" stroke={ink} strokeWidth="2" />
            <circle cx="72" cy="66" r="5" fill="none" stroke={ink} strokeWidth="2" />
            <line x1="28" y1="33" x2="40" y2="42" stroke={muted} strokeWidth="1.6" />
            <line x1="68" y1="33" x2="56" y2="42" stroke={muted} strokeWidth="1.6" />
            <line x1="28" y1="63" x2="40" y2="54" stroke={muted} strokeWidth="1.6" />
            <line x1="68" y1="63" x2="56" y2="54" stroke={muted} strokeWidth="1.6" />
          </g>
        );
      case 'origins-of-swear-words':
      case 'history-of-duelling':
        return (
          <g>
            <line x1="24" y1="70" x2="72" y2="26" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
            <line x1="72" y1="70" x2="24" y2="26" stroke={blue} strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="48" cy="48" r="5" fill={blue} />
          </g>
        );
      default:
        return (
          <g>
            <circle cx="38" cy="48" r="17" fill="none" stroke={ink} strokeWidth="2" />
            <circle cx="58" cy="48" r="17" fill="none" stroke={blue} strokeWidth="2" />
            <circle cx="48" cy="48" r="3.5" fill={blue} />
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 96 96" className="w-16 h-16 shrink-0" aria-hidden="true">
      {renderShape()}
    </svg>
  );
};
