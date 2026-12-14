/**
 * 8 Austrian Medical Curriculum Continents (Basisausbildung + Allgemeinmedizin / AMuFM)
 * Arranged as a Kinnu-inspired Hex Archipelago.
 */

export const CONTINENTS = [
  {
    id: 'akut',
    name: 'Akut & Notfall',
    mapLabel: 'Akut & Notfall',
    phase: 'basis',
    phaseLabel: 'Basisausbildung',
    islandFill: '#492228',
    islandStroke: '#592A32',
    badgeColor: '#D94E4E',
    centerHex: { q: -4, r: -4 }
  },
  {
    id: 'innere',
    name: 'Innere Medizin',
    mapLabel: 'Innere',
    phase: 'basis',
    phaseLabel: 'Basisausbildung',
    islandFill: '#2C4621',
    islandStroke: '#38582B',
    badgeColor: '#67B335',
    centerHex: { q: -5, r: 3 }
  },
  {
    id: 'pharma',
    name: 'Pharmakologie & Station',
    mapLabel: 'Pharma',
    phase: 'basis',
    phaseLabel: 'Basisausbildung',
    islandFill: '#1F3F44',
    islandStroke: '#295157',
    badgeColor: '#36A09E',
    centerHex: { q: 3, r: 1 }
  },
  {
    id: 'diagnostik',
    name: 'Diagnostik & Befunde',
    mapLabel: 'Diagnostik',
    phase: 'basis',
    phaseLabel: 'Basisausbildung',
    islandFill: '#213552',
    islandStroke: '#2A4469',
    badgeColor: '#3B82D6',
    centerHex: { q: 3, r: -5 }
  },
  {
    id: 'chirurgie',
    name: 'Chirurgie & Ortho',
    mapLabel: 'Chirurgie',
    phase: 'basis',
    phaseLabel: 'Basisausbildung',
    islandFill: '#4D3F19',
    islandStroke: '#614F20',
    badgeColor: '#D4A12A',
    centerHex: { q: -3, r: 10 }
  },
  {
    id: 'neuro',
    name: 'Neuro & Psychiatrie',
    mapLabel: 'Neuro & Psych',
    phase: 'basis',
    phaseLabel: 'Basisausbildung',
    islandFill: '#3B265E',
    islandStroke: '#4B3178',
    badgeColor: '#8B5CF6',
    centerHex: { q: 9, r: -3 }
  },
  {
    id: 'allgemeinmed',
    name: 'Allgemeinmedizin',
    mapLabel: 'Allgemeinmed.',
    phase: 'amufm',
    phaseLabel: 'AMuFM Erweiterung',
    islandFill: '#4F2237',
    islandStroke: '#662C47',
    badgeColor: '#D95387',
    centerHex: { q: 9, r: 4 }
  },
  {
    id: 'praevention',
    name: 'Prävention & Langzeit',
    mapLabel: 'Prävention',
    phase: 'amufm',
    phaseLabel: 'AMuFM Erweiterung',
    islandFill: '#3E441E',
    islandStroke: '#4F5726',
    badgeColor: '#9AA838',
    centerHex: { q: 4, r: 9 }
  }
];

/**
 * Custom Geometric Origami-Inspired Medical Emblems (SVG)
 * Zero external assets, crisp Kinnu-like folded paper aesthetic on drawer peaks!
 */
export function getOrigamiEmblemSVG(iconType = 'heart') {
  const emblems = {
    heart: `
      <svg viewBox="0 0 96 96" width="84" height="84" aria-hidden="true">
        <defs>
          <linearGradient id="og-h1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF7A8A"/><stop offset="100%" stop-color="#C8294B"/></linearGradient>
          <linearGradient id="og-h2" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E63B5B"/><stop offset="100%" stop-color="#9B1B36"/></linearGradient>
        </defs>
        <polygon points="48,84 12,44 30,18 48,34" fill="url(#og-h1)"/>
        <polygon points="48,84 84,44 66,18 48,34" fill="url(#og-h2)"/>
        <polygon points="48,34 30,18 48,26 66,18" fill="#FF9AA8"/>
        <polygon points="48,84 32,48 48,34 64,48" fill="#FFFFFF" opacity="0.16"/>
        <polyline points="24,48 37,48 42,36 49,59 55,44 61,48 72,48" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    lungs: `
      <svg viewBox="0 0 96 96" width="84" height="84" aria-hidden="true">
        <polygon points="45,14 51,14 51,44 45,44" fill="#E0F2FE"/>
        <polygon points="44,32 18,46 14,76 42,72" fill="#38BDF8"/>
        <polygon points="44,32 32,56 42,72" fill="#0284C7"/>
        <polygon points="52,32 78,46 82,76 54,72" fill="#7DD3FC"/>
        <polygon points="52,32 64,56 54,72" fill="#0EA5E9"/>
        <polygon points="18,46 32,56 14,76" fill="#BAE6FD" opacity="0.5"/>
        <polygon points="78,46 64,56 82,76" fill="#0369A1" opacity="0.35"/>
      </svg>`,
    drop: `
      <svg viewBox="0 0 96 96" width="84" height="84" aria-hidden="true">
        <polygon points="48,12 20,56 48,84" fill="#34D399"/>
        <polygon points="48,12 76,56 48,84" fill="#059669"/>
        <polygon points="48,12 34,56 48,46" fill="#A7F3D0" opacity="0.55"/>
        <polygon points="20,56 48,46 48,84" fill="#10B981" opacity="0.7"/>
        <text x="48" y="61" text-anchor="middle" fill="#FFFFFF" font-family="Nunito,sans-serif" font-weight="900" font-size="20">K+</text>
      </svg>`,
    capsule: `
      <svg viewBox="0 0 96 96" width="84" height="84" aria-hidden="true">
        <g transform="rotate(-35 48 48)">
          <polygon points="22,36 48,30 48,66 22,60" fill="#2DD4BF"/>
          <polygon points="22,36 48,30 48,48 22,48" fill="#99F6E4" opacity="0.55"/>
          <polygon points="48,30 74,36 74,60 48,66" fill="#F8FAFC"/>
          <polygon points="48,48 74,48 74,60 48,66" fill="#CBD5E1"/>
        </g>
        <polygon points="68,18 73,27 83,27 75,33 78,43 68,37 58,43 61,33 53,27 63,27" fill="#F2B830" opacity="0.9"/>
      </svg>`,
    stethoscope: `
      <svg viewBox="0 0 96 96" width="84" height="84" aria-hidden="true">
        <polygon points="48,14 78,34 68,78 28,78 18,34" fill="#F472B6"/>
        <polygon points="48,14 78,34 48,48" fill="#FBCFE8" opacity="0.55"/>
        <polygon points="48,48 78,34 68,78" fill="#DB2777"/>
        <polygon points="48,48 28,78 68,78" fill="#BE185D"/>
        <path d="M35 35v13a13 13 0 0 0 26 0V35M48 61v8a7 7 0 0 0 14 0v-4" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="62" cy="61" r="4.5" fill="#FFFFFF"/>
      </svg>`,
    brain: `
      <svg viewBox="0 0 96 96" width="84" height="84" aria-hidden="true">
        <polygon points="48,16 20,34 24,68 48,80" fill="#A78BFA"/>
        <polygon points="48,16 76,34 72,68 48,80" fill="#7C3AED"/>
        <polygon points="48,16 32,46 48,54" fill="#DDD6FE" opacity="0.55"/>
        <polygon points="48,54 72,68 48,80" fill="#5B21B6" opacity="0.65"/>
        <path d="M36 42l12-8 12 8-12 22z" fill="#FFFFFF" opacity="0.88"/>
      </svg>`,
    shield: `
      <svg viewBox="0 0 96 96" width="84" height="84" aria-hidden="true">
        <polygon points="48,12 80,26 72,62 48,84" fill="#F59E0B"/>
        <polygon points="48,12 16,26 24,62 48,84" fill="#FBBF24"/>
        <polygon points="48,12 16,26 48,46" fill="#FEF3C7" opacity="0.45"/>
        <path d="M48 33v26M35 46h26" stroke="#FFFFFF" stroke-width="6.5" stroke-linecap="round"/>
      </svg>`,
    compass: `
      <svg viewBox="0 0 96 96" width="84" height="84" aria-hidden="true">
        <polygon points="48,12 82,48 48,84 14,48" fill="#A3E635"/>
        <polygon points="48,12 82,48 48,48" fill="#D9F99D" opacity="0.65"/>
        <polygon points="48,48 82,48 48,84" fill="#65A30D"/>
        <polygon points="48,26 57,48 48,70 39,48" fill="#FFFFFF"/>
        <polygon points="48,26 57,48 48,48" fill="#EF542B"/>
      </svg>`
  };
  return emblems[iconType] || emblems.shield;
}
