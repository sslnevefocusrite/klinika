/**
 * Österreichisches Taschen-Arzneimittelglossar (18 Kern-Wirkstoffe für Basisausbildung & AMuFM)
 * Ermöglicht anklickbare Wirkstoff-Chips direkt in Lesekarten + schnelles Nachschlagen in der Knowledge Bank!
 */

export const AUSTRIAN_DRUGS = [
  {
    id: 'ass',
    name: 'Acetylsalicylsäure (ASS)',
    brands: 'Thrombo ASS · Aspirin i.v.',
    group: 'Thrombozytenaggregationshemmer',
    dose: 'ACS akut: 150–300 mg p.o. (unmagensaftres.) oder 75–250 mg i.v. · Dauertherapie: 100 mg 1×/d',
    renal: 'Keine Dosisanpassung bei CKD (Cave: Blutungsrisiko bei fortgeschrittener Urämie).',
    cave: 'Kontraindiziert bei aktiver GI-Blutung, Verdacht auf Aortendissektion oder schwerer ASS-Allergie (Asthma-Trias).'
  },
  {
    id: 'furosemid',
    name: 'Furosemid',
    brands: 'Lasix',
    group: 'Schleifendiuretikum',
    dose: 'Akutes Lungenödem: 20–40 mg i.v. (bei Dauertherapie mind. 1–2× gewohnte orale Tagesdosis i.v.)',
    renal: 'Bei schwerer CKD oft höhere Dosen nötig (Ceiling-Dosis beachten), Diurese nach 1–2h prüfen.',
    cave: 'Hypokaliämie, Hyponatriämie, Hypovolämie, metabolische Alkalose, Ototoxizität bei zu rascher Hochdosis-i.v.-Gabe.'
  },
  {
    id: 'nitro',
    name: 'Nitroglycerin (Glyceroltrinitrat)',
    brands: 'Nitrolingual Spray · Perlinganit Perfusor',
    group: 'Nitrat / Vasodilatator',
    dose: 'Akut: 1–2 Hübe s.l. (0,4–0,8 mg), nach 5 Min wiederholbar · Perfusor: 1–5 mg/h',
    renal: 'Keine Dosisanpassung erforderlich.',
    cave: 'ABSOLUT KONTRAINDIZIERT bei PDE-5-Hemmern (Sildenafil <24h, Tadalafil <48h), RR syst. <90 mmHg, RV-Infarkt und hochgradiger Aortenstenose!'
  },
  {
    id: 'enoxaparin',
    name: 'Enoxaparin (NMH)',
    brands: 'Lovenox',
    group: 'Niedermolekulares Heparin',
    dose: 'Thromboseprophylaxe: 40 mg (4.000 IE) s.c. 1×/d · Therapeutisch: 1 mg/kg s.c. 2×/d',
    renal: 'eGFR 15–30 mL/min: Prophylaxe 20 mg 1×/d, Therapie 1 mg/kg 1×/d! Unter eGFR 15 -> UFH bevorzugen.',
    cave: 'HIT-II-Risiko (Thrombozytenkontrolle Tag 5–14), Blutungsrisiko, Anti-Xa-Spiegel bei Adipositas/Schwangerschaft/CKD.'
  },
  {
    id: 'calciumgluconat',
    name: 'Calciumgluconat 10%',
    brands: 'Calciumgluconat 10% B. Braun',
    group: 'Notfall-Elektrolyt / Membranschutz',
    dose: 'Hyperkaliämie mit EKG-Zeichen: 10 mL (= 1 g) langsam i.v. über 2–5 Min unter EKG-Monitoring',
    renal: 'Keine Anpassung erforderlich.',
    cave: 'Senkt das Serum-Kalium NICHT! Wirkt nach 1–3 Min für ca. 30–60 Min (bei anhaltenden EKG-Zeichen nach 5–10 Min wiederholbar). Paravasat vermeiden!'
  },
  {
    id: 'elomel',
    name: 'Balancierte Vollelektrolytlösung',
    brands: 'Elo-Mel isoton · Ringer-Laktat · Jonosteril',
    group: 'Kristalloide Infusion',
    dose: 'Erhaltung ~25–30 mL/kg/d · Volumenbolus akut 250–500 mL reevaluiert',
    renal: 'Volumenstatus streng überwachen (Ödem-/Lungenödem-Risiko bei Anurie/HI).',
    cave: 'Gegenüber NaCl 0,9% deutlich seltener hyperchlorämische Azidose. Enthält ~4–5 mmol/L K+.'
  },
  {
    id: 'augmentin',
    name: 'Amoxicillin / Clavulansäure',
    brands: 'Augmentin · Curam',
    group: 'Aminopenicillin + Betalaktamase-Hemmer',
    dose: 'Stationär i.v.: 2,2 g alle 8h · Ambulant p.o.: 875/125 mg 2×/d (schwer 3×/d)',
    renal: 'eGFR 10–30: Startdosis voll, dann alle 12h · eGFR <10: alle 24h.',
    cave: 'Keine Pseudomonas- und keine Atypiker-Wirkung! NIE bei EBV-Tonsillitis (Arzneimittelexanthem). Cholestatische Hepatitis möglich.'
  },
  {
    id: 'penicillin',
    name: 'Penicillin V / Penicillin G',
    brands: 'Ospen (p.o.) · Penicillin G (i.v.)',
    group: 'Schmalspektrum-Penicillin',
    dose: 'Tonsillitis/Erysipel p.o.: 3× 1,0–1,5 Mio IE (7–10d) · Erysipel stationär i.v.: 3× 5–10 Mio IE',
    renal: 'Bei eGFR <10–20 Dosis halbieren (hohe i.v.-Dosen können bei CKD Krampfanfälle auslösen).',
    cave: 'Goldstandard gegen Gruppe-A-Streptokokken (weltweit keine Resistenz!). Penicillin-Allergie exakt anamnestisch hinterfragen.'
  },
  {
    id: 'ceftriaxon',
    name: 'Ceftriaxon',
    brands: 'Rocephin',
    group: '3.-Generation-Cephalosporin',
    dose: 'Standard CAP/Pyelonephritis: 1× 2 g i.v./d · Meningitis: 2× 2 g i.v./d',
    renal: 'Keine Dosisanpassung bei isolierter Niereninsuffizienz (duale biliäre/renale Elimination!).',
    cave: 'Enterokokken-Lücke! Keine Pseudomonas- und keine Atypiker-Wirkung. Bei Neugeborenen KI wegen Bilirubinverdrängung / Ca-Ausfällung.'
  },
  {
    id: 'piptazo',
    name: 'Piperacillin / Tazobactam',
    brands: 'Tazonam',
    group: 'Breitspektrum-Acylaminopenicillin',
    dose: 'Standard Sepsis/HAP: 4,5 g i.v. alle 6–8h (über 30 Min oder prolongiert 3–4h)',
    renal: 'Erste Dosis immer voll! Ab eGFR 20–40: 4,5 g alle 8h; eGFR <20: 4,5 g alle 12h.',
    cave: 'Deckt Pseudomonas, Enterokokken & Anaerobier ab. Cave: Kombination mit Vancomycin erhöht AKI-Risiko!'
  },
  {
    id: 'clindamycin',
    name: 'Clindamycin',
    brands: 'Dalacin C',
    group: 'Lincosamid',
    dose: 'Standard Weichteil/Knochen: 3× 600 mg p.o. oder i.v.',
    renal: 'Keine Dosisanpassung bei Niereninsuffizienz (hepatische Elimination).',
    cave: 'Sehr hohes Risiko für Clostridioides-difficile-Colitis! Hervorragende Toxinhemmung bei nekrotisierender Fasziitis / TSS.'
  },
  {
    id: 'doxycyclin',
    name: 'Doxycyclin',
    brands: 'Vibramycin · Doxybene',
    group: 'Tetrazyklin',
    dose: 'Tag 1: 200 mg, dann 2× 100 mg (oder 1× 200 mg) p.o. · Borreliose: 10–14 Tage',
    renal: 'Keine Dosisanpassung bei Niereninsuffizienz!',
    cave: 'Phototoxizität (Sonnenschutz!), Ösophagusulzera (mit viel Wasser aufrecht einnehmen, nicht vor dem Hinlegen), KI in Schwangerschaft & Kinder <8 J.'
  },
  {
    id: 'fosfomycin',
    name: 'Fosfomycin-Trometamol',
    brands: 'Monuril',
    group: 'Harnwegs-Antibiotikum',
    dose: 'Unkomplizierte Zystitis: 3 g Einmalgabe p.o. (abends nach Blasenentleerung, nüchtern)',
    renal: 'KI bei eGFR <10 mL/min.',
    cave: 'NUR für unkomplizierte untere Zystitis geeignet! NIEMALS bei Pyelonephritis (unzureichende Nierengewebespiegel).'
  },
  {
    id: 'metamizol',
    name: 'Metamizol',
    brands: 'Novalgin',
    group: 'Nicht-Opioid-Analgetikum (Pyrazolon)',
    dose: '500–1000 mg p.o./i.v. bis 4×/d (Tageshöchstdosis 4 g); i.v. immer langsam als Kurzinfusion!',
    renal: 'Nierenfreundlich! Bei schwerer CKD hohe Einzeldosen/Dauertherapie meiden.',
    cave: 'Seltene, aber lebensbedrohliche Agranulozytose (Patienten über Fieber + Halsschmerz aufklären!) sowie Hypotonie bei zu schneller i.v.-Gabe.'
  },
  {
    id: 'paracetamol',
    name: 'Paracetamol',
    brands: 'Mexalen · Perfalgan i.v.',
    group: 'Nicht-Opioid-Analgetikum & Antipyretikum',
    dose: '500–1000 mg alle 6–8h (max. 4 g/d; bei Lebererkrankung, Alkohol oder <50 kg max. 2 g/d!)',
    renal: 'Sicher bei Niereninsuffizienz (ab eGFR <30 Intervall auf 8h strecken).',
    cave: 'Hepatotoxizität bei Überdosierung (Antidot: N-Acetylcystein!). Analgetikum der 1. Wahl in allen Trimestern der Schwangerschaft.'
  },
  {
    id: 'prednisolon',
    name: 'Prednisolon / Aprednislon',
    brands: 'Aprednislon · Solu-Dacortin i.v.',
    group: 'Systemisches Glukokortikoid',
    dose: 'COPD-Exazerbation: 40 mg p.o. 1×/d für 5 Tage (morgens, kein Ausschleichen nötig!)',
    renal: 'Keine Dosisanpassung.',
    cave: 'Blutzuckerentgleisung (BZ-Profil bei Diabetikern!), Hypertonie, Unruhe/Delir im Alter, GI-Blutung in Kombi mit NSAR.'
  },
  {
    id: 'apixaban',
    name: 'Apixaban (DOAK)',
    brands: 'Eliquis',
    group: 'Direkter Faktor-Xa-Hemmer',
    dose: 'VHF Standard: 2× 5 mg · Reduktion auf 2× 2,5 mg NUR bei ≥2 von 3 Kriterien (≥80 J., ≤60 kg, Krea ≥1,5 mg/dL)',
    renal: 'Einsetzbar bis CrCl 15 mL/min (bei CrCl 15–29 direkt 2× 2,5 mg).',
    cave: 'Häufigster Stationsfehler: unbegründete Unterdosierung bei nur 1 Kriterium! Vor elektiver OP je nach Blutungsrisiko 24–48h pausieren.'
  },
  {
    id: 'lorazepam',
    name: 'Lorazepam',
    brands: 'Temesta',
    group: 'Benzodiazepin',
    dose: 'Status epilepticus: 4 mg langsam i.v. (ggf. 1× wiederholen) · Akute Panik/Angst: 0,5–1 mg Expidet s.l.',
    renal: 'Gut steuerbar (Glukuronidierung, keine aktiven Metaboliten).',
    cave: 'Atemdepression (besonders mit Opioiden!), Sturz- und Delirgefahr bei geriatrischen Patienten, Abhängigkeitspotenzial.'
  }
];

// Keyword matchers to auto-enrich lesson HTML paragraphs with clickable drug chips
const CHIP_PATTERNS = [
  { id: 'furosemid', regex: /\b(Furosemid(?:\s*\(Lasix[^)]*\))?|Lasix)\b/g },
  { id: 'nitro', regex: /\b(Nitroglycerin(?:-Spray)?(?:\s*\(Nitrolingual[^)]*\))?|Nitrolingual)\b/g },
  { id: 'ass', regex: /\b(Thrombo ASS|Aspirin i\.v\.)\b/g },
  { id: 'enoxaparin', regex: /\b(Enoxaparin(?:\s*\/?\s*Lovenox|\s*\(Lovenox\))?|Lovenox)\b/g },
  { id: 'calciumgluconat', regex: /\b(Calciumgluconat 10%)\b/g },
  { id: 'elomel', regex: /\b(Elo-Mel isoton|Ringer-Laktat)\b/g },
  { id: 'augmentin', regex: /\b(Amoxicillin\/Clavulansäure(?:\s*\(Augmentin[^)]*\))?|Augmentin)\b/g },
  { id: 'penicillin', regex: /\b(Penicillin V(?:\s*\(Ospen\))?|Penicillin G|Ospen)\b/g },
  { id: 'ceftriaxon', regex: /\b(Ceftriaxon(?:\s*\(Rocephin\))?)\b/g },
  { id: 'piptazo', regex: /\b(Piperacillin\/Tazobactam(?:\s*\(Tazonam\))?)\b/g },
  { id: 'clindamycin', regex: /\b(Clindamycin(?:\s*\(Dalacin\))?)\b/g },
  { id: 'doxycyclin', regex: /\b(Doxycyclin)\b/g },
  { id: 'fosfomycin', regex: /\b(Fosfomycin(?:\s*\(Monuril\))?)\b/g },
  { id: 'metamizol', regex: /\b(Metamizol(?:\s*\(Novalgin[^)]*\))?)\b/g },
  { id: 'paracetamol', regex: /\b(Paracetamol(?:\s*\(Mexalen[^)]*\))?|Mexalen)\b/g },
  { id: 'prednisolon', regex: /\b(Prednisolon)\b/g },
  { id: 'apixaban', regex: /\b(Apixaban(?:\s*\(Eliquis\))?)\b/g },
  { id: 'lorazepam', regex: /\b(Lorazepam(?:\s*\/?\s*Temesta)?)\b/g }
];

/**
 * Safely enriches plain text inside HTML paragraphs with tappable drug chips (never breaking existing HTML tags!)
 */
export function enrichDrugChips(html) {
  const parts = String(html).split(/(<[^>]+>)/g);
  const usedInPara = new Set();
  return parts
    .map((segment) => {
      if (segment.startsWith('<')) return segment;
      let out = segment;
      for (const p of CHIP_PATTERNS) {
        if (usedInPara.has(p.id)) continue;
        p.regex.lastIndex = 0;
        if (p.regex.test(out)) {
          p.regex.lastIndex = 0;
          usedInPara.add(p.id);
          out = out.replace(p.regex, (m) => `<button type="button" class="drug-chip" data-drug-chip="${p.id}">💊 ${m}</button>`);
        }
      }
      return out;
    })
    .join('');
}

export function getDrugById(id) {
  return AUSTRIAN_DRUGS.find((d) => d.id === id) || null;
}
