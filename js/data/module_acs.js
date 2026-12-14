/**
 * PILOT MODUL 1: Thoraxschmerz & Akutes Koronarsyndrom (ACS)
 * Österreichischer Basisausbildungs-Kern (ESC 2023 ACS Guideline · AT-Notaufnahme/Station)
 */

export const MODULE_ACS = {
  pathway: {
    id: 'acs',
    continentId: 'akut',
    title: 'Thoraxschmerz & ACS',
    subtitle: 'EKG-Territorien, 0h/1h-Troponin, Erstmedikation AT & Big-5-Differenzialdiagnosen',
    accent: '#C44562',
    emblem: 'heart',
    isPilot: true,
    rasterRef: 'ÖÄK Basisausbildung · Notfall & Kardiologie',
    competencyGoal: 'Akuten Thoraxschmerz binnen 10 Minuten strukturieren, STEMI sicher erkennen, 0h/1h-hs-cTnT anwenden und die leitliniengerechte Akutmedikation anordnen.',
    hexes: [
      { q: -5, r: -5 },
      { q: -4, r: -5 },
      { q: -4, r: -4 },
      { q: -3, r: -4 },
      { q: -3, r: -3 },
      { q: -4, r: -3 }
    ],
    tiles: [
      {
        id: 'acs_1',
        title: 'Erstkontakt, Big 5 & 0h/1h-Algorithmus',
        hasSvgFigure: true,
        lesson: {
          sections: [
            {
              id: 'acs_1_s1',
              heading: 'Die ersten 10 Minuten & Big 5',
              paragraphs: [
                'Akuter Thoraxschmerz ist einer der häufigsten Alarmgründe im Nachtdienst und in der Notaufnahme. Oberste Regel nach <strong>ESC 2023</strong>: Innerhalb von <strong>10 Minuten nach Erstkontakt</strong> muss ein 12-Kanal-EKG geschrieben und ärztlich befundet sein.',
                'Denke systematisch an die lebensbedrohlichen <strong>Big 5 des Thoraxschmerzes</strong>: 1) Akutes Koronarsyndrom (ACS), 2) Lungenarterienembolie (LAE), 3) Akutes Aortensyndrom (Dissektion), 4) Spannungspneumothorax und 5) Ösophagusruptur (Boerhaave-Syndrom).'
              ],
              figureId: 'acs_algorithm',
              redFlag: 'Reißender, schlagartig maximaler Schmerz mit Ausstrahlung zwischen die Schulterblätter + Blutdruckdifferenz >20 mmHg zwischen den Armen oder neurologischem Ausfall: sofort an <strong>Aortendissektion</strong> denken! Keine Antikoagulation oder Thrombozytenhemmung vor CT-Angiografie!'
            },
            {
              id: 'acs_1_s2',
              heading: '0h/1h-hs-cTnT-Algorithmus sicher anwenden',
              paragraphs: [
                'Ohne ST-Hebung im EKG entscheidet der serielle hochsensitive Troponin-Test (in Österreich meist Roche Elecsys <strong>hs-cTnT in ng/L</strong>). Ein einzelner Wert reicht zum sicheren Ausschluss nur dann, wenn der Schmerzbeginn <strong>länger als 3 Stunden</strong> zurückliegt und hs-cTnT sehr niedrig ist (<strong>&lt;5 ng/L</strong>).',
                'Für ein <strong>Rule-Out</strong> nach 1 Stunde gilt: 0h &lt;12 ng/L UND Δ1h &lt;3 ng/L. Für ein <strong>Rule-In (NSTEMI)</strong> gilt: 0h ≥52 ng/L ODER Δ1h ≥5 ng/L. Werte dazwischen bleiben in der Observe-Zone und erfordern eine 3h-Kontrolle sowie Echokardiografie.'
              ],
              pearl: 'Erhöhtes hs-cTnT beweist eine Myokardschädigung, aber nicht automatisch einen Typ-1-Infarkt (Plaqueruptur). Typische andere Ursachen sind Tachyarrhythmien, hypertensive Krise, Sepsis, LAE, Myokarditis und chronische Niereninsuffizienz (hier ist die <strong>Dynamik Δ</strong> entscheidend!).'
            }
          ]
        }
      },
      {
        id: 'acs_2',
        title: '12-Kanal-EKG & Koronarterritorien',
        hasSvgFigure: true,
        hasClinicalImage: true,
        lesson: {
          sections: [
            {
              id: 'acs_2_s1',
              heading: 'STEMI-Kriterien & Territorien',
              paragraphs: [
                'Ein STEMI liegt vor bei neuen ST-Hebungen am J-Punkt in mindestens <strong>2 anatomisch benachbarten Ableitungen</strong>: ≥1 mm (0,1 mV) in allen Ableitungen außer V2–V3. In <strong>V2–V3</strong> gelten höhere Grenzwerte: Männer ≥40 J. <strong>≥2 mm</strong>, Männer &lt;40 J. <strong>≥2,5 mm</strong>, Frauen <strong>≥1,5 mm</strong>.',
                'Reziproke ST-Senkungen in den gegenüberliegenden Ableitungen erhöhen die Spezifität massiv und helfen, einen STEMI von einer Perikarditis (diffuse konkave Hebungen ohne reziproke Senkungen, PQ-Senkung) abzugrenzen.'
              ],
              figureId: 'ecg_territories'
            },
            {
              id: 'acs_2_s2',
              heading: 'Echter Befund: Ausgedehnter Anterolateral-STEMI',
              paragraphs: [
                'Im folgenden realen 12-Kanal-EKG siehst du markante, kuppelförmige ("Grabstein"-) ST-Hebungen in <strong>V1–V5 sowie I und aVL</strong> (orange markiert) als Zeichen eines proximalen <strong>RIVA-(LAD-)Verschlusses</strong>.',
                'Gleichzeitig zeigen sich spiegelbildliche (<strong>reziproke</strong>) ST-Senkungen in den inferioren Ableitungen <strong>II, III und aVF</strong> (blau markiert). Dieser Befund erfordert die sofortige Aktivierung des Herzkatheterlabors.'
              ],
              image: {
                src: './assets/clinical/ecg_stemi_annotated.jpg',
                alt: '12-Kanal-EKG mit ausgedehntem Anterolateral-STEMI und reziproken Senkungen',
                caption: 'Ausgedehnter Anterolateral-STEMI: ST-Hebungen in V1–V5, I, aVL (orange) und reziproke ST-Senkungen in II, III, aVF (blau).',
                attribution: 'Displaced, Public Domain, via Wikimedia Commons',
                sourceUrl: 'https://commons.wikimedia.org/wiki/File:12_Lead_EKG_ST_Elevation_tracing_color_coded.jpg'
              },
              redFlag: 'Denke an STEMI-Äquivalente: isolierte ST-Senkungen in V1–V3 mit hohem R (<strong>Posterior-STEMI -> V7–V9 schreiben!</strong>), neuer Linksschenkelblock mit Sgarbossa-Kriterien, De-Winter-T-Wellen sowie aVR-Hebung bei diffusen ST-Senkungen (Hauptstamm).'
            }
          ]
        }
      },
      {
        id: 'acs_3',
        title: 'Akutmedikation & Österreich-Standards',
        lesson: {
          sections: [
            {
              id: 'acs_3_s1',
              heading: 'Was ordnest du sofort an?',
              paragraphs: [
                'Neben Monitoring, Defibrillator-Bereitschaft und zwei peripheren Zugängen steht die antithrombotische und symptomatische Akuttherapie im Zentrum. Wichtigste Änderung moderner Leitlinien: <strong>Sauerstoff nicht routinemäßig</strong> geben, sondern erst ab <strong>SpO₂ &lt;90%</strong> (Hyperoxie wirkt koronar vasokonstriktorisch!).',
                'Beim NSTE-ACS erfolgt laut <strong>ESC 2023 kein routinemäßiges P2Y12-Preloading</strong> vor bekannter Koronaranatomie, wenn eine frühe Koronarangiografie (&lt;24h) geplant ist, um bei notwendiger Bypass-OP Blutungen zu vermeiden.'
              ],
              drugTable: [
                { drug: 'ASS (Aspirin i.v. / Thrombo ASS)', dose: '150–300 mg p.o. (unmagensaftres.) od. 75–250 mg i.v.', note: 'Sofort bei Verdacht auf ACS (sofern keine Aortendissektion / aktive Blutung).' },
                { drug: 'UFH (Heparin)', dose: '70–100 IE/kg i.v. (max. ~5000 IE Bolus)', note: 'Standard bei STEMI vor PCI sowie bei NSTEMI mit baldiger Koronarangiografie.' },
                { drug: 'Fondaparinux (Arixtra) / Enoxaparin (Lovenox)', dose: '2,5 mg s.c. 1×/d bzw. 1 mg/kg s.c. 2×/d', note: 'NSTEMI-Antikoagulation (Fondaparinux bei eGFR &gt;20 bevorzugt; bei PCI dann UFH ergänzen).' },
                { drug: 'Nitroglycerin (Nitrolingual Spray)', dose: '1–2 Hübe s.l. (0,4–0,8 mg)', note: 'KI: RR syst. &lt;90 mmHg, RV-Infarkt, PDE-5-Hemmer (Sildenafil/Tadalafil) in letzten 24–48h!' },
                { drug: 'Morphin (Vendal i.v.)', dose: '2–4 mg langsam i.v. titriert', note: 'Nur bei starken refraktären Schmerzen; kann Wirkung oraler P2Y12-Hemmer verzögern.' }
              ],
              austriaNote: 'In österreichischen Spitalsambulanzen ist oft <strong>Aspisol / Aspirin i.v. 250 mg</strong> (bzw. 150–300 mg Kautablette) plus <strong>UFH 5000 IE i.v.</strong> Standard beim STEMI. Für die Sekundärprävention nach PCI: <strong>Thrombo ASS 100 mg 1×/d</strong> + P2Y12-Hemmer (Prasugrel/Ticagrelor oder Clopidogrel) + hochpotentes Statin (z. B. Atorvastatin 80 mg / Rosuvastatin 40 mg) + PPI (Pantoprazol 40 mg).'
            }
          ]
        }
      },
      {
        id: 'acs_4',
        title: 'Inferiorer & RV-Infarkt vs. Perikarditis',
        lesson: {
          sections: [
            {
              id: 'acs_4_s1',
              heading: 'Rechtsventrikulärer Infarkt: Die tödliche Nitro-Falle',
              paragraphs: [
                'Bei rund 30–50% aller inferioren STEMIs (II, III, aVF) ist der rechte Ventrikel mitbetroffen. Typische Trias: <strong>Hypotonie, gestaute Halsvenen und klare Lungenauskultation</strong> (kein Lungenödem!).',
                'Ein infarzierter rechter Ventrikel hängt kritisch von einer hohen <strong>Vorlast</strong> ab. Die Gabe von <strong>Nitroglycerin</strong> oder Diuretika führt zum schlagartigen Blutdrucksturz! Stattdessen braucht der Patient vorsichtige <strong>kristalloide Volumengabe</strong> (z. B. 250–500 mL Elo-Mel isoton) und rasche Reperfusion.'
              ],
              pearl: 'Schreibe bei jedem inferioren STEMI sofort <strong>V4R</strong>! Eine ST-Hebung ≥0,5–1 mm in V4R beweist die rechtsventrikuläre Beteiligung. Auch wenn ST-Hebung in III &gt; II vorliegt, spricht das stark für eine proximale RCA-Läsion.'
            },
            {
              id: 'acs_4_s2',
              heading: 'Akute Perikarditis abgrenzen',
              paragraphs: [
                'Die akute Perikarditis verursacht stechende, <strong>inspiratorisch und im Liegen verstärkte</strong> Schmerzen, die sich beim <strong>Vorbeugen bessern</strong>. Im EKG finden sich <strong>diffuse konkave ST-Hebungen</strong> (ohne territoriale Begrenzung, ohne reziproke Senkungen) sowie <strong>PQ-Senkungen</strong> (und PQ-Hebung in aVR).',
                'Therapie der unkomplizierten idiopathischen/viralen Perikarditis: <strong>NSAR hochdosiert</strong> (z. B. Ibuprofen 600 mg 3×/d + Pantoprazol) PLUS <strong>Colchicin 0,5 mg 1–2×/d</strong> für 3 Monate zur Rezidivprophylaxe sowie Sportkarenz.'
              ]
            }
          ]
        }
      },
      {
        id: 'acs_5',
        title: 'Vorhofflimmern & Rhythmus-Fallen beim Thoraxschmerz',
        hasClinicalImage: true,
        lesson: {
          sections: [
            {
              id: 'acs_5_s1',
              heading: 'Tachykardes Vorhofflimmern erkennen & einordnen',
              paragraphs: [
                'Neu aufgetretenes oder rasch übergeleitetes <strong>Vorhofflimmern (VHF)</strong> löst oft Angina pectoris, Dyspnoe und einen sekundären hs-cTnT-Anstieg (Typ-2-Myokardinfarkt durch erhöhten O₂-Bedarf) aus. EKG-Kernzeichen: <strong>keine regulären P-Wellen</strong>, feine Flimmerwellen und <strong>absolut unregelmäßige R-R-Abstände</strong> (Arrhythmia absoluta).',
                'Entscheidende Erstfrage im Nachtdienst: Ist der Patient <strong>hämodynamisch instabil</strong> (Schock, RR &lt;90, akutes Lungenödem, schwere Ischämie, Bewusstseinstrübung)? Wenn JA -> sofortige <strong>synchronisierte elektrische Kardioversion</strong>! Wenn stabil -> Frequenzkontrolle (z. B. <strong>Metoprolol/Bisoprolol</strong> oder bei HFrEF Digoxin/Amiodaron) und Antikoagulation nach <strong>CHA₂DS₂-VA-Score</strong>.'
              ],
              image: {
                src: './assets/clinical/ecg_afib.jpg',
                alt: '12-Kanal-EKG mit Vorhofflimmern (Arrhythmia absoluta) bei ca. 90/min',
                caption: 'Klassisches Vorhofflimmern (ca. 90/min): fehlende P-Wellen, unregelmäßige R-R-Intervalle (siehe Rhythmusstreifen II unten) und schmale QRS-Komplexe.',
                attribution: 'Ewingdo, CC BY-SA 4.0, via Wikimedia Commons',
                sourceUrl: 'https://commons.wikimedia.org/wiki/File:ECG_Atrial_Fibrillation_90_bpm.jpg'
              },
              austriaNote: 'Bei stabilem VHF und Beginn sicher &lt;48h kann nach therapeutischer Antikoagulation eine Kardioversion erwogen werden. Bei unklarem Beginn oder &gt;48h: entweder 3 Wochen effektive orale Antikoagulation oder <strong>TEE zum Ausschluss eines LAA-Thrombus</strong> vor Kardioversion!'
            }
          ]
        }
      },
      {
        id: 'acs_6',
        title: 'Boss-Case: Nachtdienst-STEMI (4 Schritte)',
        lesson: {
          sections: [
            {
              id: 'acs_6_s1',
              heading: 'Nachtdienst-Szenario: Herr K., 61 Jahre',
              paragraphs: [
                'Um 02:15 Uhr wirst du in die Akutaufnahme gerufen: Herr K. (61 J., Raucher, Hypertonie) hat seit 55 Minuten drückenden Brustschmerz mit Ausstrahlung in den linken Arm und Kaltschweißigkeit. Vitalparameter: <strong>RR 84/52 mmHg, HF 48/min, SpO₂ 95% bei Raumluft</strong>. Die Halsvenen sind deutlich gestaut, die Lunge beidseits völlig frei.',
                'Im folgenden 4-Schritte-Boss-Case verknüpfst du alle Kacheln dieses Moduls: EKG-Deutung -> Zusatzableitung -> sichere Akuttherapie -> Rhythmus-Komplikation.'
              ],
              pearl: 'Achte auf jedes Detail der Vitalparameter: Hypotonie + gestaute Halsvenen + klare Lunge + Bradykardie bei 95% Sättigung liefern dir bereits den kompletten klinischen Fahrplan!'
            }
          ]
        }
      }
    ]
  },

  cards: [
    {
      id: 'acs_c1', pathwayId: 'acs', tileId: 'acs_1', sectionId: 'acs_1_s1', type: 'range',
      prompt: 'Innerhalb wie vieler Minuten nach Erstkontakt muss bei akutem Thoraxschmerz ein 12-Kanal-EKG geschrieben und befundet werden?',
      min: 2, max: 45, step: 1, answer: 10, tolerance: 2, unit: 'Min',
      explanation: 'Laut ESC-2023-Leitlinie gilt die 10-Minuten-Regel ab Erstkontakt (First Medical Contact) für das 12-Kanal-EKG.'
    },
    {
      id: 'acs_c2', pathwayId: 'acs', tileId: 'acs_1', sectionId: 'acs_1_s1', type: 'mcq', isCase: true,
      prompt: '62-jähriger Mann kommt mit schlagartig aufgetretenem, reißendem Brustschmerz zwischen die Schulterblätter. RR rechts 185/100 mmHg, links 145/85 mmHg. EKG unspezifisch. Was ist deine wichtigste Verdachtsdiagnose?',
      options: [
        'Akute Aortendissektion (Typ A/B)',
        'NSTEMI der Hinterwand',
        'Akute virale Perikarditis',
        'Gastroösophagealer Reflux'
      ],
      answerIndex: 0,
      explanation: 'Plötzlich maximaler reißender Schmerz + Blutdruckdifferenz >20 mmHg ist klassisch für eine Aortendissektion. Sofort CT-Angiografie, KEIN ASS/Heparin geben!'
    },
    {
      id: 'acs_c3', pathwayId: 'acs', tileId: 'acs_1', sectionId: 'acs_1_s2', type: 'cloze',
      prompt: 'Ein einzelner sehr niedriger 0h-hs-cTnT-Wert (<5 ng/L) erlaubt ein sofortiges Rule-Out nur dann, wenn der Schmerzbeginn mindestens {{3 Stunden}} zurückliegt.',
      explanation: 'Bei Schmerzbeginn <3 Stunden kann Troponin noch nicht angestiegen sein -> zwingend 1h-Kontrolle!'
    },
    {
      id: 'acs_c4', pathwayId: 'acs', tileId: 'acs_1', sectionId: 'acs_1_s2', type: 'binary',
      prompt: 'hs-cTnT (0h) = 14 ng/L, nach 1 Stunde = 26 ng/L (Δ1h = +12 ng/L). In welche Zone des ESC-0h/1h-Algorithmus fällt dieser Patient?',
      options: ['Rule-In (NSTEMI hochwahrscheinlich)', 'Observe-Zone (3h-Kontrolle abwarten)'],
      answerIndex: 0,
      explanation: 'Ein Δ1h ≥5 ng/L (Roche Elecsys hs-cTnT) erfüllt direkt das Rule-In-Kriterium!'
    },
    {
      id: 'acs_c5', pathwayId: 'acs', tileId: 'acs_2', sectionId: 'acs_2_s2', type: 'mcq',
      prompt: 'Befunde dieses 12-Kanal-EKG eines 58-jährigen Patienten mit akutem Vernichtungsschmerz. Welches Infarktareal und Gefäß liegen vor?',
      image: {
        src: './assets/clinical/ecg_stemi_clean.jpg',
        alt: '12-Kanal-EKG zur Befundung',
        caption: 'Unmarkiertes 12-Kanal-EKG (Displaced, Public Domain, Wikimedia Commons)'
      },
      options: [
        'Ausgedehnter Anterolateral-STEMI (proximale RIVA / LAD)',
        'Isolierter Inferior-STEMI (RCA)',
        'Akute Perikarditis ohne reziproke Veränderungen',
        'Kompletter AV-Block III°'
      ],
      answerIndex: 0,
      explanation: 'Massive ST-Hebungen in V1–V5, I und aVL plus reziproke ST-Senkungen in II, III und aVF zeigen einen ausgedehnten Anterolateral-STEMI (proximale RIVA/LAD).'
    },
    {
      id: 'acs_c6', pathwayId: 'acs', tileId: 'acs_2', sectionId: 'acs_2_s1', type: 'cloze',
      prompt: 'Bei ST-Hebungen in den Ableitungen II, III und aVF liegt ein {{inferiorer}} STEMI vor, der in rund 80% durch einen Verschluss der {{RCA}} verursacht wird.',
      explanation: 'Bei jedem inferioren STEMI zusätzlich V4R (rechtsventrikulärer Infarkt) und bei V1–V3-Senkungen V7–V9 ableiten!'
    },
    {
      id: 'acs_c7', pathwayId: 'acs', tileId: 'acs_2', sectionId: 'acs_2_s1', type: 'binary',
      prompt: 'Ein Patient hat isolierte ST-Senkungen in V1–V3 mit hohen R-Zacken. Welche Zusatzableitungen schreibst du sofort?',
      options: ['V7–V9 (Posterior-STEMI prüfen)', 'Nur Rhythmusstreifen in II'],
      answerIndex: 0,
      explanation: 'ST-Senkungen in V1–V3 sind das Spiegelbild eines posterioren STEMIs (RCX/RCA). V7–V9 am linken Rücken zeigen dort die ST-Hebung (≥0,5 mm reicht!).'
    },
    {
      id: 'acs_c8', pathwayId: 'acs', tileId: 'acs_2', sectionId: 'acs_2_s1', type: 'mcq',
      prompt: 'Was signalisiert eine ST-Hebung in aVR kombiniert mit diffusen ST-Senkungen in ≥6 Ableitungen?',
      options: [
        'Verdacht auf Hauptstammstenose (LCA) oder schwere 3-Gefäß-KHK',
        'Harmlose frühe Repolarisation',
        'Isolierte Hypokaliämie',
        'Rechtsschenkelblock ohne Ischämie'
      ],
      answerIndex: 0,
      explanation: 'aVR-Hebung + diffuse ST-Senkungen spricht für eine subendokardiale Globalischämie (Hauptstamm / 3-Gefäß-KHK). Kein P2Y12-Preloading wegen möglichem Bypass-Bedarf!'
    },
    {
      id: 'acs_c9', pathwayId: 'acs', tileId: 'acs_3', sectionId: 'acs_3_s1', type: 'range',
      prompt: 'Ab welchem SpO₂-Wert ist beim akuten Koronarsyndrom eine Sauerstoffgabe leitliniengerecht indiziert (Grenzwert in %)?',
      min: 80, max: 100, step: 1, answer: 90, tolerance: 1, unit: '%',
      explanation: 'Erst ab SpO₂ <90% (oder deutlicher Atemnot) O₂ geben! Routinemäßige O₂-Gabe bei normaler Sättigung bringt keinen Nutzen und kann vasokonstriktorisch wirken.'
    },
    {
      id: 'acs_c10', pathwayId: 'acs', tileId: 'acs_3', sectionId: 'acs_3_s1', type: 'cloze',
      prompt: 'Die akute ASS-Loading-Dosis beim ACS beträgt {{150–300 mg}} oral (unmagensaftresistent) bzw. 75–250 mg i.v., gefolgt von {{100 mg}} täglich.',
      explanation: 'In Österreich meist Thrombo ASS 100 mg als Dauertherapie; akut z. B. Aspirin i.v. 250 mg oder unmagensaftresistentes ASS zum Kauen.'
    },
    {
      id: 'acs_c11', pathwayId: 'acs', tileId: 'acs_3', sectionId: 'acs_3_s1', type: 'binary',
      prompt: 'Patient mit NSTEMI, Koronarangiografie ist in 6 Stunden geplant. Sollst du laut ESC 2023 routinemäßig bereits jetzt einen P2Y12-Hemmer (Preloading) geben?',
      options: ['Nein, kein routinemäßiges Preloading bei früher Angiografie (<24h)', 'Ja, immer sofort Ticagrelor + Prasugrel kombinieren'],
      answerIndex: 0,
      explanation: 'ESC 2023 (Klasse III): Bei geplanter früher invasiver Strategie (<24h) kein routinemäßiges P2Y12-Preloading vor Koronaranatomie (Blutungsrisiko bei CABG).'
    },
    {
      id: 'acs_c12', pathwayId: 'acs', tileId: 'acs_3', sectionId: 'acs_3_s1', type: 'mcq', isCase: true,
      prompt: 'Nachtdienst: 64-jähriger Patient mit Angina pectoris (RR 135/80 mmHg). In der Anamnese erwähnt er, vor 6 Stunden Sildenafil eingenommen zu haben. Welches Medikament ist absolut KONTRAINDIZIERT?',
      options: [
        'Nitroglycerin-Spray (Nitrolingual)',
        'ASS (Aspirin)',
        'Unfraktioniertes Heparin',
        'Pantoprazol'
      ],
      answerIndex: 0,
      explanation: 'Kombination von Nitraten mit PDE-5-Hemmern (Sildenafil <24h, Tadalafil <48h) führt zu lebensbedrohlicher Vasoplegie und schwerem Blutdruckabfall!'
    },
    {
      id: 'acs_c13', pathwayId: 'acs', tileId: 'acs_4', sectionId: 'acs_4_s1', type: 'mcq', isCase: true,
      prompt: 'Inferiorer STEMI (ST-Hebung III > II, aVF + V4R positiv). RR 82/50 mmHg, Halsvenen prall gestaut, Lunge beidseits völlig frei. Welche Maßnahme ist sofort richtig?',
      options: [
        'Vorsichtige kristalloide Volumengabe (z. B. 250–500 mL) und KEIN Nitroglycerin!',
        '2 Hübe Nitroglycerin + 40 mg Furosemid i.v.',
        'Hochdosiert Betablocker i.v.',
        'Abwarten bis zur 3h-Troponinkontrolle'
      ],
      answerIndex: 0,
      explanation: 'Klassische Trias des rechtsventrikulären Infarkts (Hypotonie, Halsvenenstauung, klare Lunge). Vorlast erhalten (Volumen) und Nitrate/Diuretika strikt meiden!'
    },
    {
      id: 'acs_c14', pathwayId: 'acs', tileId: 'acs_4', sectionId: 'acs_4_s2', type: 'cloze',
      prompt: 'Bei der akuten Perikarditis zeigen sich im EKG diffuse konkave ST-Hebungen sowie charakteristische {{PQ-Senkungen}}, und der Schmerz bessert sich beim {{Vorbeugen}}.',
      explanation: 'Therapie der unkomplizierten akuten Perikarditis: NSAR (z. B. Ibuprofen) + Colchicin 0,5 mg 1–2×/d für 3 Monate.'
    },
    {
      id: 'acs_c15', pathwayId: 'acs', tileId: 'acs_4', sectionId: 'acs_4_s2', type: 'binary',
      prompt: 'Welches Medikament senkt das Rezidivrisiko bei akuter Perikarditis entscheidend und gehört zur Erstlinientherapie neben NSAR?',
      options: ['Colchicin (über 3 Monate)', 'Clopidogrel (über 12 Monate)'],
      answerIndex: 0,
      explanation: 'Colchicin halbiert die Rezidivrate der akuten Perikarditis (ICAP-Studie) und ist ESC-Klasse-I-Empfehlung neben NSAR.'
    },
    {
      id: 'acs_c16', pathwayId: 'acs', tileId: 'acs_5', sectionId: 'acs_5_s1', type: 'mcq',
      prompt: 'Welcher Rhythmus zeigt sich in diesem realen 12-Kanal-EKG (siehe insbesondere Rhythmusstreifen II)?',
      image: {
        src: './assets/clinical/ecg_afib.jpg',
        alt: '12-Kanal-EKG Rhythmusanalyse',
        caption: '12-Kanal-EKG (Ewingdo, CC BY-SA 4.0, Wikimedia Commons)'
      },
      options: [
        'Vorhofflimmern (Arrhythmia absoluta)',
        'Sinustachykardie mit AV-Block I°',
        'Vorhofflattern mit fixer 2:1-Überleitung',
        'Ventrikuläre Tachykardie'
      ],
      answerIndex: 0,
      explanation: 'Keine P-Wellen, unregelmäßige R-R-Abstände und schmale QRS-Komplexe beweisen ein Vorhofflimmern.'
    },
    {
      id: 'acs_c17', pathwayId: 'acs', tileId: 'acs_5', sectionId: 'acs_5_s1', type: 'binary', isCase: true,
      prompt: '74-jährige Patientin mit tachykardem VHF (HF 158/min), RR 75/45 mmHg, Kaltschweißigkeit und akutem Lungenödem. Was ist die Erstmaßnahme?',
      options: ['Sofortige synchronisierte elektrische Kardioversion (unter Kurznarkose)', 'Orales Bisoprolol 2,5 mg und Kontrolle in 2 Stunden'],
      answerIndex: 0,
      explanation: 'Hämodynamische Instabilität bei Tachyarrhythmie = sofortige synchronisierte elektrische Kardioversion (unabhängig von der Dauer des VHF!).'
    },
    {
      id: 'acs_c18', pathwayId: 'acs', tileId: 'acs_5', sectionId: 'acs_5_s1', type: 'cloze',
      prompt: 'Bei Vorhofflimmern unklarer Dauer (>48h) muss vor einer elektiven Kardioversion entweder 3 Wochen effektiv antikoaguliert oder ein Thrombus im linken Vorhofohr mittels {{TEE}} ausgeschlossen werden.',
      explanation: 'Ohne Thrombus-Ausschluss droht nach Wiederherstellung der Vorhofkontraktion eine arterielle Embolie (Schlaganfall).'
    },
    {
      id: 'acs_c19', pathwayId: 'acs', tileId: 'acs_2', sectionId: 'acs_2_s1', type: 'matching',
      prompt: 'Ordne die EKG-Ableitungen dem passenden Koronarterritorium zu:',
      pairs: [
        { left: 'II, III, aVF', right: 'Inferior (RCA)' },
        { left: 'V1–V4', right: 'Anteroseptal (RIVA/LAD)' },
        { left: 'I, aVL, V5–V6', right: 'Lateral (RCX)' },
        { left: 'aVR-Hebung + diffuse Senkung', right: 'Hauptstamm / 3-Gefäß' }
      ],
      explanation: 'Territoriale Zuordnung entscheidet über Komplikationsrisiko (z. B. RV-Infarkt bei RCA, Pumpversagen bei proximaler RIVA).'
    },
    {
      id: 'acs_c20', pathwayId: 'acs', tileId: 'acs_2', sectionId: 'acs_2_s2', type: 'hotspot',
      prompt: 'Tippe in diesem 12-Kanal-EKG direkt auf eine der ausgeprägten anterioren ST-Hebungen (Ableitung V2, V3 oder V4)!',
      image: {
        src: './assets/clinical/ecg_stemi_clean.jpg',
        alt: '12-Kanal-EKG Hotspot-Training',
        caption: '12-Kanal-EKG (Displaced, Public Domain, Wikimedia Commons)'
      },
      targets: [
        { x: 60, y: 40, rx: 12, ry: 13 },
        { x: 60, y: 71, rx: 12, ry: 13 },
        { x: 82, y: 17, rx: 13, ry: 13 }
      ],
      explanation: 'In V2, V3 und V4 zeigen sich massive kuppelförmige ST-Hebungen eines proximalen RIVA-(LAD-)Verschlusses.'
    },
    {
      id: 'acs_boss1', pathwayId: 'acs', tileId: 'acs_6', sectionId: 'acs_6_s1', type: 'mcq',
      caseHeader: { title: 'Boss-Case 1/4 · Herr K. (61 J.) · Aufnahme', vitals: 'RR 84/52 · HF 48/min · SpO₂ 95% · Halsvenen gestaut · Lunge frei' },
      prompt: 'Das 12-Kanal-EKG zeigt ST-Hebungen in III (3 mm) > II (2 mm) und aVF. Welche Zusatzableitung schreibst du sofort vor jeder Medikamentengabe?',
      options: ['V3R–V4R (rechtsventrikuläre Beteiligung prüfen!)', 'Nur einen längeren Rhythmusstreifen in I', 'Keine Zusatzableitung, erst 1h-Troponin abwarten', 'Ergometrie-Ableitungen'],
      answerIndex: 0,
      explanation: 'Inferiorer STEMI (III > II) + Hypotonie + gestaute Halsvenen + freie Lunge = hochgradiger Verdacht auf RV-Infarkt -> V4R sichert die Diagnose!'
    },
    {
      id: 'acs_boss2', pathwayId: 'acs', tileId: 'acs_6', sectionId: 'acs_6_s1', type: 'binary',
      caseHeader: { title: 'Boss-Case 2/4 · Herr K. (61 J.) · V4R positiv', vitals: 'RR 82/50 · HF 48/min · SpO₂ 95% · ST-Hebung in V4R' },
      prompt: 'Der Patient hat noch starke Brustschmerzen. Gibst du jetzt Nitroglycerin-Spray s.l. und 6 L/min Sauerstoff?',
      options: ['Nein! Weder Nitro (RV-Vorlast-Kollaps!) noch O₂ (SpO₂ ≥90%)', 'Ja, Nitro gegen Schmerz und 6 L O₂ routinemäßig'],
      answerIndex: 0,
      explanation: 'Nitroglycerin ist beim RV-Infarkt mit RR <90 absolut kontraindiziert, und O₂ erst ab SpO₂ <90% indiziert!'
    },
    {
      id: 'acs_boss3', pathwayId: 'acs', tileId: 'acs_6', sectionId: 'acs_6_s1', type: 'mcq',
      caseHeader: { title: 'Boss-Case 3/4 · Herr K. (61 J.) · Stabilisierung', vitals: 'RR 80/48 · HF 46/min · Herzkatheter-Team alarmiert (PCI in 25 Min)' },
      prompt: 'Welche Maßnahmen-Kombination ordnest du jetzt sofort an?',
      options: [
        'Vorsichtige kristalloide Volumengabe (250–500 mL Elo-Mel) + ASS 250 mg i.v. + UFH 5000 IE i.v.',
        'Furosemid 40 mg i.v. + Betablocker i.v.',
        'Nur Paracetamol 1 g und Beobachtung auf Normalstation',
        'Thrombolyse sofort trotz PCI in 25 Min'
      ],
      answerIndex: 0,
      explanation: 'Vorlast mit vorsichtigem Volumenbolus anheben, sofortige antithrombotische Ersttherapie (ASS + UFH) und direkte primäre PCI (<120 Min)!'
    },
    {
      id: 'acs_boss4', pathwayId: 'acs', tileId: 'acs_6', sectionId: 'acs_6_s1', type: 'cloze',
      caseHeader: { title: 'Boss-Case 4/4 · Herr K. (61 J.) · Verlauf im Katheterlabor', vitals: 'Nach erfolgreicher RCA-PCI stabil · RR 122/76 · HF 72/min' },
      prompt: 'Zur Sekundärprävention erhält Herr K. nach DES-Stenting neben Thrombo ASS 100 mg + P2Y12-Hemmer ein hochpotentes Statin mit einem ESC-LDL-Zielwert von unter {{55 mg/dL}} (und ≥50% Senkung).',
      explanation: 'Stark gemacht! Du hast den kompletten Nachtdienst-Fall vom Erstkontakt über die RV-Infarkt-Falle bis zur Sekundärprävention gemeistert.'
    }
  ]
};
