/**
 * Mobile-First Studio & Klinik-Tools Hub
 * Makes it effortless for Michael to extend BOTH content AND functions directly on his phone:
 *  1. Klinik-Tools & Rechner (+ create custom clinical scores right on mobile!)
 *  2. Karte & Bild ergänzen (30-sec flashcard/question builder + camera/gallery image compression)
 *  3. Modul / Kachel anlegen (auto-places new pathways onto the Hex Knowledge Map!)
 *  4. Packs & Backup (Paste or import JSON Content Packs cleanly without wiping FSRS progress!)
 */

import { BUILTIN_CLINICAL_TOOLS, evaluateScoreTool } from '../data/clinicalTools.js';

export function renderStudioView({
  rootEl,
  continents,
  pathways,
  state,
  initialTab = 'tools',
  preselectedPathwayId = null,
  onClose,
  onAddCard,
  onAddPathway,
  onAddTile,
  onAddCustomTool,
  onImportContentPack,
  onExportBackup,
  onRestoreBackup,
  onShowToast
}) {
  rootEl.classList.remove('hidden');
  rootEl.classList.add('fullscreen');

  let activeTab = initialTab;
  let selectedToolId = BUILTIN_CLINICAL_TOOLS[0].id;
  let uploadedImageDataUrl = null;
  let scoreChecks = new Set();
  let formulaValues = {};

  function getAllTools() {
    return [...BUILTIN_CLINICAL_TOOLS, ...(state.customTools || [])];
  }

  function render() {
    rootEl.innerHTML = `
      <div class="studio-shell">
        <header class="reader-topbar">
          <button class="session-close-x" id="studio-close" aria-label="Schließen">✕</button>
          <div class="reader-title-center">Studio &amp; Klinik-Tools</div>
          <div style="width:34px;"></div>
        </header>

        <div class="studio-tabs" role="tablist">
          <button class="studio-tab ${activeTab === 'tools' ? 'active' : ''}" data-tab="tools">🩺 Rechner</button>
          <button class="studio-tab ${activeTab === 'card' ? 'active' : ''}" data-tab="card">➕ Karte</button>
          <button class="studio-tab ${activeTab === 'module' ? 'active' : ''}" data-tab="module">🗺 Modul</button>
          <button class="studio-tab ${activeTab === 'packs' ? 'active' : ''}" data-tab="packs">📦 Packs</button>
        </div>

        <div class="studio-body" id="studio-body">
          ${activeTab === 'tools' ? renderToolsTab() : ''}
          ${activeTab === 'card' ? renderCardTab() : ''}
          ${activeTab === 'module' ? renderModuleTab() : ''}
          ${activeTab === 'packs' ? renderPacksTab() : ''}
        </div>
      </div>
    `;

    rootEl.querySelector('#studio-close').addEventListener('click', () => {
      rootEl.classList.add('hidden');
      rootEl.classList.remove('fullscreen');
      onClose();
    });

    rootEl.querySelectorAll('.studio-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        render();
      });
    });

    if (activeTab === 'tools') wireToolsTab();
    if (activeTab === 'card') wireCardTab();
    if (activeTab === 'module') wireModuleTab();
    if (activeTab === 'packs') wirePacksTab();
  }

  function renderToolsTab() {
    const tools = getAllTools();
    const cur = tools.find((t) => t.id === selectedToolId) || tools[0];
    let result = { value: '0', interp: '' };

    if (cur.kind === 'score') {
      result = evaluateScoreTool(cur, scoreChecks);
    } else if (cur.kind === 'formula') {
      const vals = {};
      for (const inp of cur.inputs) {
        vals[inp.id] = formulaValues[inp.id] !== undefined ? Number(formulaValues[inp.id]) : inp.defaultVal;
      }
      result = cur.compute(vals);
    }

    return `
      <div class="studio-card">
        <h3>Klinischer Rechner &amp; Score</h3>
        <div class="form-group">
          <label class="form-label">Tool auswählen (offline im Dienst verfügbar)</label>
          <select class="form-select" id="tool-selector">
            ${tools.map((t) => `<option value="${t.id}" ${t.id === cur.id ? 'selected' : ''}>${t.category} · ${t.name}</option>`).join('')}
          </select>
        </div>
        <p style="font-size:13px;color:#9CA3AF;margin:0 0 12px;font-weight:600;">${cur.description}</p>

        ${cur.kind === 'score' ? `
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${cur.criteria.map((c) => `
              <label style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;background:#0F1015;border:1px solid rgba(255,255,255,0.08);cursor:pointer;">
                <input type="checkbox" class="tool-check" value="${c.id}" ${scoreChecks.has(c.id) ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--coral);" />
                <span style="flex:1;font-size:13.5px;font-weight:700;">${c.label}</span>
                <span class="mono" style="font-size:12px;font-weight:900;color:var(--coral);">${c.points > 0 ? '+' : ''}${c.points}</span>
              </label>
            `).join('')}
          </div>
        ` : `
          <div style="display:grid;grid-template-columns:1fr;gap:10px;">
            ${cur.inputs.map((inp) => `
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label">${inp.label}</label>
                <input type="number" step="${inp.step || 0.1}" class="form-input tool-num" data-inp="${inp.id}"
                  value="${formulaValues[inp.id] !== undefined ? formulaValues[inp.id] : inp.defaultVal}" />
              </div>
            `).join('')}
          </div>
        `}

        <div class="calc-result-box">
          <div class="calc-result-value">${result.value} ${cur.unit ? cur.unit : ''}</div>
          <div class="calc-result-interp">${result.interp}</div>
        </div>
      </div>

      <div class="studio-card">
        <h3>✨ Eigene Funktion / Score am Handy ergänzen</h3>
        <p style="font-size:12.5px;color:#9CA3AF;margin:0 0 12px;font-weight:600;">
          Lege in 30 Sekunden einen neuen klinischen Score an (z. B. HAS-BLED, Alvarado, HEART-Score). Er bleibt sofort offline gespeichert.
        </p>
        <div class="form-group">
          <label class="form-label">Name des Scores</label>
          <input class="form-input" id="new-tool-name" placeholder="z. B. HAS-BLED Blutungsrisiko" />
        </div>
        <div class="form-group">
          <label class="form-label">Kriterien (ein Kriterium pro Zeile, optional =Punkte am Ende)</label>
          <textarea class="form-textarea" id="new-tool-criteria" placeholder="Hypertonie syst. >160 =1&#10;Nieren- oder Leberfunktionsstörung =1&#10;Schlaganfall in Anamnese =1&#10;Blutung / Prädisposition =1&#10;Alter >65 Jahre =1"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Schwellenwert-Hinweis (z. B. ab 3 Pkt)</label>
          <input class="form-input" id="new-tool-note" placeholder="Ab 3 Pkt: Erhöhtes Blutungsrisiko, modifizierbare Faktoren optimieren." />
        </div>
        <button class="btn-coral-full" id="btn-create-tool">+ Score als neue App-Funktion speichern</button>
      </div>
    `;
  }

  function wireToolsTab() {
    rootEl.querySelector('#tool-selector').addEventListener('change', (e) => {
      selectedToolId = e.target.value;
      scoreChecks = new Set();
      formulaValues = {};
      render();
    });
    rootEl.querySelectorAll('.tool-check').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) scoreChecks.add(cb.value);
        else scoreChecks.delete(cb.value);
        render();
      });
    });
    rootEl.querySelectorAll('.tool-num').forEach((inp) => {
      inp.addEventListener('input', () => {
        formulaValues[inp.dataset.inp] = inp.value;
        const tools = getAllTools();
        const cur = tools.find((t) => t.id === selectedToolId);
        if (cur && cur.kind === 'formula') {
          const vals = {};
          for (const i of cur.inputs) {
            vals[i.id] = Number(formulaValues[i.id] !== undefined ? formulaValues[i.id] : i.defaultVal);
          }
          const res = cur.compute(vals);
          rootEl.querySelector('.calc-result-value').textContent = `${res.value} ${cur.unit || ''}`;
          rootEl.querySelector('.calc-result-interp').textContent = res.interp;
        }
      });
    });

    rootEl.querySelector('#btn-create-tool').addEventListener('click', () => {
      const name = rootEl.querySelector('#new-tool-name').value.trim();
      const rawLines = rootEl.querySelector('#new-tool-criteria').value.split('\n').map((s) => s.trim()).filter(Boolean);
      const note = rootEl.querySelector('#new-tool-note').value.trim() || 'Klinische Bewertung anhand Gesamtpunktzahl.';
      if (!name || rawLines.length < 2) {
        onShowToast('Bitte Name und mindestens 2 Kriterien eingeben.');
        return;
      }
      const criteria = rawLines.map((line, i) => {
        const parts = line.split('=');
        const pts = parts.length > 1 ? Number(parts[parts.length - 1].trim()) || 1 : 1;
        const label = parts.length > 1 ? parts.slice(0, -1).join('=').trim() : line;
        return { id: `c_${i}`, label, points: pts };
      });
      const newTool = {
        id: `custom_tool_${Date.now()}`,
        name,
        category: 'Eigene Tools',
        kind: 'score',
        description: 'Eigenes mobiles Klinik-Tool.',
        criteria,
        thresholds: [
          { max: 2, text: 'Niedrige bis mittlere Punktzahl (0–2 Pkt).' },
          { max: 99, text: note }
        ]
      };
      onAddCustomTool(newTool);
      selectedToolId = newTool.id;
      scoreChecks = new Set();
      onShowToast(`Neues Tool "${name}" hinzugefügt!`);
      render();
    });
  }

  function renderCardTab() {
    const defaultPwId = preselectedPathwayId || pathways[0]?.id;
    const activePw = pathways.find((p) => p.id === defaultPwId) || pathways[0];
    return `
      <div class="studio-card">
        <h3>➕ Neue Lernkarte direkt am Handy erstellen</h3>
        <p style="font-size:12.5px;color:#9CA3AF;margin:0 0 12px;font-weight:600;">
          Perfekt für Stationsperlen, neue Leitlinien-Dosierungen oder ein EKG-/Befundfoto aus deiner Galerie.
        </p>

        <div class="form-group">
          <label class="form-label">Modul (Pathway)</label>
          <select class="form-select" id="card-pw">
            ${pathways.map((p) => `<option value="${p.id}" ${p.id === activePw.id ? 'selected' : ''}>${p.title}</option>`).join('')}
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">Kachel (Tile)</label>
          <select class="form-select" id="card-tile">
            ${activePw.tiles.map((t) => `<option value="${t.id}">${t.title}</option>`).join('')}
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">Fragetyp</label>
          <select class="form-select" id="card-type">
            <option value="cloze">Lückentext (Tippen zum Aufdecken)</option>
            <option value="mcq">Multiple Choice (4 Optionen)</option>
            <option value="binary">Oben / Unten Swipe (2 Optionen)</option>
            <option value="matching">Zuordnen (4 Paare)</option>
            <option value="range">Zahlen-Schieberegler (Grenzwert/Dosis)</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label" id="card-prompt-lbl">Text (Markiere die Lücke mit {{Antwort}})</label>
          <textarea class="form-textarea" id="card-prompt" placeholder="Bei akutem Lungenödem gibt man initial {{40 mg Furosemid}} i.v."></textarea>
        </div>

        <div id="card-extra-fields"></div>

        <div class="form-group">
          <label class="form-label">Klinische Erklärung / Österreich-Hinweis (optional)</label>
          <textarea class="form-textarea" id="card-expl" placeholder="z. B. Handelsname Lasix, bei chronischer Diuretikatherapie mind. Tagesdosis i.v."></textarea>
        </div>

        <div class="form-group">
          <label class="form-label">Befundbild / Skizze anhängen (Kamera oder Galerie, lokal komprimiert)</label>
          <input type="file" accept="image/*" class="form-input" id="card-img-file" />
          ${uploadedImageDataUrl ? `<img src="${uploadedImageDataUrl}" alt="Vorschau" style="margin-top:8px;max-height:130px;border-radius:10px;object-fit:contain;background:#000;" />` : ''}
        </div>

        <button class="btn-coral-full" id="btn-save-new-card">✓ Karte zur FSRS-Queue hinzufügen</button>
      </div>
    `;
  }

  function wireCardTab() {
    const pwSel = rootEl.querySelector('#card-pw');
    const tileSel = rootEl.querySelector('#card-tile');
    const typeSel = rootEl.querySelector('#card-type');
    const extraSlot = rootEl.querySelector('#card-extra-fields');
    const promptLbl = rootEl.querySelector('#card-prompt-lbl');

    pwSel.addEventListener('change', () => {
      const pw = pathways.find((p) => p.id === pwSel.value);
      tileSel.innerHTML = (pw?.tiles || []).map((t) => `<option value="${t.id}">${t.title}</option>`).join('');
    });

    const renderExtra = () => {
      const t = typeSel.value;
      if (t === 'cloze') {
        promptLbl.textContent = 'Satz mit Lücke (Wort in {{geschwungene Klammern}} setzen)';
        extraSlot.innerHTML = '';
      } else if (t === 'mcq') {
        promptLbl.textContent = 'Frage / Fallvignette';
        extraSlot.innerHTML = `
          <div class="form-group">
            <label class="form-label">4 Antwortoptionen (1. Zeile = RICHTIGE Antwort, wird automatisch gemischt!)</label>
            <textarea class="form-textarea" id="card-opts" placeholder="Richtige Antwort&#10;Falsch 1&#10;Falsch 2&#10;Falsch 3"></textarea>
          </div>
        `;
      } else if (t === 'binary') {
        promptLbl.textContent = 'Frage in der Kartenmitte';
        extraSlot.innerHTML = `
          <div class="form-group">
            <label class="form-label">Richtige Antwort (wird zufällig oben/unten platziert)</label>
            <input class="form-input" id="card-bin-right" placeholder="z. B. Respiratorische Azidose" />
          </div>
          <div class="form-group">
            <label class="form-label">Kontrast-Antwort (falsch)</label>
            <input class="form-input" id="card-bin-wrong" placeholder="z. B. Metabolische Azidose" />
          </div>
        `;
      } else if (t === 'matching') {
        promptLbl.textContent = 'Aufgabenstellung (z. B. Ordne Medikament und Nebenwirkung zu)';
        extraSlot.innerHTML = `
          <div class="form-group">
            <label class="form-label">Paare (eine Zeile pro Paar: Links = Rechts, mind. 3 Paare)</label>
            <textarea class="form-textarea" id="card-match-pairs" placeholder="Furosemid = Hypokaliämie&#10;Metamizol = Agranulozytose&#10;Clindamycin = C. difficile&#10;Ceftriaxon = Enterokokken-Lücke"></textarea>
          </div>
        `;
      } else if (t === 'range') {
        promptLbl.textContent = 'Schätzfrage (z. B. Zielwert / Dosierung)';
        extraSlot.innerHTML = `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="form-group"><label class="form-label">Min</label><input type="number" class="form-input" id="r-min" value="0" /></div>
            <div class="form-group"><label class="form-label">Max</label><input type="number" class="form-input" id="r-max" value="300" /></div>
            <div class="form-group"><label class="form-label">Zielwert</label><input type="number" class="form-input" id="r-ans" value="150" /></div>
            <div class="form-group"><label class="form-label">Einheit</label><input class="form-input" id="r-unit" value="mg" /></div>
          </div>
        `;
      }
    };

    typeSel.addEventListener('change', renderExtra);
    renderExtra();

    // Compress uploaded image safely for IndexedDB
    rootEl.querySelector('#card-img-file').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      uploadedImageDataUrl = await compressImageToDataURL(file, 900, 0.8);
      onShowToast('Bild komprimiert und angehängt!');
      render();
    });

    rootEl.querySelector('#btn-save-new-card').addEventListener('click', () => {
      const pathwayId = pwSel.value;
      const tileId = tileSel.value;
      const type = typeSel.value;
      const prompt = rootEl.querySelector('#card-prompt').value.trim();
      const explanation = rootEl.querySelector('#card-expl').value.trim();

      if (!prompt) {
        onShowToast('Bitte eine Frage oder einen Lückentext eingeben.');
        return;
      }

      const card = {
        id: `user_card_${Date.now()}`,
        pathwayId,
        tileId,
        type,
        prompt,
        explanation,
        ...(uploadedImageDataUrl ? { image: { src: uploadedImageDataUrl, alt: 'Eigenes Lernbild', caption: 'Eigenes Bild' } } : {})
      };

      if (type === 'cloze' && !/\{\{.+?\}\}/.test(prompt)) {
        onShowToast('Bitte mindestens ein Wort in {{Klammern}} als Lücke markieren.');
        return;
      }

      if (type === 'mcq') {
        const lines = (rootEl.querySelector('#card-opts')?.value || '').split('\n').map((s) => s.trim()).filter(Boolean);
        if (lines.length < 2) {
          onShowToast('Bitte mindestens 2 Antwortoptionen eingeben.');
          return;
        }
        const correctText = lines[0];
        const shuffled = lines.slice().sort(() => Math.random() - 0.5);
        card.options = shuffled;
        card.answerIndex = shuffled.indexOf(correctText);
      } else if (type === 'binary') {
        const right = rootEl.querySelector('#card-bin-right')?.value.trim();
        const wrong = rootEl.querySelector('#card-bin-wrong')?.value.trim();
        if (!right || !wrong) {
          onShowToast('Bitte beide Optionen eingeben.');
          return;
        }
        const swap = Math.random() > 0.5;
        card.options = swap ? [wrong, right] : [right, wrong];
        card.answerIndex = swap ? 1 : 0;
      } else if (type === 'matching') {
        const lines = (rootEl.querySelector('#card-match-pairs')?.value || '').split('\n').map((s) => s.trim()).filter(Boolean);
        const pairs = lines.map((ln) => {
          const idx = ln.indexOf('=');
          if (idx < 1) return null;
          return { left: ln.slice(0, idx).trim(), right: ln.slice(idx + 1).trim() };
        }).filter((p) => p && p.left && p.right);
        if (pairs.length < 3) {
          onShowToast('Bitte mindestens 3 Paare im Format "Links = Rechts" eingeben.');
          return;
        }
        card.pairs = pairs.slice(0, 5);
      } else if (type === 'range') {
        card.min = Number(rootEl.querySelector('#r-min').value);
        card.max = Number(rootEl.querySelector('#r-max').value);
        card.answer = Number(rootEl.querySelector('#r-ans').value);
        card.unit = rootEl.querySelector('#r-unit').value.trim();
        card.step = Math.max(1, Math.round((card.max - card.min) / 60));
        card.tolerance = Math.max(card.step, Math.round((card.max - card.min) * 0.08));
      }

      onAddCard(card);
      uploadedImageDataUrl = null;
      onShowToast('Neue Lernkarte gespeichert & sofort lernbar!');
      render();
    });
  }

  function renderModuleTab() {
    const defaultPwId = preselectedPathwayId || pathways[0]?.id;
    return `
      <div class="studio-card">
        <h3>🧱 Neue Kachel (Lektion) zu bestehendem Modul</h3>
        <div class="form-group">
          <label class="form-label">Bestehendes Modul</label>
          <select class="form-select" id="tile-pw">
            ${pathways.map((p) => `<option value="${p.id}" ${p.id === defaultPwId ? 'selected' : ''}>${p.title}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Kachel-Titel</label>
          <input class="form-input" id="tile-title" placeholder="z. B. Perikarditis &amp; Myokarditis" />
        </div>
        <div class="form-group">
          <label class="form-label">Lektions-Text (Absätze durch Leerzeile trennen)</label>
          <textarea class="form-textarea" id="tile-body" placeholder="Typisch für akute Perikarditis sind atemabhängige, im Liegen stärkere Thoraxschmerzen mit Besserung beim Vorbeugen..."></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Österreich-Praxis / Dosierung (optional)</label>
          <input class="form-input" id="tile-at" placeholder="z. B. Ibuprofen 600 mg 3×/d + Colchicin 0,5 mg 1–2×/d" />
        </div>
        <button class="btn-coral-full" id="btn-save-tile">+ Kachel &amp; Hex-Feld auf Karte anlegen</button>
      </div>

      <div class="studio-card">
        <h3>🗺 Komplett neues Modul (Pathway) auf die Karte setzen</h3>
        <div class="form-group">
          <label class="form-label">Kontinent (Fachgebiet)</label>
          <select class="form-select" id="pw-cont">
            ${continents.map((c) => `<option value="${c.id}">${c.name} (${c.phaseLabel})</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Modulname</label>
          <input class="form-input" id="pw-title" placeholder="z. B. Rheumatologie &amp; Gicht" />
        </div>
        <div class="form-group">
          <label class="form-label">Kurzbeschreibung</label>
          <input class="form-input" id="pw-sub" placeholder="Akuter Gichtanfall, Basistherapie und Red Flags" />
        </div>
        <div class="form-group">
          <label class="form-label">Akzentfarbe</label>
          <select class="form-select" id="pw-accent">
            <option value="#B84B6E">Beere / Rose</option>
            <option value="#C65A38">Terracotta / Koralle</option>
            <option value="#2A8C7E">Smaragd / Petrol</option>
            <option value="#4B68B8">Kobaltblau</option>
            <option value="#8C52C6">Violett</option>
            <option value="#B88724">Warmes Gold</option>
          </select>
        </div>
        <button class="btn-coral-full" id="btn-save-pw">+ Neues Modul auf der Hex-Karte erstellen</button>
      </div>
    `;
  }

  function wireModuleTab() {
    rootEl.querySelector('#btn-save-tile').addEventListener('click', () => {
      const pathwayId = rootEl.querySelector('#tile-pw').value;
      const title = rootEl.querySelector('#tile-title').value.trim();
      const body = rootEl.querySelector('#tile-body').value.trim();
      const atNote = rootEl.querySelector('#tile-at').value.trim();
      if (!title) {
        onShowToast('Bitte einen Kachel-Titel eingeben.');
        return;
      }
      const paragraphs = body ? body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean) : ['Eigene klinische Notizen zu diesem Thema.'];
      onAddTile(pathwayId, {
        id: `user_tile_${Date.now()}`,
        title,
        lesson: {
          sections: [
            {
              id: `sec_${Date.now()}`,
              heading: title,
              paragraphs,
              ...(atNote ? { austriaNote: atNote } : {})
            }
          ]
        }
      });
      onShowToast(`Kachel "${title}" auf der Karte ergänzt!`);
      render();
    });

    rootEl.querySelector('#btn-save-pw').addEventListener('click', () => {
      const continentId = rootEl.querySelector('#pw-cont').value;
      const title = rootEl.querySelector('#pw-title').value.trim();
      const subtitle = rootEl.querySelector('#pw-sub').value.trim() || 'Eigenes klinisches Lernmodul';
      const accent = rootEl.querySelector('#pw-accent').value;
      if (!title) {
        onShowToast('Bitte einen Modulnamen eingeben.');
        return;
      }
      const id = `user_pw_${Date.now()}`;
      onAddPathway({
        id,
        continentId,
        title,
        subtitle,
        accent,
        emblem: 'stethoscope',
        rasterRef: 'Eigenes Modul',
        competencyGoal: subtitle,
        tiles: [
          {
            id: `${id}_t1`,
            title: `${title}: Grundlagen`,
            lesson: {
              sections: [
                {
                  id: `${id}_s1`,
                  heading: `${title}: Überblick`,
                  paragraphs: ['Dieses Modul wurde mobil angelegt. Du kannst jederzeit weitere Kapitel, Bilder und FSRS-Karten ergänzen.']
                }
              ]
            }
          }
        ]
      });
      onShowToast(`Neues Modul "${title}" auf der Hex-Karte platziert!`);
      render();
    });
  }

  function renderPacksTab() {
    const defaultPwId = preselectedPathwayId || pathways[0]?.id;
    return `
      <div class="studio-card">
        <h3>✨ 1-Klick KI-Prompt für neue Module &amp; Themen</h3>
        <p style="font-size:12.5px;color:#9CA3AF;margin:0 0 12px;font-weight:600;">
          Gib ein beliebiges medizinisches Thema ein, kopiere den fertigen Prompt, lass dir unterwegs ein Klinika-JSON erzeugen und füge es direkt unten ein!
        </p>
        <div class="form-group">
          <label class="form-label">Gewünschtes Thema (Österreich-Standard)</label>
          <input class="form-input" id="ai-prompt-topic" placeholder="z. B. Gicht, VHF, Schilddrüse..." />
        </div>
        <div class="form-group">
          <label class="form-label">Ziel-Modul (oder neu erstellen)</label>
          <select class="form-select" id="ai-prompt-pw">
            <option value="__new__">+ Als komplett neues Modul erstellen</option>
            ${pathways.map((p) => `<option value="${p.id}" ${p.id === defaultPwId ? 'selected' : ''}>In bestehendes Modul: ${p.title}</option>`).join('')}
          </select>
        </div>
        <button class="btn-coral-full" id="btn-copy-ai-prompt">📋 Fertigen KI-Prompt kopieren</button>
      </div>

      <div class="studio-card">
        <h3>📥 Content-Pack importieren (JSON einfügen oder Datei)</h3>
        <p style="font-size:12.5px;color:#9CA3AF;margin:0 0 12px;font-weight:600;">
          Füge neue Krankheitsbilder, ganze Module, Karten oder Klinik-Rechner als JSON-Pack hinzu. Dein bisheriger FSRS-Lernfortschritt bleibt dabei vollständig erhalten!
        </p>
        <div class="form-group">
          <label class="form-label">JSON-Pack direkt einfügen (z. B. aus Zwischenablage am Handy)</label>
          <textarea class="form-textarea mono" id="pack-json-text" style="font-size:12px;min-height:110px;" placeholder='{"cards": [{"pathwayId": "acs", "tileId": "acs_1", "type": "cloze", "prompt": "Beispiel {{Antwort}}"}]}'></textarea>
        </div>
        <button class="btn-coral-full" id="btn-import-pack-text" style="margin-bottom:10px;">📥 Content-Pack zusammenführen</button>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Oder .json-Datei vom Handy wählen</label>
          <input type="file" accept=".json,application/json" class="form-input" id="pack-file-input" />
        </div>
      </div>

      <div class="studio-card">
        <h3>💾 Vollständiges Backup (lokal ohne Cloud)</h3>
        <p style="font-size:12.5px;color:#9CA3AF;margin:0 0 12px;font-weight:600;">
          Sichere deinen gesamten Lernstand (FSRS, Streaks, eigene Module, Bilder &amp; Rechner) als einzelne JSON-Datei.
        </p>
        <button class="btn-coral-full" id="btn-export-backup" style="margin-bottom:10px;">⬇ Backup herunterladen (.json)</button>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Backup wiederherstellen</label>
          <input type="file" accept=".json,application/json" class="form-input" id="backup-file-input" />
        </div>
      </div>
    `;
  }

  function wirePacksTab() {
    rootEl.querySelector('#btn-copy-ai-prompt').addEventListener('click', async () => {
      const topic = rootEl.querySelector('#ai-prompt-topic').value.trim() || 'Akuter Gichtanfall & Hyperurikämie';
      const targetPw = rootEl.querySelector('#ai-prompt-pw').value;
      const isNew = targetPw === '__new__';
      const pwId = isNew ? `pack_${Date.now().toString(36)}` : targetPw;
      const tileId = `${pwId}_t_${Date.now().toString(36)}`;
      const secId = `${tileId}_s1`;

      const promptText = [
        `Erstelle ein medizinisch exaktes JSON-Content-Pack für meine österreichische Basisausbildung/Allgemeinmedizin-Lernapp "Klinika" zum Thema: "${topic}".`,
        'Richte dich nach aktuellen europäischen/österreichischen Leitlinien, österreichischen Wirkstoff- und Handelsnamen sowie Laboreinheiten. Gib NUR reines, valides JSON ohne Markdown-Zusatztext aus:',
        JSON.stringify({
          ...(isNew ? {
            pathways: [{
              id: pwId,
              continentId: 'innere',
              title: topic.slice(0, 28),
              subtitle: `Kompaktes Klinik-Modul zu ${topic}`,
              accent: '#2D9464',
              emblem: 'stethoscope',
              rasterRef: 'ÖÄK Basisausbildung / AMuFM',
              competencyGoal: `Sichere Diagnostik und Akuttherapie bei ${topic}.`,
              tiles: [{
                id: tileId,
                title: `${topic}: Kernwissen`,
                lesson: {
                  sections: [{
                    id: secId,
                    heading: `${topic}: Klinik & Erstmaßnahmen`,
                    paragraphs: ['Kurzer Absatz 1 (fett mit <strong>...</strong>).', 'Kurzer Absatz 2 mit Praxisbezug.'],
                    austriaNote: 'Österreichische Standarddosierung & Handelsnamen.',
                    redFlag: 'Wichtigste Red Flag / abwendbar gefährlicher Verlauf.'
                  }]
                }
              }]
            }]
          } : {
            tiles: [{
              pathwayId: pwId,
              tile: {
                id: tileId,
                title: topic,
                lesson: {
                  sections: [{
                    id: secId,
                    heading: `${topic}: Klinik & Therapie (AT)`,
                    paragraphs: ['Kurzer Absatz 1.', 'Kurzer Absatz 2.'],
                    austriaNote: 'Österreichische Standarddosierung.',
                    redFlag: 'Wichtigste Red Flag.'
                  }]
                }
              }
            }]
          }),
          cards: [
            { pathwayId: pwId, tileId, sectionId: secId, type: 'cloze', prompt: 'Lückensatz mit {{Schlüsselwort}}.', explanation: 'Kurze Begründung.' },
            { pathwayId: pwId, tileId, sectionId: secId, type: 'mcq', prompt: 'Klinische Fallfrage?', options: ['Richtige Antwort', 'Falsch 1', 'Falsch 2', 'Falsch 3'], answerIndex: 0, explanation: 'Kurze Begründung.' },
            { pathwayId: pwId, tileId, sectionId: secId, type: 'binary', prompt: 'Kontrastfrage?', options: ['Richtig', 'Falsch'], answerIndex: 0, explanation: 'Kurze Begründung.' },
            { pathwayId: pwId, tileId, sectionId: secId, type: 'matching', prompt: 'Ordne die Paare zu:', pairs: [{ left: 'A1', right: 'B1' }, { left: 'A2', right: 'B2' }, { left: 'A3', right: 'B3' }, { left: 'A4', right: 'B4' }], explanation: 'Merkhilfe.' }
          ]
        }, null, 2)
      ].join('\n\n');

      try {
        await navigator.clipboard.writeText(promptText);
        onShowToast('KI-Prompt in Zwischenablage kopiert!');
      } catch {
        rootEl.querySelector('#pack-json-text').value = promptText;
        onShowToast('Prompt unten ins Textfeld eingefügt (bereit zum Kopieren)!');
      }
    });

    const parseAndMerge = (txt) => {
      try {
        const pack = JSON.parse(txt);
        const summary = onImportContentPack(pack);
        onShowToast(`Importiert: ${summary}`);
        render();
      } catch (err) {
        onShowToast(`Ungültiges JSON: ${err.message}`);
      }
    };

    rootEl.querySelector('#btn-import-pack-text').addEventListener('click', () => {
      const txt = rootEl.querySelector('#pack-json-text').value.trim();
      if (!txt) {
        onShowToast('Bitte zuerst ein JSON-Pack einfügen.');
        return;
      }
      parseAndMerge(txt);
    });

    rootEl.querySelector('#pack-file-input').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const txt = await file.text();
      parseAndMerge(txt);
    });

    rootEl.querySelector('#btn-export-backup').addEventListener('click', onExportBackup);

    rootEl.querySelector('#backup-file-input').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        onRestoreBackup(parsed);
        onShowToast('Backup erfolgreich wiederhergestellt!');
        render();
      } catch {
        onShowToast('Backup-Datei konnte nicht gelesen werden.');
      }
    });
  }

  render();
}

function compressImageToDataURL(file, maxWidth = 900, quality = 0.8) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
