/**
 * Interactive Clinical SVG Figures & Decision Algorithms
 * Designed specifically for dark OLED reading & mobile tap-to-inspect interaction.
 * Every figure mounts cleanly into a container element with clickable clinical nodes.
 */

export const CLINICAL_FIGURES = {
  acs_algorithm: {
    title: 'ACS 0h/1h-Algorithmus (ESC 2023 · Österreich)',
    hint: 'Tippe auf einen Block für Dosierungen & Details',
    details: {
      ekg: '<strong>0–10 Min: 12-Kanal-EKG + Monitoring.</strong> Bei Verdacht auf Hinterwand-/Lateralinfarkt sofort <strong>V7–V9</strong> (posterior) und <strong>V3R–V4R</strong> (rechtsventrikulär) ergänzen! Ziel: STEMI-Diagnose binnen 10 Minuten nach Erstkontakt.',
      stemi: '<strong>STEMI -> Sofortige Reperfusion!</strong> Primäre PCI innerhalb <strong>&lt;120 Min</strong> (im PCI-Zentrum &lt;60 Min, Tür-zu-Draht). Erstmedikation AT: <strong>ASS 150–300 mg</strong> p.o./i.v. (z. B. Aspirin i.v. / Thrombo ASS), <strong>UFH 70–100 IE/kg i.v.</strong>, P2Y12-Hemmer (Prasugrel/Ticagrelor laut lokalem Herzkatheter-Protokoll). Kein O₂ routinemäßig bei SpO₂ ≥90%!',
      ruleout: '<strong>0h/1h hs-cTnT Rule-Out:</strong> Sehr niedriges 0h-hs-cTnT (&lt;5 ng/L bei Schmerzbeginn &gt;3h) ODER 0h &lt;12 ng/L mit Δ1h &lt;3 ng/L -> ACS sehr unwahrscheinlich. Differenzialdiagnosen prüfen (LAE, Aortendissektion, Pneumothorax, Perikarditis, muskuloskelettal).',
      observe: '<strong>Observe-Zone:</strong> Weder Rule-Out noch Rule-In erfüllt -> <strong>3h-hs-cTnT-Kontrolle</strong>, serielle EKGs und bettseitige Echokardiografie (Wandbewegungsstörungen?).',
      rulein: '<strong>NSTEMI / Rule-In (0h ≥52 ng/L oder Δ1h ≥5 ng/L):</strong> Stationäre Aufnahme mit EKG-Monitoring, <strong>ASS Loading + Antikoagulation</strong> (Fondaparinux 2,5 mg s.c. 1×/d oder Enoxaparin/Lovenox 1 mg/kg s.c. 2×/d oder UFH), frühe invasive Strategie (&lt;24h bei GRACE &gt;140 oder dynamischen ST/T-Veränderungen).'
    },
    svg: `
      <svg viewBox="0 0 420 275" xmlns="http://www.w3.org/2000/svg" font-family="Nunito,sans-serif">
        <defs>
          <marker id="arr-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#9CA3AF"/>
          </marker>
        </defs>
        <!-- Step 1 -->
        <g class="svg-node" data-key="ekg" style="cursor:pointer">
          <rect x="85" y="8" width="250" height="44" rx="12" fill="#2A2D36" stroke="#EF542B" stroke-width="2.2"/>
          <text x="210" y="27" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="900">Akuter Thoraxschmerz: 12-Kanal-EKG</text>
          <text x="210" y="43" text-anchor="middle" fill="#FFB39E" font-size="10.5" font-weight="700">≤ 10 Min · ABCDE · i.v.-Zugang · hs-cTnT (0h)</text>
        </g>

        <line x1="150" y1="52" x2="95" y2="84" stroke="#9CA3AF" stroke-width="2" marker-end="url(#arr-w)"/>
        <line x1="270" y1="52" x2="310" y2="84" stroke="#9CA3AF" stroke-width="2" marker-end="url(#arr-w)"/>

        <!-- STEMI -->
        <g class="svg-node" data-key="stemi" style="cursor:pointer">
          <rect x="14" y="88" width="166" height="66" rx="12" fill="#7F1D1D" stroke="#EF4444" stroke-width="2.2"/>
          <text x="97" y="108" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="900">ST-Hebung / Äquivalent</text>
          <text x="97" y="125" text-anchor="middle" fill="#FECACA" font-size="10.5" font-weight="800">SOFORT Herzkatheter (PCI)</text>
          <text x="97" y="142" text-anchor="middle" fill="#FCA5A5" font-size="10" font-weight="700">ASS + UFH · Ziel &lt;120 Min</text>
        </g>

        <!-- NSTE-ACS -->
        <rect x="206" y="88" width="200" height="42" rx="12" fill="#1F2937" stroke="#60A5FA" stroke-width="1.8"/>
        <text x="306" y="107" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="900">Kein STEMI -> hs-cTnT 0h / 1h</text>
        <text x="306" y="122" text-anchor="middle" fill="#93C5FD" font-size="10" font-weight="700">Roche Elecsys Cut-offs (ng/L)</text>

        <line x1="245" y1="130" x2="100" y2="180" stroke="#9CA3AF" stroke-width="1.8" marker-end="url(#arr-w)"/>
        <line x1="306" y1="130" x2="232" y2="180" stroke="#9CA3AF" stroke-width="1.8" marker-end="url(#arr-w)"/>
        <line x1="362" y1="130" x2="352" y2="180" stroke="#9CA3AF" stroke-width="1.8" marker-end="url(#arr-w)"/>

        <!-- Rule-out -->
        <g class="svg-node" data-key="ruleout" style="cursor:pointer">
          <rect x="14" y="186" width="128" height="78" rx="12" fill="#14532D" stroke="#22C55E" stroke-width="2"/>
          <text x="78" y="206" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="900">RULE-OUT</text>
          <text x="78" y="223" text-anchor="middle" fill="#BBF7D0" font-size="10" font-weight="700">0h &lt;5 (Symp &gt;3h)</text>
          <text x="78" y="238" text-anchor="middle" fill="#BBF7D0" font-size="10" font-weight="700">od. 0h &lt;12 &amp; Δ1h &lt;3</text>
          <text x="78" y="254" text-anchor="middle" fill="#86EFAC" font-size="9.5" font-weight="800">DDx prüfen</text>
        </g>

        <!-- Observe -->
        <g class="svg-node" data-key="observe" style="cursor:pointer">
          <rect x="152" y="186" width="122" height="78" rx="12" fill="#451A03" stroke="#F59E0B" stroke-width="2"/>
          <text x="213" y="206" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="900">OBSERVE</text>
          <text x="213" y="224" text-anchor="middle" fill="#FDE68A" font-size="10" font-weight="700">Graubereich</text>
          <text x="213" y="239" text-anchor="middle" fill="#FDE68A" font-size="10" font-weight="700">3h-hs-cTnT</text>
          <text x="213" y="254" text-anchor="middle" fill="#FCD34D" font-size="9.5" font-weight="800">+ Echo / EKG</text>
        </g>

        <!-- Rule-in -->
        <g class="svg-node" data-key="rulein" style="cursor:pointer">
          <rect x="284" y="186" width="124" height="78" rx="12" fill="#581C37" stroke="#EC4899" stroke-width="2"/>
          <text x="346" y="206" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="900">RULE-IN</text>
          <text x="346" y="223" text-anchor="middle" fill="#FBCFE8" font-size="10" font-weight="700">0h ≥52 ng/L</text>
          <text x="346" y="238" text-anchor="middle" fill="#FBCFE8" font-size="10" font-weight="700">oder Δ1h ≥5 ng/L</text>
          <text x="346" y="254" text-anchor="middle" fill="#F9A8D4" font-size="9.5" font-weight="800">NSTEMI · Koronar</text>
        </g>
      </svg>
    `
  },

  ecg_territories: {
    title: '12-Kanal-EKG Koronarterritorien (interaktiv)',
    hint: 'Tippe eine Ableitungsgruppe an, um Gefäß & Fallstricke zu sehen',
    details: {
      lateral: '<strong>Lateral / Hochlateral (I, aVL, V5, V6):</strong> Versorgungsgebiet <strong>RCX (LCx)</strong> oder Diagonalast der RIVA. Reziproke ST-Senkungen oft in III und aVF!',
      inferior: '<strong>Inferior / Hinterwand (II, III, aVF):</strong> Meist <strong>RCA (80%)</strong>, seltener RCX. <strong>Pflicht bei jedem inferioren STEMI:</strong> V3R–V4R schreiben! Bei RV-Beteiligung sind <strong>Nitrate und Morphin kontraindiziert</strong> (Vorlastabhängigkeit -> schwerer Blutdruckabfall!). ST-Hebung III &gt; II spricht für RCA.',
      septal: '<strong>Septal (V1, V2):</strong> Proximale <strong>RIVA (LAD)</strong>. Cave: Isolierte ST-Senkungen in V1–V3 mit hohem R können ein spiegelbildlicher <strong>Posterior-STEMI</strong> sein -> sofort V7–V9 ableiten!',
      anterior: '<strong>Anterior / Vorderwand (V3, V4):</strong> <strong>RIVA (LAD)</strong>. Große Infarktmasse, hohes Risiko für kardiogenen Schock, Pumpversagen und maligne Rhythmusstörungen. Reziproke ST-Senkungen in II, III, aVF.',
      avr: '<strong>aVR-Hebung + diffuse ST-Senkungen (≥6 Ableitungen):</strong> Hochverdächtig auf <strong>Hauptstammstenose (LCA)</strong> oder schwere 3-Gefäß-KHK! Kein P2Y12-Preloading vor Koronarangiografie (Bypass-OP-Risiko!).'
    },
    svg: `
      <svg viewBox="0 0 420 215" xmlns="http://www.w3.org/2000/svg" font-family="Nunito,sans-serif">
        <!-- Row 1 -->
        <g class="svg-node" data-key="lateral" style="cursor:pointer">
          <rect x="8" y="10" width="94" height="56" rx="10" fill="#1E3A5F" stroke="#38BDF8" stroke-width="2"/>
          <text x="55" y="34" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">I</text>
          <text x="55" y="53" text-anchor="middle" fill="#BAE6FD" font-size="10.5" font-weight="700">Hochlateral</text>
        </g>
        <g class="svg-node" data-key="avr" style="cursor:pointer">
          <rect x="110" y="10" width="94" height="56" rx="10" fill="#3B1D38" stroke="#E879F9" stroke-width="2"/>
          <text x="157" y="34" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">aVR</text>
          <text x="157" y="53" text-anchor="middle" fill="#F5D0FE" font-size="10.5" font-weight="700">Hauptstamm!</text>
        </g>
        <g class="svg-node" data-key="septal" style="cursor:pointer">
          <rect x="212" y="10" width="94" height="56" rx="10" fill="#4C1D24" stroke="#FB7185" stroke-width="2"/>
          <text x="259" y="34" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">V1</text>
          <text x="259" y="53" text-anchor="middle" fill="#FECDD3" font-size="10.5" font-weight="700">Septal (LAD)</text>
        </g>
        <g class="svg-node" data-key="anterior" style="cursor:pointer">
          <rect x="314" y="10" width="98" height="56" rx="10" fill="#7C2D12" stroke="#FB923C" stroke-width="2"/>
          <text x="363" y="34" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">V4</text>
          <text x="363" y="53" text-anchor="middle" fill="#FED7AA" font-size="10.5" font-weight="700">Anterior (LAD)</text>
        </g>

        <!-- Row 2 -->
        <g class="svg-node" data-key="inferior" style="cursor:pointer">
          <rect x="8" y="76" width="94" height="56" rx="10" fill="#14532D" stroke="#4ADE80" stroke-width="2"/>
          <text x="55" y="100" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">II</text>
          <text x="55" y="119" text-anchor="middle" fill="#BBF7D0" font-size="10.5" font-weight="700">Inferior (RCA)</text>
        </g>
        <g class="svg-node" data-key="lateral" style="cursor:pointer">
          <rect x="110" y="76" width="94" height="56" rx="10" fill="#1E3A5F" stroke="#38BDF8" stroke-width="2"/>
          <text x="157" y="100" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">aVL</text>
          <text x="157" y="119" text-anchor="middle" fill="#BAE6FD" font-size="10.5" font-weight="700">Hochlateral</text>
        </g>
        <g class="svg-node" data-key="septal" style="cursor:pointer">
          <rect x="212" y="76" width="94" height="56" rx="10" fill="#4C1D24" stroke="#FB7185" stroke-width="2"/>
          <text x="259" y="100" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">V2</text>
          <text x="259" y="119" text-anchor="middle" fill="#FECDD3" font-size="10.5" font-weight="700">Septal (LAD)</text>
        </g>
        <g class="svg-node" data-key="lateral" style="cursor:pointer">
          <rect x="314" y="76" width="98" height="56" rx="10" fill="#1E3A5F" stroke="#38BDF8" stroke-width="2"/>
          <text x="363" y="100" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">V5</text>
          <text x="363" y="119" text-anchor="middle" fill="#BAE6FD" font-size="10.5" font-weight="700">Lateral (LCx)</text>
        </g>

        <!-- Row 3 -->
        <g class="svg-node" data-key="inferior" style="cursor:pointer">
          <rect x="8" y="142" width="94" height="56" rx="10" fill="#14532D" stroke="#4ADE80" stroke-width="2"/>
          <text x="55" y="166" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">III</text>
          <text x="55" y="185" text-anchor="middle" fill="#BBF7D0" font-size="10.5" font-weight="700">Inferior (RCA)</text>
        </g>
        <g class="svg-node" data-key="inferior" style="cursor:pointer">
          <rect x="110" y="142" width="94" height="56" rx="10" fill="#14532D" stroke="#4ADE80" stroke-width="2"/>
          <text x="157" y="166" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">aVF</text>
          <text x="157" y="185" text-anchor="middle" fill="#BBF7D0" font-size="10.5" font-weight="700">Inferior (RCA)</text>
        </g>
        <g class="svg-node" data-key="anterior" style="cursor:pointer">
          <rect x="212" y="142" width="94" height="56" rx="10" fill="#7C2D12" stroke="#FB923C" stroke-width="2"/>
          <text x="259" y="166" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">V3</text>
          <text x="259" y="185" text-anchor="middle" fill="#FED7AA" font-size="10.5" font-weight="700">Anterior (LAD)</text>
        </g>
        <g class="svg-node" data-key="lateral" style="cursor:pointer">
          <rect x="314" y="142" width="98" height="56" rx="10" fill="#1E3A5F" stroke="#38BDF8" stroke-width="2"/>
          <text x="363" y="166" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">V6</text>
          <text x="363" y="185" text-anchor="middle" fill="#BAE6FD" font-size="10.5" font-weight="700">Lateral (LCx)</text>
        </g>
      </svg>
    `
  },

  bga_matrix: {
    title: 'BGA & Säure-Basen Entscheidungsmatrix',
    hint: 'Tippe auf einen der 4 Quadranten für Ursachen & Kompensation',
    details: {
      resp_acid: '<strong>Respiratorische Azidose (pH &lt;7,35 · pCO₂ &gt;45 mmHg):</strong> Hypoventilation! Ursachen: COPD-Exazerbation, Opioid-/Benzodiazepin-Überdosierung, Erschöpfung der Atemmuskulatur, schweres Asthma. <strong>Akut:</strong> Bei pH &lt;7,35 und Hyperkapnie bei COPD sofort an <strong>NIV (nicht-invasive Beatmung)</strong> denken!',
      met_acid: '<strong>Metabolische Azidose (pH &lt;7,35 · HCO₃⁻ &lt;22 mmol/L):</strong> Immer <strong>Anionenlücke</strong> berechnen: <code>Na⁺ − (Cl⁻ + HCO₃⁻)</code> (Norm 8–12). <strong>HAGMA (&gt;12):</strong> GOLDMARK (Laktat/Sepsis/Schock, Ketoazidose, Urämie, Intoxikation). <strong>NAGMA (8–12):</strong> Diarrhoe, RTA. <strong>Winter-Formel:</strong> Erwartetes pCO₂ = 1,5 × HCO₃⁻ + 8 (±2).',
      resp_alk: '<strong>Respiratorische Alkalose (pH &gt;7,45 · pCO₂ &lt;35 mmHg):</strong> Hyperventilation! <strong>Achtung:</strong> Nicht reflexartig als "psychogen" abtun! Immer zuerst <strong>Lungenembolie (LAE)</strong>, frühe Sepsis, Hypoxämie, Pneumonie oder Schmerz ausschließen.',
      met_alk: '<strong>Metabolische Alkalose (pH &gt;7,45 · HCO₃⁻ &gt;26 mmol/L):</strong> Häufig auf Station durch <strong>Schleifendiuretika (Furosemid)</strong>, anhaltendes Erbrechen / Magensonde oder Hypokaliämie. Therapie: Volumen (NaCl 0,9% / KCl-Substitution).'
    },
    svg: `
      <svg viewBox="0 0 420 250" xmlns="http://www.w3.org/2000/svg" font-family="Nunito,sans-serif">
        <!-- Norm strip -->
        <rect x="10" y="6" width="400" height="34" rx="10" fill="#23262F" stroke="#4B5563" stroke-width="1.2"/>
        <text x="210" y="27" text-anchor="middle" fill="#E5E7EB" font-size="11.5" font-weight="800">
          Normwerte: pH 7,35–7,45  ·  pCO₂ 35–45 mmHg  ·  HCO₃⁻ 22–26 mmol/L  ·  BE ±2
        </text>

        <!-- Quadrant 1 -->
        <g class="svg-node" data-key="resp_acid" style="cursor:pointer">
          <rect x="10" y="50" width="194" height="90" rx="14" fill="#4C1D24" stroke="#EF4444" stroke-width="2"/>
          <text x="107" y="74" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="900">Respiratorische Azidose</text>
          <text x="107" y="96" text-anchor="middle" fill="#FCA5A5" font-size="12" font-weight="800">pH ↓  ·  pCO₂ ↑ (&gt;45)</text>
          <text x="107" y="116" text-anchor="middle" fill="#FECDD3" font-size="10.5" font-weight="700">COPD · Opioide · Erschöpfung</text>
          <text x="107" y="131" text-anchor="middle" fill="#FDE68A" font-size="10" font-weight="800">-> NIV prüfen!</text>
        </g>

        <!-- Quadrant 2 -->
        <g class="svg-node" data-key="met_acid" style="cursor:pointer">
          <rect x="216" y="50" width="194" height="90" rx="14" fill="#522914" stroke="#F97316" stroke-width="2"/>
          <text x="313" y="74" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="900">Metabolische Azidose</text>
          <text x="313" y="96" text-anchor="middle" fill="#FDBA74" font-size="12" font-weight="800">pH ↓  ·  HCO₃⁻ ↓ (&lt;22)</text>
          <text x="313" y="116" text-anchor="middle" fill="#FED7AA" font-size="10.5" font-weight="700">Laktat · DKA · Urämie · Diarrhoe</text>
          <text x="313" y="131" text-anchor="middle" fill="#FDE68A" font-size="10" font-weight="800">-> Anionenlücke + Winter!</text>
        </g>

        <!-- Quadrant 3 -->
        <g class="svg-node" data-key="resp_alk" style="cursor:pointer">
          <rect x="10" y="150" width="194" height="90" rx="14" fill="#1E3A5F" stroke="#38BDF8" stroke-width="2"/>
          <text x="107" y="174" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="900">Respiratorische Alkalose</text>
          <text x="107" y="196" text-anchor="middle" fill="#7DD3FC" font-size="12" font-weight="800">pH ↑  ·  pCO₂ ↓ (&lt;35)</text>
          <text x="107" y="216" text-anchor="middle" fill="#BAE6FD" font-size="10.5" font-weight="700">LAE! · Frühe Sepsis · Angst</text>
          <text x="107" y="231" text-anchor="middle" fill="#FDE68A" font-size="10" font-weight="800">-> Erst LAE ausschließen!</text>
        </g>

        <!-- Quadrant 4 -->
        <g class="svg-node" data-key="met_alk" style="cursor:pointer">
          <rect x="216" y="150" width="194" height="90" rx="14" fill="#1E403A" stroke="#2DD4BF" stroke-width="2"/>
          <text x="313" y="174" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="900">Metabolische Alkalose</text>
          <text x="313" y="196" text-anchor="middle" fill="#5EEAD4" font-size="12" font-weight="800">pH ↑  ·  HCO₃⁻ ↑ (&gt;26)</text>
          <text x="313" y="216" text-anchor="middle" fill="#99F6E4" font-size="10.5" font-weight="700">Furosemid · Erbrechen · K⁺ ↓</text>
          <text x="313" y="231" text-anchor="middle" fill="#FDE68A" font-size="10" font-weight="800">-> Volumen &amp; K⁺ ausgleichen</text>
        </g>
      </svg>
    `
  },

  dyspnoe_triage: {
    title: 'Akute Dyspnoe im Nachtdienst: 5-Säulen-Triage',
    hint: 'Tippe auf eine Ursache für die Akuttherapie in Österreich',
    details: {
      oedema: '<strong>Kardiales Lungenödem:</strong> Oberkörper hoch (Sitzposition), O₂ bei SpO₂ &lt;90%, <strong>Furosemid (Lasix) 40 mg i.v.</strong> (bei Dauertherapie mind. Tagesdosis i.v.), bei RR syst. &gt;110 mmHg <strong>Nitroglycerin-Spray 2 Hübe s.l.</strong> (0,8 mg) oder Perfusor, früh <strong>CPAP/NIV</strong>!',
      lae: '<strong>Lungenarterienembolie (LAE):</strong> Wells-Score + PERC prüfen. Niedrig/mittel -> D-Dimer (altersadjustiert: Alter × 10 µg/L ab 50 J.). Hoch oder positiv -> <strong>CT-Angiografie</strong>. Bei hoher Wahrscheinlichkeit bereits vor CT therapeutisch antikoagulieren (z. B. Enoxaparin 1 mg/kg 2×/d oder UFH)!',
      pneu: '<strong>Spannungspneumothorax:</strong> Einseitiges fehlendes Atemgeräusch + Hypersonorer Klopfschall + Halsvenenstauung + Schock -> <strong>KLINISCHE DIAGNOSE, NICHT AUF RÖNTGEN WARTEN!</strong> Sofortige Nadeldekompression (2. ICR MCL oder 4./5. ICR vordere Axillarlinie) + Thoraxdrainage!',
      copd: '<strong>Akute COPD-Exazerbation:</strong> Kontrolliertes O₂ mit <strong>Ziel-SpO₂ 88–92%</strong> (Hyperkapnie-Risiko!), inhalative Bronchodilatatoren (<strong>Sultanol/Salbutamol + Ipratropium / Combivent</strong> vernebelt), <strong>Prednisolon 40 mg p.o./i.v. für 5 Tage</strong>, BGA -> NIV bei pH &lt;7,35 &amp; pCO₂ &gt;45!',
      pneumo: '<strong>Pneumonie (CAP):</strong> CRB-65 / CURB-65 berechnen, Blutkulturen vor Antibiose bei schwerem Verlauf, Röntgen-Thorax, empirische Antibiotikatherapie innerhalb 1–4h (stationär AT z. B. <strong>Amoxicillin/Clavulansäure [Augmentin]</strong> oder <strong>Ceftriaxon</strong> ± Makrolid).'
    },
    svg: `
      <svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" font-family="Nunito,sans-serif">
        <rect x="80" y="6" width="260" height="38" rx="11" fill="#252831" stroke="#38BDF8" stroke-width="2"/>
        <text x="210" y="23" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="900">ABCDE · SpO₂ · AF · Auskultation · BGA · EKG</text>
        <text x="210" y="37" text-anchor="middle" fill="#7DD3FC" font-size="10" font-weight="700">Ziel-SpO₂: Normal 94–98%  |  COPD/Hyperkapnie 88–92%</text>

        <g class="svg-node" data-key="oedema" style="cursor:pointer">
          <rect x="8" y="62" width="128" height="68" rx="12" fill="#1E3A5F" stroke="#60A5FA" stroke-width="1.8"/>
          <text x="72" y="83" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="900">Lungenödem</text>
          <text x="72" y="100" text-anchor="middle" fill="#BFDBFE" font-size="10" font-weight="700">Feuchte RG basal</text>
          <text x="72" y="116" text-anchor="middle" fill="#93C5FD" font-size="9.5" font-weight="800">Lasix · Nitro · NIV</text>
        </g>

        <g class="svg-node" data-key="lae" style="cursor:pointer">
          <rect x="146" y="62" width="128" height="68" rx="12" fill="#4C1D24" stroke="#F87171" stroke-width="1.8"/>
          <text x="210" y="83" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="900">Lungenembolie</text>
          <text x="210" y="100" text-anchor="middle" fill="#FECACA" font-size="10" font-weight="700">Lunge oft frei!</text>
          <text x="210" y="116" text-anchor="middle" fill="#FCA5A5" font-size="9.5" font-weight="800">Wells · D-Dimer · CT</text>
        </g>

        <g class="svg-node" data-key="pneu" style="cursor:pointer">
          <rect x="284" y="62" width="128" height="68" rx="12" fill="#7F1D1D" stroke="#EF4444" stroke-width="2.2"/>
          <text x="348" y="83" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="900">Spannungspneu</text>
          <text x="348" y="100" text-anchor="middle" fill="#FECACA" font-size="10" font-weight="700">Einseitig stumm</text>
          <text x="348" y="116" text-anchor="middle" fill="#FDE68A" font-size="9.5" font-weight="900">SOFORT punktieren!</text>
        </g>

        <g class="svg-node" data-key="copd" style="cursor:pointer">
          <rect x="52" y="144" width="150" height="68" rx="12" fill="#3B265E" stroke="#A78BFA" stroke-width="1.8"/>
          <text x="127" y="165" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="900">COPD / Asthma</text>
          <text x="127" y="182" text-anchor="middle" fill="#DDD6FE" font-size="10" font-weight="700">Giemen · verl. Exspirium</text>
          <text x="127" y="198" text-anchor="middle" fill="#C4B5FD" font-size="9.5" font-weight="800">88–92% · Vernebler · Kortison</text>
        </g>

        <g class="svg-node" data-key="pneumo" style="cursor:pointer">
          <rect x="218" y="144" width="150" height="68" rx="12" fill="#14532D" stroke="#4ADE80" stroke-width="1.8"/>
          <text x="293" y="165" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="900">Pneumonie (CAP)</text>
          <text x="293" y="182" text-anchor="middle" fill="#BBF7D0" font-size="10" font-weight="700">Fieber · fokale RG</text>
          <text x="293" y="198" text-anchor="middle" fill="#86EFAC" font-size="9.5" font-weight="800">CRB-65 · Rö · Antibiose</text>
        </g>
      </svg>
    `
  },

  hyperkalemia_stages: {
    title: 'Hyperkaliämie: EKG-Progression & 3-Säulen-Notfalltherapie',
    hint: 'Tippe auf ein Stadium oder eine Therapiesäule',
    details: {
      stage1: '<strong>K⁺ 5,5–6,5 mmol/L:</strong> Zeltförmige, schmalbasige, symmetrisch <strong>spitze T-Wellen</strong> (besonders V2–V5). Erst Pseudohyperkaliämie (Hämolyse bei Blutabnahme!) ausschließen, aber bei EKG-Zeichen sofort behandeln!',
      stage2: '<strong>K⁺ 6,5–7,5 mmol/L:</strong> <strong>PQ-Verlängerung</strong> und Abflachung bzw. Verlust der P-Welle. Akute Gefahr von AV-Blockierungen und Asystolie!',
      stage3: '<strong>K⁺ &gt;7,5–8,5 mmol/L:</strong> <strong>QRS-Verbreiterung</strong>, Übergang in <strong>Sinuswellen-Muster</strong> -> drohendes Kammerflimmern / Asystolie innerhalb von Minuten!',
      pillar1: '<strong>Säule 1 · Membranschutz (wirkt in 1–3 Min, hält 30–60 Min):</strong> <strong>Calciumgluconat 10% 10 mL (= 1 g) langsam i.v. über 2–5 Min</strong> unter EKG-Monitoring! Senkt K⁺ NICHT, schützt aber sofort das Myokard.',
      pillar2: '<strong>Säule 2 · Intrazellulärer Shift (wirkt in 15–30 Min):</strong> <strong>10 IE Altinsulin + 25–50 g Glukose i.v.</strong> (z. B. 100 mL Glukose 20–33% oder 250 mL G10%, BZ-Kontrollen über 4h!) PLUS <strong>Salbutamol 10–20 mg vernebelt</strong> (senkt K⁺ um ~0,5–1,2 mmol/L). Bei metabolischer Azidose: NaHCO₃ erwägen.',
      pillar3: '<strong>Säule 3 · Elimination aus dem Körper:</strong> <strong>Furosemid (Lasix) 40–80 mg i.v.</strong> (bei erhaltener Diurese), K⁺-Binder (z. B. <strong>Lokelma / SZC</strong> oder Patiromer), K⁺-haltige Infusionen/RAAS-Blocker/Spironolacton pausieren. Bei Refraktärität oder Anurie: <strong>Notfall-Hämodialyse!</strong>'
    },
    svg: `
      <svg viewBox="0 0 420 250" xmlns="http://www.w3.org/2000/svg" font-family="Nunito,sans-serif">
        <!-- Stage 1 -->
        <g class="svg-node" data-key="stage1" style="cursor:pointer">
          <rect x="8" y="8" width="128" height="104" rx="12" fill="#2A2418" stroke="#F59E0B" stroke-width="2"/>
          <text x="72" y="26" text-anchor="middle" fill="#FCD34D" font-size="11.5" font-weight="900">5,5–6,5 mmol/L</text>
          <polyline points="20,76 38,76 44,70 50,76 58,76 62,82 67,44 72,82 77,76 86,76 96,38 106,76 122,76" fill="none" stroke="#FBBF24" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="72" y="101" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="800">Spitze T-Wellen</text>
        </g>
        <!-- Stage 2 -->
        <g class="svg-node" data-key="stage2" style="cursor:pointer">
          <rect x="146" y="8" width="128" height="104" rx="12" fill="#3B1E18" stroke="#F97316" stroke-width="2"/>
          <text x="210" y="26" text-anchor="middle" fill="#FDBA74" font-size="11.5" font-weight="900">6,5–7,5 mmol/L</text>
          <polyline points="158,76 175,75 182,76 196,76 202,84 210,48 220,84 226,76 238,40 250,76 264,76" fill="none" stroke="#FB923C" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="210" y="101" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="800">P flach · PQ lang</text>
        </g>
        <!-- Stage 3 -->
        <g class="svg-node" data-key="stage3" style="cursor:pointer">
          <rect x="284" y="8" width="128" height="104" rx="12" fill="#4C151B" stroke="#EF4444" stroke-width="2.2"/>
          <text x="348" y="26" text-anchor="middle" fill="#FCA5A5" font-size="11.5" font-weight="900">&gt; 7,5 mmol/L</text>
          <path d="M294,74 Q312,34 330,74 T366,74 T402,74" fill="none" stroke="#EF4444" stroke-width="3"/>
          <text x="348" y="101" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="800">Breit-QRS / Sinus</text>
        </g>

        <!-- 3 Therapy Pillars -->
        <text x="210" y="136" text-anchor="middle" fill="#9CA3AF" font-size="11" font-weight="900" letter-spacing="1">3-SÄULEN-NOTFALLTHERAPIE</text>

        <g class="svg-node" data-key="pillar1" style="cursor:pointer">
          <rect x="8" y="148" width="128" height="92" rx="12" fill="#7F1D1D" stroke="#F87171" stroke-width="2"/>
          <text x="72" y="170" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="900">1. SCHUTZ</text>
          <text x="72" y="190" text-anchor="middle" fill="#FECACA" font-size="10.5" font-weight="800">Ca-Gluconat 10%</text>
          <text x="72" y="206" text-anchor="middle" fill="#FECACA" font-size="10" font-weight="700">10 mL langsam i.v.</text>
          <text x="72" y="226" text-anchor="middle" fill="#FDE68A" font-size="9.5" font-weight="800">Wirkt in 1–3 Min</text>
        </g>

        <g class="svg-node" data-key="pillar2" style="cursor:pointer">
          <rect x="146" y="148" width="128" height="92" rx="12" fill="#1E3A5F" stroke="#38BDF8" stroke-width="2"/>
          <text x="210" y="170" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="900">2. SHIFT</text>
          <text x="210" y="190" text-anchor="middle" fill="#BAE6FD" font-size="10.5" font-weight="800">10 IE Insulin + Gluk.</text>
          <text x="210" y="206" text-anchor="middle" fill="#BAE6FD" font-size="10" font-weight="700">+ Salbutamol inhal.</text>
          <text x="210" y="226" text-anchor="middle" fill="#FDE68A" font-size="9.5" font-weight="800">Wirkt in 15–30 Min</text>
        </g>

        <g class="svg-node" data-key="pillar3" style="cursor:pointer">
          <rect x="284" y="148" width="128" height="92" rx="12" fill="#14532D" stroke="#4ADE80" stroke-width="2"/>
          <text x="348" y="170" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="900">3. ELIMINATION</text>
          <text x="348" y="190" text-anchor="middle" fill="#BBF7D0" font-size="10.5" font-weight="800">Lasix · K⁺-Binder</text>
          <text x="348" y="206" text-anchor="middle" fill="#BBF7D0" font-size="10" font-weight="700">ggf. Dialyse</text>
          <text x="348" y="226" text-anchor="middle" fill="#FDE68A" font-size="9.5" font-weight="800">K⁺-Blocker stoppen</text>
        </g>
      </svg>
    `
  },

  hyponatremia_algo: {
    title: 'Hyponatriämie-Algorithmus & Korrekturlimit',
    hint: 'Tippe auf einen Schritt für die klinische Entscheidung',
    details: {
      severe: '<strong>Schwere Symptome (Krampfanfall, Koma, Erbrechen, Somnolenz):</strong> Sofort <strong>150 mL NaCl 3% i.v. über 20 Min</strong> (Ziel: schneller Anstieg um ~4–6 mmol/L zur Hirnödem-Entlastung), dann Na⁺-Kontrolle nach 20 Min!',
      hypovol: '<strong>Hypovoläme Hyponatriämie (Urin-Na⁺ &lt;30 mmol/L):</strong> Extrarenaler Verlust (Erbrechen, Diarrhoe) oder Diuretika (Thiazide!). Therapie: <strong>Isotone Volumengabe</strong> (z. B. Elo-Mel isoton / Ringer-Laktat) + Thiazid absetzen! Vorsicht vor zu rascher Wasserausscheidung (Aquarese)!',
      euvol: '<strong>Euvoläme Hyponatriämie (Urin-Osm &gt;100, Urin-Na⁺ &gt;30):</strong> Klassisch <strong>SIADH</strong> (SSRI, Carbamazepin, Pneumonie, Malignom, Schmerz/Übelkeit), Hypothyreose oder Nebenniereninsuffizienz ausschließen. Erstlinie: <strong>Flüssigkeitsrestriktion</strong> (~800–1000 mL/d) + Auslöser stoppen.',
      hypervol: '<strong>Hypervoläme Hyponatriämie (Ödeme, Aszites):</strong> Herzinsuffizienz, Leberzirrhose, nephrotisches Syndrom. Therapie: Grunderkrankung behandeln, Flüssigkeitsrestriktion, <strong>Schleifendiuretika (Furosemid)</strong>.',
      limit: '<strong>Eiserne Regel bei chronischer (&gt;48h) Hyponatriämie:</strong> Maximal <strong>8 mmol/L Anstieg in den ersten 24h</strong> (sicherer Zielkorridor 4–6 mmol/L/24h)! Zu schnelle Korrektur verursacht das <strong>osmotische Demyelinisierungssyndrom (ODS / zentrale pontine Myelinolyse)</strong>!'
    },
    svg: `
      <svg viewBox="0 0 420 245" xmlns="http://www.w3.org/2000/svg" font-family="Nunito,sans-serif">
        <g class="svg-node" data-key="severe" style="cursor:pointer">
          <rect x="20" y="8" width="380" height="48" rx="12" fill="#7F1D1D" stroke="#EF4444" stroke-width="2.2"/>
          <text x="210" y="28" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="900">1. Schwere neurologische Symptome? (Krampf, Koma)</text>
          <text x="210" y="45" text-anchor="middle" fill="#FECACA" font-size="10.5" font-weight="800">JA -> Sofort 150 mL NaCl 3% i.v. über 20 Min!</text>
        </g>

        <text x="210" y="76" text-anchor="middle" fill="#9CA3AF" font-size="10.5" font-weight="800">NEIN -> Echte hypotone Hyponatriämie? (Glukose korrigieren!) -> Volumenstatus:</text>

        <g class="svg-node" data-key="hypovol" style="cursor:pointer">
          <rect x="10" y="88" width="126" height="84" rx="12" fill="#451A03" stroke="#F59E0B" stroke-width="2"/>
          <text x="73" y="110" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="900">Hypovoläm</text>
          <text x="73" y="130" text-anchor="middle" fill="#FDE68A" font-size="10" font-weight="700">Trocken · Thiazide</text>
          <text x="73" y="146" text-anchor="middle" fill="#FDE68A" font-size="10" font-weight="700">Erbrechen/Diarrhoe</text>
          <text x="73" y="163" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="900">-> Isotone Infusion</text>
        </g>

        <g class="svg-node" data-key="euvol" style="cursor:pointer">
          <rect x="147" y="88" width="126" height="84" rx="12" fill="#1E3A5F" stroke="#38BDF8" stroke-width="2"/>
          <text x="210" y="110" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="900">Euvoläm</text>
          <text x="210" y="130" text-anchor="middle" fill="#BAE6FD" font-size="10" font-weight="700">SIADH (U-Na &gt;30)</text>
          <text x="210" y="146" text-anchor="middle" fill="#BAE6FD" font-size="10" font-weight="700">SSRI · Pneumonie</text>
          <text x="210" y="163" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="900">-> Trinkmenge ↓</text>
        </g>

        <g class="svg-node" data-key="hypervol" style="cursor:pointer">
          <rect x="284" y="88" width="126" height="84" rx="12" fill="#1E403A" stroke="#2DD4BF" stroke-width="2"/>
          <text x="347" y="110" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="900">Hypervoläm</text>
          <text x="347" y="130" text-anchor="middle" fill="#99F6E4" font-size="10" font-weight="700">Ödeme · Aszites</text>
          <text x="347" y="146" text-anchor="middle" fill="#99F6E4" font-size="10" font-weight="700">HI · Leberzirrhose</text>
          <text x="347" y="163" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="900">-> Furosemid</text>
        </g>

        <g class="svg-node" data-key="limit" style="cursor:pointer">
          <rect x="20" y="186" width="380" height="50" rx="12" fill="#2A1F3D" stroke="#A78BFA" stroke-width="2"/>
          <text x="210" y="207" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="900">STOPP-LIMIT: max. +8 mmol/L in 24h (Ziel 4–6 mmol/L)</text>
          <text x="210" y="224" text-anchor="middle" fill="#DDD6FE" font-size="10.5" font-weight="700">Sonst Risiko für osmotische Demyelinisierung (ODS)!</text>
        </g>
      </svg>
    `
  },

  abx_spectrum: {
    title: 'Stations-Antibiotika Wirkspektrum-Matrix (Österreich)',
    hint: 'Tippe eine Zeile an für Standarddosierung & typische Indikation',
    details: {
      pen: '<strong>Penicillin V (Ospen) / Penicillin G i.v.:</strong> Schmalspektrum-Goldstandard gegen <strong>β-hämolysierende Streptokokken (Erysipel, Strep-A-Tonsillitis)</strong>! Dosierung Erysipel stationär: Penicillin G 3× 5–10 Mio IE i.v. oder ambulant Penicillin V 3× 1,5 Mio IE p.o. (10d).',
      aug: '<strong>Amoxicillin/Clavulansäure (Augmentin / Curam):</strong> Das Arbeitspferd auf österreichischen Stationen! Deckt Streptokokken, MSSA, H. influenzae, Enterokokken, E. coli (ohne ESBL) und <strong>Anaerobier</strong> ab (Aspirationspneumonie, CAP, Tierbiss, Cholangitis). Standard i.v.: <strong>2,2 g alle 8h</strong>; p.o.: <strong>875/125 mg 2×/d</strong> (oder 3×/d bei schweren Infekten).',
      cef: '<strong>Ceftriaxon (Rocephin):</strong> 3.-Gen-Cephalosporin, <strong>1× 2 g i.v./d</strong>! Stark gegen Pneumokokken &amp; viele Gram-negative (CAP stationär, Pyelonephritis, Meningitis). <strong>Enterokokken-Lücke!</strong> Keine Pseudomonas- und schwache Anaerobier-Wirkung.',
      pip: '<strong>Piperacillin/Tazobactam (Tazonam):</strong> Breitspektrum inkl. <strong>Pseudomonas</strong>, Enterokokken &amp; Anaerobier! Standard bei Sepsis unklaren Fokus, nosokomialer Pneumonie (HAP), schwerer intraabdomineller Infektion. Standard: <strong>4,5 g alle 6–8h i.v.</strong> (Nierenanpassung ab eGFR &lt;40!).',
      clinda: '<strong>Clindamycin (Dalacin):</strong> Top-Gewebegängigkeit, Gram+ &amp; Anaerobier, <strong>Toxinhemmung</strong>! Typisch bei Penicillin-Allergie (Erysipel/Weichteil), Knochen/Zahn-Infekten. Cave: hohes <em>Clostridioides-difficile</em>-Risiko!',
      doxy: '<strong>Doxycyclin / Makrolide (Azithromycin, Clarithromycin):</strong> Decken <strong>Atypiker</strong> ab (Mykoplasmen, Chlamydien, Legionellen)! Doxycyclin 100 mg 2×/d (Tag 1: 200 mg) ist zudem Mittel der Wahl bei <strong>Erythema migrans (Borreliose)</strong> in Österreich!'
    },
    svg: `
      <svg viewBox="0 0 420 246" xmlns="http://www.w3.org/2000/svg" font-family="Nunito,sans-serif">
        <!-- Header -->
        <text x="14" y="20" fill="#9CA3AF" font-size="10.5" font-weight="900">WIRKSTOFF (AT)</text>
        <text x="176" y="20" text-anchor="middle" fill="#9CA3AF" font-size="10" font-weight="900">GRAM+</text>
        <text x="228" y="20" text-anchor="middle" fill="#9CA3AF" font-size="10" font-weight="900">GRAM−</text>
        <text x="282" y="20" text-anchor="middle" fill="#9CA3AF" font-size="10" font-weight="900">PSEUD.</text>
        <text x="336" y="20" text-anchor="middle" fill="#9CA3AF" font-size="10" font-weight="900">ANAER.</text>
        <text x="388" y="20" text-anchor="middle" fill="#9CA3AF" font-size="10" font-weight="900">ATYP.</text>

        <!-- Row 1: Penicillin -->
        <g class="svg-node" data-key="pen" style="cursor:pointer">
          <rect x="6" y="30" width="408" height="32" rx="8" fill="#1E2028"/>
          <text x="14" y="50" fill="#FFFFFF" font-size="11.5" font-weight="800">Penicillin V / G</text>
          <circle cx="176" cy="46" r="8" fill="#22C55E"/><text x="176" y="50" text-anchor="middle" fill="#052E16" font-size="10" font-weight="900">✓</text>
          <circle cx="228" cy="46" r="7" fill="#374151"/>
          <circle cx="282" cy="46" r="7" fill="#374151"/>
          <circle cx="336" cy="46" r="8" fill="#F59E0B"/><text x="336" y="50" text-anchor="middle" fill="#451A03" font-size="9" font-weight="900">~</text>
          <circle cx="388" cy="46" r="7" fill="#374151"/>
        </g>

        <!-- Row 2: Augmentin -->
        <g class="svg-node" data-key="aug" style="cursor:pointer">
          <rect x="6" y="66" width="408" height="32" rx="8" fill="#1E2028"/>
          <text x="14" y="86" fill="#FFFFFF" font-size="11.5" font-weight="800">Amox/Clav (Augmentin)</text>
          <circle cx="176" cy="82" r="8" fill="#22C55E"/><text x="176" y="86" text-anchor="middle" fill="#052E16" font-size="10" font-weight="900">✓</text>
          <circle cx="228" cy="82" r="8" fill="#22C55E"/><text x="228" y="86" text-anchor="middle" fill="#052E16" font-size="10" font-weight="900">✓</text>
          <circle cx="282" cy="82" r="7" fill="#374151"/>
          <circle cx="336" cy="82" r="8" fill="#22C55E"/><text x="336" y="86" text-anchor="middle" fill="#052E16" font-size="10" font-weight="900">✓</text>
          <circle cx="388" cy="82" r="7" fill="#374151"/>
        </g>

        <!-- Row 3: Ceftriaxon -->
        <g class="svg-node" data-key="cef" style="cursor:pointer">
          <rect x="6" y="102" width="408" height="32" rx="8" fill="#1E2028"/>
          <text x="14" y="122" fill="#FFFFFF" font-size="11.5" font-weight="800">Ceftriaxon (1×/d)</text>
          <circle cx="176" cy="118" r="8" fill="#22C55E"/><text x="176" y="122" text-anchor="middle" fill="#052E16" font-size="10" font-weight="900">✓</text>
          <circle cx="228" cy="118" r="8" fill="#22C55E"/><text x="228" y="122" text-anchor="middle" fill="#052E16" font-size="10" font-weight="900">✓</text>
          <circle cx="282" cy="118" r="7" fill="#374151"/>
          <circle cx="336" cy="118" r="7" fill="#374151"/>
          <circle cx="388" cy="118" r="7" fill="#374151"/>
        </g>

        <!-- Row 4: Pip/Tazo -->
        <g class="svg-node" data-key="pip" style="cursor:pointer">
          <rect x="6" y="138" width="408" height="32" rx="8" fill="#1E2028"/>
          <text x="14" y="158" fill="#FFFFFF" font-size="11.5" font-weight="800">Pip/Tazo (Tazonam)</text>
          <circle cx="176" cy="154" r="8" fill="#22C55E"/><text x="176" y="158" text-anchor="middle" fill="#052E16" font-size="10" font-weight="900">✓</text>
          <circle cx="228" cy="154" r="8" fill="#22C55E"/><text x="228" y="158" text-anchor="middle" fill="#052E16" font-size="10" font-weight="900">✓</text>
          <circle cx="282" cy="154" r="8" fill="#22C55E"/><text x="282" y="158" text-anchor="middle" fill="#052E16" font-size="10" font-weight="900">✓</text>
          <circle cx="336" cy="154" r="8" fill="#22C55E"/><text x="336" y="158" text-anchor="middle" fill="#052E16" font-size="10" font-weight="900">✓</text>
          <circle cx="388" cy="154" r="7" fill="#374151"/>
        </g>

        <!-- Row 5: Clindamycin -->
        <g class="svg-node" data-key="clinda" style="cursor:pointer">
          <rect x="6" y="174" width="408" height="32" rx="8" fill="#1E2028"/>
          <text x="14" y="194" fill="#FFFFFF" font-size="11.5" font-weight="800">Clindamycin (Dalacin)</text>
          <circle cx="176" cy="190" r="8" fill="#22C55E"/><text x="176" y="194" text-anchor="middle" fill="#052E16" font-size="10" font-weight="900">✓</text>
          <circle cx="228" cy="190" r="7" fill="#374151"/>
          <circle cx="282" cy="190" r="7" fill="#374151"/>
          <circle cx="336" cy="190" r="8" fill="#22C55E"/><text x="336" y="194" text-anchor="middle" fill="#052E16" font-size="10" font-weight="900">✓</text>
          <circle cx="388" cy="190" r="7" fill="#374151"/>
        </g>

        <!-- Row 6: Doxy / Makrolide -->
        <g class="svg-node" data-key="doxy" style="cursor:pointer">
          <rect x="6" y="210" width="408" height="32" rx="8" fill="#1E2028"/>
          <text x="14" y="230" fill="#FFFFFF" font-size="11.5" font-weight="800">Doxycyclin / Makrolid</text>
          <circle cx="176" cy="226" r="8" fill="#F59E0B"/><text x="176" y="230" text-anchor="middle" fill="#451A03" font-size="9" font-weight="900">~</text>
          <circle cx="228" cy="226" r="8" fill="#F59E0B"/><text x="228" y="230" text-anchor="middle" fill="#451A03" font-size="9" font-weight="900">~</text>
          <circle cx="282" cy="226" r="7" fill="#374151"/>
          <circle cx="336" cy="226" r="7" fill="#374151"/>
          <circle cx="388" cy="226" r="8" fill="#22C55E"/><text x="388" y="230" text-anchor="middle" fill="#052E16" font-size="10" font-weight="900">✓</text>
        </g>
      </svg>
    `
  },

  centor_algo: {
    title: 'Halsschmerz & Tonsillitis in der Ordi (McIsaac-Score)',
    hint: 'Tippe eine Punkte-Kategorie an für das hausärztliche Vorgehen',
    details: {
      low: '<strong>McIsaac ≤ 2 Punkte (Strep-A-Wahrscheinlichkeit &lt;15%):</strong> Überwiegend viral! <strong>KEIN Antibiotikum</strong>, kein Strep-A-Abstrich nötig. Symptomatische Therapie (z. B. Ibuprofen 400 mg oder Paracetamol/Mexalen, Gurgeln, Sicherheitsnetz / Wiedervorstellung bei Verschlechterung).',
      mid: '<strong>McIsaac 3 Punkte (~30% Strep-A):</strong> <strong>Strep-A-Schnelltest</strong> erwägen oder <strong>verzögerte Verschreibung ("Delayed Prescription")</strong> nach gemeinsamer Entscheidungsfindung. Beachte: Auch eine Strep-A-Tonsillitis heilt meist selbstlimitierend (Antibiose verkürzt Symptome um ~16h).',
      high: '<strong>McIsaac 4–5 Punkte (~50% Strep-A):</strong> Bei schwerem Krankheitsgefühl oder Risikofaktoren: <strong>Penicillin V (Ospen) 3× 1,0–1,5 Mio IE p.o. für 7–10 Tage</strong> (Mittel der 1. Wahl, keine Resistenz von GAS gegen Penicillin!). Bei Penicillin-Allergie: Clarithromycin oder Clindamycin. <strong>KEIN Amoxicillin</strong> bei Mononukleose-Verdacht (Arzneimittelexanthem!).',
      redflags: '<strong>Red Flags (sofort HNO / Ambulanz!):</strong> Kieferklemme (Trismus), einseitige Vorwölbung des Gaumenbogens + Uvuladeviation (<strong>Peritonsillarabszess</strong>!), inspiratorischer Stridor, Speichelfluss, "kloßige Sprache" (<strong>Epiglottitis</strong>!), Schüttelfrost/Sepsiszeichen.'
    },
    svg: `
      <svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" font-family="Nunito,sans-serif">
        <rect x="8" y="8" width="404" height="44" rx="11" fill="#22242D" stroke="#D95387" stroke-width="1.8"/>
        <text x="210" y="25" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="900">Je +1 Pkt: Fieber &gt;38°C · Kein Husten · Zervikale LK · Tonsillenexsudat</text>
        <text x="210" y="42" text-anchor="middle" fill="#F9A8D4" font-size="10.5" font-weight="700">Alter: 3–14 J. (+1) · 15–44 J. (0) · ≥45 J. (−1)</text>

        <g class="svg-node" data-key="low" style="cursor:pointer">
          <rect x="8" y="66" width="128" height="82" rx="12" fill="#14532D" stroke="#4ADE80" stroke-width="2"/>
          <text x="72" y="88" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="900">0–2 Punkte</text>
          <text x="72" y="108" text-anchor="middle" fill="#BBF7D0" font-size="10.5" font-weight="800">Meist viral</text>
          <text x="72" y="128" text-anchor="middle" fill="#86EFAC" font-size="10" font-weight="700">Kein Antibiotikum!</text>
        </g>

        <g class="svg-node" data-key="mid" style="cursor:pointer">
          <rect x="146" y="66" width="128" height="82" rx="12" fill="#451A03" stroke="#F59E0B" stroke-width="2"/>
          <text x="210" y="88" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="900">3 Punkte</text>
          <text x="210" y="108" text-anchor="middle" fill="#FDE68A" font-size="10.5" font-weight="800">Graubereich</text>
          <text x="210" y="128" text-anchor="middle" fill="#FCD34D" font-size="10" font-weight="700">Strep-Test / Delayed</text>
        </g>

        <g class="svg-node" data-key="high" style="cursor:pointer">
          <rect x="284" y="66" width="128" height="82" rx="12" fill="#581C37" stroke="#EC4899" stroke-width="2"/>
          <text x="348" y="88" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="900">4–5 Punkte</text>
          <text x="348" y="108" text-anchor="middle" fill="#FBCFE8" font-size="10.5" font-weight="800">Penicillin V (Ospen)</text>
          <text x="348" y="128" text-anchor="middle" fill="#F9A8D4" font-size="10" font-weight="700">Cave: kein Amox bei EBV</text>
        </g>

        <g class="svg-node" data-key="redflags" style="cursor:pointer">
          <rect x="8" y="162" width="404" height="48" rx="12" fill="#7F1D1D" stroke="#EF4444" stroke-width="2"/>
          <text x="210" y="182" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="900">RED FLAGS -> SOFORT HNO / NOTAUFNAHME</text>
          <text x="210" y="199" text-anchor="middle" fill="#FECACA" font-size="10.5" font-weight="700">Trismus · einseitige Schwellung/Uvula-Shift · Stridor · Speichelfluss</text>
        </g>
      </svg>
    `
  }
};

export function mountInteractiveFigure(containerEl, figureId) {
  const fig = CLINICAL_FIGURES[figureId];
  if (!fig) return;
  const firstKey = Object.keys(fig.details)[0];

  containerEl.innerHTML = `
    <div class="interactive-svg-card">
      <div class="interactive-svg-header">
        <span class="interactive-svg-title">${fig.title}</span>
        <span class="interactive-svg-badge">Interaktiv</span>
      </div>
      <div class="interactive-svg-stage">${fig.svg}</div>
      <div class="svg-detail-panel" data-detail-panel>${fig.details[firstKey]}</div>
      <div style="text-align:center;font-size:11px;font-weight:700;color:#767B88;margin-top:6px;">${fig.hint}</div>
    </div>
  `;

  const panel = containerEl.querySelector('[data-detail-panel]');
  const nodes = containerEl.querySelectorAll('.svg-node');
  nodes.forEach((node) => {
    node.addEventListener('click', () => {
      const key = node.dataset.key;
      if (fig.details[key]) {
        panel.innerHTML = fig.details[key];
      }
      nodes.forEach((n) => (n.style.opacity = n === node ? '1' : '0.72'));
    });
  });
}
