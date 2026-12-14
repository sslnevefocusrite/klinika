/**
 * Built-in Austrian Clinical Calculators & Scores + Safe Declarative Custom Tool Engine
 * Allows Michael to run essential shift calculators offline AND add new custom scores directly on his phone!
 */

export const BUILTIN_CLINICAL_TOOLS = [
  {
    id: 'tool_curb65',
    name: 'CRB-65 / CURB-65 (Pneumonie)',
    category: 'Akut & Pneumologie',
    kind: 'score',
    description: 'Schweregrad- & Hospitalisierungsentscheidung bei ambulant erworbener Pneumonie (CAP).',
    criteria: [
      { id: 'c', label: 'Confusion (neue Verwirrtheit)', points: 1 },
      { id: 'u', label: 'Urea / Harnstoff > 42 mg/dL (BUN > 19 / > 7 mmol/L)', points: 1 },
      { id: 'r', label: 'Respiratory Rate ≥ 30 / min', points: 1 },
      { id: 'b', label: 'Blutdruck syst. < 90 oder diast. ≤ 60 mmHg', points: 1 },
      { id: 'a', label: 'Alter ≥ 65 Jahre', points: 1 }
    ],
    thresholds: [
      { max: 1, text: '0–1 Pkt: Niedriges Risiko (Letalität <3%). Ambulante Therapie erwägen (falls keine Hypoxämie / sozialen Hindernisse).' },
      { max: 2, text: '2 Pkt: Mittleres Risiko (~9%). Stationäre Aufnahme empfohlen.' },
      { max: 5, text: '3–5 Pkt: Hohes Risiko (15–40%). Stationär / Überwachung / ICU prüfen, i.v.-Breitspektrum-Antibiose sofort!' }
    ]
  },
  {
    id: 'tool_wells_pe',
    name: 'Wells-Score Lungenembolie (LAE)',
    category: 'Akut & Notfall',
    kind: 'score',
    description: 'Klinische Vortestwahrscheinlichkeit für LAE vor D-Dimer bzw. CT-Angiografie.',
    criteria: [
      { id: 'dvt', label: 'Klinische Zeichen einer TVT (Beinschwellung, Schmerz)', points: 3 },
      { id: 'alt', label: 'LAE wahrscheinlicher als andere Diagnose', points: 3 },
      { id: 'hr', label: 'Herzfrequenz > 100 / min', points: 1.5 },
      { id: 'immob', label: 'Immobilisation ≥ 3 Tage oder OP in letzten 4 Wochen', points: 1.5 },
      { id: 'prev', label: 'Frühere TVT oder LAE', points: 1.5 },
      { id: 'hem', label: 'Hämoptysen', points: 1 },
      { id: 'mal', label: 'Aktives Malignom (Therapie innerhalb 6 Monate)', points: 1 }
    ],
    thresholds: [
      { max: 4, text: '≤ 4,0 Pkt: LAE unwahrscheinlich -> altersadjustiertes D-Dimer bestimmen (ab 50 J.: Alter × 10 µg/L).' },
      { max: 20, text: '> 4,0 Pkt: LAE wahrscheinlich -> direkt CT-Pulmonalisangiografie (und bei Verzögerung bereits therapeutisch antikoagulieren!).' }
    ]
  },
  {
    id: 'tool_mcisaac',
    name: 'McIsaac-Score (Tonsillitis / Ordi)',
    category: 'Allgemeinmedizin',
    kind: 'score',
    description: 'Abschätzung einer Gruppe-A-Streptokokken-Tonsillitis in der Hausarztpraxis.',
    criteria: [
      { id: 'fever', label: 'Fieber > 38 °C in der Anamnese', points: 1 },
      { id: 'nocough', label: 'Kein Husten', points: 1 },
      { id: 'nodes', label: 'Schmerzhafte vordere zervikale Lymphknoten', points: 1 },
      { id: 'exudate', label: 'Tonsillenschwellung oder Exsudat / Stippchen', points: 1 },
      { id: 'young', label: 'Alter 3–14 Jahre (+1)', points: 1 },
      { id: 'old', label: 'Alter ≥ 45 Jahre (−1)', points: -1 }
    ],
    thresholds: [
      { max: 2, text: '≤ 2 Pkt: Meist viral. KEIN Antibiotikum, symptomatische Therapie & Sicherheitsnetz.' },
      { max: 3, text: '3 Pkt: Strep-A-Schnelltest oder verzögertes Rezept (Delayed Prescription) erwägen.' },
      { max: 6, text: '4–5 Pkt: Bei klinischer Belastung Penicillin V (Ospen) 3× 1,0–1,5 Mio IE p.o. für 7–10 Tage erwägen.' }
    ]
  },
  {
    id: 'tool_cha2ds2',
    name: 'CHA₂DS₂-VA-Score (Vorhofflimmern, ESC 2024)',
    category: 'Innere Medizin',
    kind: 'score',
    description: 'Schlaganfallrisiko bei nicht-valvulärem VHF (ESC 2024 ohne Geschlechtsfaktor).',
    criteria: [
      { id: 'c', label: 'C: Chronische Herzinsuffizienz / LV-Dysfunktion', points: 1 },
      { id: 'h', label: 'H: Arterielle Hypertonie', points: 1 },
      { id: 'a2', label: 'A₂: Alter ≥ 75 Jahre', points: 2 },
      { id: 'd', label: 'D: Diabetes mellitus', points: 1 },
      { id: 's2', label: 'S₂: Schlaganfall / TIA / Thromboembolie', points: 2 },
      { id: 'v', label: 'V: Gefäßerkrankung (KHK, pAVK, Aortenplaque)', points: 1 },
      { id: 'a1', label: 'A: Alter 65–74 Jahre (nicht mit ≥75 kombinieren)', points: 1 }
    ],
    thresholds: [
      { max: 0, text: '0 Pkt: Sehr niedriges Risiko -> keine orale Antikoagulation erforderlich.' },
      { max: 1, text: '1 Pkt: Orale Antikoagulation (DOAK) erwägen (Klasse IIa, ESC 2024).' },
      { max: 10, text: '≥ 2 Pkt: Klare Indikation zur oralen Antikoagulation (Klasse I, DOAK bevorzugt vor VKA).' }
    ]
  },
  {
    id: 'tool_corr_ca',
    name: 'Albumin-korrigiertes Kalzium (AT: mmol/L)',
    category: 'Labor & Elektrolyte',
    kind: 'formula',
    description: 'Formel: Ca_korr = Ca_gemessen + 0,02 × (40 − Albumin [g/L]). (Norm 2,15–2,55 mmol/L)',
    inputs: [
      { id: 'ca', label: 'Gemessenes Kalzium (mmol/L)', defaultVal: 2.05, step: 0.01 },
      { id: 'alb', label: 'Serum-Albumin (g/L)', defaultVal: 28, step: 1 }
    ],
    unit: 'mmol/L',
    compute: ({ ca, alb }) => {
      const val = ca + 0.02 * (40 - alb);
      let interp = 'Normokalzämie (2,15–2,55 mmol/L). Bei Unsicherheit ionisiertes Ca²⁺ in der BGA messen!';
      if (val < 2.15) interp = 'Echte Hypokalzämie! QTc im EKG prüfen, Mg²⁺ kontrollieren, ggf. Calciumgluconat.';
      else if (val > 2.65) interp = 'Hyperkalzämie! Volumen (NaCl 0,9% / balanciert), PTH + Malignom-Abklärung, EKG (verkürzte QT).';
      return { value: val.toFixed(2), interp };
    }
  },
  {
    id: 'tool_anion_gap',
    name: 'Anionenlücke & Winter-Formel (BGA)',
    category: 'Akut & BGA',
    kind: 'formula',
    description: 'AG = Na⁺ − (Cl⁻ + HCO₃⁻) [Norm 8–12]. Erwartetes pCO₂ = 1,5 × HCO₃⁻ + 8 (±2).',
    inputs: [
      { id: 'na', label: 'Natrium Na⁺ (mmol/L)', defaultVal: 138, step: 1 },
      { id: 'cl', label: 'Chlorid Cl⁻ (mmol/L)', defaultVal: 102, step: 1 },
      { id: 'hco3', label: 'Bikarbonat HCO₃⁻ (mmol/L)', defaultVal: 16, step: 0.5 }
    ],
    unit: 'mmol/L',
    compute: ({ na, cl, hco3 }) => {
      const ag = na - (cl + hco3);
      const winter = 1.5 * hco3 + 8;
      let interp = `Anionenlücke ${ag > 12 ? 'ERHÖHT (HAGMA -> Laktat, Ketoazidose, Urämie, Intoxikation!)' : 'normal (NAGMA -> Diarrhoe, RTA)'}. `;
      interp += `Erwartetes pCO₂ (Winter-Formel): ${(winter - 2).toFixed(1)}–${(winter + 2).toFixed(1)} mmHg.`;
      return { value: `AG ${ag.toFixed(1)}`, interp };
    }
  },
  {
    id: 'tool_corr_na',
    name: 'Glukose-korrigiertes Natrium',
    category: 'Labor & Elektrolyte',
    kind: 'formula',
    description: 'Bei Hyperglykämie (z. B. DKA/HHS): Na_korr = Na + 0,016 × (Glukose [mg/dL] − 100).',
    inputs: [
      { id: 'na', label: 'Gemessenes Natrium (mmol/L)', defaultVal: 128, step: 1 },
      { id: 'glu', label: 'Blutzucker (mg/dL)', defaultVal: 480, step: 10 }
    ],
    unit: 'mmol/L',
    compute: ({ na, glu }) => {
      const corr = na + 0.016 * Math.max(0, glu - 100);
      const interp = corr >= 135
        ? 'Pseudohyponatriämie durch Hyperglykämie (Translokation)! Mit Insulin/Volumen steigt Na⁺ automatisch wieder an.'
        : 'Auch nach Glukose-Korrektur besteht eine echte Hyponatriämie (<135 mmol/L).';
      return { value: corr.toFixed(1), interp };
    }
  }
];

/**
 * Evaluate a user-created declarative score tool (no eval needed -> 100% safe!)
 */
export function evaluateScoreTool(tool, checkedIds) {
  let sum = 0;
  for (const crit of tool.criteria || []) {
    if (checkedIds.has(crit.id)) sum += Number(crit.points || 0);
  }
  const matched = (tool.thresholds || []).find((t) => sum <= t.max) || (tool.thresholds || [])[tool.thresholds.length - 1];
  return {
    value: `${sum} Pkt`,
    interp: matched ? matched.text : 'Ergebnis berechnet.'
  };
}
