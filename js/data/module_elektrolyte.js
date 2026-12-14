/**
 * PILOT MODUL 3: Elektrolyte, Niere & Infusionstherapie
 * Österreichische Basisausbildung (Hyperkaliämie-Notfall, Hyponatriämie-Limit, AKI, balancierte Infusionen AT)
 */

export const MODULE_ELEKTROLYTE = {
  pathway: {
    id: 'elektrolyte',
    continentId: 'innere',
    title: 'Elektrolyte & Infusion',
    subtitle: 'Hyperkaliämie-EKG & 3-Säulen-Therapie, Hyponatriämie-Limit, AKI & Elo-Mel/Ringer',
    accent: '#2D9464',
    emblem: 'drop',
    isPilot: true,
    rasterRef: 'ÖÄK Basisausbildung · Innere Medizin & Stationsmanagement',
    competencyGoal: 'Lebensbedrohliche Elektrolytentgleisungen sicher managen, die 8-mmol/L-Grenze bei Hyponatriämie einhalten und adäquate Infusionstherapien verordnen.',
    hexes: [
      { q: -8, r: 1 },
      { q: -7, r: 1 },
      { q: -7, r: 2 },
      { q: -6, r: 2 },
      { q: -8, r: 2 }
    ],
    tiles: [
      {
        id: 'ele_1',
        title: 'Hyperkaliämie: EKG & 3-Säulen-Notfalltherapie',
        hasSvgFigure: true,
        hasClinicalImage: true,
        lesson: {
          sections: [
            {
              id: 'ele_1_s1',
              heading: 'EKG-Veränderungen & sofortige 3-Säulen-Therapie',
              paragraphs: [
                'Die Hyperkaliämie (<strong>K⁺ &gt;5,5 mmol/L</strong>, schwer ab <strong>≥6,5 mmol/L</strong>) ist der klassische, rasch tödliche Nachtdienst-Notfall. Merke: Das <strong>12-Kanal-EKG</strong> entscheidet über die akute Dringlichkeit (nicht nur der Laborwert, der auch hämolytisch falsch hoch sein kann!).',
                'Sobald EKG-Veränderungen auftreten (spitz-zelteförmige T-Wellen, abgeflachte P-Wellen, PQ-Verlängerung, QRS-Verbreiterung), erfolgt sofort die <strong>3-Säulen-Therapie</strong>: 1) Membranschutz, 2) Intrazellulärer Shift, 3) Elimination.'
              ],
              figureId: 'hyperkalemia_stages'
            },
            {
              id: 'ele_1_s2',
              heading: 'Echtes Hyperkaliämie-EKG erkennen',
              paragraphs: [
                'Achte in diesem realen EKG auf die auffällig hohen, schmalbasigen, symmetrisch <strong>zeltförmigen T-Wellen</strong> in den Brustwandableitungen V3–V6 sowie auf die kaum noch abgrenzbaren P-Wellen. Ohne sofortigen Membranschutz mit <strong>Calciumgluconat 10% i.v.</strong> droht ein plötzlicher Herzstillstand.'
              ],
              image: {
                src: './assets/clinical/ecg_hyperkalemia.jpg',
                alt: '12-Kanal-EKG mit ausgeprägten spitzen T-Wellen bei Hyperkaliämie',
                caption: 'Klassisches Hyperkaliämie-EKG: hohe, spitze, symmetrische T-Wellen (besonders V3–V6) und abgeflachte P-Wellen.',
                attribution: 'Dr. M.-J. F. Agbayani & Dr. E. Gonzales, CC BY 4.0, via Wikimedia Commons',
                sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hyperkalemia_ECG.jpg'
              },
              redFlag: '<strong>Hypoglykämie-Falle bei Insulin/Glukose-Gabe!</strong> Besonders bei niereninsuffizienten Patienten bleibt Insulin länger wirksam -> nach 10 IE Altinsulin + 25–50 g Glukose zwingend engmaschige <strong>Blutzuckerkontrollen über mindestens 4–6 Stunden</strong> anordnen!'
            }
          ]
        }
      },
      {
        id: 'ele_2',
        title: 'Hyponatriämie & osmotische Demyelinisierung',
        hasSvgFigure: true,
        lesson: {
          sections: [
            {
              id: 'ele_2_s1',
              heading: 'Systematische Abklärung & 8-mmol/L-Grenze',
              paragraphs: [
                'Hyponatriämie (<strong>Na⁺ &lt;135 mmol/L</strong>) ist die häufigste Elektrolytstörung im Spital. Bevor du blind therapierst, prüfe drei Dinge: 1) Hat der Patient <strong>schwere neurologische Symptome</strong> (Krampfanfall, Koma, Erbrechen)? 2) Liegt eine <strong>Hyperglykämie</strong> vor (Pseudohyponatriämie -> Glukose-Korrektur!)? 3) Welcher <strong>Volumenstatus</strong> (hypo-, eu- oder hypervoläm) besteht?',
                'Die wichtigste Sicherheitsregel bei chronischer (&gt;48h oder unklarer) Hyponatriämie lautet: Natrium darf in den ersten 24 Stunden um <strong>maximal 8 mmol/L</strong> (Zielkorridor 4–6 mmol/L) steigen! Bei rascherem Anstieg droht das irreversible <strong>osmotische Demyelinisierungssyndrom (ODS)</strong>.'
              ],
              figureId: 'hyponatremia_algo',
              pearl: 'Die häufigsten medikamentösen Ursachen auf der Station und in der Hausarztpraxis sind <strong>Thiaziddiuretika (HCT!)</strong> und <strong>SSRI / Carbamazepin (SIADH)</strong>. Bei einem unerwartet schnellen Na⁺-Anstieg (&gt;8 mmol/L/24h) sofort stoppen und mit Glukose 5% ± Desmopressin gegensteuern!'
            }
          ]
        }
      },
      {
        id: 'ele_3',
        title: 'Akutes Nierenversagen (AKI) & Nephrotoxine',
        lesson: {
          sections: [
            {
              id: 'ele_3_s1',
              heading: 'KDIGO-Kriterien & prärenal vs. postrenal',
              paragraphs: [
                'Ein akutes Nierenversagen (AKI) liegt laut <strong>KDIGO</strong> vor bei: Kreatininanstieg um <strong>≥0,3 mg/dL innerhalb von 48 Stunden</strong> ODER Anstieg auf das <strong>≥1,5-Fache</strong> des Ausgangswerts binnen 7 Tagen ODER Urinausscheidung <strong>&lt;0,5 mL/kg/h über ≥6 Stunden</strong>.',
                'Im Nachtdienst immer sofort die drei Ebenen abarbeiten: <strong>1) Postrenal sofort ausschließen</strong> mittels bettseitiger <strong>Blasensonografie (Restharn / Harnverhalt?)</strong> und Nierensono (Harnstau?). <strong>2) Prärenal</strong> (Exsikkose, Hypotonie, Sepsis -> Volumenstatus!). <strong>3) Intrarenal / Medikamente</strong>.'
              ],
              austriaNote: '<strong>"Sick Day Rules" / Triple Whammy in Österreich:</strong> Bei AKI, Exsikkose, Durchfall oder Fieber sofort pausieren: <strong>NSAR</strong> (Ibuprofen, Diclofenac/Voltaren, Dexibuprofen/Seractil!), <strong>RAAS-Blocker</strong> (ACE-Hemmer/Sartane), <strong>Diuretika</strong>, <strong>Metformin</strong> (Laktatazidose-Gefahr ab eGFR &lt;30!) und <strong>SGLT2-Hemmer</strong> (euglykäme Ketoazidose!).'
            }
          ]
        }
      },
      {
        id: 'ele_4',
        title: 'Infusionstherapie auf österreichischen Stationen',
        lesson: {
          sections: [
            {
              id: 'ele_4_s1',
              heading: 'Balancierte Kristalloide vs. NaCl 0,9%',
              paragraphs: [
                'Auf österreichischen Stationen sind <strong>balancierte Vollelektrolytlösungen</strong> (z. B. <strong>Elo-Mel isoton, Ringer-Laktat, Jonosteril</strong>) fast immer die bessere Wahl gegenüber "physiologischer" NaCl-0,9%-Lösung.',
                'Warum? NaCl 0,9% enthält <strong>154 mmol/L Chlorid</strong> (Plasma-Norm ~100 mmol/L) und hat einen pH von ~5,5. Größere Mengen NaCl 0,9% führen zu einer <strong>hyperchlorämischen metabolischen Azidose</strong> und renaler Vasokonstriktion! NaCl 0,9% bleibt sinnvoll bei ausgeprägter hypochlorämischer Alkalose (z. B. starkes Erbrechen) oder Hyperkalzämie.'
              ],
              drugTable: [
                { drug: 'Elo-Mel isoton / Ringer-Laktat', dose: '500–1000 mL (Erhaltung ~25–30 mL/kg/d)', note: 'Standard in Österreich für Volumen- und Basisinfusion (enthält ~4–5 mmol/L K⁺, ist dennoch auch bei moderater Hyperkaliämie oft günstiger als NaCl wegen pH-Effekt!).' },
                { drug: 'NaCl 0,9%', dose: 'Gezielt nach Indikation', note: 'Cave bei großen Volumina: hyperchlorämische Azidose. Gut als Trägerlösung oder bei starkem Erbrechen.' },
                { drug: 'Glukose 5% (G5%)', dose: 'Freies Wasser (osmotisch wirkungslos nach Verstoffwechselung)', note: 'Für Hypernatriämie (freies Wasser-Defizit) oder Na⁺-Überkorrektur. NICHT zur Volumentherapie geeignet!' },
                { drug: 'KCl-Zusatz (Kaliumchlorid)', dose: 'Peripher max. 40 mmol/L (max. 10–20 mmol/h)', note: 'NIEMALS unverdünnt als Bolus spritzen -> sofortiger Herzstillstand!' }
              ],
              redFlag: 'Bei periphervenöser Kaliumsubstitution gilt: Maximal <strong>40 mmol KCl auf 1000 mL</strong> Trägerlösung und max. <strong>10–20 mmol/h</strong> (höhere Konzentrationen sind stark venenreizend und brauchen einen ZVK + EKG-Monitoring!).'
            }
          ]
        }
      },
      {
        id: 'ele_5',
        title: 'Boss-Case: K⁺ 7,1 mmol/L im Nachtdienst (4 Schritte)',
        lesson: {
          sections: [
            {
              id: 'ele_5_s1',
              heading: 'Nachtdienst-Szenario: Herr S., 70 Jahre',
              paragraphs: [
                'Um 23:50 Uhr ruft das Labor kritische Werte für Herrn S. (70 J., Herzinsuffizienz mit Ramipril + Spironolacton, seit 3 Tagen Durchfall & Seractil wegen Knieschmerzen): <strong>Kalium 7,1 mmol/L, Kreatinin 3,4 mg/dL (Vorwert 1,2), Blutzucker 112 mg/dL</strong>.',
                'Im 4-Schritte-Boss-Case sicherst du das Myokard, leitest Shift und Elimination ein und schließt die häufigste Komplikation aus.'
              ]
            }
          ]
        }
      }
    ]
  },

  cards: [
    {
      id: 'ele_c1', pathwayId: 'elektrolyte', tileId: 'ele_1', sectionId: 'ele_1_s2', type: 'mcq',
      prompt: 'Labor ruft aus dem Zentrallabor an: K⁺ 6,9 mmol/L bei einem 68-jährigen Patienten mit AKI. Du schreibst dieses EKG. Was ist dein ALLERERSTER medikamentöser Schritt?',
      image: {
        src: './assets/clinical/ecg_hyperkalemia.jpg',
        alt: 'Hyperkaliämie-EKG mit spitzen T-Wellen',
        caption: '12-Kanal-EKG (Agbayani & Gonzales, CC BY 4.0, Wikimedia Commons)'
      },
      options: [
        'Calciumgluconat 10% (10 mL langsam i.v. über 2–5 Min) zum Membranschutz',
        'Orales Patiromer und Kontrolle am nächsten Morgen',
        'Sofort 1000 mL Ringer-Laktat im Schuss',
        'Beta-Blocker i.v. zur Frequenzsenkung'
      ],
      answerIndex: 0,
      explanation: 'Bei Hyperkaliämie mit EKG-Veränderungen (spitze T-Wellen, flache P) hat der sofortige Membranschutz mit Calciumgluconat 10% 10 mL i.v. oberste Priorität (wirkt in 1–3 Min)!'
    },
    {
      id: 'ele_c2', pathwayId: 'elektrolyte', tileId: 'ele_1', sectionId: 'ele_1_s1', type: 'binary',
      prompt: 'Senkt Calciumgluconat 10% i.v. den Serum-Kaliumspiegel?',
      options: ['Nein, es stabilisiert nur das Myokard-Membranpotenzial (30–60 Min)', 'Ja, es senkt K⁺ binnen 5 Minuten um 1,5 mmol/L'],
      answerIndex: 0,
      explanation: 'Calciumgluconat senkt K⁺ NICHT! Direkt danach folgen Insulin/Glukose + Salbutamol (Shift) und Elimination (Lasix/Binder/Dialyse).'
    },
    {
      id: 'ele_c3', pathwayId: 'elektrolyte', tileId: 'ele_1', sectionId: 'ele_1_s1', type: 'cloze',
      prompt: 'Für den raschen intrazellulären Kalium-Shift gibt man {{10 IE Altinsulin}} mit 25–50 g Glukose i.v. und inhaliert hochdosiert {{Salbutamol}} (10–20 mg).',
      explanation: 'Danach zwingend Blutzuckerkontrollen über 4–6 Stunden (besonders bei Niereninsuffizienz verzögerte Hypoglykämie!).'
    },
    {
      id: 'ele_c4', pathwayId: 'elektrolyte', tileId: 'ele_2', sectionId: 'ele_2_s1', type: 'range',
      prompt: 'Um wie viele mmol/L darf das Serum-Natrium bei einer chronischen Hyponatriämie in den ersten 24 Stunden MAXIMAL ansteigen?',
      min: 2, max: 20, step: 1, answer: 8, tolerance: 1, unit: 'mmol/L',
      explanation: 'Maximal +8 mmol/L in 24h (sicherer Zielbereich 4–6 mmol/L/24h), um das osmotische Demyelinisierungssyndrom (ODS) zu verhindern.'
    },
    {
      id: 'ele_c5', pathwayId: 'elektrolyte', tileId: 'ele_2', sectionId: 'ele_2_s1', type: 'mcq', isCase: true,
      prompt: '82-jährige Patientin kommt mit Na⁺ 114 mmol/L, generalisiertem Krampfanfall und Erbrechen. Welche Soforttherapie ordnest du an?',
      options: [
        '150 mL NaCl 3% i.v. über 20 Minuten unter engmaschiger Na⁺-Kontrolle',
        'Trinkmengenbeschränkung auf 1 Liter/Tag und Kontrolle morgen',
        '1000 mL Glukose 5% i.v.',
        'Furosemid 80 mg i.v. als Monotherapie'
      ],
      answerIndex: 0,
      explanation: 'Schwere neurologische Symptome (Krampfanfall, Koma, Erbrechen) = akutes Hirnödem-Risiko -> sofort 150 mL NaCl 3% über 20 Min (rascher Anstieg um 4–6 mmol/L)!'
    },
    {
      id: 'ele_c6', pathwayId: 'elektrolyte', tileId: 'ele_2', sectionId: 'ele_2_s1', type: 'cloze',
      prompt: 'Bei zu rascher Korrektur einer chronischen Hyponatriämie droht als gefürchtete neurologische Komplikation das {{osmotische Demyelinisierungssyndrom}} (zentrale pontine Myelinolyse).',
      explanation: 'Besonders gefährdet sind Alkoholkranke, Mangelernährte, Leberzirrhotiker und Patienten mit begleitender Hypokaliämie.'
    },
    {
      id: 'ele_c7', pathwayId: 'elektrolyte', tileId: 'ele_2', sectionId: 'ele_2_s1', type: 'binary',
      prompt: 'Welche Diuretikagruppe löst in der hausärztlichen Praxis am häufigsten eine schwere Hyponatriämie aus?',
      options: ['Thiaziddiuretika (z. B. Hydrochlorothiazid / HCT)', 'Schleifendiuretika (Furosemid)'],
      answerIndex: 0,
      explanation: 'Thiazide hemmen die NaCl-Rückresorption im frühdistalen Tubulus, beeinträchtigen die Harnverdünnung und führen besonders bei älteren Frauen oft zu schwerer Hyponatriämie!'
    },
    {
      id: 'ele_c8', pathwayId: 'elektrolyte', tileId: 'ele_3', sectionId: 'ele_3_s1', type: 'mcq',
      prompt: 'Welcher Kreatinin-Anstieg innerhalb von 48 Stunden definiert laut KDIGO bereits ein akutes Nierenversagen (AKI Stadium 1)?',
      options: [
        'Anstieg um ≥ 0,3 mg/dL innerhalb von 48 Stunden',
        'Erst ab Verdreifachung des Kreatinins',
        'Erst ab Kreatinin > 3,0 mg/dL',
        'Anstieg um ≥ 0,05 mg/dL'
      ],
      answerIndex: 0,
      explanation: 'KDIGO AKI Stadium 1: Kreatinin +≥0,3 mg/dL in 48h ODER ≥1,5-fach in 7 Tagen ODER Diurese <0,5 mL/kg/h über 6h.'
    },
    {
      id: 'ele_c9', pathwayId: 'elektrolyte', tileId: 'ele_3', sectionId: 'ele_3_s1', type: 'mcq', isCase: true,
      prompt: '76-jähriger Mann auf Station: Seit gestern Abend kein Harn, Kreatinin stieg von 1,1 auf 2,6 mg/dL. Welche bettseitige Untersuchung machst du als ALLERERSTES?',
      options: [
        'Blasensonografie (Restharn / Harnverhalt ausschließen)',
        'Sofortiges Kontrastmittel-CT Abdomen',
        'Nierenbiopsie anmelden',
        '200 mg Furosemid i.v. blind spritzen'
      ],
      answerIndex: 0,
      explanation: 'Postrenale Ursache (Harnverhalt bei BPH!) ist binnen 30 Sekunden per Ultraschall ausgeschlossen oder erkannt und durch Katheter sofort behebbar!'
    },
    {
      id: 'ele_c10', pathwayId: 'elektrolyte', tileId: 'ele_3', sectionId: 'ele_3_s1', type: 'cloze',
      prompt: 'Der gefürchtete "Triple Whammy" für die Niere besteht aus der Kombination von {{NSAR}}, {{RAAS-Blockern}} (ACE-Hemmer/Sartan) und Diuretika.',
      explanation: 'Bei Exsikkose oder akutem Infekt (Sick Day Rules) diese Medikamente plus Metformin und SGLT2-Hemmer vorübergehend pausieren!'
    },
    {
      id: 'ele_c11', pathwayId: 'elektrolyte', tileId: 'ele_4', sectionId: 'ele_4_s1', type: 'binary',
      prompt: 'Welche Elektrolyt-/Säure-Basen-Störung droht bei hochvolumiger Infusion von NaCl 0,9% (z. B. 4 Liter in 24h)?',
      options: ['Hyperchlorämische metabolische Azidose', 'Hypochlorämische metabolische Alkalose'],
      answerIndex: 0,
      explanation: 'NaCl 0,9% hat 154 mmol/L Chlorid! Deshalb sind balancierte Vollelektrolytlösungen (Elo-Mel isoton, Ringer-Laktat) auf österreichischen Stationen der Standard.'
    },
    {
      id: 'ele_c12', pathwayId: 'elektrolyte', tileId: 'ele_4', sectionId: 'ele_4_s1', type: 'range',
      prompt: 'Wie viele mmol KCl darf man maximal pro 1000 mL Infusionslösung über einen PERIPHEREN Venenzugang verabreichen?',
      min: 10, max: 100, step: 5, answer: 40, tolerance: 0, unit: 'mmol/L',
      explanation: 'Peripher maximal 40 mmol KCl pro Liter (und max. 10–20 mmol/h). Höhere Konzentrationen sind stark schmerzhaft/nekrotisierend und erfordern einen ZVK!'
    },
    {
      id: 'ele_c13', pathwayId: 'elektrolyte', tileId: 'ele_1', sectionId: 'ele_1_s1', type: 'matching',
      prompt: 'Ordne die Maßnahme bei schwerer Hyperkaliämie ihrem Wirkprinzip zu:',
      pairs: [
        { left: 'Calciumgluconat 10% i.v.', right: 'Sofortiger Membranschutz (1–3 Min)' },
        { left: '10 IE Altinsulin + Glukose', right: 'Intrazellulärer Shift (15–30 Min)' },
        { left: 'Salbutamol 10–20 mg inhal.', right: 'β2-Shift (~0,5–1 mmol/L)' },
        { left: 'Furosemid / K⁺-Binder / Dialyse', right: 'Echte Elimination aus dem Körper' }
      ],
      explanation: 'Alle 3 Säulen greifen zeitlich perfekt ineinander: Schutz -> Shift -> Elimination!'
    },
    {
      id: 'ele_c14', pathwayId: 'elektrolyte', tileId: 'ele_1', sectionId: 'ele_1_s2', type: 'hotspot',
      prompt: 'Tippe in diesem Hyperkaliämie-EKG auf die Brustwandableitungen (V3–V5), in denen die spitzen zeltförmigen T-Wellen am stärksten sichtbar sind!',
      image: {
        src: './assets/clinical/ecg_hyperkalemia.jpg',
        alt: 'Hyperkaliämie-EKG Hotspot',
        caption: 'Hyperkaliämie-EKG (Agbayani & Gonzales, CC BY 4.0, Wikimedia Commons)'
      },
      target: { x: 68, y: 52, rx: 22, ry: 22 },
      explanation: 'In V3–V5 auf der rechten EKG-Hälfte fallen die hohen, schmalbasigen, symmetrischen T-Wellen sofort ins Auge!'
    },
    {
      id: 'ele_boss1', pathwayId: 'elektrolyte', tileId: 'ele_5', sectionId: 'ele_5_s1', type: 'mcq',
      caseHeader: { title: 'Boss-Case 1/4 · Herr S. (70 J.) · K⁺ 7,1 mmol/L', vitals: 'Krea 3,4 · Ramipril + Spironolacton + Seractil · BZ 112 mg/dL' },
      prompt: 'Im sofort geschriebenen EKG zeigen sich spitze T-Wellen und abgeflachte P-Wellen. Was gibst du als ALLERERSTES?',
      options: ['Calciumgluconat 10% 10 mL langsam i.v. über 2–5 Min unter Monitor', 'Orales Kaliumbinder-Pulver und Kontrolle um 06:00 Uhr', 'NaCl 0,9% 500 mL über 4 Stunden', 'Ramipril verdoppeln'],
      answerIndex: 0,
      explanation: 'EKG-Veränderungen = akute Herzstillstand-Gefahr -> sofortiger Membranschutz mit Calciumgluconat 10%!'
    },
    {
      id: 'ele_boss2', pathwayId: 'elektrolyte', tileId: 'ele_5', sectionId: 'ele_5_s1', type: 'cloze',
      caseHeader: { title: 'Boss-Case 2/4 · Herr S. (70 J.) · Shift einleiten', vitals: 'Nach Ca-Gluconat EKG beruhigt · K⁺ noch 7,1 mmol/L' },
      prompt: 'Direkt im Anschluss gibst du {{10 IE Altinsulin}} mit Glukose i.v. sowie vernebeltes {{Salbutamol}} und pausierst Ramipril, Spironolacton und das NSAR.',
      explanation: 'Triple Whammy (NSAR + ACE-Hemmer + Spironolacton) + Exsikkose durch Diarrhoe war hier der klassische Auslöser!'
    },
    {
      id: 'ele_boss3', pathwayId: 'elektrolyte', tileId: 'ele_5', sectionId: 'ele_5_s1', type: 'binary',
      caseHeader: { title: 'Boss-Case 3/4 · Herr S. (70 J.) · 90 Min später', vitals: 'K⁺ gefallen auf 5,9 mmol/L · Krea 3,4 · Urin? Bisher kein Harn!' },
      prompt: 'Herr S. hat noch keinen Harn gelassen. Welche bettseitige Untersuchung machst du sofort vor einer hochdosierten Furosemid-Gabe?',
      options: ['Blasensonografie (postrenalen Harnverhalt ausschließen!)', 'Sofort 250 mg Furosemid blind spritzen'],
      answerIndex: 0,
      explanation: 'Immer zuerst postrenale Obstruktion per Sono ausschließen! Bei leerer Blase und Exsikkose braucht die Niere Volumen statt Blind-Diuretika.'
    },
    {
      id: 'ele_boss4', pathwayId: 'elektrolyte', tileId: 'ele_5', sectionId: 'ele_5_s1', type: 'mcq',
      caseHeader: { title: 'Boss-Case 4/4 · Herr S. (70 J.) · 2,5 Stunden später', vitals: 'Patient wird plötzlich kaltschweißig und zittrig' },
      prompt: 'Woran denkst du bei Herrn S. (CKD/AKI + 10 IE Insulin vor 2,5h) sofort als allererstes?',
      options: ['Verzögerte Hypoglykämie nach Insulin-Shift -> sofort Blutzucker messen & Glukose i.v.!', 'Erneuter Kaliumanstieg auf 9 mmol/L', 'Akute Hypernatriämie', 'Panikattacke'],
      answerIndex: 0,
      explanation: 'Niereninsuffiziente Patienten bauen Insulin viel langsamer ab -> verzögerte Hypoglykämie ist die #1 iatrogene Komplikation der Hyperkaliämie-Therapie!'
    }
  ]
};
