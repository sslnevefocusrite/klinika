/**
 * PILOT MODUL 4: Antibiotika & Infekte auf Station
 * Österreichische Basisausbildung (Wirkspektrum-Matrix, CAP, HWI, Erysipel mit echtem Befundfoto, Penicillin-Allergie & C. diff)
 */

export const MODULE_ANTIBIOTIKA = {
  pathway: {
    id: 'antibiotika',
    continentId: 'pharma',
    title: 'Antibiotika auf Station',
    subtitle: 'Wirkspektrum-Matrix, CAP, HWI, Erysipel-Blickdiagnose & rationale Antibiose (AT)',
    accent: '#2A8F89',
    emblem: 'capsule',
    isPilot: true,
    rasterRef: 'ÖÄK Basisausbildung · Pharmakologie & Infektiologie',
    competencyGoal: 'Empirische Antibiotikatherapie für häufige Stationsinfekte in Österreich korrekt wählen, Wirklücken kennen und Dosisanpassungen bei Niereninsuffizienz beherrschen.',
    hexes: [
      { q: 0, r: 1 },
      { q: 1, r: 1 },
      { q: 1, r: 2 },
      { q: 2, r: 2 },
      { q: 0, r: 2 }
    ],
    tiles: [
      {
        id: 'abx_1',
        title: 'Wirkspektrum-Matrix & typische Lücken',
        hasSvgFigure: true,
        lesson: {
          sections: [
            {
              id: 'abx_1_s1',
              heading: 'Die 6 wichtigsten Stations-Antibiotika auf einen Blick',
              paragraphs: [
                'Wer im Turnus oder Nachtdienst die <strong>Wirklücken</strong> der 6 Standard-Antibiotika sicher kennt, trifft 90% der empirischen Entscheidungen fehlerfrei. Oberste Regel der Infektiologie: <strong>Blutkulturen und Material VOR der ersten Antibiotikagabe</strong> abnehmen (aber bei septischem Schock Therapie niemals verzögern -> innerhalb von 1 Stunde!).',
                'Merke die berühmteste Lücke: <strong>Alle Cephalosporine (z. B. Cefazolin, Cefuroxim, Ceftriaxon) haben die Enterokokken-Lücke!</strong> Außerdem decken Betalaktame niemals <strong>Atypiker</strong> (Mykoplasmen, Chlamydien, Legionellen) ab, da diese keine klassische Zellwand besitzen.'
              ],
              figureId: 'abx_spectrum',
              pearl: '<strong>"P-P-M" gegen Pseudomonas:</strong> Piperacillin/Tazobactam (Tazonam), Ceftazidim/Cefepim, Meropenem (und Ciprofloxacin). <strong>Augmentin und Ceftriaxon wirken NICHT gegen Pseudomonas!</strong>'
            }
          ]
        }
      },
      {
        id: 'abx_2',
        title: 'Erysipel, Weichteilinfekt & Borreliose (AT)',
        hasClinicalImage: true,
        lesson: {
          sections: [
            {
              id: 'abx_2_s1',
              heading: 'Erysipel sicher erkennen & gezielt behandeln',
              paragraphs: [
                'Das <strong>Erysipel</strong> ist eine akute bakterielle Entzündung der oberen Dermis und Lymphgefäße, in &gt;90% verursacht durch <strong>β-hämolysierende Streptokokken der Gruppe A</strong>. Klassisches Bild: scharf begrenzte, überwärmte, glänzende, oft flammenförmige Rötung (meist Unterschenkel oder Gesicht), Fieber, Schüttelfrost und eine <strong>Eintrittspforte</strong> (fast immer Tinea pedis / Interdigitalmykose!).',
                'Da Gruppe-A-Streptokokken weltweit <strong>keine Penicillin-Resistenz</strong> aufweisen, ist schmales <strong>Penicillin</strong> die erste Wahl (und schont das Mikrobiom weit besser als breites Augmentin!).'
              ],
              image: {
                src: './assets/clinical/clin_erysipelas.jpg',
                alt: 'Klinisches Foto eines Unterschenkel-Erysipels mit scharf begrenzter glänzender Rötung',
                caption: 'Ausgeprägtes Unterschenkel-Erysipel mit glänzender, gespannter, überwärmter Rötung. Immer Zehenzwischenräume auf Tinea pedis als Eintrittspforte untersuchen!',
                attribution: 'Grook Da Oger, CC BY-SA 3.0, via Wikimedia Commons',
                sourceUrl: 'https://commons.wikimedia.org/wiki/File:%C3%89rysip%C3%A8le_jambe-_Leg_erysipelas_-_profil.jpg'
              },
              drugTable: [
                { drug: 'Penicillin G i.v. / Penicillin V (Ospen)', dose: 'Stationär: 3× 5–10 Mio IE i.v. · Ambulant: 3× 1,5 Mio IE p.o.', note: 'Goldstandard bei unkompliziertem Erysipel (7–10 Tage). Ränder mit Stift markieren!' },
                { drug: 'Clindamycin (Dalacin)', dose: '3× 600 mg p.o. oder i.v.', note: 'Bei echter Penicillin-Allergie (Typ I). Cave: C.-difficile-Diarrhoe!' },
                { drug: 'Doxycyclin (z. B. Vibramycin)', dose: 'Tag 1: 200 mg, dann 2× 100 mg (oder 1× 200 mg) für 10–14d', note: 'Mittel der 1. Wahl bei Erythema migrans (Borreliose, in Österreich sehr häufig!).' }
              ],
              redFlag: '<strong>Nekrotisierende Fasziitis ausschließen!</strong> "Pain out of proportion" (unerträglicher Schmerz weit über die sichtbare Rötung hinaus), rasche Ausbreitung binnen Stunden, hämorrhagische Blasen, Hautknistern oder Schock -> <strong>sofortige chirurgische Notfall-OP + Breitspektrum + Clindamycin!</strong>'
            }
          ]
        }
      },
      {
        id: 'abx_3',
        title: 'Harnwegsinfekt, Pyelonephritis & CAP-Regime',
        lesson: {
          sections: [
            {
              id: 'abx_3_s1',
              heading: 'Unkomplizierte Zystitis vs. Pyelonephritis',
              paragraphs: [
                'Bei einer <strong>unkomplizierten akuten Zystitis</strong> der nicht-schwangeren Frau braucht man keinen Harnkultur-Standard, sondern gezielte Kurzzeittherapie mit geringem Kollateralschaden: <strong>Fosfomycin (Monuril) 3 g Einmalgabe</strong> (abends nach Blasenentleerung), <strong>Pivmecillinam (Selexid) 400 mg 2–3×/d für 3 Tage</strong> oder <strong>Nitrofurantoin retard 100 mg 2×/d für 5 Tage</strong> (KI bei eGFR &lt;45!).',
                'Bei <strong>Pyelonephritis</strong> (Fieber, Flankenschmerz, Klopfschmerz im Nierenlager) sind Fosfomycin und Nitrofurantoin <strong>unwirksam</strong> (keine ausreichenden Gewebespiegel im Nierenparenchym!). Hier: <strong>Harnkultur + Sonografie</strong> (obstruktive Pyelonephritis = urologischer Notfall -> DJ-Katheter!) und z. B. <strong>Ceftriaxon 1× 2 g i.v.</strong> oder oral Cefpodoxim / Ciprofloxacin (nach Resistenzlage).'
              ],
              austriaNote: '<strong>Asymptomatische Bakteriurie NICHT behandeln!</strong> Ein positiver Harnstreifen (Leukozyten/Nitrit) bei einem älteren Patienten OHNE spezifische Harnwegsbeschwerden rechtfertigt keine Antibiose (Ausnahmen: Schwangerschaft und vor schleimhautverletzenden urologischen Eingriffen!).'
            }
          ]
        }
      },
      {
        id: 'abx_4',
        title: 'Penicillin-Allergie, Nierenanpassung & C. difficile',
        lesson: {
          sections: [
            {
              id: 'abx_4_s1',
              heading: 'Penicillin-Allergie kritisch hinterfragen & C.-diff-Management',
              paragraphs: [
                'Bis zu 10% aller Spitalspatienten geben eine "Penicillin-Allergie" an, doch über <strong>90% haben keine echte IgE-vermittelte Typ-I-Allergie</strong> (oft war es Übelkeit, Durchfall oder ein kindliches virales Exanthem). Frage immer konkret: <em>Wann? Welche Reaktion (Urtikaria, Angioödem, Atemnot vs. milder Ausschlag)?</em>',
                'Wässrige Durchfälle unter oder bis zu 8 Wochen nach Antibiose (besonders nach Clindamycin, Cephalosporinen, Fluorchinolonen, Augmentin) -> an <strong>Clostridioides difficile</strong> denken! Diagnostik: Stuhl auf GDH + Toxin A/B. Erstlinientherapie (ESC/IDSA/AT): <strong>Fidaxomicin</strong> (bevorzugt) oder <strong>Vancomycin 4× 125 mg p.o.</strong> für 10 Tage (Metronidazol ist NICHT mehr 1. Wahl!).'
              ],
              pearl: '<strong>Ladedosis bleibt immer normal!</strong> Auch bei schwerer Niereninsuffizienz wird die <strong>allererste Dosis (Loading Dose)</strong> eines Antibiotikums fast immer in voller Standardhöhe gegeben, um rasch therapeutische Wirkspiegel zu erreichen. Erst ab der 2. Gabe wird das Intervall gestreckt oder die Dosis reduziert!'
            }
          ]
        }
      },
      {
        id: 'abx_5',
        title: 'Boss-Case: Stationäre Infekt-Visite (4 Schritte)',
        lesson: {
          sections: [
            {
              id: 'abx_5_s1',
              heading: 'Stations-Szenario: Frau B., 66 Jahre',
              paragraphs: [
                'Frau B. (66 J., Diabetes, eGFR 32 mL/min) wird mit 39,1 °C Fieber, Schüttelfrost und einem scharf begrenzten, glänzenden, überwärmten Erythem am rechten Unterschenkel aufgenommen. In der Kurve steht rot: <strong>"Penicillin-Allergie"</strong>.',
                'Im 4-Schritte-Boss-Case prüfst du Red Flags, Allergie-Anamnese, Ersttherapie und eine typische Stationskomplikation an Tag 6.'
              ]
            }
          ]
        }
      }
    ]
  },

  cards: [
    {
      id: 'abx_c1', pathwayId: 'antibiotika', tileId: 'abx_1', sectionId: 'abx_1_s1', type: 'mcq',
      prompt: 'Welche bekannte Erregerlücke teilen ALLE Cephalosporine (z. B. Cefazolin, Cefuroxim, Ceftriaxon)?',
      options: [
        'Enterokokken-Lücke (und keine Atypiker-Wirkung)',
        'Pneumokokken-Lücke',
        'Streptokokken-Lücke',
        'E.-coli-Lücke'
      ],
      answerIndex: 0,
      explanation: 'Cephalosporine wirken nicht gegen Enterokokken (intrinsische Resistenz) und nicht gegen zellwandlose Atypiker.'
    },
    {
      id: 'abx_c2', pathwayId: 'antibiotika', tileId: 'abx_1', sectionId: 'abx_1_s1', type: 'binary',
      prompt: 'Hat Amoxicillin/Clavulansäure (Augmentin) eine relevante Wirksamkeit gegen Pseudomonas aeruginosa?',
      options: ['Nein, keine Pseudomonas-Wirkung', 'Ja, Standardmittel gegen Pseudomonas'],
      answerIndex: 0,
      explanation: 'Gegen Pseudomonas braucht man z. B. Piperacillin/Tazobactam, Ceftazidim/Cefepim, Meropenem oder Ciprofloxacin.'
    },
    {
      id: 'abx_c3', pathwayId: 'antibiotika', tileId: 'abx_1', sectionId: 'abx_1_s1', type: 'cloze',
      prompt: 'Die Standard-i.v.-Dosierung von Ceftriaxon (Rocephin) bei Pneumonie oder Pyelonephritis beträgt {{1× 2 g}} täglich.',
      explanation: 'Durch die lange Halbwertszeit und duale (biliäre + renale) Elimination reicht 1× täglich ohne Dosisanpassung bei moderater Niereninsuffizienz.'
    },
    {
      id: 'abx_c4', pathwayId: 'antibiotika', tileId: 'abx_2', sectionId: 'abx_2_s1', type: 'mcq',
      prompt: 'Ein 63-jähriger Patient kommt mit Fieber (38,9 °C) und diesem rasch entstandenen Befund am Unterschenkel (scharf begrenzt, glänzend, überwärmt). Was ist das Antibiotikum der 1. Wahl bei fehlender Allergie?',
      image: {
        src: './assets/clinical/clin_erysipelas.jpg',
        alt: 'Unterschenkel-Erysipel',
        caption: 'Erysipel am Unterschenkel (Grook Da Oger, CC BY-SA 3.0, Wikimedia Commons)'
      },
      options: [
        'Penicillin G i.v. (stationär) bzw. Penicillin V / Ospen p.o. (ambulant)',
        'Ciprofloxacin p.o.',
        'Fosfomycin 3 g Einmalgabe',
        'Metronidazol Monotherapie'
      ],
      answerIndex: 0,
      explanation: 'Das klassische Erysipel wird fast immer durch Gruppe-A-Streptokokken verursacht -> schmales Penicillin ist Goldstandard! Ränder anzeichnen & Tinea pedis mitbehandeln.'
    },
    {
      id: 'abx_c5', pathwayId: 'antibiotika', tileId: 'abx_2', sectionId: 'abx_2_s1', type: 'cloze',
      prompt: 'Das wichtigste klinische Warnsignal für eine lebensbedrohliche nekrotisierende Fasziitis gegenüber einem simplen Erysipel ist {{"Pain out of proportion"}} (extremer Schmerz weit über die sichtbare Rötung hinaus).',
      explanation: 'Bei Verdacht auf nekrotisierende Fasziitis: sofortige chirurgische Exploration + Breitspektrum-Antibiose + Clindamycin (Toxinhemmung)!'
    },
    {
      id: 'abx_c6', pathwayId: 'antibiotika', tileId: 'abx_2', sectionId: 'abx_2_s1', type: 'mcq',
      prompt: 'Welches orale Antibiotikum ist in Österreich Mittel der 1. Wahl beim Erythema migrans (frühe Lyme-Borreliose) bei Erwachsenen?',
      options: [
        'Doxycyclin (200 mg/d für 10–14 Tage)',
        'Ciprofloxacin',
        'Gentamicin',
        'Cefazolin'
      ],
      answerIndex: 0,
      explanation: 'Doxycyclin 2× 100 mg (oder 1× 200 mg) p.o. für 10–14 Tage ist 1. Wahl (bei Schwangeren / Kindern <8 J.: Amoxicillin).'
    },
    {
      id: 'abx_c7', pathwayId: 'antibiotika', tileId: 'abx_3', sectionId: 'abx_3_s1', type: 'binary', isCase: true,
      prompt: '29-jährige Patientin mit Fieber 39,2 °C, Schüttelfrost, Dysurie und starkem rechten Flankenklopfschmerz (Pyelonephritis). Ist Fosfomycin (Monuril 3 g) geeignet?',
      options: ['Nein! Fosfomycin erreicht keine ausreichenden Nierengewebespiegel', 'Ja, Einmalgabe 3 g reicht für jede Pyelonephritis'],
      answerIndex: 0,
      explanation: 'Fosfomycin und Nitrofurantoin sind nur für die unkomplizierte untere Zystitis geeignet, NIEMALS für Pyelonephritis!'
    },
    {
      id: 'abx_c8', pathwayId: 'antibiotika', tileId: 'abx_3', sectionId: 'abx_3_s1', type: 'mcq', isCase: true,
      prompt: '84-jährige Bewohnerin im Pflegeheim kommt wegen Sturz. Sie hat KEINE Dysurie, kein Fieber, CRP normal. Im Routine-Harnstreifen sind Leukozyten +++ und Nitrit positiv. Was ordnest du an?',
      options: [
        'Keine Antibiotikatherapie (asymptomatische Bakteriurie!)',
        'Sofort Ciprofloxacin 500 mg für 10 Tage',
        'Ceftriaxon i.v. für 7 Tage',
        'Blasendauerkatheter + Augmentin'
      ],
      answerIndex: 0,
      explanation: 'Asymptomatische Bakteriurie ist bei älteren Menschen extrem häufig und darf NICHT antibiotisch behandelt werden (keine Prognoseverbesserung, nur Resistenz & C. diff!).'
    },
    {
      id: 'abx_c9', pathwayId: 'antibiotika', tileId: 'abx_3', sectionId: 'abx_3_s1', type: 'cloze',
      prompt: 'Bei jeder Pyelonephritis im Nachtdienst muss mittels {{Sonografie}} eine Harnabflussstörung (obstruktive Pyelonephritis = urologischer Notfall!) ausgeschlossen werden.',
      explanation: 'Obstruktive Pyelonephritis + Sepsis erfordert rasche Entlastung (DJ-Katheter / Nephrostomie) zusätzlich zur i.v.-Antibiose!'
    },
    {
      id: 'abx_c10', pathwayId: 'antibiotika', tileId: 'abx_4', sectionId: 'abx_4_s1', type: 'mcq',
      prompt: 'Welche Therapie ist heute Erstlinie bei einer mittelschweren Clostridioides-difficile-Infektion (nach Absetzen des auslösenden Antibiotikums)?',
      options: [
        'Fidaxomicin p.o. oder Vancomycin 4× 125 mg p.o. für 10 Tage',
        'Vancomycin i.v. über 10 Tage',
        'Clindamycin p.o.',
        'Loperamid hochdosiert als Monotherapie'
      ],
      answerIndex: 0,
      explanation: 'Vancomycin muss ORAL (nicht i.v.!) gegeben werden, da es nicht resorbiert wird und direkt im Darmlumen wirkt. Fidaxomicin hat die niedrigste Rezidivrate.'
    },
    {
      id: 'abx_c11', pathwayId: 'antibiotika', tileId: 'abx_4', sectionId: 'abx_4_s1', type: 'binary',
      prompt: 'Patient mit schwerer Sepsis und AKI (eGFR 22 mL/min). Reduzierst du bereits die allererste Antibiotika-Gabe (Loading Dose) wegen der Niereninsuffizienz?',
      options: ['Nein, die erste Dosis (Loading Dose) wird immer voll gegeben!', 'Ja, erste Dosis sofort auf ein Viertel reduzieren'],
      answerIndex: 0,
      explanation: 'Die 1. Dosis hängt vom Verteilungsvolumen ab (bei Sepsis oft sogar vergrößert!). Erst ab der 2. Gabe wird an die eGFR angepasst.'
    },
    {
      id: 'abx_c12', pathwayId: 'antibiotika', tileId: 'abx_1', sectionId: 'abx_1_s1', type: 'matching',
      prompt: 'Ordne das Antibiotikum seiner charakteristischen Indikation bzw. Besonderheit in Österreich zu:',
      pairs: [
        { left: 'Penicillin G / V (Ospen)', right: '1. Wahl Erysipel & GAS-Tonsillitis' },
        { left: 'Ceftriaxon (1× 2 g)', right: 'Enterokokken-Lücke!' },
        { left: 'Pip/Tazo (Tazonam)', right: 'Pseudomonas + Anaerobier (Sepsis)' },
        { left: 'Doxycyclin', right: 'Erythema migrans (Borreliose) & Atypiker' }
      ],
      explanation: 'Diese 4 Zuordnungen decken einen Großteil der täglichen Verordnungen in der österreichischen Basisausbildung ab.'
    },
    {
      id: 'abx_boss1', pathwayId: 'antibiotika', tileId: 'abx_5', sectionId: 'abx_5_s1', type: 'mcq',
      caseHeader: { title: 'Boss-Case 1/4 · Frau B. (66 J.) · Aufnahme', vitals: 'Temp 39,1 °C · RR 124/76 · Erythem Unterschenkel · eGFR 32' },
      prompt: 'Was prüfst du klinisch sofort neben dem Einzeichnen der Rötungsgrenzen mit einem Hautstift?',
      options: ['Red Flags für nekrotisierende Fasziitis (Pain out of proportion?) + Zehenzwischenräume (Tinea pedis!)', 'Sofortiges Ganzkörper-PET-CT', 'Fosfomycin 3 g Einmalgabe', 'Kompressionsverband extrem fest wickeln im Akutstadium'],
      answerIndex: 0,
      explanation: 'Nekrotisierende Fasziitis immer ausschließen und Tinea pedis als Eintrittspforte mitbehandeln, sonst folgen ständige Erysipel-Rezidive!'
    },
    {
      id: 'abx_boss2', pathwayId: 'antibiotika', tileId: 'abx_5', sectionId: 'abx_5_s1', type: 'mcq',
      caseHeader: { title: 'Boss-Case 2/4 · Frau B. (66 J.) · "Penicillin-Allergie"', vitals: 'Anamnese: vor 2 Jahren nach Penicillin sofort Quaddeln + Lippen-/Zungenschwellung!' },
      prompt: 'Es liegt eine echte IgE-Typ-I-Penicillin-Allergie vor. Welches Antibiotikum wählst du beim Erysipel (auch günstig bei eGFR 32)?',
      options: ['Clindamycin (Dalacin) 3× 600 mg i.v. (keine Nierenanpassung nötig!)', 'Trotzdem Penicillin G i.v.', 'Fosfomycin 3 g p.o.', 'Nitrofurantoin'],
      answerIndex: 0,
      explanation: 'Bei schwerer Typ-I-Penicillin-Allergie ist Clindamycin 1. Alternative beim Erysipel und wird hepatisch eliminiert.'
    },
    {
      id: 'abx_boss3', pathwayId: 'antibiotika', tileId: 'abx_5', sectionId: 'abx_5_s1', type: 'binary',
      caseHeader: { title: 'Boss-Case 3/4 · Frau B. (66 J.) · Tag 6 auf Station', vitals: 'Erysipel fast abgeheilt · plötzlich 7× wässriger, übelriechender Durchfall + Leukos 16 G/L' },
      prompt: 'Woran denkst du nach 6 Tagen Clindamycin sofort?',
      options: ['Clostridioides-difficile-Colitis -> Stuhl auf GDH/Toxin + Isolierung!', 'Harmlose Nahrungsmittelunverträglichkeit -> Loperamid geben'],
      answerIndex: 0,
      explanation: 'Clindamycin ist der stärkste Risikofaktor für C.-difficile-Colitis! Kein Loperamid geben (Risiko toxisches Megakolon!).'
    },
    {
      id: 'abx_boss4', pathwayId: 'antibiotika', tileId: 'abx_5', sectionId: 'abx_5_s1', type: 'cloze',
      caseHeader: { title: 'Boss-Case 4/4 · Frau B. (66 J.) · C.-diff-Toxin positiv', vitals: 'Clindamycin abgesetzt · Kreislauf stabil' },
      prompt: 'Die leitliniengerechte Erstlinientherapie bei bestätigter C.-difficile-Infektion ist Fidaxomicin p.o. oder {{Vancomycin 4× 125 mg p.o.}} (nicht i.v.!) über 10 Tage.',
      explanation: 'Perfekt gelöst! Vom Erysipel über Allergie-Abklärung bis zur C.-diff-Therapie alles im Griff.'
    }
  ]
};
