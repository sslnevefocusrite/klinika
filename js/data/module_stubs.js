/**
 * Remaining 23 Austrian Curriculum Pathways across all 8 Continents
 * Every pathway on the Knowledge Map is immediately browsable, aligned to ÖÄK Rasterzeugnis
 * (Basisausbildung + AMuFM), and populated with high-yield starter lessons & FSRS cards
 * ready for deep expansion in Phase 2 or via the Mobile Studio!
 */

function makeStub({
  id, continentId, title, subtitle, accent, emblem, rasterRef, competencyGoal, hexes,
  starterHeading, starterParas, austriaNote, redFlag, cards
}) {
  const tileId = `${id}_1`;
  const tiles = [
    {
      id: tileId,
      title: starterHeading,
      lesson: {
        sections: [
          {
            id: `${tileId}_s1`,
            heading: starterHeading,
            paragraphs: starterParas,
            ...(austriaNote ? { austriaNote } : {}),
            ...(redFlag ? { redFlag } : {})
          }
        ]
      }
    }
  ];
  // Add structured roadmap tiles matching remaining hexes
  const extraTitles = hexes.slice(1).map((_, idx) =>
    idx === 0 ? `${title}: Diagnostik & Scores` : idx === 1 ? `${title}: Therapie & Dosierung (AT)` : `${title}: Nachtdienst-Fälle`
  );
  extraTitles.forEach((tTitle, idx) => {
    const tid = `${id}_${idx + 2}`;
    tiles.push({
      id: tid,
      title: tTitle,
      lesson: {
        sections: [
          {
            id: `${tid}_s1`,
            heading: tTitle,
            paragraphs: [
              `Diese Kachel gehört zum österreichischen Ausbauplan für <strong>${title}</strong> (${rasterRef}).`,
              'Du kannst diese Kachel jederzeit in Phase 2 detailliert befüllen lassen oder direkt über das <strong>+ Studio am Handy</strong> mit eigenen Stationsperlen, Bildern und FSRS-Karten erweitern.'
            ]
          }
        ]
      }
    });
  });

  return {
    pathway: { id, continentId, title, subtitle, accent, emblem, isPilot: false, rasterRef, competencyGoal, hexes, tiles },
    cards: cards.map((c, i) => ({ id: `${id}_c${i + 1}`, pathwayId: id, tileId, sectionId: `${tileId}_s1`, ...c }))
  };
}

export const STUB_MODULES = [
  // --- AKUT & NOTFALL ---
  makeStub({
    id: 'sepsis', continentId: 'akut', title: 'Sepsis & Schock',
    subtitle: 'Hour-1-Bundle, qSOFA/NEWS2, Blutkulturen & Noradrenalin',
    accent: '#C9563C', emblem: 'shield',
    rasterRef: 'ÖÄK Basisausbildung · Notfall & Intensiv-Basics',
    competencyGoal: 'Sepsis früh erkennen und das Hour-1-Bundle (Laktat, Blutkulturen, Antibiose, Volumen, Vasopressor) unverzüglich einleiten.',
    hexes: [{ q: -6, r: -3 }, { q: -5, r: -3 }, { q: -5, r: -2 }],
    starterHeading: 'Sepsis-3 & Hour-1-Bundle',
    starterParas: [
      '<strong>Sepsis</strong> ist eine lebensbedrohliche Organdysfunktion infolge einer fehlregulierten Wirtsantwort auf eine Infektion (SOFA-Anstieg ≥2). Ein <strong>septischer Schock</strong> liegt vor bei Vasopressorbedarf für MAP ≥65 mmHg PLUS Laktat &gt;2 mmol/L trotz adäquater Volumengabe.',
      '<strong>Hour-1-Bundle:</strong> 1) Laktat messen, 2) 2 Paar Blutkulturen VOR Antibiose, 3) Breitspektrum-Antibiotikum i.v. binnen 1 Stunde, 4) Balancierte Kristalloide bei Hypotonie/Laktat ≥4 (Initialbolus, klinisch reevaluieren!), 5) <strong>Noradrenalin</strong> als Vasopressor 1. Wahl für Ziel-MAP ≥65 mmHg.'
    ],
    redFlag: 'Warme Extremitäten + Hypotonie + Fieber oder Hypothermie (&lt;36 °C) + neue Verwirrtheit + Laktat &gt;2 mmol/L -> sofort Sepsis-Alarm!',
    cards: [
      { type: 'cloze', prompt: 'Der Vasopressor der 1. Wahl im septischen Schock ist {{Noradrenalin}} mit einem initialen Ziel-MAP von ≥ {{65 mmHg}}.', explanation: 'Noradrenalin über Perfusor (im Notfall kurzzeitig auch über sicheren großlumigen peripheren Zugang starten, um keine Zeit zu verlieren!).' },
      { type: 'binary', prompt: 'Sollen bei septischem Schock 2 Paar Blutkulturen VOR der ersten Antibiotikagabe abgenommen werden (sofern ohne wesentliche Verzögerung)?', options: ['Ja, immer vor Antibiose (max. wenige Minuten Verzögerung)', 'Nein, erst nach 24h Antibiose abnehmen'], answerIndex: 0, explanation: 'Blutkulturen vor Antibiose sichern den Erregernachweis für die spätere gezielte Deeskalation.' }
    ]
  }),
  makeStub({
    id: 'abcde', continentId: 'akut', title: 'ABCDE & CPR (ERC)',
    subtitle: 'Schockraum-Struktur, ALS-Algorithmus & Anaphylaxie-Adrenalin',
    accent: '#B5384B', emblem: 'heart',
    rasterRef: 'ÖÄK Basisausbildung · Notfallmedizin',
    competencyGoal: 'Kritisch kranke Patienten nach ABCDE stabilisieren, ERC-Reanimation leiten und Anaphylaxie sicher mit Adrenalin i.m. behandeln.',
    hexes: [{ q: -2, r: -3 }, { q: -1, r: -3 }, { q: -1, r: -2 }],
    starterHeading: 'ERC-Reanimation & Anaphylaxie',
    starterParas: [
      '<strong>Defibrillierbare Rhythmen</strong> (Kammerflimmern, pulslose VT): Sofort schocken, alle 2 Min Rhythmuscheck, <strong>Adrenalin 1 mg i.v. + Amiodaron 300 mg i.v.</strong> nach dem 3. Schock! <strong>Nicht-defibrillierbar</strong> (Asystolie, PEA): Adrenalin 1 mg i.v. so schnell wie möglich, dann alle 3–5 Min, und <strong>4H &amp; HITS</strong> beheben.',
      '<strong>Anaphylaxie (ab Grad II/Atemwege/Kreislauf):</strong> <strong>Adrenalin 0,5 mg intramuskulär (i.m.)</strong> in den seitlichen Oberschenkel (M. vastus lateralis) sofort als Erstmaßnahme! Antihistaminika und Kortison sind nur Zweitlinie!'
    ],
    cards: [
      { type: 'mcq', prompt: 'Was ist das allererste, lebensrettende Medikament bei einer Anaphylaxie mit Stridor und RR 75/40 mmHg?', options: ['Adrenalin 0,5 mg intramuskulär (seitlicher Oberschenkel)', 'Cetirizin 10 mg oral', 'Prednisolon 100 mg i.v. allein', 'Furosemid 40 mg i.v.'], answerIndex: 0, explanation: 'Adrenalin i.m. wirkt rasch vasokonstriktorisch, bronchodilatierend und mastzellstabilisierend. Niemals verzögern!' },
      { type: 'cloze', prompt: 'Bei Kammerflimmern gibt man laut ERC-Leitlinie nach dem {{3. Schock}} erstmals Adrenalin 1 mg i.v. sowie {{Amiodaron 300 mg}} i.v.', explanation: 'Hochwertige Thoraxkompressionen (5–6 cm, 100–120/min, minimale Pausen) bleiben das Fundament jeder CPR.' }
    ]
  }),

  // --- INNERE MEDIZIN ---
  makeStub({
    id: 'herzinsuff', continentId: 'innere', title: 'Herzinsuffizienz',
    subtitle: 'HFrEF 4 Säulen (ARNI/ACEi, BB, MRA, SGLT2i) & HFpEF',
    accent: '#4C9A46', emblem: 'heart',
    rasterRef: 'ÖÄK Basisausbildung · Innere Medizin',
    competencyGoal: 'Chronische Herzinsuffizienz leitliniengerecht mit den 4 prognoseverbessernden Säulen einstellen und Dekompensationen verhindern.',
    hexes: [{ q: -5, r: 1 }, { q: -4, r: 1 }, { q: -4, r: 2 }],
    starterHeading: 'Die 4 Säulen der HFrEF-Therapie (ESC)',
    starterParas: [
      'Jeder Patient mit HFrEF (LVEF ≤40%) soll rasch auf alle <strong>4 prognoseverbessernden Säulen</strong> eingestellt werden: <strong>1) ARNI (Sacubitril/Valsartan / Entresto) oder ACE-Hemmer</strong>, <strong>2) Betablocker</strong> (Bisoprolol, Carvedilol, Metoprololsuccinat, Nebivolol), <strong>3) MRA</strong> (Spironolacton/Eplerenon), <strong>4) SGLT2-Hemmer</strong> (Dapagliflozin / Forxiga oder Empagliflozin / Jardiance).',
      '<strong>Auch bei HFpEF (LVEF ≥50%)</strong> haben SGLT2-Hemmer eine Klasse-I-Indikation zur Senkung von Hospitalisierungen!'
    ],
    cards: [
      { type: 'cloze', prompt: 'Die 4 prognoseverbessernden Medikamentensäulen bei HFrEF sind ARNI/ACE-Hemmer, Betablocker, MRA und {{SGLT2-Hemmer}}.', explanation: 'Schleifendiuretika (Furosemid/Torasemid) lindern Stauungssymptome, senken allein aber nicht die Mortalität.' },
      { type: 'binary', prompt: 'Haben SGLT2-Hemmer (Empagliflozin / Dapagliflozin) auch bei HFpEF (erhaltene Pumpfunktion) eine ESC-Klasse-I-Empfehlung?', options: ['Ja, auch ohne Diabetes mellitus!', 'Nein, nur bei HFrEF und Diabetes'], answerIndex: 0, explanation: 'EMPEROR-Preserved & DELIVER etablierten SGLT2-Hemmer über das gesamte LVEF-Spektrum.' }
    ]
  }),
  makeStub({
    id: 'hypertonie', continentId: 'innere', title: 'Hypertonie (ESC 2024)',
    subtitle: 'Neue Kategorie "Erhöhter RR", Ziel 120–129 mmHg & Fixkombis',
    accent: '#3E8E41', emblem: 'heart',
    rasterRef: 'ÖÄK Basisausbildung & AMuFM · Kardiologie',
    competencyGoal: 'Hypertonie mittels Heim-/24h-Messung sichern und nach ESC 2024 mit dualer Fixkombination einstellen.',
    hexes: [{ q: -9, r: 3 }, { q: -8, r: 3 }, { q: -8, r: 4 }],
    starterHeading: 'ESC-Hypertonie-Leitlinie 2024',
    starterParas: [
      'Die <strong>ESC-Leitlinie 2024</strong> definiert 3 Blutdruckkategorien in der Ordination: Nicht erhöht (&lt;120/70), <strong>Erhöhter Blutdruck (120–139 / 70–89 mmHg)</strong> und <strong>Hypertonie (≥140/90 mmHg)</strong>. Bei den meisten behandelten Erwachsenen liegt der neue Zielbereich systolisch bei <strong>120–129 mmHg</strong> (sofern gut vertragen).',
      'Erstlinientherapie: Meist direkt als <strong>niedrigdosierte Zweifach-Fixkombination</strong> aus RAAS-Blocker (ACEi/ARB) + Kalziumantagonist (Amlodipin) oder Thiazid(-artigem) Diuretikum.'
    ],
    cards: [
      { type: 'cloze', prompt: 'Laut ESC-Hypertonie-Leitlinie 2024 liegt der angestrebte systolische Zielblutdruck bei den meisten behandelten Erwachsenen bei {{120–129 mmHg}} (sofern gut vertragen).', explanation: 'Gilt nach dem ALARA-Prinzip ("As Low As Reasonably Achievable") bei guter Verträglichkeit, ohne Orthostase/Gebrechlichkeit.' }
    ]
  }),
  makeStub({
    id: 'diabetes', continentId: 'innere', title: 'Diabetes & Stoffwechsel',
    subtitle: 'DKA-Schema, Hypoglykämie, GLP-1/SGLT2 & stationäre BZ-Führung',
    accent: '#599E34', emblem: 'drop',
    rasterRef: 'ÖÄK Basisausbildung & AMuFM · Endokrinologie',
    competencyGoal: 'Hypoglykämien und diabetische Ketoazidosen (DKA) sicher beherrschen und kardiorenale Diabetes-Medikation einsetzen.',
    hexes: [{ q: -6, r: 4 }, { q: -5, r: 4 }, { q: -6, r: 5 }],
    starterHeading: 'DKA-Notfall & Kalium-Falle',
    starterParas: [
      'Bei der <strong>diabetischen Ketoazidose (DKA)</strong> ist <strong>Volumenersatz</strong> der erste Schritt, gefolgt von kontinuierlichem <strong>i.v.-Altinsulin (0,1 IE/kg/h)</strong>. Entscheidendste Falle: Trotz oft normalem oder erhöhtem initialem Serum-Kalium besteht ein massives <strong>Gesamtkörper-Kaliumdefizit</strong>!',
      '<strong>Bei K⁺ &lt;3,3 mmol/L darf Insulin NICHT gestartet werden</strong>, bevor Kalium substituiert wurde (sonst lebensgefährliche Hypokaliämie durch Insulin-Shift!).'
    ],
    cards: [
      { type: 'binary', prompt: 'DKA-Patient mit BZ 540 mg/dL, pH 7,15 und initialem K⁺ 3,0 mmol/L. Startest du sofort den Insulin-Perfusor?', options: ['Nein! Zuerst Kalium substituieren (K⁺ muss ≥3,3 mmol/L sein)', 'Ja, Insulin hat immer Vorrang vor Kalium'], answerIndex: 0, explanation: 'Insulin treibt Kalium rasch in die Zellen -> bei K⁺ <3,3 mmol/L drohen tödliche Arrhythmien!' }
    ]
  }),
  makeStub({
    id: 'gi_leber', continentId: 'innere', title: 'GI, Leber & Blutung',
    subtitle: 'Obere GI-Blutung, Pankreatitis, Zirrhose & SBP-Punktion',
    accent: '#639C48', emblem: 'drop',
    rasterRef: 'ÖÄK Basisausbildung · Gastroenterologie',
    competencyGoal: 'Akute GI-Blutungen stabilisieren, Aszites auf SBP punktieren und akute Pankreatitis adäquat infundieren.',
    hexes: [{ q: -9, r: 5 }, { q: -8, r: 5 }, { q: -8, r: 6 }],
    starterHeading: 'Obere GI-Blutung & SBP',
    starterParas: [
      'Bei Verdacht auf <strong>akute obere GI-Blutung</strong> (Hämatemesis, Meläna): 2 großlumige Zugänge, Kreuzblut/EKs, restriktive Transfusionsgrenze (<strong>Hb &lt;7 g/dL</strong> bei stabilen Patienten ohne ACS!), <strong>Pantoprazol i.v.</strong> und bei Zirrhose/Varizenverdacht sofort <strong>Terlipressin + Ceftriaxon i.v.</strong> vor Gastroskopie.',
      '<strong>Spontan bakterielle Peritonitis (SBP):</strong> Jeder Zirrhose-Patient mit neuem Aszites oder klinischer Verschlechterung erhält eine diagnostische Parazentese -> <strong>&gt;250 Neutrophile/µL (PMN)</strong> im Aszites beweist SBP -> Ceftriaxon + Humanalbumin!'
    ],
    cards: [
      { type: 'range', prompt: 'Ab wie vielen neutrophilen Granulozyten (PMN) pro µL im Aszitespunktat ist eine spontan bakterielle Peritonitis (SBP) diagnostiziert?', min: 50, max: 1000, step: 50, answer: 250, tolerance: 0, unit: '/µL', explanation: '≥250 PMN/µL im Aszites = SBP -> sofort Ceftriaxon (2 g/d) + Albumin (1,5 g/kg Tag 1, 1 g/kg Tag 3)!' }
    ]
  }),

  // --- PHARMAKOLOGIE & STATION ---
  makeStub({
    id: 'antikoag', continentId: 'pharma', title: 'Antikoagulation',
    subtitle: 'DOAK-Dosisreduktion, NMH (Lovenox), Bridging & Blutungs-Antidote',
    accent: '#28859A', emblem: 'capsule',
    rasterRef: 'ÖÄK Basisausbildung · Pharmakologie',
    competencyGoal: 'DOAKs sicher nach Nierenfunktion dosieren, perioperatives Pausieren planen und Antidote im Notfall kennen.',
    hexes: [{ q: 3, r: 1 }, { q: 4, r: 1 }, { q: 4, r: 2 }],
    starterHeading: 'DOAK-Praxis & Apixaban-Reduktionsregel',
    starterParas: [
      'Die häufigste Fehlerquelle auf Station ist eine unbegründete Unterdosierung von <strong>Apixaban (Eliquis)</strong> bei Vorhofflimmern! Standarddosis ist <strong>2× 5 mg</strong>. Eine Reduktion auf <strong>2× 2,5 mg</strong> erfolgt erst bei <strong>≥2 von 3 ABC-Kriterien</strong>: <strong>A</strong>lter ≥80 Jahre, Gewicht (<strong>B</strong>odyweight) ≤60 kg, <strong>C</strong>reatinin ≥1,5 mg/dL (oder allein bei CrCl 15–29 mL/min).',
      '<strong>Blutungs-Antidote:</strong> Vitamin-K-Antagonisten (Marcoumar/Sintrom) -> <strong>PPSB + Vitamin K</strong>; Dabigatran (Pradaxa) -> <strong>Idarucizumab (Praxbind)</strong>; Faktor-Xa-Hemmer -> PPSB oder Andexanet alfa.'
    ],
    cards: [
      { type: 'cloze', prompt: 'Apixaban (Eliquis) bei Vorhofflimmern wird von 2× 5 mg auf 2× 2,5 mg erst reduziert, wenn mindestens {{2 von 3}} Kriterien erfüllt sind: Alter ≥80 J., Gewicht ≤60 kg oder Kreatinin ≥1,5 mg/dL.', explanation: 'Ein einzelnes Kriterium (z. B. nur 82 Jahre alt bei 75 kg und Krea 1,0) rechtfertigt KEINE Reduktion (erhöht sonst das Schlaganfallrisiko!).' }
    ]
  }),
  makeStub({
    id: 'schmerz', continentId: 'pharma', title: 'Schmerz & Palliativ',
    subtitle: 'WHO-Stufenschema, Novalgin/Mexalen, Opioide & Durchbruchschmerz',
    accent: '#2F7D75', emblem: 'capsule',
    rasterRef: 'ÖÄK Basisausbildung · Schmerztherapie',
    competencyGoal: 'Akute und chronische Schmerzen nach WHO-Schema sicher einstellen und Nebenwirkungen (Obstipation, Agranulozytose, Nierenschaden) vorbeugen.',
    hexes: [{ q: -1, r: 3 }, { q: 0, r: 3 }, { q: 0, r: 4 }],
    starterHeading: 'Nicht-Opioide & Opioid-Begleitmedikation (AT)',
    starterParas: [
      'Auf österreichischen Stationen sind <strong>Metamizol (Novalgin, max. 4 g/d)</strong> und <strong>Paracetamol (Mexalen, max. 4 g/d; bei Leberzirrhose/Untergewicht max. 2 g/d!)</strong> die wichtigsten nierenfreundlichen Nicht-Opioide. Cave Metamizol: selten, aber gefährlich <strong>Agranulozytose</strong> (bei Fieber + Halsschmerz sofort Blutbild!) sowie Blutdruckabfall bei zu rascher i.v.-Gabe.',
      '<strong>Goldene Opioid-Regel:</strong> Bei jeder Dauertherapie mit Opioiden (z. B. Hydromorphon/Hydal, Morphin/Vendal) <strong>immer ein Laxans (z. B. Macrogol/Movicol)</strong> fest mitverordnen (keine Toleranzentwicklung bei Obstipation!) und in den ersten Tagen an Antiemese denken.'
    ],
    cards: [
      { type: 'binary', prompt: 'Entwickelt sich bei einer dauerhaften Opioidtherapie eine Toleranz gegenüber der Opioid-induzierten Obstipation?', options: ['Nein! Ein Laxans muss dauerhaft mitverordnet werden', 'Ja, nach 5 Tagen braucht man kein Laxans mehr'], answerIndex: 0, explanation: 'Gegen Übelkeit und Sedierung entsteht meist Toleranz, gegen die Obstipation praktisch NIE!' }
    ]
  }),
  makeStub({
    id: 'station_mgmt', continentId: 'pharma', title: 'Station & Aufnahme',
    subtitle: 'Aufnahmestatus, Entlassungsbrief, Thromboseprophylaxe & Delir',
    accent: '#3B8A9C', emblem: 'shield',
    rasterRef: 'ÖÄK Basisausbildung · Klinischer Alltag',
    competencyGoal: 'Strukturierte Patientenaufnahme, korrekte Dekursführung, sichere Medikationsanamnese und prägnante Arztbriefe meistern.',
    hexes: [{ q: 2, r: 4 }, { q: 3, r: 4 }, { q: 3, r: 3 }],
    starterHeading: 'Aufnahme-Checkliste in Österreich',
    starterParas: [
      'Jede strukturierte stationäre Aufnahme klärt 6 Kernpunkte: 1) Aktuelle Leitsymptome + Red Flags, 2) <strong>ELGA / e-Medikation</strong> exakt abgleichen (besonders Antikoagulation, Insulin, Kortison, Allergien!), 3) Basisdiagnostik (Vitalparameter, EKG, Labor), 4) <strong>Thromboseprophylaxe</strong> (z. B. Enoxaparin/Lovenox 40 mg s.c. 1×/d bei Immobilität), 5) Bedarfsmedikation (Schmerz, Übelkeit, Schlaf/Unruhe, Fieber), 6) Reanimationsstatus / Patientenverfügung bei Schwerkranken.'
    ],
    cards: [
      { type: 'cloze', prompt: 'Die Standarddosis von Enoxaparin (Lovenox) zur stationären Thromboseprophylaxe bei normaler Nierenfunktion beträgt {{40 mg}} (4.000 IE) s.c. 1× täglich.', explanation: 'Bei eGFR <30 mL/min auf 20 mg s.c. reduzieren (oder UFH erwägen); bei Adipositas ggf. gewichtsadaptiert erhöhen.' }
    ]
  }),

  // --- DIAGNOSTIK & BEFUNDE ---
  makeStub({
    id: 'ekg_basics', continentId: 'diagnostik', title: 'EKG systematisch',
    subtitle: 'Rhythmus, Achse, AV-Blöcke, Schenkelblöcke & QTc-Zeit',
    accent: '#3B82D6', emblem: 'heart',
    rasterRef: 'ÖÄK Basisausbildung · Funktionsdiagnostik',
    competencyGoal: 'Jedes 12-Kanal-EKG systematisch nach einem festen 7-Punkte-Schema befunden.',
    hexes: [{ q: 4, r: -6 }, { q: 5, r: -6 }, { q: 4, r: -5 }, { q: 5, r: -5 }],
    starterHeading: 'Das 7-Punkte-EKG-Schema & QTc-Grenze',
    starterParas: [
      'Befunde jedes EKG strikt gleich: 1) Frequenz (300 / große Kästchen bei 25 mm/s), 2) Rhythmus (Sinus? P vor jedem QRS?), 3) Lagetyp, 4) Zeiten (<strong>PQ 120–200 ms, QRS &lt;120 ms, QTc &lt;450 ms Männer / &lt;460 ms Frauen</strong>), 5) R-Progression V1–V6, 6) ST-Strecke / T-Welle, 7) Vergleich mit Vor-EKG!',
      '<strong>QTc &gt;500 ms:</strong> Hohes Risiko für <strong>Torsades de pointes</strong>! Sofort QTc-verlängernde Medikamente (Haloperidol, Ondansetron, Citalopram, Makrolide, Fluorchinolone, Amiodaron) prüfen und <strong>K⁺ (&gt;4,0) sowie Mg²⁺</strong> hoch-normal ausgleichen!'
    ],
    cards: [
      { type: 'range', prompt: 'Ab welcher QTc-Zeit (in ms) besteht ein deutlich erhöhtes Risiko für Torsades-de-pointes-Tachykardien?', min: 380, max: 600, step: 10, answer: 500, tolerance: 10, unit: 'ms', explanation: 'Ab QTc >500 ms (oder Anstieg >60 ms) kritisch -> auslösende Medikamente stoppen, Kalium & Magnesium substituieren!' }
    ]
  }),
  makeStub({
    id: 'roentgen_sono', continentId: 'diagnostik', title: 'Röntgen & Sono-Basics',
    subtitle: 'Thorax ABCDE-Befundung, POCUS Pleuraerguss, VCI & Restharn',
    accent: '#4F74D6', emblem: 'lungs',
    rasterRef: 'ÖÄK Basisausbildung · Bildgebung',
    competencyGoal: 'Röntgen-Thorax strukturiert sichten und bettseitigen Point-of-Care-Ultraschall (Restharn, freie Flüssigkeit, Pleuraerguss) einsetzen.',
    hexes: [{ q: 7, r: -6 }, { q: 8, r: -6 }, { q: 7, r: -5 }],
    starterHeading: 'Röntgen-Thorax ABCDE-Schema',
    starterParas: [
      '<strong>A (Airways):</strong> Trachea mittelständig? <strong>B (Breathing):</strong> Lungenfelder symmetrisch, Pleuralinie (Pneu?), Infiltrate, Kerley-B? <strong>C (Circulation):</strong> Herz-Thorax-Quotient &lt;0,5 im p.a.-Bild, Mediastinum schlank? <strong>D (Diaphragm):</strong> Zwerchfellkuppeln scharf, freie Luft unter dem Zwerchfell (Hohlorganperforation!)? <strong>E (Everything else):</strong> Fremdmaterial (ZVK-Spitze cavoatrialer Übergang!), Rippenfrakturen.'
    ],
    cards: [
      { type: 'cloze', prompt: 'Sichelförmige freie Luft unter dem rechten Zwerchfell im stehenden Röntgen-Thorax beweist in der Regel eine {{Hohlorganperforation}} (chirurgischer Notfall!).', explanation: 'Besonders bei akutem Abdomen im Nachtdienst immer aktiv die subdiaphragmale Region anschauen!' }
    ]
  }),
  makeStub({
    id: 'basislabor', continentId: 'diagnostik', title: 'Basislabor & Muster',
    subtitle: 'Anämie-MCV, Leberwerte (R-Wert), CRP/PCT & Gerinnung (INR/aPTT)',
    accent: '#2D6FB8', emblem: 'drop',
    rasterRef: 'ÖÄK Basisausbildung · Labormedizin',
    competencyGoal: 'Häufige Laborkonstellationen (Anämie, Cholestase vs. Hepatozellulär, Gerinnungsstörung) rasch diagnostisch einordnen.',
    hexes: [{ q: 4, r: -3 }, { q: 5, r: -3 }, { q: 6, r: -3 }],
    starterHeading: 'Anämie-Abklärung nach MCV & Retikulozyten',
    starterParas: [
      '<strong>Mikrozytär (MCV &lt;80 fL):</strong> Eisenmangel (Ferritin ↓, aber Vorsicht: Ferritin ist ein Akute-Phase-Protein -> Transferrinsättigung mitbestimmen!), Thalassämie, chronische Entzündung. <strong>Makrozytär (MCV &gt;100 fL):</strong> Vitamin-B12- oder Folsäuremangel, Alkohol/Lebererkrankung, MDS, Retikulozytose.',
      '<strong>Immer Retikulozyten</strong> bestimmen: hoch = Blutung oder Hämolyse (LDH ↑, Haptoglobin ↓, indir. Bilirubin ↑); niedrig = Bildungsstörung.'
    ],
    cards: [
      { type: 'binary', prompt: 'Ein Patient mit CRP 18 mg/dL hat ein Ferritin von 85 ng/mL. Schließt das einen Eisenmangel sicher aus?', options: ['Nein! Ferritin ist als Akute-Phase-Protein bei Entzündung falsch hoch', 'Ja, ab Ferritin >30 ist Eisenmangel immer ausgeschlossen'], answerIndex: 0, explanation: 'Bei Entzündung/Herzinsuffizienz/CKD zusätzlich Transferrinsättigung (<20%) prüfen!' }
    ]
  }),
  makeStub({
    id: 'scores_formeln', continentId: 'diagnostik', title: 'Klinische Scores',
    subtitle: 'NEWS2, CHA₂DS₂-VA, Wells, CURB-65, Child-Pugh & korr. Ca²⁺',
    accent: '#548CE0', emblem: 'compass',
    rasterRef: 'ÖÄK Basisausbildung · Entscheidungsscores',
    competencyGoal: 'Validierte klinische Risiko-Scores gezielt zur Entscheidungsunterstützung anwenden (alle direkt im Studio-Rechner nutzbar!).',
    hexes: [{ q: 7, r: -4 }, { q: 8, r: -4 }, { q: 8, r: -3 }],
    starterHeading: 'Wann Scores Entscheidungen verbessern',
    starterParas: [
      'Klinische Scores ersetzen nie die ärztliche Untersuchung, verhindern aber kognitive Verzerrungen (z. B. Überdiagnostik von CT-Angiografien bei niedrigem Wells-Score oder Unterschätzung einer Pneumonie ohne CRB-65). Alle Kern-Rechner sind direkt im <strong>+ Studio -> Klinik-Rechner</strong> offline verfügbar!'
    ],
    cards: [
      { type: 'cloze', prompt: 'In der ESC-Vorhofflimmer-Leitlinie 2024 wurde der Geschlechtsfaktor gestrichen -> man nutzt nun den {{CHA₂DS₂-VA}}-Score (ab ≥2 Pkt klare Antikoagulations-Indikation).', explanation: 'Frauen und Männer erhalten nun identische Schwellenwerte (≥2 Pkt Klasse I, 1 Pkt Klasse IIa).' }
    ]
  }),

  // --- NEURO & PSYCHIATRIE ---
  makeStub({
    id: 'stroke_tia', continentId: 'neuro', title: 'Stroke, TIA & Schwindel',
    subtitle: 'Lyse-Zeitfenster, NIHSS, ABCD2 & HINTS-Untersuchung',
    accent: '#8B5CF6', emblem: 'brain',
    rasterRef: 'ÖÄK Basisausbildung · Neurologie',
    competencyGoal: 'Akuten Schlaganfall im Lyse-/Thrombektomie-Fenster sofort identifizieren und zentralen von peripherem Schwindel trennen.',
    hexes: [{ q: 11, r: -4 }, { q: 12, r: -4 }, { q: 11, r: -3 }],
    starterHeading: 'Time is Brain & HINTS bei akutem Schwindel',
    starterParas: [
      '<strong>Akutes fokal-neurologisches Defizit:</strong> Sofort Blutzucker messen (Hypoglykämie als Stroke-Mimic!), genauen Symptombeginn ("Last Seen Well") erfragen, <strong>natives CCT sofort</strong> (Blutungsausschluss!). i.v.-Thrombolyse standardmäßig binnen <strong>4,5 Stunden</strong> (mit Perfusionsbildgebung bis 9h / Wake-up), mechanische Thrombektomie bei Großgefäßverschluss bis 24h!',
      '<strong>HINTS bei anhaltendem akutem vestibulärem Syndrom:</strong> Ein <em>normaler</em> Kopfimpulstest (HIT), richtungswechselnder Nystagmus oder eine vertikale Skew-Deviation spricht für einen <strong>ZENTRALEN (Kleinhirn-/Hirnstamm-)Infarkt</strong>!'
    ],
    cards: [
      { type: 'binary', prompt: 'Ein Patient mit akutem anhaltendem Drehschwindel und Nystagmus hat einen NORMALEN Kopfimpulstest (keine Rückstellsakkade). Spricht das eher für peripher oder zentral (Stroke)?', options: ['Zentral (Hirnstamm-/Kleinhirninfarkt! -> Bildgebung!)', 'Harmlose periphere Neuritis vestibularis'], answerIndex: 0, explanation: 'Bei peripherer Neuritis vestibularis ist der Kopfimpulstest PATHOLOGISCH (Rückstellsakkade). Ein normaler HIT bei akutem Drehschwindel ist ein klassisches Schlaganfall-Warnzeichen!' }
    ]
  }),
  makeStub({
    id: 'delir_krampf', continentId: 'neuro', title: 'Delir & Krampfanfall',
    subtitle: 'Status epilepticus (Lorazepam), Delir-Ursachen & Kopfschmerz',
    accent: '#7C4DFF', emblem: 'brain',
    rasterRef: 'ÖÄK Basisausbildung · Neuro & Station',
    competencyGoal: 'Status epilepticus leitliniengerecht durchbrechen und das akute stationäre Delir kausal statt vorschnell sedierend behandeln.',
    hexes: [{ q: 13, r: -3 }, { q: 13, r: -2 }, { q: 12, r: -2 }],
    starterHeading: 'Status epilepticus & Delir-Check',
    starterParas: [
      '<strong>Status epilepticus (&gt;5 Min anhaltender tonisch-klonischer Anfall):</strong> Stufe 1 = <strong>Benzodiazepin ausreichend hoch dosiert!</strong> (z. B. <strong>Lorazepam / Temesta 4 mg i.v.</strong> oder Midazolam 10 mg i.m./intranasal). Stufe 2 (bei Fortbestehen): <strong>Levetiracetam (Keppra) 60 mg/kg i.v.</strong> (max. 4500 mg) oder Valproat/Lacosamid.',
      '<strong>Delir auf Station:</strong> Erst nach den reversiblen Ursachen suchen (Infekt, Harnverhalt, Obstipation, Exsikkose, Elektrolyte, Medikamente/Entzug, Schmerz, Hypoxie!).'
    ],
    cards: [
      { type: 'cloze', prompt: 'Die Erstlinientherapie (Stufe 1) eines Status epilepticus besteht aus einem ausreichend dosierten {{Benzodiazepin}} (z. B. Lorazepam 4 mg i.v. oder Midazolam 10 mg i.m.).', explanation: 'Unterdosierung von Benzodiazepinen ist der häufigste Fehler im Notfallmanagement des Status epilepticus!' }
    ]
  }),
  makeStub({
    id: 'psych_akut', continentId: 'neuro', title: 'Akute Psychiatrie',
    subtitle: 'Suizidalität, UbG Österreich, Alkoholentzug & Panikattacke',
    accent: '#9D6BFF', emblem: 'brain',
    rasterRef: 'ÖÄK Basisausbildung & AMuFM · Psychiatrie',
    competencyGoal: 'Suizidalität offen explorieren, das österreichische Unterbringungsgesetz (UbG) kennen und Alkoholentzugsdelir rechtzeitig behandeln.',
    hexes: [{ q: 11, r: -1 }, { q: 12, r: -1 }, { q: 13, r: -1 }],
    starterHeading: 'Suizidalität & Unterbringungsgesetz (UbG AT)',
    starterParas: [
      '<strong>Aktives Ansprechen von Suizidgedanken löst KEINE Suizidalität aus</strong>, sondern entlastet Betroffene und ermöglicht Hilfe. In Österreich regelt das <strong>Unterbringungsgesetz (UbG)</strong> die unfreiwillige Unterbringung bei 1) psychischer Erkrankung, 2) ernstlicher und erheblicher Selbst- oder Fremdgefährdung und 3) Fehlen gelinderer Mittel.',
      '<strong>Alkoholentzug / Wernicke-Prophylaxe:</strong> Bei Verdacht auf Alkoholabhängigkeit IMMER <strong>Thiamin (Vitamin B1, z. B. 100–300 mg i.v.) VOR Glukose-Infusionen</strong> geben, um eine Wernicke-Enzephalopathie zu verhindern!'
    ],
    cards: [
      { type: 'cloze', prompt: 'Bei Patienten mit Alkoholabhängigkeit oder Mangelernährung muss {{Thiamin (Vitamin B1)}} stets VOR einer Glukose-Infusion verabreicht werden.', explanation: 'Glukose ohne Thiamin verbraucht die letzten B1-Reserven und kann eine akute Wernicke-Enzephalopathie auslösen.' }
    ]
  }),

  // --- CHIRURGIE & ORTHO ---
  makeStub({
    id: 'akutes_abdomen', continentId: 'chirurgie', title: 'Akutes Abdomen',
    subtitle: 'Appendizitis, Cholezystitis, Ileus, Divertikulitis & Wundversorgung',
    accent: '#C99624', emblem: 'shield',
    rasterRef: 'ÖÄK Basisausbildung · Chirurgie',
    competencyGoal: 'Das akute Abdomen nach Quadranten differenzieren, Peritonismus sicher prüfen und chirurgische Notfälle rasch vorstellen.',
    hexes: [{ q: -9, r: 9 }, { q: -8, r: 9 }, { q: -8, r: 10 }],
    starterHeading: 'Quadranten-Triage & Analgesie-Mythos',
    starterParas: [
      '<strong>Veralteter Mythos:</strong> "Keine Schmerzmittel beim akuten Abdomen, um die Untersuchung nicht zu verschleiern." <strong>Heute gilt:</strong> Adäquate Analgesie verschleiert keinen echten Peritonismus und verbessert sogar die Kooperationsfähigkeit bei der Untersuchung!',
      '<strong>Bei jeder Frau im gebärfähigen Alter mit Unterbauchschmerz:</strong> Zwingend <strong>Schwangerschaftstest (β-hCG)</strong> zum Ausschluss einer rupturierten Extrauteringravidität! Bei älteren Männern mit Rückenschmerz + Hypotonie: <strong>rupturiertes Bauchaortenaneurysma (BAA)</strong> per Sono ausschließen!'
    ],
    cards: [
      { type: 'cloze', prompt: 'Bei jeder Frau im gebärfähigen Alter mit akutem Unterbauchschmerz ist ein {{Schwangerschaftstest (β-hCG)}} unverzichtbar zum Ausschluss einer Extrauteringravidität.', explanation: 'Rupturierte EUG ist ein lebensbedrohlicher Notfall mit innerer Blutung!' }
    ]
  }),
  makeStub({
    id: 'frakturen_trauma', continentId: 'chirurgie', title: 'Trauma & Frakturen',
    subtitle: 'pDMS-Check, Ottawa Ankle Rules, SHT & Tetanus-Impfschema AT',
    accent: '#D4A12A', emblem: 'shield',
    rasterRef: 'ÖÄK Basisausbildung · Unfallchirurgie & Ortho',
    competencyGoal: 'Extremitätenverletzungen strukturiert mit pDMS prüfen, Kompartmentsyndrom erkennen und Wund-/Tetanusmanagement beherrschen.',
    hexes: [{ q: -6, r: 9 }, { q: -5, r: 9 }, { q: -6, r: 10 }],
    starterHeading: 'pDMS, Kompartmentsyndrom & SHT',
    starterParas: [
      'Bei jeder Extremitätenverletzung und nach jeder Gipsanlage gilt die eiserne Dokumentation: <strong>pDMS</strong> (periphere <strong>D</strong>urchblutung, <strong>M</strong>otorik, <strong>S</strong>ensibilität)!',
      '<strong>Akutes Kompartmentsyndrom:</strong> Stärkster, analgetikarefraktärer Schmerz (besonders bei passiver Dehnung der Muskelloge!) und prall-gespannte Loge. <strong>Wichtige Falle:</strong> Fehlende Pulse sind ein SPÄTZEICHEN! Sofort Gips/Verband bis auf die Haut spalten und Chirurgie alarmieren!'
    ],
    cards: [
      { type: 'binary', prompt: 'Schließt ein gut tastbarer Fußpuls am verletzten Unterschenkel ein beginnendes akutes Kompartmentsyndrom sicher aus?', options: ['Nein! Pulsverlust ist erst ein Spätzeichen', 'Ja, bei tastbarem Puls liegt nie ein Kompartmentsyndrom vor'], answerIndex: 0, explanation: 'Der Logendruck liegt meist unter dem systolischen arteriellen Druck, komprimiert aber bereits die Mikrozirkulation und Venen -> Ischämie trotz tastbarem Puls!' }
    ]
  }),
  makeStub({
    id: 'periop', continentId: 'chirurgie', title: 'Perioperatives Mgmt',
    subtitle: 'Nüchternheit, Medikation am OP-Tag, PONV & Nachblutung',
    accent: '#B8841E', emblem: 'compass',
    rasterRef: 'ÖÄK Basisausbildung · Chirurgie & Anästhesie',
    competencyGoal: 'Die präoperative Medikamentenfreigabe sicher handhaben und postoperative Komplikationen früh erkennen.',
    hexes: [{ q: -8, r: 11 }, { q: -7, r: 11 }, { q: -7, r: 12 }],
    starterHeading: 'Medikation am OP-Tag: Weiternehmen vs. Pausieren',
    starterParas: [
      '<strong>Weiternehmen am OP-Tag:</strong> Betablocker (Rebound-Tachykardie!), Statine, Schilddrüsenhormone, Antiepileptika, inhalative Asthmamittel, meist ASS bei KHK/Stents (nach OP-Risiko).',
      '<strong>Pausieren:</strong> <strong>SGLT2-Hemmer 3–4 Tage vor elektiver OP</strong> (euglykäme Ketoazidose!), <strong>Metformin</strong> (am OP-Tag / bei KM), <strong>ACE-Hemmer/Sartane</strong> am OP-Morgen (intraoperative Hypotonie, v. a. wenn nur wegen Hypertonie), sowie <strong>DOAKs</strong> je nach Blutungsrisiko und Nierenfunktion (24–72h vorher).'
    ],
    cards: [
      { type: 'cloze', prompt: 'SGLT2-Hemmer (z. B. Empagliflozin, Dapagliflozin) müssen vor elektiven Operationen 3–4 Tage pausiert werden wegen des Risikos einer {{euglykämen Ketoazidose}}.', explanation: 'Bei euglykämer Ketoazidose ist der Blutzucker oft fast normal (<250 mg/dL), aber Ketone und metabolische Azidose sind lebensgefährlich!' }
    ]
  }),

  // --- ALLGEMEINMEDIZIN (AMuFM) ---
  makeStub({
    id: 'kreuzschmerz', continentId: 'allgemeinmed', title: 'Kreuzschmerz & Ortho',
    subtitle: 'Red Flags (Kauda!), Yellow Flags, Bildgebung & Bewegung',
    accent: '#C44574', emblem: 'stethoscope',
    rasterRef: 'ÖÄK AMuFM · Bewegungsapparat in der Ordi',
    competencyGoal: 'Unspezifischen Kreuzschmerz evidenzbasiert ohne unnötiges MRT managen und Red Flags (Kauda-Syndrom, Fraktur, Infekt) zuverlässig herausfiltern.',
    hexes: [{ q: 10, r: 2 }, { q: 11, r: 2 }, { q: 10, r: 3 }],
    starterHeading: 'Red Flags vs. unspezifischer Kreuzschmerz',
    starterParas: [
      'Über 85% der akuten Kreuzschmerzen sind <strong>unspezifisch</strong> -> <strong>KEINE sofortige Bildgebung (Röntgen/MRT)</strong> in den ersten 4–6 Wochen ohne Red Flags! Aktivität beibehalten ("Keine Bettruhe!"), kurzzeitig NSAR (Ibuprofen/Naproxen + ggf. PPI) und Aufklärung über die sehr gute Prognose.',
      '<strong>Absolute Red Flags (sofortige Abklärung/Notfall):</strong> <strong>Kauda-equina-Syndrom</strong> (Reithosenanästhesie, Blasen-/Mastdarmstörung -> neurochirurgischer Notfall!), progrediente Paresen, Fieber/Schüttelfrost (Spondylodiszitis), Tumor-Anamnese + Nachtschmerz, Trauma/Osteoporose.'
    ],
    cards: [
      { type: 'mcq', prompt: 'Welche Befundkombination beim akuten Kreuzschmerz erfordert eine SOFORTIGE notfallmäßige MRT- und neurochirurgische Vorstellung?', options: ['Reithosenanästhesie + neu aufgetretener Harnverhalt (Kauda-Syndrom)', 'Lokaler Druckschmerz paravertebral seit 3 Tagen ohne Ausstrahlung', 'Schmerzverstärkung nach langem Sitzen am Schreibtisch', 'Milde Morgensteifigkeit über 10 Minuten'], answerIndex: 0, explanation: 'Kauda-equina-Syndrom ist ein absoluter Notfall -> rasche Dekompression binnen 24–48h entscheidend für Kontinenz!' }
    ]
  }),
  makeStub({
    id: 'derma_hno', continentId: 'allgemeinmed', title: 'Derma & HNO-Blick',
    subtitle: 'Herpes zoster (72h!), Urtikaria, Otitis media & Cerumen',
    accent: '#D95387', emblem: 'stethoscope',
    rasterRef: 'ÖÄK AMuFM · Dermatologie & HNO',
    competencyGoal: 'Häufige Blickdiagnosen der Hausarztpraxis sicher erkennen und zeitkritische Therapien (Herpes zoster, Hörsturz) rechtzeitig einleiten.',
    hexes: [{ q: 6, r: 4 }, { q: 7, r: 4 }, { q: 7, r: 5 }],
    starterHeading: 'Herpes zoster: 72-Stunden-Fenster & Zoster ophthalmicus',
    starterParas: [
      '<strong>Herpes zoster (Gürtelrose):</strong> Gruppierte Bläschen auf gerötetem Grund streng <strong>einseitig innerhalb eines Dermatoms</strong>. Systemische antivirale Therapie (z. B. <strong>Valaciclovir 3× 1000 mg für 7 Tage</strong> oder Brivudin -> <strong>KI: niemals mit 5-FU / Capecitabin kombinieren, tödlich!</strong>) möglichst innerhalb von <strong>72 Stunden</strong> ab Hauteffloreszenz starten.',
      '<strong>Hutchinson-Zeichen (Bläschen an der Nasenspitze):</strong> Hinweis auf Befall des N. nasociliaris -> <strong>Zoster ophthalmicus</strong> -> sofortige augenärztliche Mitbeurteilung + systemische antivirale Therapie!'
    ],
    cards: [
      { type: 'cloze', prompt: 'Bläschen an der Nasenspitze bei Herpes zoster im Gesicht heißen {{Hutchinson-Zeichen}} und weisen auf eine drohende Augenbeteiligung (Zoster ophthalmicus) hin.', explanation: 'Sofortige augenärztliche Untersuchung (Keratitis/Uveitis) und systemische antivirale Therapie einleiten!' }
    ]
  }),
  makeStub({
    id: 'paed_gyn', continentId: 'allgemeinmed', title: 'Pädiatrie & Gyn-Ordi',
    subtitle: 'Fieber beim Kind, Pseudokrupp, Kontrazeption & Schwangeren-Med',
    accent: '#B64672', emblem: 'stethoscope',
    rasterRef: 'ÖÄK AMuFM · Familienmedizin',
    competencyGoal: 'Häufige pädiatrische Akutsituationen (Pseudokrupp, Fieberkrampf) sicher managen und sichere Medikamente in der Schwangerschaft wählen.',
    hexes: [{ q: 9, r: 5 }, { q: 10, r: 5 }, { q: 9, r: 6 }],
    starterHeading: 'Pseudokrupp & sichere Analgetika in der Schwangerschaft',
    starterParas: [
      '<strong>Pseudokrupp (Laryngitis subglottica):</strong> Nächtlicher bellender Husten + inspiratorischer Stridor beim Kleinkind. Erstmaßnahme: Kind beruhigen, kühle Luft und <strong>systemisches Kortison</strong> (z. B. <strong>Dexamethason 0,15–0,6 mg/kg p.o. Einmalgabe</strong> oder Prednisolon-Supp. 100 mg). Bei schwerem Ruhestidor: Adrenalin vernebelt + Überwachung!',
      '<strong>Schwangerschaft-Merksatz:</strong> <strong>Paracetamol</strong> ist in allen Trimestern Analgetikum der 1. Wahl; <strong>NSAR (Ibuprofen, Diclofenac) sind ab der 28. SSW (3. Trimenon) streng kontraindiziert</strong> (vorzeitiger Verschluss des Ductus arteriosus Botalli!).'
    ],
    cards: [
      { type: 'binary', prompt: 'Darf Ibuprofen im 3. Trimenon der Schwangerschaft (ab 28. SSW) als Standard-Schmerzmittel gegeben werden?', options: ['Nein! Risiko für vorzeitigen Verschluss des Ductus arteriosus Botalli', 'Ja, Ibuprofen ist im 3. Trimenon Mittel der 1. Wahl'], answerIndex: 0, explanation: 'Im 3. Trimenon NSAR strikt vermeiden (Ductus-Verschluss + Oligohydramnion) -> Paracetamol bevorzugen!' }
    ]
  }),

  // --- PRÄVENTION & LANGZEIT (AMuFM) ---
  makeStub({
    id: 'score2_praev', continentId: 'praevention', title: 'SCORE2 & Lipide',
    subtitle: 'Kardiovaskuläre Risikostratifizierung (AT = moderates Risiko) & LDL-Ziele',
    accent: '#8D9B2E', emblem: 'compass',
    rasterRef: 'ÖÄK AMuFM · Präventionsmedizin',
    competencyGoal: 'Das 10-Jahres-Risiko mit SCORE2/SCORE2-OP korrekt berechnen, absolute Risikoreduktion (ARR/NNT) erklären und LDL-Ziele erreichen.',
    hexes: [{ q: -1, r: 9 }, { q: 0, r: 9 }, { q: 0, r: 10 }],
    starterHeading: 'SCORE2 in Österreich & LDL-C Zielwerte (ESC)',
    starterParas: [
      'In der europäischen Präventionsleitlinie zählt <strong>Österreich zur Region mit moderatem kardiovaskulärem Risiko</strong>. <strong>SCORE2</strong> gilt für scheinbar gesunde Personen von 40–69 Jahren, <strong>SCORE2-OP</strong> ab 70 Jahren. Bei bekannter ASCVD (KHK, pAVK, Stroke) braucht man keinen SCORE2 mehr -> automatisch <strong>sehr hohes Risiko</strong>!',
      '<strong>ESC-LDL-Zielwerte:</strong> Sehr hohes Risiko (z. B. nach ACS) <strong>&lt;55 mg/dL UND ≥50% Senkung</strong>; Hohes Risiko <strong>&lt;70 mg/dL UND ≥50% Senkung</strong>; Moderates Risiko &lt;100 mg/dL. Kombiniere früh <strong>Statin + Ezetimib</strong> statt nur Statin auszureizen!'
    ],
    cards: [
      { type: 'range', prompt: 'Wie lautet der ESC-LDL-Zielwert (in mg/dL) bei SEHR HOHEM kardiovaskulärem Risiko (z. B. nach akutem Koronarsyndrom)?', min: 30, max: 130, step: 5, answer: 55, tolerance: 5, unit: 'mg/dL', explanation: 'Ziel bei sehr hohem Risiko: LDL-C <55 mg/dL (1,4 mmol/L) UND mindestens 50% Senkung vom Ausgangswert!' }
    ]
  }),
  makeStub({
    id: 'impfplan_at', continentId: 'praevention', title: 'Impfplan Österreich',
    subtitle: 'FSME, Pneumokokken, Herpes zoster, Influenza & Auffrischungsintervalle',
    accent: '#7D9634', emblem: 'shield',
    rasterRef: 'ÖÄK AMuFM · Impfwesen Österreich',
    competencyGoal: 'Den österreichischen Impfplan im Erwachsenen- und Seniorenalter sicher anwenden und Impflücken erkennen.',
    hexes: [{ q: 2, r: 9 }, { q: 3, r: 9 }, { q: 2, r: 10 }],
    starterHeading: 'Österreichischer Impfplan: Die wichtigsten Erwachsenen-Intervalle',
    starterParas: [
      '<strong>FSME (in Österreich Endemiegebiet!):</strong> Grundimmunisierung (3 Dosen), 1. Auffrischung nach 3 Jahren, danach <strong>alle 5 Jahre</strong> bis zum 60. Lebensjahr, ab <strong>60 Jahren alle 3 Jahre</strong>!',
      '<strong>Diphtherie-Tetanus-Pertussis-Polio (4-fach):</strong> Bis 60 Jahre alle <strong>10 Jahre</strong>, ab 60 Jahren alle <strong>5 Jahre</strong>. <strong>Herpes zoster (Shingrix, Totimpfstoff 2 Dosen):</strong> Empfohlen ab 60 Jahren (und ab 18 J. bei Immunsuppression/Risiko). <strong>Pneumokokken:</strong> Konjugatimpfstoff ab 60 Jahren (bzw. bei chronischer Erkrankung).'
    ],
    cards: [
      { type: 'range', prompt: 'Alle wie viele Jahre soll die FSME-Auffrischungsimpfung in Österreich ab dem 60. Lebensjahr erfolgen?', min: 1, max: 10, step: 1, answer: 3, tolerance: 0, unit: 'Jahre', explanation: 'Bis 60 Jahre alle 5 Jahre, ab dem 60. Lebensjahr alle 3 Jahre (Österreichischer Impfplan)!' }
    ]
  }),
  makeStub({
    id: 'geriatrie_poly', continentId: 'praevention', title: 'Polypharmazie & Geriatrie',
    subtitle: 'PRISCUS/FORTA, Deprescribing, Sturzabklärung & Frailty',
    accent: '#98A438', emblem: 'compass',
    rasterRef: 'ÖÄK AMuFM · Geriatrie & Langzeitbetreuung',
    competencyGoal: 'Gefährliche Arzneimittelkombinationen im Alter (Anticholinergika, Benzodiazepine, Dauer-NSAR) erkennen und sicher deprescriben.',
    hexes: [{ q: 0, r: 11 }, { q: 1, r: 11 }, { q: 2, r: 11 }],
    starterHeading: 'Deprescribing & anticholinerge Last',
    starterParas: [
      '<strong>Polypharmazie (≥5 Dauermedikamente)</strong> erhöht Sturz-, Delir- und Hospitalisierungsrisiken massiv. Prüfe bei jedem Medikationsreview die Top-Deprescribing-Kandidaten: <strong>1) PPI ohne Indikation</strong> (schrittweise ausschleichen wegen Säure-Rebound!), <strong>2) Lang wirksame Benzodiazepine / Z-Substanzen</strong> (Sturzgefahr!), <strong>3) Anticholinergika</strong> (z. B. Oxybutynin, Trizyklika -> Delir & Demenz-Verschlechterung!), <strong>4) Dauer-NSAR</strong> (Niere, GI-Blutung, Herzinsuffizienz).'
    ],
    cards: [
      { type: 'cloze', prompt: 'Beim Absetzen einer längerfristigen PPI-Therapie (z. B. Pantoprazol) sollte wegen eines möglichen {{Säure-Rebounds}} über 2–4 Wochen ausgeschlichen werden.', explanation: 'Häufige Übertherapie: PPI nach stationärem Aufenthalt ohne Ulkus-, Blutungs- oder duale Thrombozytenhemmungs-Indikation wieder beenden!' }
    ]
  })
];
