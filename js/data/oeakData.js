/**
 * Offizielle Strukturdaten & Demo-Kohorte für den ÖÄK Ausbildungs-Kompass (Demo)
 * Alle 9 Landesärztekammern, typische Ausbildungsstätten & realistische Demo-Daten für das Kammer-Lagebild.
 */

export const BUNDESLAENDER = [
  {
    code: 'W',
    name: 'Wien',
    laek: 'Ärztekammer für Wien',
    hospitals: ['AKH Wien (MedUni Wien)', 'Klinik Favoriten (WIGEV)', 'Klinik Ottakring (WIGEV)', 'Klinik Landstraße (WIGEV)', 'Klinik Donaustadt (WIGEV)', 'Barmherzige Brüder Wien', 'Lehrpraxis Allgemeinmedizin Wien']
  },
  {
    code: 'NÖ',
    name: 'Niederösterreich',
    laek: 'Ärztekammer für NÖ',
    hospitals: ['Universitätsklinikum St. Pölten', 'Universitätsklinikum Krems', 'Universitätsklinikum Tulln', 'Landesklinikum Baden-Mödling', 'Landesklinikum Wr. Neustadt', 'Lehrpraxis Allgemeinmedizin NÖ']
  },
  {
    code: 'OÖ',
    name: 'Oberösterreich',
    laek: 'Ärztekammer für OÖ',
    hospitals: ['Kepler Universitätsklinikum Linz', 'Ordensklinikum Linz', 'Klinikum Wels-Grieskirchen', 'Pyhrn-Eisenwurzen Klinikum Steyr', 'Lehrpraxis Allgemeinmedizin OÖ']
  },
  {
    code: 'ST',
    name: 'Steiermark',
    laek: 'Ärztekammer für Steiermark',
    hospitals: ['LKH-Univ. Klinikum Graz', 'LKH Graz II', 'LKH Hochsteiermark (Leoben/Bruck)', 'LKH Feldbach-Fürstenfeld', 'Lehrpraxis Allgemeinmedizin Steiermark']
  },
  {
    code: 'T',
    name: 'Tirol',
    laek: 'Ärztekammer für Tirol',
    hospitals: ['Landeskrankenhaus Innsbruck (Tirol Kliniken)', 'LKH Hall', 'BKH Kufstein', 'BKH Schwaz', 'Lehrpraxis Allgemeinmedizin Tirol']
  },
  {
    code: 'S',
    name: 'Salzburg',
    laek: 'Ärztekammer für Salzburg',
    hospitals: ['Uniklinikum Salzburg (SALK)', 'Kardinal Schwarzenberg Klinikum Schwarzach', 'Tauernklinikum Zell am See', 'Lehrpraxis Allgemeinmedizin Salzburg']
  },
  {
    code: 'K',
    name: 'Kärnten',
    laek: 'Ärztekammer für Kärnten',
    hospitals: ['Klinikum Klagenfurt am Wörthersee', 'LKH Villach', 'Krankenhaus Spittal an der Drau', 'Lehrpraxis Allgemeinmedizin Kärnten']
  },
  {
    code: 'V',
    name: 'Vorarlberg',
    laek: 'Ärztekammer für Vorarlberg',
    hospitals: ['LKH Feldkirch', 'LKH Bregenz', 'Krankenhaus Dornbirn', 'Lehrpraxis Allgemeinmedizin Vorarlberg']
  },
  {
    code: 'B',
    name: 'Burgenland',
    laek: 'Ärztekammer für Burgenland',
    hospitals: ['Klinik Oberwart', 'Krankenhaus der Barmherzigen Brüder Eisenstadt', 'Klinik Kittsee', 'Lehrpraxis Allgemeinmedizin Burgenland']
  }
];

export const TRAINING_PHASES = [
  { id: 'basis', label: 'Basisausbildung (6–9 Monate)', short: 'Basisausbildung', desc: 'Klinische Kernkompetenzen in konservativen & chirurgischen Fächern nach ÄAO 2015.' },
  { id: 'amufm', label: 'Sonderfach Allgemein- & Familienmedizin', short: 'AMuFM', desc: 'Grundausbildung (33 M.) & Schwerpunktausbildung inkl. Lehrpraxis.' },
  { id: 'sonderfach', label: 'Sonderfach-Assistenz (Innere, Chirurgie u. a.)', short: 'Sonderfach', desc: 'Spezialisierte Facharztausbildung im Spital oder Ambulatorium.' },
  { id: 'kammer', label: 'Ausbildungsverantwortliche:r / Kammer-Einblick', short: 'Kammer / Leitung', desc: 'Direkter Demo-Zugang zu Kompetenzatlas, Rasterzeugnis & Österreich-Lagebild.' }
];

export const DEPARTMENTS = [
  'Innere Medizin (Allgemein / Station)',
  'Zentrale Notaufnahme (ZNA)',
  'Kardiologie & Intensivmedizin',
  'Allgemein- & Viszeralchirurgie',
  'Orthopädie & Traumatologie',
  'Lehrpraxis Allgemeinmedizin',
  'Neurologie',
  'Pädiatrie / Kinder- & Jugendheilkunde',
  'Dermatologie / HNO / Ambulanz'
];

export const OEAK_DEMO_COHORT = [
  { id: 'd1', name: 'Dr. Julia Hofer', phase: 'basis', bundesland: 'Wien', institution: 'AKH Wien (MedUni Wien)', department: 'Innere Medizin (Allgemein / Station)', rasterPct: 78, supervision: 4.4, lastSync: 'Heute, 08:42', flag: null },
  { id: 'd2', name: 'Dr. Lukas Steiner', phase: 'basis', bundesland: 'Wien', institution: 'Klinik Favoriten (WIGEV)', department: 'Zentrale Notaufnahme (ZNA)', rasterPct: 64, supervision: 4.1, lastSync: 'Heute, 07:15', flag: null },
  { id: 'd3', name: 'Dr. Hannah Gruber', phase: 'amufm', bundesland: 'Wien', institution: 'Lehrpraxis Allgemeinmedizin Wien', department: 'Lehrpraxis Allgemeinmedizin', rasterPct: 88, supervision: 4.9, lastSync: 'Gestern', flag: null },
  { id: 'd4', name: 'Dr. Tobias Moser', phase: 'basis', bundesland: 'Steiermark', institution: 'LKH-Univ. Klinikum Graz', department: 'Allgemein- & Viszeralchirurgie', rasterPct: 52, supervision: 3.4, lastSync: 'Heute, 09:05', flag: 'Engpass Supervision' },
  { id: 'd5', name: 'Dr. Sophie Pichler', phase: 'amufm', bundesland: 'Steiermark', institution: 'LKH Graz II', department: 'Innere Medizin (Allgemein / Station)', rasterPct: 71, supervision: 4.2, lastSync: 'Vor 2 Tagen', flag: null },
  { id: 'd6', name: 'Dr. Maximilian Bauer', phase: 'basis', bundesland: 'Oberösterreich', institution: 'Kepler Universitätsklinikum Linz', department: 'Kardiologie & Intensivmedizin', rasterPct: 83, supervision: 4.6, lastSync: 'Heute, 08:11', flag: null },
  { id: 'd7', name: 'Dr. Elena Mayer', phase: 'amufm', bundesland: 'Oberösterreich', institution: 'Lehrpraxis Allgemeinmedizin OÖ', department: 'Lehrpraxis Allgemeinmedizin', rasterPct: 92, supervision: 4.8, lastSync: 'Gestern', flag: null },
  { id: 'd8', name: 'Dr. Jakob Winkler', phase: 'basis', bundesland: 'Niederösterreich', institution: 'Universitätsklinikum St. Pölten', department: 'Orthopädie & Traumatologie', rasterPct: 45, supervision: 3.2, lastSync: 'Vor 3 Tagen', flag: 'Hohe Dienstbelastung' },
  { id: 'd9', name: 'Dr. Clara Leitner', phase: 'sonderfach', bundesland: 'Niederösterreich', institution: 'Universitätsklinikum Krems', department: 'Neurologie', rasterPct: 69, supervision: 4.3, lastSync: 'Heute, 06:50', flag: null },
  { id: 'd10', name: 'Dr. Felix Berger', phase: 'basis', bundesland: 'Tirol', institution: 'Landeskrankenhaus Innsbruck (Tirol Kliniken)', department: 'Zentrale Notaufnahme (ZNA)', rasterPct: 74, supervision: 4.5, lastSync: 'Heute, 08:30', flag: null },
  { id: 'd11', name: 'Dr. Miriam Egger', phase: 'amufm', bundesland: 'Tirol', institution: 'Lehrpraxis Allgemeinmedizin Tirol', department: 'Lehrpraxis Allgemeinmedizin', rasterPct: 85, supervision: 4.7, lastSync: 'Gestern', flag: null },
  { id: 'd12', name: 'Dr. Paul Fuchs', phase: 'basis', bundesland: 'Salzburg', institution: 'Uniklinikum Salzburg (SALK)', department: 'Innere Medizin (Allgemein / Station)', rasterPct: 61, supervision: 4.0, lastSync: 'Heute, 07:55', flag: null },
  { id: 'd13', name: 'Dr. Laura Ebner', phase: 'sonderfach', bundesland: 'Kärnten', institution: 'Klinikum Klagenfurt am Wörthersee', department: 'Pädiatrie / Kinder- & Jugendheilkunde', rasterPct: 77, supervision: 4.4, lastSync: 'Vor 2 Tagen', flag: null },
  { id: 'd14', name: 'Dr. David Brunner', phase: 'basis', bundesland: 'Vorarlberg', institution: 'LKH Feldkirch', department: 'Allgemein- & Viszeralchirurgie', rasterPct: 58, supervision: 3.9, lastSync: 'Gestern', flag: null },
  { id: 'd15', name: 'Dr. Nina Kovacs', phase: 'amufm', bundesland: 'Burgenland', institution: 'Klinik Oberwart', department: 'Innere Medizin (Allgemein / Station)', rasterPct: 66, supervision: 4.3, lastSync: 'Heute, 08:02', flag: null }
];

export function getOeakLogoSVG(size = 34) {
  return `
    <svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">
      <rect width="48" height="48" rx="11" fill="#006EB3"/>
      <rect x="0" y="39" width="48" height="9" rx="0" fill="#C8102E" opacity="0.92"/>
      <rect x="0" y="36" width="48" height="3" fill="#FFFFFF"/>
      <path d="M24 8v23" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M18 14c0-3 12-3 12 0s-12 4.5-12 8 12 4.5 12 7.5" fill="none" stroke="#8CE4F7" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="24" cy="9.5" r="2.6" fill="#FFFFFF"/>
    </svg>
  `;
}
