// ══════════════════════════════════════════════════════
//  GUILD BOARD — script.js  (versione integrata)
// ══════════════════════════════════════════════════════

// ── SVG Sigilli ───────────────────────────────────────
const SIGILLI_SVG = {

  bronzo: `<svg class="sigillo-svg" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" title="Sigillo di Bronzo">
    <defs>
      <radialGradient id="grad-bz" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stop-color="#e8a860"/>
        <stop offset="60%" stop-color="#b06820"/>
        <stop offset="100%" stop-color="#6e3e0a"/>
      </radialGradient>
      <filter id="sh-bz"><feDropShadow dx="0" dy="1" stdDeviation="1.2" flood-color="#00000055"/></filter>
    </defs>
    <!-- Scudo esagonale -->
    <polygon points="20,3 35,11 35,29 20,37 5,29 5,11"
             fill="url(#grad-bz)" stroke="#6e3e0a" stroke-width="1.2" filter="url(#sh-bz)"/>
    <!-- Bordo interno -->
    <polygon points="20,6.5 32,13 32,27 20,33.5 8,27 8,13"
             fill="none" stroke="#e8a860" stroke-width="0.8" opacity="0.6"/>
    <!-- Simbolo centrale: B stilizzato -->
    <text x="20" y="25" text-anchor="middle" font-family="Georgia,serif"
          font-size="14" font-weight="bold" fill="#fff0d8" opacity="0.9">B</text>
    <!-- Riflesso -->
    <polygon points="20,3 35,11 28,11 14,5.5"
             fill="white" opacity="0.12"/>
  </svg>`,

  argento: `<svg class="sigillo-svg" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" title="Sigillo d'Argento">
    <defs>
      <radialGradient id="grad-ag" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stop-color="#e8eef4"/>
        <stop offset="55%" stop-color="#8898b0"/>
        <stop offset="100%" stop-color="#4a5870"/>
      </radialGradient>
      <filter id="sh-ag"><feDropShadow dx="0" dy="1" stdDeviation="1.2" flood-color="#00000055"/></filter>
    </defs>
    <polygon points="20,3 35,11 35,29 20,37 5,29 5,11"
             fill="url(#grad-ag)" stroke="#4a5870" stroke-width="1.2" filter="url(#sh-ag)"/>
    <polygon points="20,6.5 32,13 32,27 20,33.5 8,27 8,13"
             fill="none" stroke="#c8d8e8" stroke-width="0.8" opacity="0.6"/>
    <!-- Stella a 6 punte -->
    <polygon points="20,10 22,16 28,16 23.5,20 25.5,26 20,22 14.5,26 16.5,20 12,16 18,16"
             fill="#c8d8e8" opacity="0.85"/>
    <polygon points="20,3 35,11 28,11 14,5.5"
             fill="white" opacity="0.15"/>
  </svg>`,

  oro: `<svg class="sigillo-svg" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" title="Sigillo d'Oro">
    <defs>
      <radialGradient id="grad-or" cx="38%" cy="30%" r="65%">
        <stop offset="0%" stop-color="#fff0a0"/>
        <stop offset="45%" stop-color="#d4a020"/>
        <stop offset="100%" stop-color="#7a5000"/>
      </radialGradient>
      <filter id="sh-or">
        <feDropShadow dx="0" dy="1" stdDeviation="1.5" flood-color="#00000066"/>
      </filter>
      <filter id="glow-or">
        <feGaussianBlur stdDeviation="2" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <!-- Alone dorato -->
    <polygon points="20,2 36,10.5 36,29.5 20,38 4,29.5 4,10.5"
             fill="#d4a020" opacity="0.25" filter="url(#glow-or)"/>
    <!-- Scudo principale -->
    <polygon points="20,3 35,11 35,29 20,37 5,29 5,11"
             fill="url(#grad-or)" stroke="#7a5000" stroke-width="1.2" filter="url(#sh-or)"/>
    <!-- Doppio bordo interno -->
    <polygon points="20,6 32,12.5 32,27.5 20,34 8,27.5 8,12.5"
             fill="none" stroke="#fff0a0" stroke-width="1" opacity="0.5"/>
    <polygon points="20,8 30,14 30,26 20,32 10,26 10,14"
             fill="none" stroke="#fff0a0" stroke-width="0.5" opacity="0.3"/>
    <!-- Corona stilizzata -->
    <path d="M14,22 L14,17 L17,19.5 L20,15 L23,19.5 L26,17 L26,22 Z"
          fill="#fff0a0" opacity="0.9"/>
    <rect x="13.5" y="22" width="13" height="2.5" rx="0.5"
          fill="#fff0a0" opacity="0.85"/>
    <!-- Riflesso -->
    <polygon points="20,3 35,11 28,10 15,5"
             fill="white" opacity="0.18"/>
  </svg>`,

  platino: `<svg class="sigillo-svg" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" title="Sigillo di Platino">
    <defs>
      <radialGradient id="grad-pt" cx="40%" cy="30%" r="65%">
        <stop offset="0%" stop-color="#f0f8ff"/>
        <stop offset="40%" stop-color="#a0c0e0"/>
        <stop offset="100%" stop-color="#304870"/>
      </radialGradient>
      <filter id="sh-pt">
        <feDropShadow dx="0" dy="1" stdDeviation="1.5" flood-color="#0020ff33"/>
      </filter>
      <filter id="glow-pt">
        <feGaussianBlur stdDeviation="2.5" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <polygon points="20,2 36,10.5 36,29.5 20,38 4,29.5 4,10.5"
             fill="#a0c8ff" opacity="0.22" filter="url(#glow-pt)"/>
    <polygon points="20,3 35,11 35,29 20,37 5,29 5,11"
             fill="url(#grad-pt)" stroke="#304870" stroke-width="1.2" filter="url(#sh-pt)"/>
    <polygon points="20,6 32,12.5 32,27.5 20,34 8,27.5 8,12.5"
             fill="none" stroke="#d0e8ff" stroke-width="1" opacity="0.6"/>
    <!-- Cristallo / diamante -->
    <polygon points="20,11 26,18 20,30 14,18" fill="#d0e8ff" opacity="0.8"/>
    <polygon points="20,11 26,18 20,18" fill="white" opacity="0.5"/>
    <polygon points="20,11 14,18 20,18" fill="#80aad0" opacity="0.6"/>
    <polygon points="20,3 35,11 27,10 14,5"
             fill="white" opacity="0.2"/>
  </svg>`
};

// Sigillo piccolo per le ricompense (20px)
function sigilloSmall(tipo) {
  const colors = {
    bronzo:  { g1:'#e8a860', g2:'#b06820', g3:'#6e3e0a', txt:'B', tc:'#fff0d8' },
    argento: { g1:'#e8eef4', g2:'#8898b0', g3:'#4a5870', txt:'✦', tc:'#c8d8e8' },
    oro:     { g1:'#fff0a0', g2:'#d4a020', g3:'#7a5000', txt:'♛', tc:'#fff8e0' },
    platino: { g1:'#f0f8ff', g2:'#a0c0e0', g3:'#304870', txt:'◆', tc:'#d0e8ff' },
  };
  const c = colors[tipo] || colors.bronzo;
  const id = `sg-${tipo}-${Math.random().toString(36).slice(2,6)}`;
  return `<svg class="reward-sigillo" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" title="Sigillo di ${tipo.charAt(0).toUpperCase()+tipo.slice(1)}">
    <defs><radialGradient id="${id}" cx="38%" cy="32%" r="65%">
      <stop offset="0%" stop-color="${c.g1}"/><stop offset="60%" stop-color="${c.g2}"/><stop offset="100%" stop-color="${c.g3}"/>
    </radialGradient></defs>
    <polygon points="20,3 35,11 35,29 20,37 5,29 5,11" fill="url(#${id})" stroke="${c.g3}" stroke-width="1.2"/>
    <text x="20" y="25" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="${c.tc}" opacity="0.9">${c.txt}</text>
  </svg>`;
}

// ── Logica Sigilli ────────────────────────────────────
// n = numero totale sigilli del membro
// Ogni 5 = platino, ogni 3 = oro, resto = argento/bronzo
function renderSigilli(n) {
  if (n === Infinity) {
    return `<span style="color:var(--gold);font-size:0.8rem;font-style:italic;">∞ Consigliere Arcano</span>`;
  }
  if (n === 0) return `<span class="quest-none">— nessun sigillo —</span>`;

  const platino = Math.floor(n / 5);
  const resto1  = n % 5;
  const oro     = Math.floor(resto1 / 3);
  const resto2  = resto1 % 3;
  const argento = Math.floor(resto2 / 2);
  const bronzo  = resto2 % 2;

  return [
    ...Array(platino).fill(SIGILLI_SVG.platino),
    ...Array(oro).fill(SIGILLI_SVG.oro),
    ...Array(argento).fill(SIGILLI_SVG.argento),
    ...Array(bronzo).fill(SIGILLI_SVG.bronzo),
  ].join("");
}

// Renderizza i sigilli di ricompensa da stringa (es. "3 Sigilli d'Oro + Titolo")
function renderRewardSigilli(ricompensaStr) {
  const match = ricompensaStr.match(/(\d+)\s+Sigill[io]\s+d[i']?\s*(Oro|Argento|Bronzo|Platino)/gi);
  if (!match) return `<span class="quest-reward">🏅 ${ricompensaStr}</span>`;

  let sigilliHtml = '';
  match.forEach(m => {
    const parts = m.match(/(\d+)\s+Sigill[io]\s+d[i']?\s*(Oro|Argento|Bronzo|Platino)/i);
    if (parts) {
      const count = parseInt(parts[1]);
      const tipo  = parts[2].toLowerCase();
      for (let i = 0; i < Math.min(count, 6); i++) sigilliHtml += sigilloSmall(tipo);
    }
  });

  // Testo extra dopo i sigilli (titoli, bonus, ecc.)
  const extraText = ricompensaStr.replace(/\d+\s+Sigill[io]\s+d[i']?\s*(Oro|Argento|Bronzo|Platino)/gi, '').replace(/^\s*\+\s*/, '').trim();
  return `<span class="quest-reward"><span class="quest-reward-sigilli">${sigilliHtml}</span>${extraText ? `<span style="margin-left:4px">${extraText}</span>` : ''}</span>`;
}

// ── Icone stato quest ─────────────────────────────────
const QUEST_ICONS = {
  aperta: `<svg width="16" height="16" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" style="vertical-align:middle;margin-right:3px">
    <defs><radialGradient id="qi-a" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="#f5e6b8"/><stop offset="100%" stop-color="#c9a050"/></radialGradient></defs>
    <rect x="10" y="6" width="44" height="52" rx="3" fill="url(#qi-a)" stroke="#8b6010" stroke-width="2"/>
    <ellipse cx="32" cy="9" rx="22" ry="5" fill="#e0c060" stroke="#8b6010" stroke-width="1.5"/>
    <ellipse cx="32" cy="55" rx="22" ry="5" fill="#e0c060" stroke="#8b6010" stroke-width="1.5"/>
    <circle cx="32" cy="40" r="7" fill="none" stroke="#c9a84c" stroke-width="2" stroke-dasharray="4,2"/>
  </svg>`,
  'in-corso': `<svg width="16" height="16" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" style="vertical-align:middle;margin-right:3px">
    <defs><radialGradient id="qi-ic" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="#f5e6b8"/><stop offset="100%" stop-color="#c9a050"/></radialGradient></defs>
    <rect x="10" y="6" width="44" height="52" rx="3" fill="url(#qi-ic)" stroke="#4a90d9" stroke-width="2.5"/>
    <ellipse cx="32" cy="9" rx="22" ry="5" fill="#e0c060" stroke="#4a90d9" stroke-width="1.5"/>
    <ellipse cx="32" cy="55" rx="22" ry="5" fill="#e0c060" stroke="#4a90d9" stroke-width="1.5"/>
    <g transform="rotate(-35 32 32)">
      <rect x="30" y="14" width="4" height="24" rx="1" fill="#c0d8f0" stroke="#4a90d9" stroke-width="1"/>
      <rect x="25" y="36" width="14" height="3" rx="1" fill="#c9a84c"/>
      <rect x="30.5" y="39" width="3" height="8" rx="1" fill="#8b5e2a"/>
    </g>
  </svg>`,
  completata: `<svg width="16" height="16" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" style="vertical-align:middle;margin-right:3px">
    <defs>
      <radialGradient id="qi-c" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="#f5e6b8"/><stop offset="100%" stop-color="#c9a050"/></radialGradient>
      <radialGradient id="qi-s" cx="40%" cy="35%" r="60%"><stop offset="0%" stop-color="#f0d060"/><stop offset="100%" stop-color="#8b6010"/></radialGradient>
    </defs>
    <rect x="10" y="6" width="44" height="52" rx="3" fill="url(#qi-c)" stroke="#3a9e50" stroke-width="2.5"/>
    <ellipse cx="32" cy="9" rx="22" ry="5" fill="#e0c060" stroke="#3a9e50" stroke-width="1.5"/>
    <ellipse cx="32" cy="55" rx="22" ry="5" fill="#e0c060" stroke="#3a9e50" stroke-width="1.5"/>
    <circle cx="32" cy="38" r="11" fill="url(#qi-s)" stroke="#c9a84c" stroke-width="1.5"/>
    <polyline points="25,38 30,43 39,33" fill="none" stroke="#fff8e0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`
};

// ── Dati ──────────────────────────────────────────────
const QUESTS = [
  {
    id: 1,
    nome: "Rifondare il Database delle Reliquie",
    stato: "aperta",
    descrizione: "Il vecchio archivio delle reliquie è corrotto. Occorre migrare tutti i record verso il nuovo sistema.",
    obiettivo: "Migrare 1.200 record senza perdita di dati entro la fine del ciclo.",
    competenze: ["SQL", "Python", "Data Migration"],
    risultato: "Database pulito, documentato e accessibile ai reclute.",
    ricompensa: "3 Sigilli d'Oro + Titolo 'Custode degli Archivi'"
  },
  {
    id: 2,
    nome: "Schermo di Difesa — Interfaccia Utente",
    stato: "aperta",
    descrizione: "La torre di difesa ha bisogno di una nuova dashboard per monitorare le minacce in tempo reale.",
    obiettivo: "Progettare e consegnare i mockup approvati dal Consiglio della Gilda.",
    competenze: ["UI/UX", "Figma", "CSS"],
    risultato: "5 schermate prototipate, testate con 3 membri della gilda.",
    ricompensa: "2 Sigilli d'Argento + accesso anticipato al Tavolo Strategico"
  },
  {
    id: 3,
    nome: "Pattuglia delle Rotte Commerciali",
    stato: "in-corso",
    descrizione: "Ottimizzare il sistema logistico che collega le sei postazioni avanzate della gilda.",
    obiettivo: "Ridurre i tempi di consegna del 30% tramite rerouting automatico.",
    competenze: ["Algoritmi", "JavaScript", "API REST"],
    risultato: "Modulo di routing integrato nel pannello Strategia.",
    ricompensa: "4 Sigilli d'Oro + bonus XP per il Party"
  },
  {
    id: 4,
    nome: "Tomo del Nuovo Recluta",
    stato: "in-corso",
    descrizione: "Creare la documentazione di onboarding per i nuovi membri dell'Accademia.",
    obiettivo: "Manuale completo: workflow, strumenti, codice di condotta della gilda.",
    competenze: ["Technical Writing", "Markdown", "Git"],
    risultato: "Repository docs accessibile, approvato da 2 veterani.",
    ricompensa: "1 Sigillo d'Argento + Titolo 'Maestro dei Tomi'"
  },
  {
    id: 5,
    nome: "La Grande Campagna di Primavera",
    stato: "completata",
    descrizione: "Lancio della versione 2.0 della piattaforma interna di ticketing della gilda.",
    obiettivo: "Deploy in produzione senza downtime, migrazione utenti completata.",
    competenze: ["DevOps", "Docker", "CI/CD"],
    risultato: "Sistema live da 47 giorni, zero incidenti critici.",
    ricompensa: "5 Sigilli d'Oro + Hall of Fame — Stagione IV"
  }
];

const PARTIES = [
  {
    id: 1,
    nome: "Compagnia del Drago Cremisi",
    capogruppo: "Aldric Voss",
    slots: 5,
    membri: ["Sera Nighthollow", "Kael Brightforge"],
    questId: 3
  },
  {
    id: 2,
    nome: "Ordine della Torcia Pallida",
    capogruppo: "Theron Blackwell",
    slots: 5,
    membri: [],
    questId: 4
  }
];

const MEMBERS = [
  { id: 1, nome: "Aldric Voss",     competenze: ["Strategia", "Leadership", "JavaScript"], sigilli: 8,  questCompletateIds: [5] },
  { id: 2, nome: "Sera Nighthollow",competenze: ["UI/UX", "Figma", "CSS"],                 sigilli: 5,  questCompletateIds: [5] },
  { id: 3, nome: "Kael Brightforge",competenze: ["Python", "SQL", "DevOps"],               sigilli: 6,  questCompletateIds: [5] },
  { id: 4, nome: "Theron Blackwell",competenze: ["Technical Writing", "Git", "Markdown"],  sigilli: 3,  questCompletateIds: [] },
  { id: 5, nome: "Lyra Stonemark",  competenze: ["QA", "Testing", "Documentazione"],       sigilli: 2,  questCompletateIds: [] }
];

const AI_MEMBER = {
  id: 0,
  nome: "Vael",
  titolo: "Consigliere Arcano",
  competenze: ["Strategia", "Analisi", "Lore della Gilda"],
  sigilli: Infinity,
  isAI: true
};

// ── Stato UI ──────────────────────────────────────────
let filtroAttivo     = "aperta";
let nextId           = 6;
let mostraForm       = false;
let nextPartyId      = 3;
let mostraPartyForm  = false;
let addingMemberPartyId = null;
let nextMemberId     = 6;
let mostraMemberForm = false;
let chatHistory      = [];
let chatLoading      = false;
let vaelQuestAdvice  = null;
let vaelQuestLoading = false;
let vaelGeneratedQuestId = null;

// ── Pannelli ──────────────────────────────────────────
const PANELS = {
  quests:   renderQuestBoard,
  party:    renderPartyPanel,
  archive:  () => renderComingSoon("🗄 ARCHIVIO",         "L'archivio delle Quest completate sarà implementato presto."),
  strategy: () => renderComingSoon("🗺 TAVOLO STRATEGICO","Il Tavolo Strategico aprirà le porte alla terza sessione."),
  fame:     () => renderComingSoon("🏆 HALL OF FAME",     "I nomi degli eroi della gilda verranno incisi qui."),
  members:  renderMembersPanel,
  search:   renderVaelSearch,
};

// ── Render: Chat Vael (Search panel) ─────────────────
function renderVaelSearch() {
  const messagesHtml = chatHistory.length
    ? chatHistory.map(msg => `
        <div class="chat-msg chat-msg-${msg.role}">
          ${msg.role === "assistant" ? '<span class="chat-sender">✦ Vael</span>' : '<span class="chat-sender">Tu</span>'}
          <div class="chat-text">${msg.content}</div>
        </div>`).join("")
    : `<div class="chat-empty">Cerca membri, quest o party — oppure chiedi consiglio a Vael.</div>`;

  return `
    <div class="panel-title">🔍 CERCA — VAEL, CONSIGLIERE ARCANO</div>
    <div id="chat-messages" class="chat-messages">${messagesHtml}${chatLoading ? '<div class="chat-loading">Vael sta consultando i tomi...</div>' : ''}</div>
    <div class="chat-input-row">
      <input id="chat-input" class="chat-input" type="text"
        placeholder="Es: chi ha competenze in Python? qual è la quest più urgente?" ${chatLoading ? 'disabled' : ''} />
      <button id="chat-send" class="btn-submit chat-send-btn" ${chatLoading ? 'disabled' : ''}>↵</button>
    </div>
  `;
}

function buildGuildContext() {
  const questAperte  = QUESTS.filter(q => q.stato === "aperta").map(q => q.nome).join(", ") || "nessuna";
  const questInCorso = QUESTS.filter(q => q.stato === "in-corso").map(q => q.nome).join(", ") || "nessuna";
  const nomiParty    = PARTIES.map(p => `${p.nome} (capogruppo: ${p.capogruppo}, membri: ${p.membri.join(", ") || "nessuno"})`).join(" | ") || "nessun party";
  const nomiMembri   = MEMBERS.map(m => `${m.nome} [${m.competenze.join(", ")}] sigilli:${m.sigilli}`).join(" | ") || "nessun membro";
  return `Quest aperte: ${questAperte}.\nQuest in corso: ${questInCorso}.\nParty: ${nomiParty}.\nMembri: ${nomiMembri}.`;
}

function attachVaelChatListeners() {
  const input   = document.getElementById("chat-input");
  const sendBtn = document.getElementById("chat-send");

  async function sendMessage() {
    const text = input?.value.trim();
    if (!text || chatLoading) return;
    input.value = "";
    chatHistory.push({ role: "user", content: text });
    chatLoading = true;
    panelContent.innerHTML = renderVaelSearch();
    attachVaelChatListeners();
    scrollChatBottom();

    try {
      const data = await window.Vael.chat(chatHistory, buildGuildContext());
      let reply = data.reply || "⚠ Il cristallo arcano non risponde. Riprova.";
      if (data.source === "offline-fallback") {
        reply += `\n\n— (oracolo esterno non raggiungibile: ${data.error || "errore"} · risposta offline)`;
      }
      chatHistory.push({ role: "assistant", content: reply });
    } catch {
      chatHistory.push({ role: "assistant", content: "⚠ La connessione con i piani astrali è interrotta." });
    }

    chatLoading = false;
    panelContent.innerHTML = renderVaelSearch();
    attachVaelChatListeners();
    scrollChatBottom();
  }

  sendBtn?.addEventListener("click", sendMessage);
  input?.addEventListener("keydown", e => { if (e.key === "Enter") sendMessage(); });
}

function scrollChatBottom() {
  const el = document.getElementById("chat-messages");
  if (el) el.scrollTop = el.scrollHeight;
}

// ── Render: Registro Membri ───────────────────────────
function renderMembersPanel() {
  const formHtml = mostraMemberForm ? renderMemberForm() : "";
  const listHtml = MEMBERS.length
    ? MEMBERS.map(renderMemberCard).join("")
    : `<div class="coming-soon">Nessun membro registrato. La gilda attende i suoi guerrieri.</div>`;

  return `
    <div class="panel-title">👥 REGISTRO MEMBRI</div>
    <div class="party-panel-header">
      <span class="party-count">${MEMBERS.length} ${MEMBERS.length === 1 ? 'membro registrato' : 'membri registrati'}</span>
      <button class="new-quest-btn" id="toggle-member-form-btn">
        ${mostraMemberForm ? "✕ Annulla" : "+ Nuovo Membro"}
      </button>
    </div>
    ${formHtml}
    <!-- Vael AI Member -->
    <div class="member-card member-card-ai">
      <div class="member-card-header">
        <span class="member-nome">${AI_MEMBER.nome} <span class="ai-titolo">${AI_MEMBER.titolo}</span></span>
      </div>
      <div class="member-section">
        <div class="member-section-label">Competenze</div>
        <div class="quest-skills">${AI_MEMBER.competenze.map(c => `<span class="skill-tag skill-tag-ai">${c}</span>`).join("")}</div>
      </div>
      <div class="member-section ai-desc">
        Entità arcana legata alla gilda. Analizza quest, suggerisce strategie e risponde alle domande del Consiglio.
      </div>
      <button class="btn-consulta" id="btn-consulta-vael">✦ Consulta Vael</button>
    </div>
    <div id="members-list">${listHtml}</div>
  `;
}

function renderMemberCard(m) {
  const competenzeHtml = m.competenze.map(c => `<span class="skill-tag">${c}</span>`).join("");
  const sigilliHtml    = renderSigilli(m.sigilli);

  const questCompletate = m.questCompletateIds
    .map(id => QUESTS.find(q => q.id === id))
    .filter(Boolean);
  const questHtml = questCompletate.length
    ? questCompletate.map(q => `<div class="member-quest-item">${QUEST_ICONS.completata} ${q.nome}</div>`).join("")
    : `<span class="quest-none">— nessuna ancora —</span>`;

  const partyAttivi = PARTIES.filter(p => p.capogruppo === m.nome || p.membri.includes(m.nome));
  const partyHtml   = partyAttivi.length
    ? partyAttivi.map(p => {
        const ruolo = p.capogruppo === m.nome ? "⭐ Capogruppo" : "Membro";
        return `<span class="member-party-tag">${p.nome} <em>${ruolo}</em></span>`;
      }).join("")
    : `<span class="quest-none">— nessun party —</span>`;

  // Calcola rango dal numero di sigilli
  const rango = m.sigilli >= 10 ? "⭐ Veterano" : m.sigilli >= 5 ? "🔰 Avventuriero" : "🌱 Recluta";

  return `
    <div class="member-card">
      <div class="member-card-header">
        <span class="member-nome">${m.nome} <span style="font-size:0.72rem;color:var(--text-dim);margin-left:0.4rem">${rango}</span></span>
        <button class="btn-quest-action btn-scioglie" data-member-id="${m.id}">✕ Rimuovi</button>
      </div>
      <div class="member-section">
        <div class="member-section-label">Competenze</div>
        <div class="quest-skills">${competenzeHtml}</div>
      </div>
      <div class="member-section">
        <div class="member-section-label">Sigilli <span class="sigilli-count">${m.sigilli}</span></div>
        <div class="sigilli-row">${sigilliHtml}</div>
      </div>
      <div class="member-section">
        <div class="member-section-label">Quest completate <span class="sigilli-count">${questCompletate.length}</span></div>
        <div class="member-quest-list">${questHtml}</div>
      </div>
      <div class="member-section">
        <div class="member-section-label">Party attivi</div>
        <div class="member-party-list">${partyHtml}</div>
      </div>
    </div>
  `;
}

function renderMemberForm() {
  return `
    <form id="member-form" class="quest-form">
      <div class="form-row">
        <label>Nome</label>
        <input type="text" name="nome" placeholder="Es. Gareth Ironveil" required />
      </div>
      <div class="form-row">
        <label>Competenze</label>
        <input type="text" name="competenze" placeholder="Es. Python, Design, SQL (separate da virgola)" />
      </div>
      <div class="form-actions">
        <button type="submit" class="btn-submit">📜 Registra Membro</button>
      </div>
    </form>
  `;
}

function attachMembersListeners() {
  document.getElementById("toggle-member-form-btn")?.addEventListener("click", () => {
    mostraMemberForm = !mostraMemberForm;
    refreshMembersPanel();
  });

  document.getElementById("btn-consulta-vael")?.addEventListener("click", () => {
    openPanel("search");
  });

  document.querySelectorAll("[data-member-id]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id  = parseInt(btn.dataset.memberId);
      const idx = MEMBERS.findIndex(m => m.id === id);
      if (idx !== -1) MEMBERS.splice(idx, 1);
      refreshMembersPanel();
    });
  });

  const form = document.getElementById("member-form");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      MEMBERS.push({
        id: nextMemberId++,
        nome: data.nome,
        competenze: data.competenze ? data.competenze.split(",").map(s => s.trim()).filter(Boolean) : [],
        sigilli: 0,
        questCompletateIds: []
      });
      mostraMemberForm = false;
      refreshMembersPanel();
    });
  }
}

function refreshMembersPanel() {
  panelContent.innerHTML = renderMembersPanel();
  attachMembersListeners();
}

// ── Render: Party Panel ───────────────────────────────
function renderPartyPanel() {
  const formHtml = mostraPartyForm ? renderPartyForm() : "";
  const listHtml = PARTIES.length
    ? PARTIES.map(renderPartyCard).join("")
    : `<div class="coming-soon">Nessun party ancora formato. Raduna i tuoi alleati.</div>`;

  return `
    <div class="panel-title">⚔ PARTY</div>
    <div class="party-panel-header">
      <span class="party-count">${PARTIES.length} part${PARTIES.length === 1 ? 'y attivo' : 'y attivi'}</span>
      <button class="new-quest-btn" id="toggle-party-form-btn">
        ${mostraPartyForm ? "✕ Annulla" : "+ Forma Party"}
      </button>
    </div>
    ${formHtml}
    <div id="party-list">${listHtml}</div>
  `;
}

function renderPartyCard(p) {
  const quest      = QUESTS.find(q => q.id === p.questId);
  const isAdding   = addingMemberPartyId === p.id;
  const emptySlots = p.slots - p.membri.length;

  const slotsHtml = [
    ...p.membri.map((m, i) => `
      <div class="slot slot-filled">
        <span class="slot-name">${m}</span>
        <button class="slot-remove" data-party="${p.id}" data-idx="${i}">✕</button>
      </div>`),
    ...Array.from({ length: emptySlots }, (_, i) => {
      const isThisSlotActive = isAdding && i === 0;
      return isThisSlotActive
        ? `<div class="slot slot-input">
             <input class="slot-inline-input" id="slot-input-${p.id}" type="text" placeholder="Nome membro..." maxlength="40" />
             <button class="slot-confirm" data-party="${p.id}">✓</button>
             <button class="slot-cancel"  data-party="${p.id}">✕</button>
           </div>`
        : `<div class="slot slot-empty ${i === 0 ? 'slot-add-btn' : ''}" ${i === 0 ? `data-party="${p.id}"` : ''}>
             ${i === 0 ? '<span class="slot-plus">+</span> Aggiungi membro' : '<span class="slot-empty-label">— slot libero —</span>'}
           </div>`;
    })
  ].join("");

  return `
    <div class="party-card">
      <div class="party-header">
        <span class="party-name">${p.nome}</span>
        <button class="btn-quest-action btn-scioglie" data-id="${p.id}">✕ Sciogli</button>
      </div>
      <div class="party-row">
        <span class="party-label">Capogruppo</span>
        <span class="party-capogruppo">⭐ ${p.capogruppo}</span>
      </div>
      <div class="party-row">
        <span class="party-label">Quest assegnata</span>
        <span class="party-quest ${quest ? 'quest-linked' : 'quest-none'}">
          ${quest ? `${QUEST_ICONS[quest.stato]} ${quest.nome}` : '— nessuna —'}
        </span>
      </div>
      <div class="party-slots-label">Membri <span class="slots-count">${p.membri.length}/${p.slots}</span></div>
      <div class="party-slots">${slotsHtml}</div>
    </div>
  `;
}

function renderPartyForm() {
  const questOptions = QUESTS
    .filter(q => q.stato !== "completata")
    .map(q => `<option value="${q.id}">${q.nome}</option>`)
    .join("");

  return `
    <form id="party-form" class="quest-form">
      <div class="form-row">
        <label>Nome Party</label>
        <input type="text" name="nome" placeholder="Es. Fratellanza della Lama Silenziosa" required />
      </div>
      <div class="form-row">
        <label>Capogruppo</label>
        <input type="text" name="capogruppo" placeholder="Nome del leader" required />
      </div>
      <div class="form-row">
        <label>Quest assegnata</label>
        <select name="questId">
          <option value="">— nessuna —</option>
          ${questOptions}
        </select>
      </div>
      <div class="form-actions">
        <button type="submit" class="btn-submit">⚔ Forma il Party</button>
      </div>
    </form>
  `;
}

// ── Render: Quest Board ────────────────────────────────
function renderQuestBoard() {
  const tabs = [
    { id: "aperta",     label: "Aperte" },
    { id: "in-corso",   label: "In Corso" },
    { id: "completata", label: "Completate" },
  ];

  const tabsHtml   = tabs.map(t =>
    `<button class="tab-btn ${t.id === filtroAttivo ? 'active' : ''}" data-filter="${t.id}">${t.label}</button>`
  ).join("");

  const questFiltrate = QUESTS.filter(q => q.stato === filtroAttivo);
  const questsHtml    = questFiltrate.length
    ? questFiltrate.map(renderQuestCard).join("")
    : `<div class="coming-soon">Nessuna quest in questa categoria.</div>`;

  const adviceHtml = vaelQuestLoading
    ? `<div class="vael-advice-box vael-loading"><span class="chat-loading">✦ Vael sta analizzando le priorità...</span></div>`
    : vaelQuestAdvice
      ? `<div class="vael-advice-box">
           <div class="vael-advice-header">
             <span class="vael-advice-title">✦ Vael consiglia</span>
             <button class="vael-refresh-btn" id="vael-refresh">↻ Aggiorna</button>
           </div>
           <div class="vael-advice-text">${vaelQuestAdvice}</div>
         </div>`
      : "";

  const formHtml = mostraForm ? renderQuestForm() : "";

  return `
    <div class="panel-title">📜 QUEST BOARD</div>
    ${adviceHtml}
    <div class="quest-board-header">
      <div class="quest-tabs">${tabsHtml}</div>
      <button class="new-quest-btn" id="toggle-form-btn">
        ${mostraForm ? "✕ Annulla" : "+ Nuova Quest"}
      </button>
    </div>
    ${formHtml}
    <div id="quest-list">${questsHtml}</div>
  `;
}

function renderQuestCard(q) {
  const badgeClass = { "aperta": "badge-open", "in-corso": "badge-in-corso", "completata": "badge-completata" }[q.stato];
  const badgeLabel = { "aperta": "APERTA",     "in-corso": "IN CORSO",       "completata": "COMPLETATA"       }[q.stato];
  const dotClass   = { "aperta": "badge-dot-open", "in-corso": "badge-dot-in-corso", "completata": "badge-dot-completata" }[q.stato];

  const skillsHtml = q.competenze.map(s => `<span class="skill-tag">${s}</span>`).join("");
  const vaelBadge  = q.fromVael ? `<span class="vael-quest-badge">✦ Vael</span>` : "";
  const rewardHtml = renderRewardSigilli(q.ricompensa);

  return `
    <div class="quest-card ${q.fromVael ? 'quest-card-vael' : ''}">
      <div class="quest-header">
        <span class="quest-name">${QUEST_ICONS[q.stato]} ${q.nome}</span>
        <div class="quest-badges">
          ${vaelBadge}
          <span class="quest-badge ${badgeClass}">
            <span class="badge-dot ${dotClass}"></span>${badgeLabel}
          </span>
        </div>
      </div>
      <div class="quest-row"><span class="quest-label">Descrizione</span>   <span class="quest-value">${q.descrizione}</span></div>
      <div class="quest-row"><span class="quest-label">Obiettivo</span>      <span class="quest-value">${q.obiettivo}</span></div>
      <div class="quest-row"><span class="quest-label">Competenze</span>     <span class="quest-value quest-skills">${skillsHtml}</span></div>
      <div class="quest-row"><span class="quest-label">Risultato atteso</span><span class="quest-value">${q.risultato}</span></div>
      <div class="quest-card-footer">
        ${rewardHtml}
        ${q.stato === "aperta"   ? `<button class="btn-quest-action btn-accetta"  data-id="${q.id}">⚔ Accetta Quest</button>` : ""}
        ${q.stato === "in-corso" ? `<button class="btn-quest-action btn-completa" data-id="${q.id}">✓ Completa Quest</button>` : ""}
      </div>
    </div>
  `;
}

// ── Render: Form Nuova Quest ──────────────────────────
function renderQuestForm() {
  return `
    <form id="quest-form" class="quest-form">
      <div class="form-row"><label>Nome Quest</label>
        <input type="text" name="nome" placeholder="Es. Conquista della Torre Nord" required /></div>
      <div class="form-row"><label>Descrizione</label>
        <textarea name="descrizione" rows="2" placeholder="Descrivi la missione..." required></textarea></div>
      <div class="form-row"><label>Obiettivo</label>
        <input type="text" name="obiettivo" placeholder="Risultato misurabile da raggiungere" required /></div>
      <div class="form-row"><label>Competenze richieste</label>
        <input type="text" name="competenze" placeholder="Es. JavaScript, Design, SQL (separate da virgola)" /></div>
      <div class="form-row"><label>Risultato atteso</label>
        <input type="text" name="risultato" placeholder="Come si riconosce il successo?" required /></div>
      <div class="form-row"><label>Ricompensa</label>
        <input type="text" name="ricompensa" placeholder="Es. 2 Sigilli d'Oro + Titolo" /></div>
      <div class="form-actions">
        <button type="submit" class="btn-submit">⚔ Pubblica Quest</button>
      </div>
    </form>
  `;
}

// ── Render: Coming Soon ────────────────────────────────
function renderComingSoon(titolo, msg) {
  return `
    <div class="panel-title">${titolo}</div>
    <div class="coming-soon">${msg}</div>
  `;
}

// ── Logica Overlay ────────────────────────────────────
const overlay      = document.getElementById("overlay");
const panelContent = document.getElementById("panel-content");

function openPanel(tipo) {
  const renderFn = PANELS[tipo];
  if (!renderFn) return;
  if (tipo === "quests")  { mostraForm = false; vaelQuestAdvice = null; }
  if (tipo === "party")   mostraPartyForm = false;
  if (tipo === "members") mostraMemberForm = false;
  panelContent.innerHTML = renderFn();
  overlay.classList.remove("hidden");
  if (tipo === "quests")  { attachQuestBoardListeners(); fetchVaelQuestAdvice(); }
  else if (tipo === "party")   attachPartyListeners();
  else if (tipo === "members") attachMembersListeners();
  else if (tipo === "search")  { attachVaelChatListeners(); scrollChatBottom(); document.getElementById("chat-input")?.focus(); }
  else attachTabListeners();
}

function closePanel() {
  overlay.classList.add("hidden");
}

// ── Quest Board Listeners ─────────────────────────────
function attachQuestBoardListeners() {
  document.getElementById("vael-refresh")?.addEventListener("click", () => fetchVaelQuestAdvice());

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => { filtroAttivo = btn.dataset.filter; refreshQuestBoard(); });
  });

  document.getElementById("toggle-form-btn")?.addEventListener("click", () => {
    mostraForm = !mostraForm;
    refreshQuestBoard();
  });

  document.querySelectorAll(".btn-quest-action").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      const q  = QUESTS.find(q => q.id === id);
      if (!q) return;
      if (btn.classList.contains("btn-accetta"))  q.stato = "in-corso";
      if (btn.classList.contains("btn-completa")) {
        q.stato = "completata";
        // Assegna sigilli ai membri dei party che hanno questa quest
        PARTIES.forEach(p => {
          if (p.questId === q.id) {
            const ricompensaMatch = q.ricompensa.match(/(\d+)\s+Sigill[io]/i);
            const bonus = ricompensaMatch ? parseInt(ricompensaMatch[1]) : 1;
            [...p.membri, p.capogruppo].forEach(nome => {
              const m = MEMBERS.find(m => m.nome === nome);
              if (m) { m.sigilli += bonus; m.questCompletateIds.push(q.id); }
            });
          }
        });
      }
      refreshQuestBoard();
    });
  });

  const form = document.getElementById("quest-form");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      QUESTS.push({
        id: nextId++,
        nome: data.nome,
        stato: "aperta",
        descrizione: data.descrizione,
        obiettivo: data.obiettivo,
        competenze: data.competenze ? data.competenze.split(",").map(s => s.trim()).filter(Boolean) : [],
        risultato: data.risultato,
        ricompensa: data.ricompensa || "—"
      });
      filtroAttivo = "aperta";
      mostraForm   = false;
      refreshQuestBoard();
    });
  }
}

function refreshQuestBoard() {
  panelContent.innerHTML = renderQuestBoard();
  attachQuestBoardListeners();
}

async function fetchVaelQuestAdvice() {
  vaelQuestLoading = true;
  vaelQuestAdvice  = null;
  if (vaelGeneratedQuestId !== null) {
    const idx = QUESTS.findIndex(q => q.id === vaelGeneratedQuestId);
    if (idx !== -1) QUESTS.splice(idx, 1);
    vaelGeneratedQuestId = null;
  }
  refreshQuestBoard();

  const aperte  = QUESTS.filter(q => q.stato === "aperta").map(q => `"${q.nome}" (competenze: ${q.competenze.join(", ")})`).join("; ") || "nessuna";
  const inCorso = QUESTS.filter(q => q.stato === "in-corso").map(q => `"${q.nome}"`).join(", ") || "nessuna";
  const context = `Quest aperte: ${aperte}. Quest in corso: ${inCorso}.`;

  try {
    const data = await window.Vael.questAdvice(context);

    if (data.quest) {
      const newQuest = {
        id: nextId++,
        nome: data.quest.nome,
        stato: "aperta",
        descrizione: data.quest.descrizione,
        obiettivo: data.quest.obiettivo,
        competenze: Array.isArray(data.quest.competenze) ? data.quest.competenze : [],
        risultato: data.quest.risultato,
        ricompensa: data.quest.ricompensa || "—",
        fromVael: true
      };
      QUESTS.unshift(newQuest);
      vaelGeneratedQuestId = newQuest.id;
    }
    vaelQuestAdvice = data.advice || "✦ Analisi completata.";
  } catch {
    vaelQuestAdvice = "⚠ Connessione con i piani astrali interrotta.";
  }

  vaelQuestLoading = false;
  filtroAttivo     = "aperta";
  refreshQuestBoard();
}

// ── Party Listeners ───────────────────────────────────
function attachPartyListeners() {
  document.getElementById("toggle-party-form-btn")?.addEventListener("click", () => {
    mostraPartyForm = !mostraPartyForm;
    refreshPartyPanel();
  });

  document.querySelectorAll(".btn-scioglie").forEach(btn => {
    btn.addEventListener("click", () => {
      const id  = parseInt(btn.dataset.id);
      const idx = PARTIES.findIndex(p => p.id === id);
      if (idx !== -1) PARTIES.splice(idx, 1);
      addingMemberPartyId = null;
      refreshPartyPanel();
    });
  });

  document.querySelectorAll(".slot-add-btn").forEach(slot => {
    slot.addEventListener("click", () => {
      addingMemberPartyId = parseInt(slot.dataset.party);
      refreshPartyPanel();
      document.getElementById(`slot-input-${addingMemberPartyId}`)?.focus();
    });
  });

  document.querySelectorAll(".slot-confirm").forEach(btn => {
    btn.addEventListener("click", () => {
      const id    = parseInt(btn.dataset.party);
      const input = document.getElementById(`slot-input-${id}`);
      const nome  = input?.value.trim();
      if (nome) {
        const p = PARTIES.find(p => p.id === id);
        if (p && p.membri.length < p.slots) p.membri.push(nome);
      }
      addingMemberPartyId = null;
      refreshPartyPanel();
    });
  });

  document.querySelectorAll(".slot-cancel").forEach(btn => {
    btn.addEventListener("click", () => { addingMemberPartyId = null; refreshPartyPanel(); });
  });

  document.querySelectorAll(".slot-inline-input").forEach(input => {
    input.addEventListener("keydown", e => {
      if (e.key === "Enter")  { e.preventDefault(); input.closest(".slot-input").querySelector(".slot-confirm").click(); }
      if (e.key === "Escape") { addingMemberPartyId = null; refreshPartyPanel(); }
    });
  });

  document.querySelectorAll(".slot-remove").forEach(btn => {
    btn.addEventListener("click", () => {
      const id  = parseInt(btn.dataset.party);
      const idx = parseInt(btn.dataset.idx);
      const p   = PARTIES.find(p => p.id === id);
      if (p) p.membri.splice(idx, 1);
      addingMemberPartyId = null;
      refreshPartyPanel();
    });
  });

  const form = document.getElementById("party-form");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      PARTIES.push({
        id: nextPartyId++,
        nome: data.nome,
        capogruppo: data.capogruppo,
        slots: 5,
        membri: [],
        questId: data.questId ? parseInt(data.questId) : null
      });
      mostraPartyForm = false;
      refreshPartyPanel();
    });
  }
}

function refreshPartyPanel() {
  panelContent.innerHTML = renderPartyPanel();
  attachPartyListeners();
}

function attachTabListeners() { attachQuestBoardListeners(); }

// ── Event Listeners globali ───────────────────────────
document.querySelectorAll(".zone").forEach(zone => {
  zone.addEventListener("click", () => openPanel(zone.dataset.panel));
});

document.getElementById("close-btn").addEventListener("click", closePanel);

overlay.addEventListener("click", e => { if (e.target === overlay) closePanel(); });

document.addEventListener("keydown", e => { if (e.key === "Escape") closePanel(); });
