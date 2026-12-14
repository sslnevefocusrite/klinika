/**
 * PILOT MODUL 2: Akute Dyspnoe & Blutgasanalyse (BGA)
 * Österreichische Basisausbildung (Nachtdienst-Triage, BGA-Systematik, Lungenödem, COPD, Pneumothorax, LAE)
 */

export const MODULE_DYSPNOE = {
  pathway: {
    id: 'dyspnoe',
    continentId: 'akut',
    title: 'Akute Dyspnoe & BGA',
    subtitle: 'BGA-Matrix, Lungenödem, COPD-NIV, Spannungspneumothorax & LAE im Nachtdienst',
    accent: '#2F7EA6',
    emblem: 'lungs',
    isPilot: true,
    rasterRef: 'ÖÄK Basisausbildung · Innere & Notfallmedizin',
    competencyGoal: 'Akute Atemnot systematisch nach ABCDE stabilisieren, arterielle/venöse BGAs sicher auswerten und Röntgen-Thorax-Notfälle sofort erkennen.',
    hexes: [
      { q: -2, r: -6 },
      { q: -1, r: -6 },
      { q: -1, r: -5 },
      { q: 0, r: -5 },
      { q: 0, r: -4 },
      { q: -2, r: -5 }
    ],
    tiles: [
      {
        id: 'dys_1',
        title: 'ABCDE-Triage & Sauerstoff-Ziele',
        hasSvgFigure: true,
        lesson: {
          sections: [
            {
              id: 'dys_1_s1',
              heading: 'Strukturierter Nachtdienst-Ablauf bei Luftnot',
              paragraphs: [
                'Wird man nachts wegen akuter Dyspnoe gerufen, entscheidet die erste Minute: <strong>Atemfrequenz zählen</strong> (AF &gt;25/min ist ein frühes Warnzeichen!), SpO₂ messen, Patient aufsetzen, Auskultation (feuchte RG vs. Giemen vs. einseitig stumm vs. frei) und rasch <strong>BGA + 12-Kanal-EKG</strong> veranlassen.',
                'Zwei kritische Ziel-Sättigungen musst du im Schlaf kennen: Für die meisten akut kranken Patienten gilt <strong>SpO₂ 94–98%</strong>; bei Patienten mit <strong>Hyperkapnie-Risiko (v. a. COPD, Adipositas-Hypoventilation, neuromuskuläre Erkrankungen)</strong> gilt strikt <strong>SpO₂ 88–92%</strong>!'
              ],
              figureId: 'dyspnoe_triage',
              pearl: 'Eine freie Lunge bei schwerer Hypoxämie und Tachykardie schreit nach <strong>Lungenarterienembolie (LAE)</strong>, metabolischer Azidose (Kussmaul-Atmung) oder Anämie!'
            }
          ]
        }
      },
      {
        id: 'dys_2',
        title: 'BGA & Säure-Basen systematisch lösen',
        hasSvgFigure: true,
        lesson: {
          sections: [
            {
              id: 'dys_2_s1',
              heading: 'Der 4-Schritte-BGA-Check',
              paragraphs: [
                'Löse jede BGA streng in 4 Schritten: <strong>1) pH</strong> (Azidämie &lt;7,35 vs. Alkalämie &gt;7,45), <strong>2) Primäre Ursache</strong> (läuft pCO₂ oder HCO₃⁻ in Richtung pH?), <strong>3) Kompensation</strong> (z. B. Winter-Formel bei metabolischer Azidose: erwartetes pCO₂ = 1,5 × HCO₃⁻ + 8 ±2), <strong>4) Anionenlücke</strong> bei metabolischer Azidose: <strong>Na⁺ − (Cl⁻ + HCO₃⁻)</strong> (Norm 8–12 mmol/L).',
                'Achte auf die <strong>Laktat-Konzentration</strong> (&gt;2 mmol/L Gewebehypoperfusion / Sepsis, &gt;4 mmol/L kritischer Schock!) und vergiss nicht: Eine <strong>venöse BGA (vBGA)</strong> reicht für pH (ca. 0,03 niedriger), HCO₃⁻, Elektrolyte, Laktat und zum Ausschluss einer Hyperkapnie (venöses pCO₂ &lt;45 mmHg schließt arterielle Hyperkapnie sehr zuverlässig aus!).'
              ],
              figureId: 'bga_matrix',
              austriaNote: 'Merkhilfe für die erweiterte Anionenlücke (HAGMA &gt;12): <strong>KUSL</strong> (Ketoazidose, Urämie, Salicylate/Intoxikation, Laktatazidose). Bei jeder unklaren Laktatazidose: Sepsis, Mesenterialischämie, Schock und Metformin-Akkumulation bei AKI prüfen!'
            }
          ]
        }
      },
      {
        id: 'dys_3',
        title: 'Kardiales Lungenödem & Röntgen-Zeichen',
        hasClinicalImage: true,
        lesson: {
          sections: [
            {
              id: 'dys_3_s1',
              heading: 'Akute kardiale Dekompensation erkennen & behandeln',
              paragraphs: [
                'Typisches Bild: Orthopnoe, brodelnde feuchte Rasselgeräusche basal bis über alle Lungenfelder, periphere Ödeme, oft hypertoner Blutdruck. Im Röntgen-Thorax zeigen sich die 4 Stadien der Stauung: <strong>Kranialisation der Lungengefäße</strong>, interstitielles Ödem mit <strong>Kerley-B-Linien</strong>, Pleuraergüsse und schließlich alveoläres Schmetterlingsödem bei <strong>Herz-Thorax-Quotient &gt;0,5</strong>.',
                'Therapie im Akutdienst: <strong>Oberkörper hoch / Beine tief</strong>, <strong>Furosemid (Lasix) 40 mg i.v.</strong> (bei Dauertherapie mindestens die gewohnte orale Tagesdosis i.v.!), bei RR syst. &gt;110 mmHg <strong>Nitroglycerin</strong> (Vorlast- und Nachlastsenkung!) sowie frühzeitig <strong>CPAP/NIV</strong> (drückt Ödemflüssigkeit zurück und senkt Atemarbeit drastisch).'
              ],
              image: {
                src: './assets/clinical/cxr_chf_annotated.jpg',
                alt: 'Röntgen-Thorax mit Zeichen der kardialen Dekompensation',
                caption: 'Röntgen-Thorax bei Herzinsuffizienz/Stauung: Kardiomegalie (erhöhter Herz-Thorax-Quotient), Gefäßkranialisation, Kerley-B-Linien links basal und rechtsseitiger Pleuraerguss im Interlobärspalt.',
                attribution: 'Mikael Häggström, CC0, via Wikimedia Commons',
                sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chest_radiograph_with_signs_of_congestive_heart_failure_-_annotated.jpg'
              },
              drugTable: [
                { drug: 'Furosemid (Lasix i.v.)', dose: '20–40 mg i.v. (bei Vormed. 1–2× Tagesdosis)', note: 'Diurese nach 1–2h prüfen; Ziel >100–150 mL/h; Kalium kontrollieren!' },
                { drug: 'Nitroglycerin (Nitrolingual)', dose: '2 Hübe s.l. (0,8 mg) od. Perfusor 1–5 mg/h', note: 'Nur bei RR syst. >110 mmHg; genial bei hypertensivem Lungenödem.' },
                { drug: 'CPAP / NIV', dose: 'PEEP 5–8 mbar starten', note: 'Senkt Intubationsrate und Mortalität beim kardiogenen Lungenödem!' }
              ]
            }
          ]
        }
      },
      {
        id: 'dys_4',
        title: 'Spannungspneumothorax & Lobärpneumonie',
        hasClinicalImage: true,
        lesson: {
          sections: [
            {
              id: 'dys_4_s1',
              heading: 'Spannungspneumothorax: Sofort handeln!',
              paragraphs: [
                'Beim Spannungspneumothorax wirkt ein Pleuradefekt als Einwegventil: Mit jedem Atemzug steigt der intrathorakale Druck, die Lunge kollabiert, das <strong>Mediastinum verschiebt sich zur Gegenseite</strong> und die Hohlvenen knicken ab (obstruktiver Schock!).',
                'Im Röntgen sieht man fehlende periphere Lungengefäßzeichnung, eine scharfe viszerale Pleuralinie und den Mediastinalshift. <strong>Wichtigste Merksatz-Regel:</strong> Ein instabiler Spannungspneumothorax ist eine <strong>klinische Diagnose</strong> und darf niemals durch Warten auf ein Röntgen verzögert werden!'
              ],
              image: {
                src: './assets/clinical/cxr_pneumothorax.jpg',
                alt: 'Röntgen-Thorax eines ausgeprägten Pneumothorax links mit Mediastinalshift nach rechts',
                caption: 'Linksseitiger Spannungspneumothorax: fehlende Gefäßzeichnung links, kollabierte linke Lunge und Mediastinalverschiebung nach rechts.',
                attribution: 'Karthik Easvur, CC BY-SA 3.0, via Wikimedia Commons',
                sourceUrl: 'https://commons.wikimedia.org/wiki/File:X-ray_of_pneumothorax_signs.jpg'
              },
              redFlag: 'Sofortmaßnahme bei instabilem Spannungspneumothorax: <strong>Nadeldekompression</strong> (z. B. 4./5. ICR vordere Axillarlinie oder 2. ICR Medioklavikularlinie am Oberrand der unteren Rippe!) mit sofortiger anschließender Bülau-Thoraxdrainage.'
            },
            {
              id: 'dys_4_s2',
              heading: 'Lobärpneumonie (CAP) im Röntgen & CRB-65',
              paragraphs: [
                'Typische Pneumokokken-Pneumonie zeigt ein scharf begrenztes lobäres Infiltrat (oft mit positivem Aerobronchogramm), Fieber, produktiven Husten und fokale feinblasige Rasselgeräusche. Zur Risikostratifizierung dient der <strong>CRB-65 / CURB-65-Score</strong> (Confusion, Urea, Respiratory rate ≥30, Blood pressure &lt;90/60, Alter ≥65).'
              ],
              image: {
                src: './assets/clinical/cxr_pneumonia.jpg',
                alt: 'Röntgen-Thorax mit Lobärpneumonie rechts basal',
                caption: 'Ambulant erworbene Lobärpneumonie im rechten Unterlappen (roter Pfeil).',
                attribution: 'Mikael Häggström, CC0, via Wikimedia Commons',
                sourceUrl: 'https://commons.wikimedia.org/wiki/File:X-ray_of_lobar_pneumonia.jpg'
              }
            }
          ]
        }
      },
      {
        id: 'dys_5',
        title: 'COPD-Exazerbation & Lungenembolie (LAE)',
        lesson: {
          sections: [
            {
              id: 'dys_5_s1',
              heading: 'Akute COPD-Exazerbation: NIV rettet Leben',
              paragraphs: [
                'Die 3 Säulen der akuten COPD-Exazerbation: <strong>1) Kontrollierte O₂-Gabe (Ziel-SpO₂ 88–92%)</strong>, <strong>2) Kurz wirksame Bronchodilatatoren</strong> vernebelt (Salbutamol + Ipratropium, z. B. Combivent), <strong>3) Systemische Glukokortikoide</strong> (<strong>Prednisolon 40 mg/d für 5 Tage</strong>).',
                'Antibiotika sind indiziert bei den <strong>Anthonisen-Kriterien</strong> (vermehrtes purulentes Sputum + verstärkte Dyspnoe/Sputummenge) oder bei Beatmungspflichtigkeit. Zeigt die BGA eine <strong>respiratorische Azidose (pH &lt;7,35 und pCO₂ &gt;45 mmHg)</strong>, besteht eine klare Indikation zur <strong>nicht-invasiven Beatmung (NIV)</strong>!'
              ],
              austriaNote: 'Zur Abklärung einer <strong>Lungenembolie (LAE)</strong> immer strukturiert vorgehen: <strong>Wells-Score</strong> bestimmen. Bei Wells ≤4 (niedrig/mittel) -> <strong>altersadjustiertes D-Dimer</strong> (ab 50 Jahren: Alter × 10 µg/L, z. B. bei 70-Jährigem Cut-off 700 µg/L!). Bei Wells &gt;4 direkt CT-Pulmonalisangiografie ohne D-Dimer-Umweg.'
            }
          ]
        }
      },
      {
        id: 'dys_6',
        title: 'Boss-Case: Akute COPD-Dekompensation (4 Schritte)',
        lesson: {
          sections: [
            {
              id: 'dys_6_s1',
              heading: 'Nachtdienst-Szenario: Frau M., 73 Jahre',
              paragraphs: [
                'Frau M. (73 J., COPD GOLD III, Heimsauerstoff 1,5 L/min) kommt um 03:40 Uhr mit zunehmender Atemnot, vermehrtem gelb-grünem Auswurf und beginnender Schläfrigkeit. Vitalparameter: <strong>AF 29/min, SpO₂ 83%, HF 112/min, RR 148/86 mmHg</strong>. Auskultation: diffuses Giemen und stark verlängertes Exspirium.',
                'Im 4-Schritte-Boss-Case steuerst du Sauerstoff, BGA-Auswertung, Beatmungsentscheidung und medikamentöse Akuttherapie.'
              ]
            }
          ]
        }
      }
    ]
  },

  cards: [
    {
      id: 'dys_c1', pathwayId: 'dyspnoe', tileId: 'dys_1', sectionId: 'dys_1_s1', type: 'range',
      prompt: 'Was ist die obere Grenze des Ziel-SpO₂ bei einer akuten COPD-Exazerbation mit Hyperkapnie-Risiko (Zielbereich 88–__%)?',
      min: 84, max: 100, step: 1, answer: 92, tolerance: 1, unit: '%',
      explanation: 'Bei COPD gilt Ziel-SpO₂ 88–92%! Zu viel Sauerstoff verschlechtert das V/Q-Missverhältnis (Haldane-Effekt & Aufhebung hypoxischer Vasokonstriktion) und fördert eine CO₂-Narkose.'
    },
    {
      id: 'dys_c2', pathwayId: 'dyspnoe', tileId: 'dys_1', sectionId: 'dys_1_s1', type: 'binary',
      prompt: '67-jährige Patientin nach Hüft-OP klagt über plötzliche Luftnot, SpO₂ 87%, HF 118/min. Die Lunge ist beidseits völlig frei auskultierbar. Woran denkst du zuerst?',
      options: ['Lungenarterienembolie (LAE)', 'Kardiales Lungenödem'],
      answerIndex: 0,
      explanation: 'Akute Hypoxämie + Tachykardie + völlig freie Lunge nach OP/Immobilisation ist die klassische Präsentation einer Lungenarterienembolie!'
    },
    {
      id: 'dys_c3', pathwayId: 'dyspnoe', tileId: 'dys_2', sectionId: 'dys_2_s1', type: 'mcq', isCase: true,
      prompt: 'BGA eines 71-jährigen COPD-Patienten: pH 7,27 · pCO₂ 64 mmHg · HCO₃⁻ 28 mmol/L · SpO₂ 86%. Welche Störung liegt vor und was ist die wichtigste Konsequenz?',
      options: [
        'Dekompensierte respiratorische Azidose -> NIV (nicht-invasive Beatmung) einleiten!',
        'Metabolische Alkalose -> NaCl 0,9% geben',
        'Respiratorische Alkalose -> in Tüte atmen lassen',
        'Vollständig kompensierte Störung -> kein Handlungsbedarf'
      ],
      answerIndex: 0,
      explanation: 'pH <7,35 mit pCO₂ >45 mmHg bei COPD-Exazerbation ist eine Klasse-I-Indikation für rasche NIV!'
    },
    {
      id: 'dys_c4', pathwayId: 'dyspnoe', tileId: 'dys_2', sectionId: 'dys_2_s1', type: 'cloze',
      prompt: 'Die Anionenlücke berechnet sich als {{Na⁺ − (Cl⁻ + HCO₃⁻)}} und liegt normalerweise zwischen {{8 und 12}} mmol/L.',
      explanation: 'Eine erhöhte Anionenlücke (>12) weist auf ungemessene Säuren hin (Laktat, Ketonkörper, Urämie, Intoxikationen).'
    },
    {
      id: 'dys_c5', pathwayId: 'dyspnoe', tileId: 'dys_2', sectionId: 'dys_2_s1', type: 'binary',
      prompt: 'BGA: pH 7,49 · pCO₂ 27 mmHg · HCO₃⁻ 23 mmol/L. Welche Primärstörung liegt vor?',
      options: ['Akute respiratorische Alkalose', 'Metabolische Alkalose'],
      answerIndex: 0,
      explanation: 'pH >7,45 bei niedrigem pCO₂ (<35) und noch normalem HCO₃⁻ = akute respiratorische Alkalose (Hyperventilation -> immer erst LAE & Sepsis ausschließen!).'
    },
    {
      id: 'dys_c6', pathwayId: 'dyspnoe', tileId: 'dys_2', sectionId: 'dys_2_s1', type: 'mcq',
      prompt: 'Ein Diabetiker hat eine metabolische Azidose mit HCO₃⁻ 12 mmol/L. Welches pCO₂ erwartest du laut Winter-Formel (1,5 × HCO₃⁻ + 8 ±2) bei adäquater respiratorischer Kompensation?',
      options: [
        '24–28 mmHg (ca. 26 mmHg)',
        '38–42 mmHg',
        '14–18 mmHg',
        '50–54 mmHg'
      ],
      answerIndex: 0,
      explanation: '1,5 × 12 + 8 = 26 mmHg (±2 -> 24–28 mmHg). Wäre das gemessene pCO₂ höher (z. B. 36 mmHg), läge zusätzlich eine beginnende respiratorische Erschöpfung / Azidose vor!'
    },
    {
      id: 'dys_c7', pathwayId: 'dyspnoe', tileId: 'dys_3', sectionId: 'dys_3_s1', type: 'mcq',
      prompt: 'Welcher zentrale Röntgenbefund zeigt sich in dieser Thorax-Aufnahme (kurze horizontale Linien peripher basal, Gefäßkranialisation, Kardiomegalie)?',
      image: {
        src: './assets/clinical/cxr_chf_annotated.jpg',
        alt: 'Röntgen-Thorax Befundung',
        caption: 'Röntgen-Thorax (Mikael Häggström, CC0, Wikimedia Commons)'
      },
      options: [
        'Kardiale Dekompensation / pulmonale Stauung mit Kerley-B-Linien',
        'Spannungspneumothorax rechts',
        'Miliartuberkulose',
        'Unauffälliger Normalbefund'
      ],
      answerIndex: 0,
      explanation: 'Vergrößerter Herz-Thorax-Quotient, Kranialisation der Gefäße, Kerley-B-Linien und Pleuraerguss sind die klassischen Röntgenzeichen der Linksherzdekompensation.'
    },
    {
      id: 'dys_c8', pathwayId: 'dyspnoe', tileId: 'dys_3', sectionId: 'dys_3_s1', type: 'cloze', isCase: true,
      prompt: '79-jähriger Patient mit hypertensivem Lungenödem (RR 190/105 mmHg, SpO₂ 86%, feuchte RG). Neben Oberkörper-Hochlagerung und CPAP gibst du {{Furosemid (Lasix)}} i.v. sowie zur raschen Vor- und Nachlastsenkung {{Nitroglycerin}}.',
      explanation: 'Beim hypertensiven Lungenödem (sympathische Umverteilung) wirkt Nitroglycerin oft schneller entlastend als Diuretika allein!'
    },
    {
      id: 'dys_c9', pathwayId: 'dyspnoe', tileId: 'dys_3', sectionId: 'dys_3_s1', type: 'binary',
      prompt: 'Ein Patient nimmt zu Hause bereits täglich 80 mg Furosemid oral ein und kommt nun mit akutem Lungenödem. Welche i.v.-Startdosis Furosemid wählst du?',
      options: ['Mindestens die orale Tagesdosis (80–120 mg i.v.)', 'Nur 10 mg i.v., um die Niere zu schonen'],
      answerIndex: 0,
      explanation: 'Bei Schleifendiuretika-Vortherapie gilt laut ESC: Initiale i.v.-Dosis mindestens 1–2× der gewohnten oralen Tagesdosis!'
    },
    {
      id: 'dys_c10', pathwayId: 'dyspnoe', tileId: 'dys_4', sectionId: 'dys_4_s1', type: 'mcq',
      prompt: 'Welche lebensbedrohliche Diagnose zeigt dieses Röntgen-Thorax-Bild?',
      image: {
        src: './assets/clinical/cxr_pneumothorax.jpg',
        alt: 'Röntgen-Thorax Notfallbefund',
        caption: 'Röntgen-Thorax (Karthik Easvur, CC BY-SA 3.0, Wikimedia Commons)'
      },
      options: [
        'Spannungspneumothorax links mit Mediastinalshift nach rechts',
        'Großer Pleuraerguss links',
        'Lobärpneumonie rechts',
        'Zwerchfellhernie rechts'
      ],
      answerIndex: 0,
      explanation: 'Fehlende Gefäßzeichnung links, kollabierte Lunge und Verdrängung des Mediastinums nach kontralateral (rechts) beweisen einen Spannungspneumothorax.'
    },
    {
      id: 'dys_c11', pathwayId: 'dyspnoe', tileId: 'dys_4', sectionId: 'dys_4_s1', type: 'binary', isCase: true,
      prompt: 'Nach ZVK-Anlage links wird der Patient akut dyspnoisch, RR 70/40 mmHg, Halsvenen gestaut, links kein Atemgeräusch und hypersonorer Klopfschall. Was tust du?',
      options: ['Sofortige Nadeldekompression links ohne auf Röntgen zu warten!', 'Zuerst mobiles Röntgen-Thorax anfordern und abwarten'],
      answerIndex: 0,
      explanation: 'Ein instabiler Spannungspneumothorax ist eine rein klinische Notfalldiagnose -> sofort entlasten!'
    },
    {
      id: 'dys_c12', pathwayId: 'dyspnoe', tileId: 'dys_4', sectionId: 'dys_4_s2', type: 'mcq',
      prompt: 'Welcher Befund ist im gezeigten Röntgen-Thorax mit dem roten Pfeil markiert?',
      image: {
        src: './assets/clinical/cxr_pneumonia.jpg',
        alt: 'Röntgen-Thorax mit Verschattung rechts basal',
        caption: 'Röntgen-Thorax (Mikael Häggström, CC0, Wikimedia Commons)'
      },
      options: [
        'Lobärpneumonie im rechten Unterlappen',
        'Apikaler Pneumothorax rechts',
        'Kardiomegalie mit Kerley-B-Linien',
        'Mediastinaltumor links'
      ],
      answerIndex: 0,
      explanation: 'Flächiges parenchymatöses Infiltrat rechts basal, typisch für eine ambulant erworbene Lobärpneumonie.'
    },
    {
      id: 'dys_c13', pathwayId: 'dyspnoe', tileId: 'dys_5', sectionId: 'dys_5_s1', type: 'cloze',
      prompt: 'Bei einer akuten COPD-Exazerbation beträgt die empfohlene Dauer einer systemischen Kortisontherapie (Prednisolon 40 mg/d) in der Regel {{5 Tage}}.',
      explanation: 'Die REDUCE-Studie zeigte, dass 5 Tage Prednisolon 40 mg p.o. genauso wirksam sind wie 14 Tage, bei deutlich weniger Nebenwirkungen.'
    },
    {
      id: 'dys_c14', pathwayId: 'dyspnoe', tileId: 'dys_5', sectionId: 'dys_5_s1', type: 'range',
      prompt: 'Wie hoch ist der altersadjustierte D-Dimer-Grenzwert (in µg/L) bei einer 74-jährigen Patientin mit niedrigem Wells-Score?',
      min: 400, max: 1000, step: 10, answer: 740, tolerance: 20, unit: 'µg/L',
      explanation: 'Ab dem 50. Lebensjahr gilt: Alter × 10 µg/L (hier 74 × 10 = 740 µg/L). Das erhöht die Spezifität bei älteren Patienten deutlich ohne Sensitivitätsverlust!'
    },
    {
      id: 'dys_c15', pathwayId: 'dyspnoe', tileId: 'dys_5', sectionId: 'dys_5_s1', type: 'mcq',
      prompt: 'Ab welcher Atemfrequenz vergibt der CRB-65-Score bei Pneumonie einen Risikopunkt?',
      options: [
        '≥ 30 Atemzüge / Minute',
        '≥ 18 Atemzüge / Minute',
        '≥ 22 Atemzüge / Minute',
        '≥ 40 Atemzüge / Minute'
      ],
      answerIndex: 0,
      explanation: 'CRB-65: Confusion, Respiratory rate ≥30/min, Blood pressure (<90 syst. oder ≤60 diast.), Alter ≥65 Jahre.'
    },
    {
      id: 'dys_c16', pathwayId: 'dyspnoe', tileId: 'dys_2', sectionId: 'dys_2_s1', type: 'matching',
      prompt: 'Ordne die BGA-Konstellation der passenden Störung zu:',
      pairs: [
        { left: 'pH 7,26 · pCO₂ 62 ↑ · HCO₃⁻ 27', right: 'Respiratorische Azidose' },
        { left: 'pH 7,24 · HCO₃⁻ 13 ↓ · AG 22', right: 'HAGMA (Laktat / DKA)' },
        { left: 'pH 7,51 · pCO₂ 26 ↓ · HCO₃⁻ 22', right: 'Respiratorische Alkalose (LAE?)' },
        { left: 'pH 7,52 · HCO₃⁻ 34 ↑ · K⁺ 2,9', right: 'Metabolische Alkalose (Lasix)' }
      ],
      explanation: 'Mit dieser 4-Quadranten-Mustererkennung liest du jede Nachtdienst-BGA in 5 Sekunden sicher ab.'
    },
    {
      id: 'dys_c17', pathwayId: 'dyspnoe', tileId: 'dys_4', sectionId: 'dys_4_s2', type: 'hotspot',
      prompt: 'Tippe im Röntgen-Thorax direkt auf das lobäre Pneumonie-Infiltrat!',
      image: {
        src: './assets/clinical/cxr_pneumonia.jpg',
        alt: 'Röntgen-Thorax Hotspot Pneumonie',
        caption: 'Röntgen-Thorax (Mikael Häggström, CC0, Wikimedia Commons)'
      },
      target: { x: 22, y: 58, rx: 17, ry: 18 },
      explanation: 'Dichte flächige Verschattung im rechten Unterlappen (aus Betrachtersicht links unten).'
    },
    {
      id: 'dys_boss1', pathwayId: 'dyspnoe', tileId: 'dys_6', sectionId: 'dys_6_s1', type: 'mcq',
      caseHeader: { title: 'Boss-Case 1/4 · Frau M. (73 J., COPD)', vitals: 'AF 29/min · SpO₂ 83% · HF 112 · somnolent · Giemen' },
      prompt: 'Welchen Sauerstoff-Zielbereich stellst du initial ein?',
      options: ['Kontrolliert 1–2 L/min O₂ mit Ziel-SpO₂ 88–92%', 'Sofort 15 L/min Reservoir-Maske auf SpO₂ 100%', 'Keinen Sauerstoff, da COPD', 'Erst Röntgen abwarten'],
      answerIndex: 0,
      explanation: 'Bei COPD immer titrierter Sauerstoff mit Ziel-SpO₂ 88–92%, um eine Hyperkapnie-Zunahme zu vermeiden!'
    },
    {
      id: 'dys_boss2', pathwayId: 'dyspnoe', tileId: 'dys_6', sectionId: 'dys_6_s1', type: 'mcq',
      caseHeader: { title: 'Boss-Case 2/4 · Frau M. (73 J.) · BGA eingetroffen', vitals: 'pH 7,26 · pCO₂ 68 mmHg · HCO₃⁻ 30 · pO₂ 58 · Laktat 1,4' },
      prompt: 'Welche respiratorische Intervention ist jetzt vordringlich indiziert?',
      options: ['Rascher Start einer nicht-invasiven Beatmung (NIV)', 'Morphin 10 mg i.v. zur Atemfrequenzsenkung', 'Lorazepam 2,5 mg gegen Unruhe', 'Furosemid 80 mg i.v. Monotherapie'],
      answerIndex: 0,
      explanation: 'pH <7,35 mit pCO₂ >45 mmHg bei COPD-Exazerbation ist die klassische Evidenz-Indikation für NIV (senkt Intubations- und Sterberate drastisch!). Sedativa/Opioide vermeiden!'
    },
    {
      id: 'dys_boss3', pathwayId: 'dyspnoe', tileId: 'dys_6', sectionId: 'dys_6_s1', type: 'cloze',
      caseHeader: { title: 'Boss-Case 3/4 · Frau M. (73 J.) · Medikamente', vitals: 'Unter NIV AF auf 22/min gesunken · SpO₂ 90% · ansprechbar' },
      prompt: 'Neben vernebeltem Salbutamol + Ipratropium verordnest du systemisch {{Prednisolon 40 mg}} pro Tag für eine Therapiedauer von {{5 Tagen}}.',
      explanation: '5 Tage 40 mg Prednisolon/Aprednislon sind Standard (kein Ausschleichen nötig).'
    },
    {
      id: 'dys_boss4', pathwayId: 'dyspnoe', tileId: 'dys_6', sectionId: 'dys_6_s1', type: 'binary',
      caseHeader: { title: 'Boss-Case 4/4 · Frau M. (73 J.) · Verlauf', vitals: 'Vermehrtes purulentes Sputum + verstärkte Dyspnoe (Anthonisen!) + NIV-Bedarf' },
      prompt: 'Ist bei Frau M. (purulentes Sputum + NIV-pflichtige COPD-Exazerbation) eine empirische Antibiotikatherapie indiziert?',
      options: ['Ja (schwere NIV-pflichtige Exazerbation + purulentes Sputum)', 'Nein, bei COPD niemals Antibiotika geben'],
      answerIndex: 0,
      explanation: 'Bei beatmungspflichtiger (NIV) Exazerbation sowie bei purulentem Sputum + verstärkter Dyspnoe besteht eine klare Antibiotika-Indikation (z. B. Augmentin). Boss-Case gemeistert!'
    }
  ]
};
