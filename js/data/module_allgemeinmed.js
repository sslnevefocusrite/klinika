/**
 * PILOT MODUL 5 (Erweiterung Allgemeinmedizin / AMuFM): Infekte & Red Flags in der Ordination
 * Österreichische Hausarztpraxis (McIsaac-Score, echte Tonsillitis, akute Bronchitis, Sicherheitsnetz, Krankschreibung)
 */

export const MODULE_ALLGEMEINMED = {
  pathway: {
    id: 'ordi_infekte',
    continentId: 'allgemeinmed',
    title: 'Infekte in der Ordi',
    subtitle: 'McIsaac-Score, akuter Husten, Red Flags & rationale Verschreibung (ÖGAM/AMuFM)',
    accent: '#C9487A',
    emblem: 'stethoscope',
    isPilot: true,
    rasterRef: 'ÖÄK Sonderfach AMuFM · Primärversorgung & Akutinfekte',
    competencyGoal: 'Unselektierte Atemwegsinfekte in der Ordination treffsicher triagieren, abwendbar gefährliche Verläufe ausschließen und unnötige Antibiotika vermeiden.',
    hexes: [
      { q: 7, r: 2 },
      { q: 8, r: 2 },
      { q: 8, r: 3 },
      { q: 7, r: 3 }
    ],
    tiles: [
      {
        id: 'ord_1',
        title: 'Halsschmerz, Tonsillitis & McIsaac-Score',
        hasSvgFigure: true,
        hasClinicalImage: true,
        lesson: {
          sections: [
            {
              id: 'ord_1_s1',
              heading: 'Strukturierte Triage bei Halsschmerzen',
              paragraphs: [
                'Akute Halsschmerzen sind in über <strong>70–85% viral</strong> bedingt. Um bakteriell bedingte Gruppe-A-Streptokokken-Tonsillitiden (GAS) von viralen Pharyngitiden abzugrenzen, nutzt du in der Ordination den <strong>McIsaac-Score</strong> (Centor-Score mit Alterskorrektur).',
                'Wichtig für die Kommunikation mit Patienten: Selbst bei nachgewiesener GAS-Tonsillitis verkürzt Penicillin die Symptomdauer im Schnitt nur um ca. 16 Stunden, reduziert aber die Ansteckungsfähigkeit nach 24 Stunden deutlich.'
              ],
              figureId: 'centor_algo'
            },
            {
              id: 'ord_1_s2',
              heading: 'Klinisches Bild: Akute exsudative Tonsillitis & EBV-Falle',
              paragraphs: [
                'Das folgende Foto zeigt stark geschwollene, gerötete Gaumenmandeln mit deutlichen gelblich-weißen Belägen (Stippchen/Exsudat). Beachte: Auch eine <strong>infektiöse Mononukleose (EBV)</strong> macht ausgeprägte Tonsillenbeläge plus generalisierte Lymphknotenschwellung und oft Splenomegalie!',
                '<strong>Die klassische Hausarzt-Falle:</strong> Gibt man bei einer fälschlich als bakteriell gedeuteten EBV-Tonsillitis <strong>Amoxicillin/Augmentin</strong>, entwickelt der Patient fast sicher ein massives makulopapulöses <strong>Arzneimittelexanthem</strong> (KEINE echte Penicillin-Allergie!). Deshalb bei Tonsillitis immer schmales <strong>Penicillin V (Ospen)</strong> wählen!'
              ],
              image: {
                src: './assets/clinical/clin_tonsillitis.jpg',
                alt: 'Blick in den Rachen mit ausgeprägter exsudativer Tonsillitis',
                caption: 'Akute exsudative Tonsillitis mit gelblich-weißen Belägen auf beiden hypertrophen Gaumenmandeln. Bei Verdacht auf bakterielle Tonsillitis: Penicillin V (nie Amoxicillin wegen EBV-Exanthem!).',
                attribution: 'Nick Berman, CC BY-SA 4.0, via Wikimedia Commons',
                sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tonsillitis_Img.jpeg'
              },
              redFlag: '<strong>Peritonsillarabszess sofort erkennen:</strong> Einseitige stärkste Schluckschmerzen, <strong>Kieferklemme (Trismus)</strong>, kloßige Sprache und Verdrängung der Uvula zur gesunden Seite -> umgehende HNO-Einweisung!'
            }
          ]
        }
      },
      {
        id: 'ord_2',
        title: 'Akuter Husten, Bronchitis & Pneumonie-Abgrenzung',
        lesson: {
          sections: [
            {
              id: 'ord_2_s1',
              heading: 'Warum grüner Auswurf KEIN Antibiotikum rechtfertigt',
              paragraphs: [
                'Die akute unkomplizierte Bronchitis beim ansonsten gesunden Erwachsenen ist in <strong>&gt;90% viral</strong>. Ein häufiger Patientenmythos: <strong>Gelb-grüner Auswurf</strong> entsteht durch Myeloperoxidase zerfallender Granulozyten und beweist KEINE bakterielle Infektion!',
                'Entscheidend in der Hausarztpraxis ist der Ausschluss einer <strong>Pneumonie</strong>: Fieber &gt;38,5 °C, Tachypnoe (AF &gt;20–24/min), Tachykardie (&gt;100/min), fokale Rasselgeräusche oder abgeschwächtes Atemgeräusch, SpO₂-Abfall oder stark reduzierter Allgemeinzustand. Ein <strong>CRP-Point-of-Care-Test</strong> kann im Graubereich helfen: CRP &lt;2 mg/dL (&lt;20 mg/L) macht eine Pneumonie sehr unwahrscheinlich, CRP &gt;10 mg/dL (&gt;100 mg/L) spricht stark dafür.'
              ],
              austriaNote: '<strong>Aufklärung schlägt Rezept:</strong> Ein normaler viraler Husten dauert im Schnitt <strong>14–21 Tage</strong>! Wer Patienten aktiv über diese normale Dauer aufklärt ("Safety Netting": Wiederkommen bei erneutem Fieberanstieg, Atemnot oder Verschlechterung nach Tag 5–7), senkt unnötige Antibiotikawünsche nachweislich um über 50%.'
            }
          ]
        }
      },
      {
        id: 'ord_3',
        title: 'Rhinosinusitis, Otitis & Safety Netting',
        lesson: {
          sections: [
            {
              id: 'ord_3_s1',
              heading: 'Wann ist eine Rhinosinusitis wirklich bakteriell?',
              paragraphs: [
                'Die akute Rhinosinusitis ist fast immer viral. Erst wenn <strong>"Double Sickening"</strong> (zweigipfeliger Verlauf: deutliche Verschlechterung nach initialer Besserung ab Tag 5), Fieber &gt;38,5 °C mit starkem einseitigem Gesichtsschmerz oder Beschwerdedauer &gt;10 Tage ohne Besserung auftreten, wird eine bakterielle Superinfektion wahrscheinlicher.',
                'Wirksamste evidenzbasierte Basistherapie in der Ordination: <strong>Salzwasser-Nasenspülungen</strong>, kurzfristig abschwellende Nasensprays (max. 5–7 Tage!), Analgetika (Ibuprofen/Paracetamol) und bei starken/prolongierten Beschwerden <strong>topische nasale Kortikoide</strong> (z. B. Mometason).'
              ],
              pearl: '<strong>Delayed Prescription (Verzögertes Rezept):</strong> Bei unsicherem Verlauf (z. B. McIsaac 3 oder drohende bakterielle Sinusitis vor dem Wochenende) kann ein Rezept mit klarer Anleitung mitgegeben werden: "Nur einlösen, falls in 48–72 Stunden keine Besserung eintritt oder Fieber dazukommt."'
            }
          ]
        }
      },
      {
        id: 'ord_4',
        title: 'Boss-Case: Freitagabend in der Hausarztpraxis (4 Schritte)',
        lesson: {
          sections: [
            {
              id: 'ord_4_s1',
              heading: 'Ordinations-Szenario: Lukas, 24 Jahre',
              paragraphs: [
                'Freitag 16:45 Uhr in deiner Wiener Hausarztordination: Lukas (24 J.) kommt wegen Halsschmerzen, Fieber 38,5 °C und Abgeschlagenheit seit 3 Tagen. Kein Husten. Im Rachen siehst du beidseitige Tonsillenbeläge, am Hals schmerzhafte Lymphknoten. Außerdem tastest du zarte Lymphknoten axillär und eine leichte Druckdolenz im linken Oberbauch.',
                'Im 4-Schritte-Boss-Case triffst du die entscheidenden hausärztlichen Weichenstellungen.'
              ]
            }
          ]
        }
      }
    ]
  },

  cards: [
    {
      id: 'ord_c1', pathwayId: 'ordi_infekte', tileId: 'ord_1', sectionId: 'ord_1_s2', type: 'mcq', isCase: true,
      prompt: '21-jährige Studentin mit starkem Halsschmerz, Fieber 38,6 °C, keinem Husten, geschwollenen zervikalen Lymphknoten und diesem Rachenbefund (McIsaac 4 Pkt). Welches Antibiotikum wählst du bei Therapieentscheidung?',
      image: {
        src: './assets/clinical/clin_tonsillitis.jpg',
        alt: 'Akute exsudative Tonsillitis',
        caption: 'Exsudative Tonsillitis (Nick Berman, CC BY-SA 4.0, Wikimedia Commons)'
      },
      options: [
        'Penicillin V (Ospen) 3× 1,0–1,5 Mio IE p.o.',
        'Amoxicillin / Clavulansäure (Augmentin) als 1. Wahl',
        'Ciprofloxacin 500 mg',
        'Doxycyclin 100 mg'
      ],
      answerIndex: 0,
      explanation: 'Penicillin V ist 1. Wahl gegen GAS (keine Resistenzen) und vermeidet das typische Amoxicillin-Exanthem bei unerkanntem EBV (Mononukleose)!'
    },
    {
      id: 'ord_c2', pathwayId: 'ordi_infekte', tileId: 'ord_1', sectionId: 'ord_1_s1', type: 'mcq', isCase: true,
      prompt: '34-jähriger Patient mit einseitigen stärksten Halsschmerzen, beginnender Kieferklemme (Trismus), kloßiger Sprache und nach rechts verdrängter Uvula. Was ist die Diagnose und Konsequenz?',
      options: [
        'Peritonsillarabszess links -> sofortige HNO-Einweisung!',
        'Unkomplizierte virale Pharyngitis -> nur Gurgellösung',
        'McIsaac-Score abwarten und in 3 Tagen kontrollieren',
        'Allergische Rhinitis -> Antihistaminikum'
      ],
      answerIndex: 0,
      explanation: 'Einseitige Gaumenbogenvorwölbung + Uvuladeviation + Trismus = klassischer Peritonsillarabszess (HNO-Notfall, Abszesspunktion/-inzision + i.v.-Antibiose)!'
    },
    {
      id: 'ord_c3', pathwayId: 'ordi_infekte', tileId: 'ord_1', sectionId: 'ord_1_s1', type: 'binary',
      prompt: 'Ein 52-jähriger Patient hat Halsschmerzen, Husten, Schnupfen und kein Fieber (McIsaac 0 Punkte). Sollst du ein Antibiotikum oder einen Strep-A-Abstrich machen?',
      options: ['Nein, weder Abstrich noch Antibiotikum (überwiegend viral)', 'Ja, immer Strep-A-Test + Amoxicillin zur Sicherheit'],
      answerIndex: 0,
      explanation: 'Bei McIsaac ≤2 Punkten ist die Strep-A-Wahrscheinlichkeit sehr gering (<15%); ein positiver Test könnte sogar nur asymptomatische Trägerschaft zeigen.'
    },
    {
      id: 'ord_c4', pathwayId: 'ordi_infekte', tileId: 'ord_2', sectionId: 'ord_2_s1', type: 'binary',
      prompt: 'Beweist gelb-grüner Auswurf bei einem ansonsten gesunden 38-jährigen Patienten mit akuter Bronchitis eine bakterielle Infektion mit Antibiotika-Indikation?',
      options: ['Nein, die Farbe entsteht durch Granulozyten-Peroxidase und tritt auch viral auf', 'Ja, grüner Auswurf erfordert immer ein Antibiotikum'],
      answerIndex: 0,
      explanation: 'Sputumfarbe allein hat eine sehr schlechte Spezifität für bakterielle Infektionen! Klinische Vitalparameter, Auskultation und Verlauf entscheiden.'
    },
    {
      id: 'ord_c5', pathwayId: 'ordi_infekte', tileId: 'ord_2', sectionId: 'ord_2_s1', type: 'range',
      prompt: 'Wie viele Tage dauert ein normaler akuter viraler Husten beim gesunden Erwachsenen im Durchschnitt (wichtig für die Patientenaufklärung in der Ordi)?',
      min: 3, max: 35, step: 1, answer: 18, tolerance: 4, unit: 'Tage',
      explanation: 'Im Durchschnitt 14–21 Tage (~18 Tage)! Patienten erwarten oft 5–7 Tage und kommen sonst verunsichert um ein Antibiotikum zurück.'
    },
    {
      id: 'ord_c6', pathwayId: 'ordi_infekte', tileId: 'ord_2', sectionId: 'ord_2_s1', type: 'cloze',
      prompt: 'In der Hausarztpraxis macht ein Point-of-Care-CRP unter {{2 mg/dL}} (20 mg/L) eine Pneumonie bei unkompliziertem Husten sehr unwahrscheinlich.',
      explanation: 'CRP-Werte >10 mg/dL (100 mg/L) sprechen hingegen deutlich für eine bakterielle Pneumonie (stets im klinischen Gesamtbild werten!).'
    },
    {
      id: 'ord_c7', pathwayId: 'ordi_infekte', tileId: 'ord_3', sectionId: 'ord_3_s1', type: 'cloze',
      prompt: 'Ein zweigipfeliger Krankheitsverlauf bei akuter Rhinosinusitis mit deutlicher Verschlechterung nach initialer Besserung ab Tag 5 wird als {{"Double Sickening"}} bezeichnet.',
      explanation: 'Double Sickening erhöht die Wahrscheinlichkeit einer bakteriellen Superinfektion deutlich.'
    },
    {
      id: 'ord_c8', pathwayId: 'ordi_infekte', tileId: 'ord_3', sectionId: 'ord_3_s1', type: 'mcq',
      prompt: 'Wie lange dürfen abschwellende α-Sympathomimetika-Nasensprays (z. B. Xylometazolin / Otrivin) maximal durchgehend angewendet werden?',
      options: [
        'Maximal 5–7 Tage (Gefahr einer Rhinitis medicamentosa / Privinismus)',
        'Problemlos bis zu 6 Wochen',
        'Maximal 1 Tag',
        'Dauerhaft über den gesamten Winter'
      ],
      answerIndex: 0,
      explanation: 'Bei längerer Anwendung als 5–7 Tage droht ein Rebound-Effekt mit chronischer Schleimhautschwellung (Rhinitis medicamentosa).'
    },
    {
      id: 'ord_c9', pathwayId: 'ordi_infekte', tileId: 'ord_1', sectionId: 'ord_1_s1', type: 'matching',
      prompt: 'Ordne den hausärztlichen Infektbefund der richtigen Konsequenz zu:',
      pairs: [
        { left: 'Trismus + Uvula-Shift', right: 'Peritonsillarabszess -> sofort HNO!' },
        { left: 'McIsaac 0–2 Pkt', right: 'Viral -> kein Antibiotikum' },
        { left: 'EBV-Verdacht + Amoxicillin', right: 'Klassisches Arzneimittelexanthem!' },
        { left: 'Double Sickening ab Tag 5', right: 'Bakterielle Sinusitis erwägen' }
      ],
      explanation: 'Sichere Mustererkennung schützt Patienten vor Übertherapie UND verhindert abwendbar gefährliche Verläufe!'
    },
    {
      id: 'ord_boss1', pathwayId: 'ordi_infekte', tileId: 'ord_4', sectionId: 'ord_4_s1', type: 'mcq',
      caseHeader: { title: 'Boss-Case 1/4 · Lukas (24 J.) · Erstkontakt', vitals: '38,5 °C · Tonsillenbeläge · LK zervikal + axillär · Druck linker Oberbauch' },
      prompt: 'Trotz McIsaac 4 Punkten lassen dich axilläre Lymphknoten + linker Oberbauch aufhorchen. Welche wichtige Differenzialdiagnose bedenkst du?',
      options: ['Infektiöse Mononukleose (EBV) mit Splenomegalie!', 'Isolierte allergische Rhinitis', 'Akute Appendizitis', 'Herzinsuffizienz'],
      answerIndex: 0,
      explanation: 'Tonsillenbeläge + generalisierte Lymphadenopathie + Splenomegalie beim jungen Erwachsenen = klassisch EBV (Pfeiffersches Drüsenfieber)!'
    },
    {
      id: 'ord_boss2', pathwayId: 'ordi_infekte', tileId: 'ord_4', sectionId: 'ord_4_s1', type: 'binary',
      caseHeader: { title: 'Boss-Case 2/4 · Lukas (24 J.) · Rezeptwunsch', vitals: 'Lukas fragt nach "Augmentin, weil ich am Montag eine Prüfung habe"' },
      prompt: 'Sollst du ihm sicherheitshalber Amoxicillin/Clavulansäure (Augmentin) verschreiben?',
      options: ['Auf keinen Fall! Bei EBV löst Amoxicillin fast sicher ein massives Exanthem aus', 'Ja, Augmentin deckt alles ab und schadet nicht'],
      answerIndex: 0,
      explanation: 'Amoxicillin/Ampicillin bei EBV führt in >80% zu einem ausgeprägten makulopapulösen Exanthem. Falls eine bakterielle Tonsillitis behandelt wird, immer Penicillin V (Ospen)!'
    },
    {
      id: 'ord_boss3', pathwayId: 'ordi_infekte', tileId: 'ord_4', sectionId: 'ord_4_s1', type: 'cloze',
      caseHeader: { title: 'Boss-Case 3/4 · Lukas (24 J.) · Aufklärung', vitals: 'Blutbild bestätigt Lymphozytose mit atypischen Lymphozyten (EBV)' },
      prompt: 'Wegen der Gefahr einer lebensbedrohlichen {{Milzruptur}} klärst du Lukas über konsequente {{Sportkarenz}} (v. a. Kontaktsport / schweres Heben für mind. 3–4 Wochen) auf.',
      explanation: 'Eine übersehene Sportkarenz-Aufklärung bei EBV-Splenomegalie ist ein klassischer vermeidbarer Kunstfehler!'
    },
    {
      id: 'ord_boss4', pathwayId: 'ordi_infekte', tileId: 'ord_4', sectionId: 'ord_4_s1', type: 'mcq',
      caseHeader: { title: 'Boss-Case 4/4 · Lukas (24 J.) · Safety Netting', vitals: 'Symptomatisch mit Ibuprofen + Flüssigkeit versorgt' },
      prompt: 'Bei welchem Warnsignal (Safety Netting) muss Lukas übers Wochenende SOFORT in die Notaufnahme?',
      options: ['Plötzlicher starker linker Oberbauch-/Schulterschmerz, Atemnot/Stridor oder Kieferklemme', 'Wenn der Hals am Samstag noch leicht kratzt', 'Wenn die Müdigkeit 5 Tage anhält', 'Wenn das Fieber auf 37,6 °C sinkt'],
      answerIndex: 0,
      explanation: 'Linker Oberbauch-/Schulterschmerz (Kehr-Zeichen -> Milzruptur!), Atemwegsverlegung oder Peritonsillarabszess sind die absoluten Red Flags. Ordinations-Boss-Case gemeistert!'
    }
  ]
};
