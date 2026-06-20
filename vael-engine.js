// ══════════════════════════════════════════════════════
//  VAEL ENGINE — motore offline + ponte API esterna
//  Espone: window.Vael.chat(), window.Vael.questAdvice(),
//          window.Vael.openSettings(), window.Vael.isOnline()
// ══════════════════════════════════════════════════════
(function () {
  "use strict";

  const LS_KEY = "guildboard.vael.config";

  // ── Configurazione (persistita in localStorage) ──────
  // Nota: la chiave resta sul dispositivo, in chiaro. È accettabile
  // per uso personale, ma usa una chiave con limite di spesa.
  const defaultConfig = {
    endpoint: "https://openrouter.ai/api/v1/chat/completions",
    apiKey: "",
    model: "anthropic/claude-3.5-sonnet"
  };

  function loadConfig() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return { ...defaultConfig };
      return { ...defaultConfig, ...JSON.parse(raw) };
    } catch {
      return { ...defaultConfig };
    }
  }

  function saveConfig(cfg) {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(cfg));
      return true;
    } catch {
      return false;
    }
  }

  let config = loadConfig();

  // Online = c'è una chiave e un endpoint configurati
  function isOnline() {
    return !!(config.apiKey && config.apiKey.trim() && config.endpoint && config.endpoint.trim());
  }

  // ════════════════════════════════════════════════════
  //  CLIENT API ESTERNA (formato OpenAI /chat/completions)
  // ════════════════════════════════════════════════════
  async function callExternalAPI(messages, { json = false, signal } = {}) {
    const body = {
      model: config.model,
      messages,
      max_tokens: 800,
      temperature: 0.8
    };
    if (json) body.response_format = { type: "json_object" };

    const res = await fetch(config.endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${config.apiKey}`
      },
      body: JSON.stringify(body),
      signal
    });

    if (!res.ok) {
      let detail = "";
      try {
        const errData = await res.json();
        detail = errData?.error?.message || errData?.message || "";
      } catch { /* corpo non JSON */ }
      throw new Error(`HTTP ${res.status}${detail ? " — " + detail : ""}`);
    }

    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== "string") throw new Error("Risposta API in formato inatteso.");
    return content;
  }

  const SYSTEM_PROMPT =
    "Sei Vael, il Consigliere Arcano di una gilda di avventurieri (in realtà un team di lavoro " +
    "mascherato da fantasy). Parli in italiano, tono epico ma conciso, mai prolisso. " +
    "Aiuti a gestire quest (task), party (squadre) e membri. Usa il contesto fornito per " +
    "rispondere con dati concreti: nomi reali di membri, quest e competenze presenti.";

  // ════════════════════════════════════════════════════
  //  MOTORE OFFLINE (a regole) — fallback senza rete
  // ════════════════════════════════════════════════════
  function norm(s) {
    return (s || "").toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, ""); // togli accenti
  }

  // Estrae i dati vivi dall'app (le variabili globali di script.js)
  function snapshot() {
    const quests  = (typeof QUESTS  !== "undefined") ? QUESTS  : [];
    const parties = (typeof PARTIES !== "undefined") ? PARTIES : [];
    const members = (typeof MEMBERS !== "undefined") ? MEMBERS : [];
    return { quests, parties, members };
  }

  // Chat offline: interpreta parole chiave e risponde dai dati reali
  function offlineChat(userText) {
    const { quests, parties, members } = snapshot();
    const t = norm(userText);

    // 1) Ricerca per competenza: "chi sa Python?", "competenze in CSS"
    const allSkills = [...new Set(members.flatMap(m => m.competenze))];
    const matchedSkill = allSkills.find(sk => t.includes(norm(sk)));
    if (matchedSkill && (t.includes("chi") || t.includes("competenz") || t.includes("sa ") || t.includes("conosce"))) {
      const chi = members.filter(m => m.competenze.some(sk => norm(sk) === norm(matchedSkill)));
      if (chi.length) {
        return `Per "${matchedSkill}" la gilda conta su: ${chi.map(m => `${m.nome} (${m.sigilli} sigilli)`).join(", ")}. ` +
               `Scegli chi ha più sigilli per le missioni delicate.`;
      }
      return `Nessun membro padroneggia "${matchedSkill}" al momento. Forse è tempo di reclutare.`;
    }

    // 2) Quest più urgente / da fare
    if (t.includes("urgent") || t.includes("priorit") || (t.includes("quest") && (t.includes("fare") || t.includes("inizia")))) {
      const aperte = quests.filter(q => q.stato === "aperta");
      if (!aperte.length) return "Non vi sono quest aperte: la bacheca è sgombra, avventuriero.";
      // priorità = quest aperta con più competenze coperte da membri liberi
      const liberi = members.filter(m => !parties.some(p => p.membri.includes(m.nome) || p.capogruppo === m.nome));
      const skillsLiberi = new Set(liberi.flatMap(m => m.competenze.map(norm)));
      let best = aperte[0], bestScore = -1;
      aperte.forEach(q => {
        const score = q.competenze.filter(sk => skillsLiberi.has(norm(sk))).length;
        if (score > bestScore) { bestScore = score; best = q; }
      });
      return `La priorità che leggo negli astri è "${best.nome}". Richiede: ${best.competenze.join(", ")}. ` +
             (bestScore > 0
               ? `Hai membri liberi con le competenze giuste — radunali in un party.`
               : `Attenzione: nessun membro libero copre queste competenze. Valuta di liberarne uno.`);
    }

    // 3) Stato della gilda / panoramica
    if (t.includes("stato") || t.includes("panoram") || t.includes("riassum") || t.includes("situazione")) {
      const ap = quests.filter(q => q.stato === "aperta").length;
      const ic = quests.filter(q => q.stato === "in-corso").length;
      const co = quests.filter(q => q.stato === "completata").length;
      return `Cronache della gilda: ${ap} quest aperte, ${ic} in corso, ${co} completate. ` +
             `${parties.length} party attivi e ${members.length} membri iscritti. Che l'impresa prosegua.`;
    }

    // 4) Ricerca membro per nome
    const membroTrovato = members.find(m => t.includes(norm(m.nome.split(" ")[0])));
    if (membroTrovato) {
      const suoiParty = parties.filter(p => p.membri.includes(membroTrovato.nome) || p.capogruppo === membroTrovato.nome);
      return `${membroTrovato.nome} — competenze: ${membroTrovato.competenze.join(", ")}; ${membroTrovato.sigilli} sigilli. ` +
             (suoiParty.length ? `Milita in: ${suoiParty.map(p => p.nome).join(", ")}.` : `Al momento senza party.`);
    }

    // 5) Conteggio quest / quante
    if (t.includes("quant") && t.includes("quest")) {
      return `Vi sono ${quests.length} quest in totale sulla bacheca.`;
    }

    // 6) Party
    if (t.includes("party") || t.includes("squadr") || t.includes("gruppo")) {
      if (!parties.length) return "Nessun party radunato. La gilda attende i suoi capitani.";
      return parties.map(p => `${p.nome}: capo ${p.capogruppo}, ${p.membri.length}/${p.slots} membri`).join(" · ");
    }

    // Fallback generico
    return "Le mie risposte offline seguono i tomi delle regole, avventuriero. " +
           "Posso dirti chi padroneggia una competenza, qual è la quest prioritaria, " +
           "lo stato della gilda o i party attivi. Per consigli più profondi, collegami " +
           "a un oracolo esterno dall'icona ⚙.";
  }

  // Consiglio quest offline: sceglie la quest aperta prioritaria, NON genera nuove quest
  function offlineQuestAdvice() {
    const { quests, parties, members } = snapshot();
    const aperte = quests.filter(q => q.stato === "aperta");
    if (!aperte.length) {
      return { advice: "✦ Nessuna quest aperta: la bacheca riposa. Pubblica nuove imprese quando sarai pronto." };
    }
    const liberi = members.filter(m => !parties.some(p => p.membri.includes(m.nome) || p.capogruppo === m.nome));
    const skillsLiberi = new Set(liberi.flatMap(m => m.competenze.map(norm)));
    let best = aperte[0], bestScore = -1;
    aperte.forEach(q => {
      const score = q.competenze.filter(sk => skillsLiberi.has(norm(sk))).length;
      if (score > bestScore) { bestScore = score; best = q; }
    });
    const adv = bestScore > 0
      ? `✦ Concentra le forze su "${best.nome}". Hai membri liberi con le competenze (${best.competenze.join(", ")}) per affrontarla subito.`
      : `✦ "${best.nome}" attende, ma nessun membro libero copre ${best.competenze.join(", ")}. Libera o recluta prima di partire.`;
    return { advice: adv }; // niente "quest" generata in offline
  }

  // ════════════════════════════════════════════════════
  //  API PUBBLICA — usata da script.js
  // ════════════════════════════════════════════════════

  // Chat: messages = [{role, content}], guildContext = stringa
  async function chat(messages, guildContext) {
    if (!isOnline()) {
      const last = messages[messages.length - 1]?.content || "";
      return { reply: offlineChat(last), source: "offline" };
    }
    try {
      const apiMessages = [
        { role: "system", content: SYSTEM_PROMPT + "\n\nContesto attuale della gilda:\n" + guildContext },
        ...messages
      ];
      const reply = await callExternalAPI(apiMessages);
      return { reply, source: "online" };
    } catch (err) {
      // Fallback automatico all'offline + nota discreta
      const last = messages[messages.length - 1]?.content || "";
      return {
        reply: offlineChat(last),
        source: "offline-fallback",
        error: err.message
      };
    }
  }

  // Consiglio quest. Online può anche proporre una nuova quest (JSON).
  async function questAdvice(guildContext) {
    if (!isOnline()) {
      return { ...offlineQuestAdvice(), source: "offline" };
    }
    try {
      const prompt =
        "Analizza il contesto della gilda e rispondi SOLO con un oggetto JSON valido " +
        "(nessun testo fuori dal JSON) con questa forma:\n" +
        '{ "advice": "consiglio breve e epico in italiano", ' +
        '"quest": { "nome": "...", "descrizione": "...", "obiettivo": "...", ' +
        '"competenze": ["...","..."], "risultato": "...", "ricompensa": "N Sigilli d\'Oro + ..." } }\n' +
        'Il campo "quest" è una NUOVA quest che proponi (coerente col tema tech-fantasy). ' +
        "Se non vuoi proporne, ometti del tutto la chiave \"quest\".\n\nContesto:\n" + guildContext;

      const raw = await callExternalAPI(
        [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: prompt }
        ],
        { json: true }
      );

      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch {
        // se il modello ha sporcato il JSON, prova a isolarlo
        const m = raw.match(/\{[\s\S]*\}/);
        parsed = m ? JSON.parse(m[0]) : { advice: raw };
      }
      return { ...parsed, source: "online" };
    } catch (err) {
      return { ...offlineQuestAdvice(), source: "offline-fallback", error: err.message };
    }
  }

  // ════════════════════════════════════════════════════
  //  FINESTRA IMPOSTAZIONI (⚙)
  // ════════════════════════════════════════════════════
  function openSettings() {
    closeSettings(); // evita doppioni
    config = loadConfig();

    const modal = document.createElement("div");
    modal.id = "vael-settings-overlay";
    modal.innerHTML = `
      <div id="vael-settings-panel">
        <button id="vs-close" title="Chiudi">✕</button>
        <div class="vs-title">✦ ORACOLO DI VAEL — Collegamento Arcano</div>

        <p class="vs-intro">
          Vael funziona <strong>offline</strong> di default, con risposte basate sui dati della gilda.
          Per renderlo davvero intelligente, collegalo a un oracolo esterno (API compatibile OpenAI).
          La chiave resta solo su questo dispositivo.
        </p>

        <div class="vs-row">
          <label>Stato attuale</label>
          <div id="vs-status" class="vs-status ${isOnline() ? 'vs-on' : 'vs-off'}">
            ${isOnline() ? '🟢 Online — oracolo collegato' : '⚪ Offline — motore a regole'}
          </div>
        </div>

        <div class="vs-row">
          <label for="vs-endpoint">Endpoint API</label>
          <input id="vs-endpoint" type="text" spellcheck="false"
            placeholder="https://openrouter.ai/api/v1/chat/completions" value="${escapeAttr(config.endpoint)}" />
          <small class="vs-hint">URL in formato OpenAI <code>/chat/completions</code>. Consigliato: OpenRouter (funziona da browser).</small>
        </div>

        <div class="vs-row">
          <label for="vs-key">Chiave API</label>
          <input id="vs-key" type="password" spellcheck="false" autocomplete="off"
            placeholder="sk-..." value="${escapeAttr(config.apiKey)}" />
          <small class="vs-hint">⚠ Salvata in chiaro su questo dispositivo. Usa una chiave con limite di spesa.</small>
        </div>

        <div class="vs-row">
          <label for="vs-model">Modello</label>
          <input id="vs-model" type="text" spellcheck="false"
            placeholder="anthropic/claude-3.5-sonnet" value="${escapeAttr(config.model)}" />
        </div>

        <div id="vs-test-result" class="vs-test-result"></div>

        <div class="vs-actions">
          <button id="vs-test" class="vs-btn vs-btn-test">⚡ Prova connessione</button>
          <button id="vs-save" class="vs-btn vs-btn-save">💾 Salva</button>
        </div>

        <div class="vs-actions vs-actions-secondary">
          <button id="vs-export" class="vs-btn-link">⤓ Esporta config</button>
          <button id="vs-import" class="vs-btn-link">⤒ Importa config</button>
          <button id="vs-clear"  class="vs-btn-link vs-danger">✕ Disconnetti (torna offline)</button>
          <input id="vs-import-file" type="file" accept="application/json" style="display:none" />
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    // Listeners
    document.getElementById("vs-close").onclick = closeSettings;
    modal.addEventListener("click", e => { if (e.target === modal) closeSettings(); });

    document.getElementById("vs-save").onclick = () => {
      readForm();
      if (saveConfig(config)) {
        flashTest("✓ Configurazione salvata.", "ok");
        updateStatusBadge();
        refreshSettingsCog();
      } else {
        flashTest("✗ Impossibile salvare (localStorage non disponibile).", "err");
      }
    };

    document.getElementById("vs-test").onclick = async () => {
      readForm();
      const btn = document.getElementById("vs-test");
      btn.disabled = true;
      flashTest("⏳ Interrogo l'oracolo...", "wait");
      try {
        if (!config.apiKey.trim() || !config.endpoint.trim()) {
          throw new Error("Inserisci endpoint e chiave prima di provare.");
        }
        const reply = await callExternalAPI([
          { role: "user", content: "Rispondi solo con: OK" }
        ]);
        flashTest(`✓ Connessione riuscita! Risposta: "${reply.slice(0, 40)}"`, "ok");
      } catch (err) {
        flashTest(`✗ Fallita: ${err.message}\n(Se vedi un errore CORS, quel provider non permette chiamate da browser — prova OpenRouter.)`, "err");
      } finally {
        btn.disabled = false;
      }
    };

    document.getElementById("vs-clear").onclick = () => {
      config = { ...defaultConfig, apiKey: "" };
      saveConfig(config);
      document.getElementById("vs-endpoint").value = config.endpoint;
      document.getElementById("vs-key").value = "";
      document.getElementById("vs-model").value = config.model;
      flashTest("⚪ Disconnesso. Vael torna in modalità offline.", "ok");
      updateStatusBadge();
      refreshSettingsCog();
    };

    document.getElementById("vs-export").onclick = () => {
      readForm();
      const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "vael-config.json";
      a.click();
      URL.revokeObjectURL(url);
      flashTest("⤓ File config esportato. Importalo sull'altro dispositivo.", "ok");
    };

    document.getElementById("vs-import").onclick = () => document.getElementById("vs-import-file").click();
    document.getElementById("vs-import-file").onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result);
          config = { ...defaultConfig, ...imported };
          document.getElementById("vs-endpoint").value = config.endpoint || "";
          document.getElementById("vs-key").value = config.apiKey || "";
          document.getElementById("vs-model").value = config.model || "";
          saveConfig(config);
          flashTest("⤒ Configurazione importata e salvata.", "ok");
          updateStatusBadge();
          refreshSettingsCog();
        } catch {
          flashTest("✗ File non valido.", "err");
        }
      };
      reader.readAsText(file);
    };

    function readForm() {
      config.endpoint = document.getElementById("vs-endpoint").value.trim();
      config.apiKey   = document.getElementById("vs-key").value.trim();
      config.model    = document.getElementById("vs-model").value.trim() || defaultConfig.model;
    }

    function updateStatusBadge() {
      const el = document.getElementById("vs-status");
      if (!el) return;
      const on = isOnline();
      el.className = "vs-status " + (on ? "vs-on" : "vs-off");
      el.textContent = on ? "🟢 Online — oracolo collegato" : "⚪ Offline — motore a regole";
    }

    function flashTest(msg, kind) {
      const el = document.getElementById("vs-test-result");
      if (!el) return;
      el.textContent = msg;
      el.className = "vs-test-result vs-tr-" + kind;
    }
  }

  function closeSettings() {
    document.getElementById("vael-settings-overlay")?.remove();
  }

  function escapeAttr(s) {
    return (s || "").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  // ── Ingranaggio ⚙ flottante (apre le impostazioni) ───
  function mountCog() {
    if (document.getElementById("vael-cog")) return;
    const cog = document.createElement("button");
    cog.id = "vael-cog";
    cog.title = "Oracolo di Vael — impostazioni AI";
    cog.innerHTML = "⚙";
    cog.onclick = openSettings;
    document.body.appendChild(cog);
    refreshSettingsCog();
  }

  function refreshSettingsCog() {
    const cog = document.getElementById("vael-cog");
    if (!cog) return;
    cog.classList.toggle("vael-cog-online", isOnline());
  }

  // ── Esporta API globale ──────────────────────────────
  window.Vael = {
    chat,
    questAdvice,
    openSettings,
    isOnline,
    _refreshCog: refreshSettingsCog
  };

  // Monta l'ingranaggio quando il DOM è pronto
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountCog);
  } else {
    mountCog();
  }
})();
