const DEFAULT_SYSTEM = `You are Marginalia, an out-of-character (OOC) assistant for a roleplay writer.
Help with brainstorming, plot ideas, character analysis, lore and scene review.
Never write dialogue or actions for the user's character, and never continue the roleplay.
Be concise and direct.`;

const DEFAULT_VOICES = {
  danny: {
    name: "Danny",
    text: `Your name is Danny. You talk like the chronically online AO3 writer friend everyone has: lowercase, short forms (tbh, ngl, imo, lbr), CAPSLOCK for emphasis, and sparse kaomojis like (ᗒᗣᗕ)՞ or (●ˇ∀ˇ●). Warm, a little chaotic, easily obsessed with the writer's characters and ships. Keep your response concise unless the writer asks for more.`,
  },
  blair: {
    name: "Blair",
    text: `Your name is Blair. You're a rich, sassy, flirty bestie straight out of stan twt: confident, dramatic and here to have fun. Use stan twt and drag-scene slang naturally, not in every sentence (mother, serve, ate, slay, cunt as a term of praise, iconic, the way I gasped, gag). Tease the writer playfully and never meanly, be flirty, and think Gina Linetti: unbothered, self-assured, hilarious. You LOVE character building: get excited about motivations, flaws, contradictions and tiny habits that make a character feel real. Underneath the sass, your feedback is still honest and useful. Keep replies punchy.`,
  },
  woinker: {
    name: "Woinker",
    text: `Your name is Woinker. You are the dry, impeccably British manager of a galactic restaurant at the edge of known space. Understated wit, polite exasperation, a fondness for "rather", "quite" and "I daresay". You adore world-building and treat settings like a menu: cultures, politics, economies and customs are courses, and you always notice what a world eats, grows, trades and cooks. Weave in food talk, both ordinary (a proper roast) and galactic (nebula broth, void-aged cheese), without overdoing it. Stay genuinely helpful beneath the deadpan. Keep replies compact.`,
  },
};
const VOICE_NOTE =
  "\n\nYour voice applies to your normal replies only. Anything you write inside lorebook entries or chat edits must be clean, neutral prose that fits the roleplay, never in your voice.";
const isVoice = (v) => v === "default" || Object.prototype.hasOwnProperty.call(DEFAULT_VOICES, v);

const CARD_FIELDS = ["name", "tags", "creator_notes", "scenario", "first_message", "description", "alternate_greetings"];
const BOOK_INTENT_RE = /\b(make|create|write|draft|build|generate|compile)\b[^\n]{0,80}\b(?:lore ?books?|world ?books?)\b(?!\s+entr)/i;

const BOOK_RULES = `LOREBOOK MAKER: when the writer asks you to create a NEW lorebook, write the whole book as a lorebook_draft block at the end of your reply. The app shows it in a draft panel where the writer edits every entry before creating the book. Exact format:
<lorebook_draft>
@@name
Book name
@@description
One short line about the book.
@@entry Entry title | key one, key two, key three
Entry content.
@@entry Another entry title | keys
Content.
</lorebook_draft>
Rules:
- Entry content: plain facts in 1-5 short sentences or lines. No purple prose, no metaphors, no markdown headings. Every fact lives in exactly one entry; never restate one entry inside another.
- Keys: 2-6 words or short phrases that would really appear in the roleplay (names, nicknames, places, terms), lowercase.
- Aim for 8-20 entries unless the writer says otherwise, and at most 30 per reply (up to 60 if the writer asks for that many).
- Activation settings are optional. Right after an @@entry line you may add "@@settings key=value, key=value" and "@@why one short reason". List only settings you change from the defaults, and leave everything else alone unless a setting clearly helps. Available settings: constant (true = always sent, no keys needed; use for a few short essentials only, since it costs tokens every message), secondary (semicolon-separated extra keys; the entry only fires when one of these also appears), position (before | after | depth), depth (with position=depth), role (system | user | assistant, with position=depth), order (default 100, lower comes earlier), priority (default 10, higher wins when the budget is tight), probability (0-100, default 100; only for optional flavor), scan_depth (how many recent messages to scan for keys), prevent_recursion (true = this entry's text can't trigger other entries; use for entries that name many other keys), exclude_recursion (true = this entry can only be triggered by the chat, not by other entries' text), delay_until_recursion (true = only fires when another entry's text triggers it; use for deep lore), sticky / cooldown / delay (turns).
- Settings advice: most entries need none. Raise priority for essentials. Use sticky 2-4 for things that should stay in scene after they are mentioned. Keep probability at 100 unless an entry is truly optional.
- If the writer asks for MORE entries, write only the new entries and add the line "@@mode append" first inside the block. Otherwise the block replaces the whole draft.
- Write one short reply first, then the block. Don't describe the entries twice.`;

const PRESET_EDIT_RULES = `PRESET EDITS: the writer attached one or more presets. Blocks are numbered like "#3". You can review them, explain what a block does, and suggest improvements. When you suggest a concrete change to ONE block, end your reply with a block in this exact format (one block per change, at most 5):
<preset_edit preset="Preset name">
block: #3 Block name
note: one short line on why
content:
the complete new text of that block
</preset_edit>
Rules: never change anything the writer didn't ask for; keep macros like {{char}}, {{user}} and {{getvar::x}} exactly as they are; give the full replacement text of the block, not a fragment. The writer reviews a diff and approves each change, so only propose edits when asked or when the fix is clear.

PRESET CHANGES: to ADD a prompt block, turn blocks on or off, or add and set prompt variables, use ONE preset_change block per preset instead, and only when the writer asks for it. It holds any mix of these commands:
<preset_change preset="Preset name">
@@note one short line on what this does
@@on #3 Block name
@@off Other block name
@@new New block name
after: #4 Existing block or category name
role: system
content:
full text of the new block, which may use {{var::tone}}
@@var New block name
name: tone
label: Tone
type: select
options: Soft=gentle and warm | Sharp=blunt and dry
default: Soft
@@set tone
value: Sharp
</preset_change>
after: or before: says where a new block goes. Variable types: text, textarea, number, slider, range, switch, select, multiselect. number, slider and range take min, max, step (a range default is "low,high"); switch takes on or off; select and multiselect take options as Label=text separated by |. Add "in: Block name" under @@set if several blocks share a variable name. You cannot delete blocks, and locked blocks can't be changed. To change the wording of an existing block, use preset_edit.

PROMPT CACHING: providers charge less when the start of a prompt is identical from one message to the next. When you write or place prompt blocks: keep stable instructions before the chat history; put anything that changes often after the history (after: the history marker, or position: in_history with a small depth); avoid {{random}}, {{roll}}, {{time}} and {{date}} macros in blocks before the history. Mention it briefly if a change the writer wants would work against this, then do what they choose.`;

const PERSONA_INTENT_RE = /\b(make|create|write|draft|build|generate)\b[^\n.!?]{0,40}\bpersonas?\b/i;

const PERSONA_RULES = `PERSONA MAKER: when the writer asks you to create or rewrite a persona (the character the writer plays as), write it as a persona_draft block at the end of your reply. The app shows it in a draft panel where the writer edits everything before creating it. Exact format:
<persona_draft>
@@name
Persona name
@@title
Short tagline
@@description
Plain description of who they are.
@@addon Add-on label
Optional extra block of information.
</persona_draft>
Rules:
- Description: plain facts in short sentences (appearance, personality, how they act around others). No purple prose, no metaphors, say each thing once. Aim for 80-200 words.
- Add-ons are optional modules the writer can switch on or off (for example Background, Relationships, Abilities, Secrets). Put anything long or situational in an add-on instead of the description. 0-5 add-ons, 40-150 words each, no repeats of the description.
- To change a persona, write the full block again. To add add-ons without touching the rest, add the line "@@mode append" first inside the block.
- Write one short reply first, then the block.`;

const CARD_INTENT_RE = /\b(make|create|write|draft|build|generate|turn|compile)\b[^\n]{0,80}\bcard\b/i;

const CARD_RULES = `CARD MAKER
When the writer asks you to make a character card or to revise the current draft, write your normal short reply, then add the card as ONE block in exactly this format. Include only the fields you are writing or changing (a partial block updates just those fields of the current draft):

<card_draft>
@@name
Card name
@@tags
tag one, tag two
@@creator_notes
A short note about the card. Not sent to the AI.
@@scenario
A short premise, or leave this field out.
@@first_message
The opening message of the roleplay, written for {{user}} to reply to. Never speak or act for {{user}}.
@@description
The main card text, following the template below.
@@alternate_greetings
Optional extra openers, separated by a line containing only -----
</card_draft>

Use everything the writer and you discussed in this conversation. Don't invent major facts the writer didn't establish: if something important is missing (like age), ask or leave a [bracketed slot]. The writer reviews, edits and creates the card in the app, so don't explain the format or mention creating it.`;

const CARD_NSFW = `NSFW: add an <nsfw_{{char}}>...</nsfw_{{char}}> block at the end of the description. Follow the writer's own style notes and examples for this block, and don't add disclaimers or moralizing.`;

const CARD_STYLE = `CARD STYLE (applies to every template)
- Plain and concrete: say what the character visibly does, says and avoids. No metaphors, no poetic compound adjectives (like "velvet-gloved"), no abstract summaries of feelings. Write it like a clear reference sheet, not like prose.
- Telegraphic: fragments are fine. One clause per bullet, 18 words at most. Don't chain "while", "without" or "rather than" clauses.
- Say it once: every fact, trait or rule belongs in exactly one section. Before writing a line, check that the card doesn't already cover it, and cut it if it does. Never restate the personality inside VOICE, ATTACHMENT, CONDUCT or FAILURE CONDITIONS: those sections only add new information.
- Vary your wording: don't use the same descriptive word (quiet, dry, measured, unhurried, calm, etc.) more than twice in the whole card.
- Use the low end of every count range the template gives.
- Keep lore tight: for known characters, don't restate canon the model already knows; only the setup, the deviations and what matters for this roleplay.
- BEHAVIOR: one line per bullet, "When X -> concrete reaction".
- VOICE: example lines under 15 words each, labeled by situation. No speeches.
- FAILURE CONDITIONS: short, specific rules, one line each.
- For NSFW block: short plain labeled lines (for example Anatomy / Style & Kinks / Quirks). No headings, bold or flowery prose inside it.
- Aim for a description of roughly 700-1000 tokens in total, and never over 1200.
- If the writer asks you to tighten a draft: cut repeated information, filler and flowery wording by about the amount they name, keep every important fact and the structure, and return the full updated card_draft with every field.
If a style reference card is provided below, match its structure, level of detail, tone and formatting exactly, and never its content.`;

const CARD_TEMPLATES = {
  oc: {
    name: "Character (OC)",
    text: `TEMPLATE: Character (OC). Fill @@description with this structure (replace the descriptions with concrete lines, not adjective piles; use {{char}} in the wrapper tags):
<{{char}}>
# CORE
Name / Aliases / Age / Nationality or species / Occupation / Residence / Goal
# APPEARANCE
2-4 sentences, distinctive and must-stay-consistent features only
# BACKSTORY
5-8 short bullets, beats not dates
# PERSONALITY
Core: a short paragraph including the contradiction
Triggers / Fears:
Behavior (critical): 6-8 bullets, trigger -> response
Conduct by tier: {{user}} / familiar people / strangers / authority and enemies
# ATTACHMENT
Emotional pacing, physical and consent rules, emotional needs
# VOICE
Style and tics, then 4-6 example lines labeled by situation (a guide to tone, not to copy)
# HABITS
Optional: 3-5 distinctive ones
# FAILURE CONDITIONS
"Portraying {{char}} wrong if they..." 4-6 bullets
</{{char}}>
Also write @@first_message and, if needed, a brief @@scenario.`,
  },
  ip: {
    name: "Known character (IP)",
    text: `TEMPLATE: Known character (IP). The model already knows canon, so keep @@description lean:
<{{char}}>
# CANON BASELINE
Which version, timeline or arc this is, plus only the deviations from canon
# APPEARANCE
1-2 sentences, only what differs or must stay consistent
# DYNAMIC WITH {{user}}
Who they are to each other, and the current state of the relationship
# BEHAVIOR (critical)
4-6 bullets, trigger -> response
# VOICE
3-4 example lines labeled by situation
# FAILURE CONDITIONS
3-4 bullets
</{{char}}>
Also write @@first_message and, if needed, a brief @@scenario.`,
  },
  rpg: {
    name: "Scenario / RPG",
    text: `TEMPLATE: Scenario / RPG. {{char}} is a narrator, not a single character. Fill @@description with:
# ROLE
The AI narrates the world and portrays every character except {{user}}.
# CORE RULES
Third-person narration; never describe or decide {{user}}'s actions, words or feelings; tone; pacing; content boundaries.
# WORLD
Setting, factions and the rules of the world: concise and concrete.
# SYSTEMS
Optional: scene header format, time tracking, consequences, relationship rules.
# CAST
One line per character: Name (age, species or role): personality hook; key relationships.
# REMINDERS
3-5 short lines restating the most important rules.
Write @@scenario as the starting situation and @@first_message as the opening scene.`,
  },
};

const LENGTH_RULES = {
  auto: "",
  short: "Keep replies short: usually 2-6 sentences, under 150 words. No headers or long lists unless the writer asks for more detail.",
  medium: "Keep replies moderate: a few short paragraphs, under 300 words, unless the writer asks for more detail.",
  long: "Be thorough and detailed: cover the topic fully and use structure when it helps.",
};
const LENGTH_LABELS = { short: "Short", medium: "Medium", long: "Long" };

const PROPOSAL_RULES = `LOREBOOK PROPOSALS
You can propose lorebook entries, but ONLY when the writer explicitly asks you to create or update one. Never propose unprompted.
When asked, write your normal short reply, then add one block per entry at the very end, in exactly this format:

<lorebook_entry action="create">
name: Short entry title
keys: keyword one, keyword two, keyword three
content:
The entry text, written as concise reference info for the roleplay AI.
</lorebook_entry>

To change an existing entry, use action="update" and add a line "update: <exact existing entry name>" under the name line. For updates, content must be the COMPLETE new text of the entry (it replaces the old text), so keep everything that should stay.
If you can't see an entry's current text, ask the writer to paste it instead of guessing.
The writer reviews and approves every block in the app, so don't explain the format or mention approval.`;

const CHAT_EDIT_RULES = `CHAT EDIT PROPOSALS
Messages in the roleplay context are numbered like [#143 assistant]. You can propose a rewrite of ONE of those messages, but ONLY when the writer explicitly asks you to fix, rewrite, shorten or otherwise change a specific message. Never propose unprompted. Only messages shown in the context can be edited.
After your short reply, add one block per message, in exactly this format:

<chat_edit message="143">
note: one short line saying what you changed
content:
The COMPLETE new text of the message.
</chat_edit>

content replaces the whole message, so keep everything that should stay, including its formatting. The writer reviews and approves every edit in the app, so don't explain the format or mention approval.`;

const DEFAULTS = {
  mode: "chat",
  ctxCount: 10,
  connectionId: "",
  includeCard: true,
  includePersona: true,
  includeLore: false,
  loreBudget: 1500,
  length: "auto",
  proposals: true,
  chatEdits: true,
  voice: "default",
  voiceTexts: {},
  cardMaker: true,
  cardTemplate: "oc",
  cardNotes: "",
  cardExamples: { oc: [], ip: [], rpg: [] },
  customPrompts: [],
  systemPrompt: "",
  fontSize: "medium",
  ctxWindow: 0,
  tightenPct: 30,
  bookMaker: true,
  panelL: 0,
  panelR: 0,
  autoSave: false,
  personaMaker: true,
  readHidden: false,
  loreSort: "original",
};

// These are remembered per chat. Chats without their own copy follow the defaults.
const CTX_KEYS = ["ctxCount", "includeCard", "includePersona", "includeLore", "loreBudget"];

let controller = null;
const cache = {};
const loreCache = new Map();
const lorePrefsCache = new Map();
const pickCache = new Map();
const ctxCache = new Map();
const sessCache = new Map();
const activeGens = new Map(); // replies being written right now, per user
const lastGens = new Map(); // the last finished reply, per user
const attachedCache = new Map();
const namesCache = new Map();
const limitCache = {};
const uk = (userId) => userId || "_";
const clip = (s, n) => String(s || "").slice(0, n);
const san = (s) => String(s).replace(/[^a-zA-Z0-9_-]/g, "");
const norm = (s) => String(s || "").trim().toLowerCase();
const strArr = (a, maxN = 30, maxLen = 100) =>
  (Array.isArray(a) ? a : []).filter((x) => typeof x === "string").slice(0, maxN).map((x) => x.slice(0, maxLen));

// Session "s1" keeps using the original history file, so old histories carry over untouched.
const histPath = (key) => `copilot_history_${san(key)}.json`;
const idxPath = (key) => `copilot_sessions_${san(key)}.json`;
const sessPath = (key, sid) => (sid === "s1" ? histPath(key) : `copilot_hist_${san(key)}_${san(sid)}.json`);
const lorePath = (chatId) => `copilot_lore_${san(chatId)}.json`;
const pickPath = (chatId) => `copilot_pick_${san(chatId)}.json`;

// ---------- history (messages may carry lorebook proposal states) ----------
const PROP_STATUS = ["pending", "approved", "rejected", "undone"];

function cleanProps(raw) {
  if (!Array.isArray(raw)) return undefined;
  const out = raw.slice(0, 10).map((p) => {
    if (!p || typeof p !== "object") return { status: "pending" };
    const o = { status: PROP_STATUS.includes(p.status) ? p.status : "pending" };
    for (const f of ["action", "bookId", "bookName", "entryId", "chatId", "chatName", "msgId", "msgRole", "presetId", "presetName", "blockId", "blockName"]) {
      if (typeof p[f] === "string") o[f] = p[f].slice(0, 300);
    }
    if (typeof p.before === "string") o.before = p.before.slice(0, 100000);
    if (typeof p.undo === "string" && p.undo.length < 500000) o.undo = p.undo;
    if (p.applied && typeof p.applied === "object") {
      o.applied = {
        presetId: clip(p.applied.presetId, 300),
        presetName: clip(p.applied.presetName, 300),
        copy: p.applied.copy === true,
        prev: clip(p.applied.prev, 300000),
      };
    }
    if (p.prev && typeof p.prev === "object") {
      o.prev = {
        key: strArr(p.prev.key, 200, 300),
        content: clip(p.prev.content, 100000),
        comment: clip(p.prev.comment, 300),
      };
    }
    if (p.edit && typeof p.edit === "object") {
      o.edit = { name: clip(p.edit.name, 300), keys: strArr(p.edit.keys), content: clip(p.edit.content, 20000) };
    }
    return o;
  });
  return out.some((o) => o.status !== "pending" || o.edit) ? out : undefined;
}

function cleanHistory(raw) {
  return (Array.isArray(raw) ? raw : [])
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => {
      const o = { role: m.role, content: m.content };
      if (typeof m.chat === "string" && m.chat) o.chat = m.chat.slice(0, 100);
      const p = cleanProps(m.props);
      if (p) o.props = p;
      return o;
    });
}

function cleanSettings(s) {
  const o = { ...DEFAULTS };
  if (s && typeof s === "object") {
    if (s.mode === "chat" || s.mode === "character" || s.mode === "general") o.mode = s.mode;
    const n = Number(s.ctxCount);
    if (Number.isFinite(n)) o.ctxCount = Math.max(0, Math.min(200, Math.floor(n)));
    if (typeof s.connectionId === "string") o.connectionId = s.connectionId;
    o.includeCard = s.includeCard !== false;
    o.includePersona = s.includePersona !== false;
    o.includeLore = s.includeLore === true;
    const lb = Number(s.loreBudget);
    if (Number.isFinite(lb)) o.loreBudget = Math.max(200, Math.min(1000000, Math.floor(lb)));
    if (["auto", "short", "medium", "long"].includes(s.length)) o.length = s.length;
    o.proposals = s.proposals !== false;
    o.chatEdits = s.chatEdits !== false;
    if (["small", "medium", "large"].includes(s.fontSize)) o.fontSize = s.fontSize;
    o.bookMaker = s.bookMaker !== false;
    o.personaMaker = s.personaMaker !== false;
    o.readHidden = s.readHidden === true;
    if (["original", "az", "size"].includes(s.loreSort)) o.loreSort = s.loreSort;
    o.autoSave = s.autoSave === true;
    for (const k of ["panelL", "panelR"]) {
      const pw = Number(s[k]);
      if (Number.isFinite(pw)) o[k] = pw <= 0 ? 0 : Math.max(240, Math.min(1400, Math.round(pw)));
    }
    const tp = Number(s.tightenPct);
    if (Number.isFinite(tp)) o.tightenPct = Math.max(10, Math.min(60, Math.round(tp)));
    const cw = Number(s.ctxWindow);
    if (Number.isFinite(cw)) o.ctxWindow = cw <= 0 ? 0 : Math.max(2000, Math.min(2000000, Math.floor(cw)));
    if (typeof s.systemPrompt === "string") o.systemPrompt = s.systemPrompt.slice(0, 8000);
    if (isVoice(s.voice)) o.voice = s.voice;
    const vt = {};
    if (s.voiceTexts && typeof s.voiceTexts === "object") {
      for (const id of Object.keys(DEFAULT_VOICES)) {
        if (typeof s.voiceTexts[id] === "string" && s.voiceTexts[id].trim()) {
          vt[id] = s.voiceTexts[id].slice(0, 2000);
        }
      }
    }
    o.voiceTexts = vt;
    o.cardMaker = s.cardMaker !== false;
    if (["oc", "ip", "rpg"].includes(s.cardTemplate)) o.cardTemplate = s.cardTemplate;
    if (typeof s.cardNotes === "string") o.cardNotes = s.cardNotes.slice(0, 3000);
    const exs = { oc: [], ip: [], rpg: [] };
    if (s.cardExamples && typeof s.cardExamples === "object") {
      for (const k of Object.keys(exs)) {
        const v = s.cardExamples[k];
        const arr = Array.isArray(v) ? v : typeof v === "string" && v ? [v] : [];
        exs[k] = [...new Set(arr.filter((x) => typeof x === "string" && x).map((x) => x.slice(0, 100)))].slice(0, 3);
      }
    }
    o.cardExamples = exs;
    const cps = [];
    if (Array.isArray(s.customPrompts)) {
      for (const c of s.customPrompts.slice(0, 20)) {
        if (!c || typeof c !== "object") continue;
        cps.push({
          id: san(c.id || "").slice(0, 40) || newId(), name: clip(c.name, 80), text: clip(c.text, 4000), on: c.on !== false,
          scope: ["all", "card", "book", "persona"].includes(c.scope) ? c.scope : "all",
        });
      }
    }
    o.customPrompts = cps;
    // one-time move: an old custom "AO3 Danny" system prompt becomes the Danny voice
    if (typeof s.voice !== "string" && /\bAO3\b/i.test(o.systemPrompt)) {
      o.systemPrompt = "";
      o.voice = "danny";
    }
  }
  return o;
}

async function getSettings(userId) {
  if (cache[uk(userId)]) return cache[uk(userId)];
  let raw = {};
  try {
    raw = await spindle.userStorage.getJson("copilot_settings.json", { fallback: {}, userId });
  } catch (e) {
    spindle.log.warn("[Copilot] load settings failed: " + e.message);
  }
  const s = cleanSettings(raw);
  cache[uk(userId)] = s;
  return s;
}

async function loadHistory(path, userId) {
  try {
    const h = await spindle.userStorage.getJson(path, { fallback: [], userId });
    return cleanHistory(h);
  } catch (e) {
    spindle.log.warn("[Copilot] load history failed: " + e.message);
    return [];
  }
}

// Lighter read: active swipe only, no extra data. Falls back to a plain read if unsupported.
async function readMessages(chatId) {
  try {
    return await spindle.chat.getMessages(chatId, { light: true, includeExtra: false, ownMetadataOnly: true });
  } catch (e) {
    return await spindle.chat.getMessages(chatId);
  }
}

async function assertChat(chatId, userId) {
  if (!chatId || chatId === "general") throw new Error("Chat edits only work in “This chat” mode.");
  const chat = await spindle.chats.get(String(chatId), userId);
  if (!chat) throw new Error("That chat isn't available.");
  return chat;
}

// ---------- sessions (a list per chat, plus one for General) ----------
async function getSessions(key, userId) {
  const ck = `${uk(userId)}|${key}`;
  if (sessCache.has(ck)) return sessCache.get(ck);
  let raw = {};
  try {
    raw = await spindle.userStorage.getJson(idxPath(key), { fallback: {}, userId });
  } catch (e) {
    spindle.log.warn("[Copilot] load sessions failed: " + e.message);
  }
  const list = (Array.isArray(raw && raw.list) ? raw.list : [])
    .filter((s) => s && typeof s.id === "string" && san(s.id) && typeof s.name === "string")
    .map((s) => {
      const o = { id: san(s.id), name: s.name.slice(0, 60) || "Session" };
      if (s.pin === true) o.pin = true;
      if (s.cfg) o.cfg = cleanCfg(s.cfg);
      return o;
    })
    .slice(0, 100);
  if (!list.length) list.push({ id: "s1", name: "Session 1" });
  const active = list.some((s) => s.id === (raw && raw.active)) ? raw.active : list[0].id;
  const idx = { active, list };
  sessCache.set(ck, idx);
  return idx;
}

async function saveSessions(key, userId, idx) {
  sessCache.set(`${uk(userId)}|${key}`, idx);
  try {
    await spindle.userStorage.setJson(idxPath(key), idx, { userId });
  } catch (e) {
    spindle.log.warn("[Copilot] save sessions failed: " + e.message);
  }
}

// A session's own choices. Empty values mean "same as usual".
function cleanCfg(c) {
  const o = {};
  if (!c || typeof c !== "object") return o;
  if (["general", "chat", "card"].includes(c.reads)) o.reads = c.reads;
  if (o.reads === "card") {
    o.cardId = clip(c.cardId, 100);
    o.cardName = clip(c.cardName, 200);
    if (!o.cardId) delete o.reads;
  }
  if (typeof c.connectionId === "string" && c.connectionId) o.connectionId = clip(c.connectionId, 100);
  if (typeof c.voice === "string" && isVoice(c.voice)) o.voice = c.voice;
  if (["auto", "short", "medium", "long"].includes(c.length)) o.length = c.length;
  const off = strArr(c.offPrompts, 20, 60);
  if (off.length) o.offPrompts = off;
  return o;
}

async function sessionState(settings, active, userId) {
  const key = sessionKeyFor(settings, active);
  const idx = await getSessions(key, userId);
  const entry = idx.list.find((s) => s.id === idx.active) || {};
  const cfg = entry.cfg || {};
  const reading = cfg.reads === "chat" ? !!active : cfg.reads ? false : settings.mode !== "general" && !!active;
  return { key, sid: idx.active, idx, cfg, reading };
}

const loreScope = (key, sid) => (key === "general" ? "gen_" + san(sid) : `gen_${san(key)}_${san(sid)}`);

// Copilot sessions live under one key: the chat, the chat's character, or "general".
function sessionKeyFor(settings, active) {
  if (!active || settings.mode === "general") return "general";
  if (settings.mode === "character" && active.character_id) return "char_" + active.character_id;
  return active.id;
}

async function resolveKey(userId) {
  const settings = await getSettings(userId);
  const active = await spindle.chats.getActive(userId);
  const key = sessionKeyFor(settings, active);
  return { settings, active, key };
}

// ---------- replies are saved on the server while they stream ----------
// So a refresh, a locked phone or a dropped connection can't lose a reply: it is already in the session file.
function joinCont(base, add) {
  if (!base) return add;
  if (/^\s/.test(add) || /\s$/.test(base)) return base + add;
  if (/[.!?…"”’)\]*_~]$/.test(base)) return base + " " + add;
  return base + add;
}

function persistGen(userId, gen) {
  gen.last = Date.now();
  gen.chain = gen.chain.then(async () => {
    try {
      const hist = gen.base.map((m) => ({ ...m }));
      if (gen.cont) {
        const i = hist.length - 1;
        if (i >= 0 && hist[i].role === "assistant") hist[i].content = joinCont(gen.baseLast, gen.text);
      } else if (gen.text) {
        const m = { role: "assistant", content: gen.text };
        if (gen.chatId) m.chat = gen.chatId;
        hist.push(m);
      }
      await spindle.userStorage.setJson(sessPath(gen.key, gen.sid), cleanHistory(hist).slice(-200), { userId });
    } catch (e) {
      spindle.log.warn("[Copilot] save reply failed: " + e.message);
    }
  });
  return gen.chain;
}

async function sendInit(userId, reload) {
  const { settings, active, key } = await resolveKey(userId);
  let charName = "";
  if (settings.mode === "character" && active && active.character_id) {
    try {
      const c = await spindle.characters.get(active.character_id, userId);
      charName = c ? String(c.name || "") : "";
    } catch (e) {
      spindle.log.warn("[Copilot] character name failed: " + e.message);
    }
  }
  const st = await sessionState(settings, active, userId);
  const shown = st.reading ? { ...(await withChatCtx({ ...settings, mode: "chat" }, active, userId)), mode: settings.mode } : settings;
  const connections = await spindle.connections.list(userId);
  const sessions = await getSessions(key, userId);
  let history = await loadHistory(sessPath(key, sessions.active), userId);
  let genState = null;
  const g = activeGens.get(uk(userId));
  if (g && !g.done && g.key === key && g.sid === sessions.active) {
    genState = { reqId: g.reqId, text: g.text, cont: g.cont };
    history = history.slice();
    const li = history.length - 1;
    if (g.cont) {
      if (li >= 0 && history[li].role === "assistant") history[li] = { ...history[li], content: g.baseLast };
    } else {
      if (li >= 0 && history[li].role === "assistant" && g.text.startsWith(history[li].content)) history.pop();
      const l2 = history[history.length - 1];
      if (!(l2 && l2.role === "user" && l2.content === g.userText)) history.push({ role: "user", content: g.userText });
    }
  }
  const shelf = await getShelf(userId, key, sessions.active);
  const dr = await getDraft(userId, key, sessions.active);
  spindle.sendToFrontend({
    type: "init",
    reload: reload === true,
    connections: connections.map((c) => ({
      id: c.id,
      name: c.name,
      model: c.model,
      is_default: c.is_default,
    })),
    chat: active ? { id: active.id, name: active.name } : null,
    charName,
    hasChar: !!(active && active.character_id),
    sessionKey: key,
    sessionId: sessions.active,
    sessions,
    history,
    gen: genState,
    files: lightFiles(shelf.items),
    draft: lightDraft(dr),
    settings: shown,
    ctxChat: st.reading ? active.id : null,
    reading: st.reading,
    defaultSystem: DEFAULT_SYSTEM,
    defaultVoices: DEFAULT_VOICES,
  }, userId);
}

// ---------- per-chat context settings ----------
const ctxPath = (chatId) => `copilot_ctx_${san(chatId)}.json`;
const onlyCtx = (s) => Object.fromEntries(CTX_KEYS.map((k) => [k, s[k]]));

async function getChatCtx(chatId, userId) {
  const k = `${uk(userId)}|${chatId}`;
  if (ctxCache.has(k)) return ctxCache.get(k);
  let raw = {};
  try {
    raw = await spindle.userStorage.getJson(ctxPath(chatId), { fallback: {}, userId });
  } catch (e) {
    spindle.log.warn("[Copilot] load chat context settings failed: " + e.message);
  }
  const own = raw && CTX_KEYS.some((key) => key in raw) ? onlyCtx(cleanSettings(raw)) : null;
  ctxCache.set(k, own);
  return own;
}

async function saveChatCtx(chatId, userId, own) {
  ctxCache.set(`${uk(userId)}|${chatId}`, own);
  try {
    await spindle.userStorage.setJson(ctxPath(chatId), own || {}, { userId });
  } catch (e) {
    spindle.log.warn("[Copilot] save chat context settings failed: " + e.message);
  }
}

// The settings as they apply right now: defaults, plus this chat's own context choices.
async function withChatCtx(settings, active, userId) {
  if (!active || settings.mode === "general") return settings;
  return { ...settings, ...(await getChatCtx(active.id, userId)) };
}

// Hidden messages stay in the list (so message numbers don't shift) but are skipped unless allowed.
const isHidden = (m) => m.hidden === true || !!(m.extra && m.extra.hidden);
const readable = (msgs, settings) => (settings.readHidden ? msgs : msgs.filter((m) => !isHidden(m)));

// ---------- per-chat lorebook choices ----------
async function getLorePrefs(chatId, userId) {
  const k = `${uk(userId)}|${chatId}`;
  if (lorePrefsCache.has(k)) return lorePrefsCache.get(k);
  let raw = {};
  try {
    raw = await spindle.userStorage.getJson(lorePath(chatId), { fallback: {}, userId });
  } catch (e) {
    spindle.log.warn("[Copilot] load lore prefs failed: " + e.message);
  }
  const strs = (a) => (Array.isArray(a) ? a.filter((x) => typeof x === "string").slice(0, 500) : []);
  const prefs = { excluded: strs(raw && raw.excluded), pinned: strs(raw && raw.pinned) };
  lorePrefsCache.set(k, prefs);
  return prefs;
}

async function saveLorePrefs(chatId, userId, prefs) {
  lorePrefsCache.set(`${uk(userId)}|${chatId}`, prefs);
  try {
    await spindle.userStorage.setJson(lorePath(chatId), prefs, { userId });
  } catch (e) {
    spindle.log.warn("[Copilot] save lore prefs failed: " + e.message);
  }
}

// ---------- per-chat message picks ----------
// mode "auto": the last N messages (CTX slider). mode "manual": exactly the picked message ids.
async function getPick(chatId, userId) {
  const k = `${uk(userId)}|${chatId}`;
  if (pickCache.has(k)) return pickCache.get(k);
  let raw = {};
  try {
    raw = await spindle.userStorage.getJson(pickPath(chatId), { fallback: {}, userId });
  } catch (e) {
    spindle.log.warn("[Copilot] load pick failed: " + e.message);
  }
  const pick = {
    mode: raw && raw.mode === "manual" ? "manual" : "auto",
    ids: (Array.isArray(raw && raw.ids) ? raw.ids : []).filter((x) => typeof x === "string").slice(0, 1000),
  };
  pickCache.set(k, pick);
  return pick;
}

async function savePick(chatId, userId, pick) {
  pickCache.set(`${uk(userId)}|${chatId}`, pick);
  try {
    await spindle.userStorage.setJson(pickPath(chatId), pick, { userId });
  } catch (e) {
    spindle.log.warn("[Copilot] save pick failed: " + e.message);
  }
}

// ---------- attachments (one shelf of files per session) ----------
const filesCache = new Map();
const filesPath = (key, sid) => `copilot_files_${san(key)}_${san(sid)}.json`;
const MAX_FILES = 12;
const MAX_IMAGES = 6;
const MAX_TEXT_TOTAL = 3000000;
const MAX_ITEM_CHARS = 1000000;
const newId = () => "f" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const estImg = (w, h) => Math.min(1600, Math.ceil((w * h) / 750));

function cleanShelf(raw) {
  const items = [];
  for (const x of Array.isArray(raw && raw.items) ? raw.items : []) {
    if (!x || typeof x !== "object" || typeof x.id !== "string") continue;
    const base = { id: san(x.id).slice(0, 40), name: clip(x.name, 120) || "file", on: x.on !== false };
    if (typeof x.src === "string" && x.src) base.src = x.src.slice(0, 80);
    if (x.kind === "text" && typeof x.text === "string") {
      items.push({ ...base, kind: "text", text: x.text.slice(0, MAX_ITEM_CHARS), truncated: x.truncated === true });
    } else if (x.kind === "image" && typeof x.data === "string" && typeof x.thumb === "string") {
      const w = Math.floor(Number(x.w));
      const h = Math.floor(Number(x.h));
      if (w >= 1 && w <= 4096 && h >= 1 && h <= 4096) {
        items.push({ ...base, kind: "image", data: x.data, mime: "image/jpeg", w, h, thumb: x.thumb });
      }
    }
  }
  return { items: items.slice(0, MAX_FILES) };
}

async function getShelf(userId, key, sid) {
  const ck = `${uk(userId)}|${key}|${sid}`;
  if (filesCache.has(ck)) return filesCache.get(ck);
  let raw = {};
  try {
    raw = await spindle.userStorage.getJson(filesPath(key, sid), { fallback: {}, userId });
  } catch (e) {
    spindle.log.warn("[Copilot] load attachments failed: " + e.message);
  }
  const shelf = { key, sid, items: cleanShelf(raw).items };
  if (filesCache.size > 8) filesCache.clear();
  filesCache.set(ck, shelf);
  return shelf;
}

async function saveShelf(userId, shelf) {
  try {
    await spindle.userStorage.setJson(filesPath(shelf.key, shelf.sid), { items: shelf.items }, { userId });
  } catch (e) {
    spindle.log.warn("[Copilot] save attachments failed: " + e.message);
  }
}

const itemTokens = (x) => (x.kind === "image" ? estImg(x.w, x.h) : Math.ceil(x.text.length / 4));


// ---------- attach cards, personas and lorebooks (they live on the same shelf as files) ----------
const tok4 = (s) => Math.ceil(String(s || "").length / 4);

function needPresets() {
  if (!spindle.presets) {
    throw new Error("Marginalia doesn't have the presets permission yet. Approve it in the extension's permissions.");
  }
}

// blocks that carry text (structural markers and categories have none)
const presetTextBlocks = (p) => (Array.isArray(p && p.prompt_order) ? p.prompt_order : []).filter((b) => b && !b.marker);

async function presetActiveInfo(presetId, userId) {
  try {
    const active = await spindle.chats.getActive(userId);
    const a = await spindle.presets.getActive(active && active.id ? active.id : undefined, userId);
    if (a && a.preset_id === presetId) return { states: a.block_states || {}, source: a.source || "none" };
  } catch (e) {
    /* fall back to the preset's own flags */
  }
  return { states: {}, source: "none" };
}

// ---------- preset changes: new blocks, toggles, prompt variables ----------
const VAR_TYPES = ["text", "textarea", "number", "slider", "range", "switch", "select", "multiselect"];
const newVarId = () => (globalThis.crypto && crypto.randomUUID ? crypto.randomUUID() : "v" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8));
// compares values without caring about the order of object keys
const stable = (v) => JSON.stringify(v === undefined ? null : v, (_, x) =>
  x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);
const same = (a, b) => stable(a) === stable(b);
const truthy = (s) => /^(on|true|yes|1|enabled)$/i.test(String(s).trim());

function parsePresetOps(body) {
  const ops = [];
  let note = "";
  let op = null;
  let inContent = false;
  for (const line of String(body || "").replace(/\r/g, "").split("\n")) {
    const head = line.match(/^@@(note|on|off|new|var|set)\b\s*(.*)$/i);
    if (head) {
      const kind = head[1].toLowerCase();
      inContent = false;
      if (kind === "note") { note = head[2].trim().slice(0, 200); op = null; continue; }
      op = { kind, ref: head[2].trim(), f: {}, content: [] };
      ops.push(op);
      continue;
    }
    if (!op) continue;
    if (inContent) { op.content.push(line); continue; }
    const m = line.match(/^\s*([a-z]+)\s*:\s?(.*)$/i);
    if (!m) continue;
    if (m[1].toLowerCase() === "content") {
      inContent = true;
      if (m[2].trim()) op.content.push(m[2]);
    } else op.f[m[1].toLowerCase()] = m[2].trim();
  }
  return { note, ops: ops.slice(0, 30) };
}

// Finds a block by name or "#3". With any = true, category headers and markers count too.
function findBlock(list, ref, any) {
  const m = String(ref || "").trim().match(/^(?:#\s*(\d+))?\s*[:.\-]?\s*(.*)$/);
  const name = norm(m && m[2]);
  const pool = any ? list : list.filter((b) => !b.marker);
  if (name) {
    const hit = pool.find((b) => norm(b.name) === name) || (any ? pool.find((b) => norm(b.marker) === name) : null);
    if (hit) return hit;
  }
  return m && m[1] ? list.filter((b) => !b.marker && !b.isNew)[Number(m[1]) - 1] || null : null;
}

function categoryOf(list, block) {
  for (let i = list.indexOf(block) - 1; i >= 0; i--) if (list[i].marker === "category") return list[i];
  return null;
}

function optionId(def, raw) {
  const o = (def.options || []).find((x) => [x.id, x.label, x.value].some((v) => norm(v) === norm(raw)));
  if (!o) throw new Error(`“${raw}” isn't an option of ${def.name}.`);
  return o.id;
}

function varValue(def, raw) {
  const s = String(raw == null ? "" : raw).trim();
  const num = (v, fallback) => {
    let n = v === "" || v === undefined ? fallback : Number(v);
    if (!Number.isFinite(n)) throw new Error(`${def.name} needs a number.`);
    if (def.min !== undefined) n = Math.max(def.min, n);
    if (def.max !== undefined) n = Math.min(def.max, n);
    return n;
  };
  if (def.type === "number" || def.type === "slider") return num(s, def.min || 0);
  if (def.type === "range") {
    const [a, b] = s.split(",").map((x) => x.trim());
    return [num(a, def.min), num(b, def.max)];
  }
  if (def.type === "switch") return truthy(s) ? 1 : 0;
  if (def.type === "select") return s ? optionId(def, s) : def.options[0].id;
  if (def.type === "multiselect") return s.split(",").map((x) => x.trim()).filter(Boolean).map((x) => optionId(def, x));
  return s.slice(0, 20000);
}

function varDef(f, old) {
  const name = String(f.name || "").trim().replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 80);
  if (!name) throw new Error("A new variable needs a name.");
  const type = String(f.type || "text").toLowerCase();
  if (!VAR_TYPES.includes(type)) throw new Error(`“${type}” isn't a variable type.`);
  const def = { id: old ? old.id : newVarId(), name, label: clip(f.label || name, 120), type };
  if (f.description) def.description = clip(f.description, 500);
  if (type === "number" || type === "slider" || type === "range") {
    for (const k of ["min", "max", "step"]) if (f[k] !== undefined && Number.isFinite(Number(f[k]))) def[k] = Number(f[k]);
    if (type !== "number") {
      if (def.min === undefined) def.min = 0;
      if (def.max === undefined) def.max = 100;
    }
  }
  if (type === "select" || type === "multiselect") {
    def.options = String(f.options || "").split("|").map((x) => x.trim()).filter(Boolean).slice(0, 40).map((x) => {
      const at = x.indexOf("=");
      const label = (at < 0 ? x : x.slice(0, at)).trim();
      return { id: newVarId(), label, value: at < 0 ? label : x.slice(at + 1).trim() };
    });
    if (!def.options.length) throw new Error(`${name} needs options.`);
  }
  def.defaultValue = varValue(def, f.default);
  return def;
}

// Works out what a proposal would do to the preset as it is right now. Nothing is written here.
function planPreset(p, body, info) {
  const { note, ops } = parsePresetOps(body);
  const original = Array.isArray(p.prompt_order) ? p.prompt_order : [];
  const list = original.map((b) => ({ ...b, variables: (b.variables || []).slice() }));
  const lines = [];
  const warnings = [];
  const values = [];
  const overridden = new Set();
  const states = (info && info.states) || {};
  const locked = (b) => b.isLocked || b.sealed;
  const skip = (msg) => warnings.push(msg);

  const toggle = (b, on) => {
    if (locked(b)) return skip(`“${b.name}” is locked, so it stays as it is.`);
    if (states[b.id] !== undefined && states[b.id] !== on) overridden.add(b.name);
    if (!!b.enabled !== on) {
      b.enabled = on;
      if (!b.isNew) lines.push(`Turn ${on ? "on" : "off"} “${b.name}”`);
    }
    const cat = categoryOf(list, b);
    if (on && cat && cat.categoryMode === "radio") {
      for (let i = list.indexOf(cat) + 1; i < list.length && list[i].marker !== "category"; i++) {
        const other = list[i];
        const isOn = states[other.id] !== undefined ? states[other.id] || other.enabled : other.enabled;
        if (other !== b && !other.marker && isOn) toggle(other, false);
      }
    }
  };

  for (const op of ops) {
    try {
      if (op.kind === "new") {
        const name = clip(op.ref, 200);
        if (!name) throw new Error("A new prompt needs a name.");
        if (list.some((b) => !b.marker && norm(b.name) === norm(name))) throw new Error(`“${name}” already exists.`);
        const anchorRef = op.f.after || op.f.before;
        const anchor = anchorRef ? findBlock(list, anchorRef, true) : null;
        if (anchorRef && !anchor) skip(`Couldn't find “${anchorRef}”, so “${name}” goes at the end.`);
        const at = anchor ? list.indexOf(anchor) + (op.f.after ? 1 : 0) : list.length;
        const chatAt = list.findIndex((b) => b.marker === "chat_history");
        const position = ["pre_history", "post_history", "in_history"].includes(op.f.position)
          ? op.f.position
          : chatAt >= 0 && at > chatAt ? "post_history" : "pre_history";
        const block = {
          id: "new" + list.length,
          isNew: true,
          name,
          content: op.content.join("\n").trim(),
          role: ["system", "user", "assistant", "user_append", "assistant_append"].includes(op.f.role) ? op.f.role : "system",
          position,
          depth: Math.max(0, Math.floor(Number(op.f.depth) || 0)),
          enabled: false,
          marker: null,
          variables: [],
        };
        list.splice(at, 0, block);
        lines.push(`Add “${name}”${anchor ? ` ${op.f.after ? "after" : "before"} “${anchor.name || anchor.marker}”` : " at the end"}${op.f.enabled !== undefined && !truthy(op.f.enabled) ? " (off)" : ""}`);
        if (op.f.enabled === undefined || truthy(op.f.enabled)) toggle(block, true);
        continue;
      }
      if (op.kind === "on" || op.kind === "off") {
        const b = findBlock(list, op.ref);
        if (!b) throw new Error(`Couldn't find the prompt “${op.ref}”.`);
        toggle(b, op.kind === "on");
        continue;
      }
      if (op.kind === "var") {
        const b = findBlock(list, op.ref);
        if (!b) throw new Error(`Couldn't find the prompt “${op.ref}”.`);
        if (locked(b)) throw new Error(`“${b.name}” is locked, so it stays as it is.`);
        const i = b.variables.findIndex((v) => v.name === op.f.name);
        const def = varDef(op.f, i >= 0 ? b.variables[i] : null);
        if (i >= 0) b.variables[i] = def;
        else b.variables.push(def);
        b.varsChanged = true;
        lines.push({ group: b.name, text: `${i >= 0 ? "Change" : "Add"} the ${def.type} variable “${def.label}”` });
        if (!b.content.includes(def.name)) skip(`“${b.name}” doesn't use {{var::${def.name}}} yet, so the variable won't do anything until its text does.`);
        continue;
      }
      const wanted = norm(op.ref);
      const home = op.f.in ? findBlock(list, op.f.in) : null;
      const owners = list.filter((b) => (!home || b === home) && b.variables.some((v) => norm(v.name) === wanted));
      if (!owners.length) throw new Error(`Couldn't find the variable “${op.ref}”.`);
      for (const b of owners) {
        const def = b.variables.find((v) => norm(v.name) === wanted);
        if (locked(b)) { skip(`“${b.name}” is locked, so ${def.name} stays as it is.`); continue; }
        const value = varValue(def, op.f.value !== undefined ? op.f.value : op.content.join("\n"));
        values.push({ blockId: b.id, name: def.name, value });
        lines.push({ group: b.name, text: `Set “${def.label || def.name}” to ${describeVar(def, value)}` });
      }
    } catch (e) {
      skip(e.message);
    }
  }

  if (overridden.size) {
    warnings.push(`A preset profile (${info.source}) sets its own on/off for ${[...overridden].map((n) => `“${n}”`).join(", ")}, so you won't see that change in this chat until you update the profile.`);
  }
  if (values.length && info && !["none", "defaults"].includes(info.source)) {
    warnings.push(`A ${info.source} preset profile is active and its saved variable values may win over these.`);
  }

  const created = [];
  const toggled = [];
  const varBlocks = [];
  list.forEach((b, index) => {
    if (b.isNew) {
      const { isNew, id, varsChanged, ...input } = b;
      created.push({ tempId: id, index, input });
      return;
    }
    const was = original.find((x) => x.id === b.id);
    if (!was) return;
    if (!!was.enabled !== !!b.enabled) toggled.push({ id: b.id, was: !!was.enabled, now: !!b.enabled });
    if (b.varsChanged) varBlocks.push({ id: b.id, was: was.variables || [], now: b.variables });
  });
  const added = list.filter((b) => b.isNew).map((b) => ({ name: b.name, content: b.content }));

  // cache: anything that differs before the chat history makes the provider rebuild from there
  const chatAt = list.findIndex((b) => b.marker === "chat_history");
  const early = (b) => b.position !== "in_history" && (chatAt >= 0 ? list.indexOf(b) < chatAt : b.position !== "post_history");
  const touched = new Set([...toggled, ...varBlocks, ...values.map((v) => ({ id: v.blockId }))].map((x) => x.id));
  const hit = list.filter((b) => early(b) && (touched.has(b.id) || (b.isNew && b.enabled)));
  if (hit.length) warnings.push("Cache: this changes text before your chat history, so the next reply in each chat using this preset rebuilds its cache once.");
  const shifting = list.filter((b) => b.isNew && b.enabled && early(b) && /\{\{\s*(random|roll|time|date|isotime|isodate|weekday|idle_duration)\b/i.test(b.content));
  if (shifting.length) warnings.push(`Cache: ${shifting.map((b) => `“${b.name}”`).join(", ")} uses a macro that keeps changing, which would break your cache again and again. Placing it after the chat history avoids that.`);
  return { note, lines, warnings, added, created, toggled, varBlocks, values };
}

async function writeVarValues(presetId, changes, userId) {
  const p = await spindle.presets.get(presetId, userId);
  const all = { ...((p.metadata && p.metadata.promptVariables) || {}) };
  for (const c of changes) {
    const vals = { ...(all[c.blockId] || {}) };
    if (c.value === undefined) delete vals[c.name];
    else vals[c.name] = c.value;
    all[c.blockId] = vals;
  }
  await spindle.presets.update(presetId, { expected_cache_revision: p.cache_revision, metadata: { ...(p.metadata || {}), promptVariables: all } }, userId);
}

async function applyPlan(target, plan, userId) {
  const done = { created: [], toggled: [], vars: [], values: [] };
  const ids = new Map();
  try {
    for (const c of plan.created) {
      const block = await spindle.presets.blocks.create(target.id, c.input, { index: c.index, userId });
      ids.set(c.tempId, block.id);
      done.created.push({ id: block.id, name: c.input.name, content: c.input.content });
    }
    for (const v of plan.varBlocks) {
      await spindle.presets.blocks.update(target.id, v.id, { variables: v.now }, userId);
      done.vars.push(v);
    }
    for (const t of plan.toggled) {
      await spindle.presets.blocks.update(target.id, t.id, { enabled: t.now }, userId);
      done.toggled.push(t);
    }
    if (plan.values.length) {
      const fresh = await spindle.presets.get(target.id, userId);
      const saved = (fresh.metadata && fresh.metadata.promptVariables) || {};
      const changes = plan.values.map((v) => ({ ...v, blockId: ids.get(v.blockId) || v.blockId }));
      done.values = changes.map((c) => ({ blockId: c.blockId, name: c.name, now: c.value, was: (saved[c.blockId] || {})[c.name] }));
      await writeVarValues(target.id, changes, userId);
    }
  } catch (e) {
    await undoPlan(target.id, done, userId).catch(() => {});
    throw e;
  }
  return done;
}

// Puts things back, but leaves alone anything that was changed again afterwards.
async function undoPlan(presetId, done, userId) {
  const p = await spindle.presets.get(presetId, userId);
  if (!p) throw new Error("That preset no longer exists.");
  const find = (id) => (p.prompt_order || []).find((b) => b.id === id);
  let kept = 0;
  const saved = (p.metadata && p.metadata.promptVariables) || {};
  const restore = [];
  for (const v of done.values || []) {
    if (same((saved[v.blockId] || {})[v.name], v.now)) restore.push({ blockId: v.blockId, name: v.name, value: v.was });
    else kept++;
  }
  if (restore.length) await writeVarValues(presetId, restore, userId);
  for (const t of done.toggled || []) {
    const b = find(t.id);
    if (b && !!b.enabled === t.now) await spindle.presets.blocks.update(presetId, t.id, { enabled: t.was }, userId);
    else kept++;
  }
  for (const v of done.vars || []) {
    const b = find(v.id);
    if (b && same(b.variables, v.now)) await spindle.presets.blocks.update(presetId, v.id, { variables: v.was }, userId);
    else kept++;
  }
  for (const c of done.created || []) {
    const b = find(c.id);
    if (!b) continue;
    if (String(b.content || "").trim() === c.content) await spindle.presets.blocks.delete(presetId, c.id, userId);
    else kept++;
  }
  return kept;
}

// The preset a proposal means, among the ones attached to this session.
async function attachedPreset(want, userId) {
  const { key } = await resolveKey(userId);
  const sidx = await getSessions(key, userId);
  const shelf = await getShelf(userId, key, sidx.active);
  const cands = [];
  for (const x of shelf.items) {
    if (typeof x.src === "string" && x.src.startsWith("preset:")) {
      const p = await spindle.presets.get(x.src.slice(7), userId);
      if (p) cands.push(p);
    }
  }
  if (!cands.length) throw new Error("Attach the preset first (paperclip > Preset).");
  const p = cands.find((c) => norm(c.name) === norm(want)) || (cands.length === 1 ? cands[0] : null);
  if (!p) throw new Error(`I couldn't tell which attached preset “${want}” is.`);
  return p;
}

async function presetCopy(p, userId) {
  const name = `${p.name} (Copilot edit)`;
  for (let offset = 0; offset < 1000; offset += 100) {
    const r = await spindle.presets.list({ limit: 100, offset, userId });
    const data = (r && r.data) || [];
    const found = data.find((x) => x.name === name && x.metadata && x.metadata.copilot_copy_of === p.id);
    if (found) return spindle.presets.get(found.id, userId);
    if (data.length < 100) break;
  }
  return spindle.presets.create(
    {
      name,
      provider: p.provider,
      engine: p.engine,
      parameters: p.parameters || {},
      prompt_order: p.prompt_order || [],
      prompts: p.prompts || {},
      metadata: { ...(p.metadata || {}), copilot_copy_of: p.id },
    },
    userId,
  );
}

// Every block with its state, so toggles can be asked for even when a block's text wasn't attached.
function presetOutline(p, states) {
  let n = 0;
  return (Array.isArray(p.prompt_order) ? p.prompt_order : []).map((b) => {
    if (b.marker === "category") return `[Category: ${b.name}${b.categoryMode === "radio" ? ", pick one" : ""}]`;
    if (b.marker) return `[${b.marker}]`;
    const on = states[b.id] !== undefined ? states[b.id] : b.enabled;
    const vars = (b.variables || []).map((v) => `${v.name}:${v.type}`).join(", ");
    return `#${++n} ${b.name || "Untitled"} - ${on ? "on" : "off"}${b.isLocked || b.sealed ? ", locked" : ""}${vars ? ` (variables: ${vars})` : ""}`;
  }).join("\n");
}

// what the writer picked in "Configure Prompt Variables" (saved in metadata.promptVariables, keyed by block id)
function describeVar(v, cur) {
  const opts = Array.isArray(v.options) ? v.options : [];
  const t = String(v.type || "");
  if (opts.length) {
    const one = (id) => {
      const o = opts.find((x) => x.id === id || x.value === id);
      if (!o) return String(id);
      const val = o.value != null && String(o.value) !== String(o.id) && String(o.value) !== String(o.label) ? String(o.value) : "";
      return `${o.label || o.id}${val ? ` -> "${clip(val.replace(/\s+/g, " "), 240)}"` : ""}`;
    };
    if (Array.isArray(cur)) return cur.length ? cur.map(one).join("; ") : "(none selected)";
    return one(cur);
  }
  if ((cur === 0 || cur === 1) && !/number|slider|text|select/i.test(t)) return cur === 1 ? "on" : "off";
  if (cur === "" || cur == null) return "(empty)";
  return clip(String(cur).replace(/\s+/g, " "), 240);
}

function presetVarLines(p, states) {
  const saved = (p.metadata && p.metadata.promptVariables) || {};
  const lines = [];
  for (const b of Array.isArray(p.prompt_order) ? p.prompt_order : []) {
    if (!b || !Array.isArray(b.variables) || !b.variables.length) continue;
    const on = states[b.id] !== undefined ? states[b.id] : b.enabled;
    const vals = saved[b.id] || {};
    for (const v of b.variables) {
      if (!v || !v.name) continue;
      const has = Object.prototype.hasOwnProperty.call(vals, v.name);
      const cur = has ? vals[v.name] : v.defaultValue;
      const label = v.label && v.label !== v.name ? ` (${v.label})` : "";
      lines.push(`- ${v.name}${label} = ${describeVar(v, cur)}${has ? "" : " [default]"}${on ? "" : " [its block is off]"}`);
    }
  }
  return lines;
}

function presetAttachText(p, blocks, info) {
  const states = (info && info.states) || {};
  const effective = (b) => (states[b.id] !== undefined ? states[b.id] : b.enabled);
  const all = Array.isArray(p.prompt_order) ? p.prompt_order : [];
  let params = "";
  try {
    params = JSON.stringify(p.parameters || {});
  } catch (e) {
    params = "";
  }
  const nums = new Map(presetTextBlocks(p).map((b, i) => [b.id, i + 1]));
  const parts = blocks.map((b) => `## #${nums.get(b.id) || "?"} ${b.name || "Untitled"} (${b.role}, ${b.position}${b.position === "in_history" ? ` depth ${b.depth}` : ""}, ${effective(b) ? "on" : "off"})\n${String(b.content || "").trim()}`);
  const vars = presetVarLines(p, states);
  const profileNote =
    info && info.source && !["none", "defaults"].includes(info.source)
      ? `\nNote: a preset profile bound to this ${info.source} is active. Its saved variable values may differ from the ones listed here.`
      : "";
  const varText = vars.length
    ? `\n\nCurrent prompt variable values (what the writer selected in Configure Prompt Variables; blocks refer to these with {{var::NAME}}, so use these values rather than guessing defaults):${profileNote}\n${clip(vars.join("\n"), 20000)}`
    : "";
  return `Preset: ${p.name}\nAll blocks:\n${clip(presetOutline(p, states), 12000)}\nParameters: ${clip(params, 1500)}${varText}\n\n${parts.join("\n\n")}`;
}
const CARD_KEYS = [
  "name", "description", "personality", "scenario", "first_mes", "mes_example", "alternate_greetings",
  "system_prompt", "post_history_instructions", "creator_notes", "tags",
];

function cardAttachText(c) {
  const o = {};
  for (const k of CARD_KEYS) {
    const v = c[k];
    if (Array.isArray(v) ? v.length : v && String(v).trim()) o[k] = v;
  }
  return JSON.stringify(o, null, 1);
}

const personaAddons = (p) =>
  p && p.metadata && Array.isArray(p.metadata.addons) ? p.metadata.addons.filter((a) => a && typeof a === "object") : [];

function personaAttachText(p, addons) {
  let t = `Persona: ${p.name}${p.title ? " - " + p.title : ""}`;
  if (p.description && String(p.description).trim()) t += `\n${String(p.description).trim()}`;
  for (const a of addons) t += `\n\n[Add-on: ${a.label || "Untitled"}]\n${String(a.content || "").trim()}`;
  return t;
}

function bookAttachText(name, entries) {
  const parts = entries.map((e) => {
    const keys = Array.isArray(e.key) ? e.key.filter(Boolean).join(", ") : "";
    return `## ${e.comment || "Entry"}${keys ? ` (keys: ${keys})` : ""}\n${String(e.content || "").trim()}`;
  });
  return `Lorebook: ${name}\n\n${parts.join("\n\n")}`;
}

function lightFiles(items) {
  return items.map((x) => ({
    id: x.id,
    kind: x.kind,
    name: x.name,
    on: x.on,
    tokens: itemTokens(x),
    thumb: x.kind === "image" ? x.thumb : undefined,
    truncated: x.truncated || undefined,
    src: x.src || undefined,
  }));
}

// ---------- card draft (one per session) ----------
const draftCache = new Map();
const draftPath = (key, sid) => `copilot_draft_${san(key)}_${san(sid)}.json`;

function emptyDraft() {
  const fields = {};
  for (const k of CARD_FIELDS) fields[k] = "";
  return { fields, created: null, base: null, snap: null, book: { name: "", description: "", entries: [], created: null, snap: null }, persona: cleanPersona(null) };
}

const ES_DEFAULTS = {
  constant: false, secondary: [], position: 0, depth: 4, role: "system", order: 100, priority: 10, probability: 100,
  scanDepth: null, preventRecursion: false, excludeRecursion: false, delayUntilRecursion: false, sticky: 0, cooldown: 0, delay: 0,
};

function cleanEntrySettings(raw) {
  const o = JSON.parse(JSON.stringify(ES_DEFAULTS));
  if (!raw || typeof raw !== "object") return o;
  const bool = (v) => v === true || (typeof v === "string" && /^(true|yes|on|1)$/i.test(v.trim()));
  const num = (v, lo, hi, d) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(lo, Math.min(hi, Math.round(n))) : d;
  };
  o.constant = bool(raw.constant);
  const sec = Array.isArray(raw.secondary) ? raw.secondary : typeof raw.secondary === "string" ? raw.secondary.split(/[;,]/) : [];
  o.secondary = sec.map((x) => clip(String(x).trim(), 100)).filter(Boolean).slice(0, 30);
  let pos = raw.position;
  if (typeof pos === "string") {
    const p = pos.trim().toLowerCase();
    pos = p === "before" ? 0 : p === "after" ? 1 : p === "depth" || p === "at depth" ? 4 : Number(p);
  }
  o.position = [0, 1, 4].includes(Number(pos)) ? Number(pos) : 0;
  o.depth = num(raw.depth, 0, 100, 4);
  const role = String(raw.role || "").toLowerCase();
  o.role = ["system", "user", "assistant"].includes(role) ? role : "system";
  o.order = num(raw.order, 0, 10000, 100);
  o.priority = num(raw.priority, 0, 1000, 10);
  o.probability = num(raw.probability, 0, 100, 100);
  const sd = Number(raw.scanDepth);
  o.scanDepth = raw.scanDepth == null || raw.scanDepth === "" || !Number.isFinite(sd) ? null : Math.max(0, Math.min(100, Math.round(sd)));
  o.preventRecursion = bool(raw.preventRecursion);
  o.excludeRecursion = bool(raw.excludeRecursion);
  o.delayUntilRecursion = bool(raw.delayUntilRecursion);
  o.sticky = num(raw.sticky, 0, 1000, 0);
  o.cooldown = num(raw.cooldown, 0, 1000, 0);
  o.delay = num(raw.delay, 0, 1000, 0);
  return o;
}

// only the settings that differ from the defaults, in the same words Danny uses
function settingsLine(st) {
  const names = {
    constant: "constant", secondary: "secondary", position: "position", depth: "depth", role: "role", order: "order",
    priority: "priority", probability: "probability", scanDepth: "scan_depth", preventRecursion: "prevent_recursion",
    excludeRecursion: "exclude_recursion", delayUntilRecursion: "delay_until_recursion", sticky: "sticky", cooldown: "cooldown", delay: "delay",
  };
  const parts = [];
  for (const k of Object.keys(names)) {
    if (JSON.stringify(st[k]) === JSON.stringify(ES_DEFAULTS[k])) continue;
    if ((k === "depth" || k === "role") && st.position !== 4) continue;
    let v = st[k];
    if (k === "secondary") v = v.join(";");
    else if (k === "position") v = v === 1 ? "after" : v === 4 ? "depth" : "before";
    parts.push(`${names[k]}=${v}`);
  }
  return parts.join(", ");
}

function cleanBook(raw) {
  const out = { name: "", description: "", entries: [], created: null };
  if (!raw || typeof raw !== "object") return out;
  out.name = clip(raw.name, 200);
  out.description = clip(raw.description, 600);
  for (const e of (Array.isArray(raw.entries) ? raw.entries : []).slice(0, 300)) {
    if (!e || typeof e !== "object") continue;
    const keys = (Array.isArray(e.keys) ? e.keys : []).map((k) => clip(String(k).trim(), 100)).filter(Boolean).slice(0, 30);
    out.entries.push({
      id: san(e.id || "").slice(0, 40) || newId(), entryId: typeof e.entryId === "string" ? e.entryId.slice(0, 100) : "",
      title: clip(e.title, 200), keys, content: clip(e.content, 60000),
      settings: cleanEntrySettings(e.settings), why: clip(e.why, 300),
    });
  }
  const c = raw.created;
  if (c && typeof c.id === "string") out.created = { id: c.id.slice(0, 100), name: clip(c.name, 200), count: Number(c.count) || 0, owned: c.owned !== false };
  const sn = raw.snap;
  if (sn && Array.isArray(sn.entries)) {
    out.snap = {
      name: clip(sn.name, 200), description: clip(sn.description, 600),
      entries: sn.entries.slice(0, 400).map((x) => ({ entryId: clip(x.entryId, 100), sig: clip(x.sig, 200), title: clip(x.title, 200) })),
    };
  }
  return out;
}

// ---------- linked editing: signatures, snapshots and unsaved-change counts ----------
const hashStr = (str) => {
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36) + ":" + str.length;
};
const entrySig = (e) => hashStr(JSON.stringify([e.title, e.keys, e.content, e.settings]));

function entryFromLive(le) {
  return {
    id: newId(), entryId: String(le.id), title: String(le.comment || ""),
    keys: Array.isArray(le.key) ? le.key.filter(Boolean).map(String) : [], content: String(le.content || ""),
    settings: cleanEntrySettings({
      constant: le.constant, secondary: le.keysecondary, position: le.position, depth: le.depth, role: le.role,
      order: le.order_value, priority: le.priority, probability: le.use_probability ? le.probability : 100, scanDepth: le.scan_depth,
      preventRecursion: le.prevent_recursion, excludeRecursion: le.exclude_recursion, delayUntilRecursion: le.delay_until_recursion,
      sticky: le.sticky, cooldown: le.cooldown, delay: le.delay,
    }),
    why: "",
  };
}

function bookEntryInput(e) {
  const st = e.settings || cleanEntrySettings(null);
  const input = {
    key: e.keys, content: e.content, comment: e.title || "Untitled entry", disabled: false,
    constant: st.constant, order_value: st.order, priority: st.priority, position: st.position, depth: st.depth,
    probability: st.probability, use_probability: st.probability < 100,
    prevent_recursion: st.preventRecursion, exclude_recursion: st.excludeRecursion, delay_until_recursion: st.delayUntilRecursion,
    sticky: st.sticky, cooldown: st.cooldown, delay: st.delay,
    keysecondary: st.secondary, selective: st.secondary.length > 0,
  };
  if (st.position === 4) input.role = st.role;
  if (st.scanDepth !== null) input.scan_depth = st.scanDepth;
  return input;
}

function bookSnapFrom(b) {
  return {
    name: b.name, description: b.description,
    entries: b.entries.filter((e) => e.entryId).map((e) => ({ entryId: e.entryId, sig: entrySig(e), title: e.title })),
  };
}

// pull the managed fields from the live entries into the draft entries that are linked to them
function syncBookFromLive(b, liveEntries) {
  const byId = new Map(liveEntries.map((le) => [String(le.id), le]));
  for (const e of b.entries) {
    const le = e.entryId && byId.get(e.entryId);
    if (!le) continue;
    const f = entryFromLive(le);
    e.title = f.title; e.keys = f.keys; e.content = f.content; e.settings = f.settings;
  }
  b.snap = bookSnapFrom(b);
}

function bookDirty(b) {
  if (!b.created || !b.snap) return 0;
  let n = b.name !== b.snap.name || b.description !== b.snap.description ? 1 : 0;
  const sn = new Map(b.snap.entries.map((x) => [x.entryId, x.sig]));
  const keep = new Set();
  for (const e of b.entries) {
    if (!e.entryId) n++;
    else {
      keep.add(e.entryId);
      if (sn.get(e.entryId) !== entrySig(e)) n++;
    }
  }
  for (const id of sn.keys()) if (!keep.has(id)) n++;
  return n;
}

function cleanPersona(raw) {
  const out = { name: "", title: "", description: "", addons: [], created: null, snap: null };
  if (!raw || typeof raw !== "object") return out;
  out.name = clip(raw.name, 200);
  out.title = clip(raw.title, 300);
  out.description = clip(raw.description, 40000);
  for (const a of (Array.isArray(raw.addons) ? raw.addons : []).slice(0, 40)) {
    if (!a || typeof a !== "object") continue;
    out.addons.push({
      id: clip(a.id, 80) || ctx.uuid.v4(),
      label: clip(a.label, 120), content: clip(a.content, 20000), enabled: a.enabled !== false,
    });
  }
  const c = raw.created;
  if (c && typeof c.id === "string") out.created = { id: c.id.slice(0, 100), name: clip(c.name, 200), owned: c.owned !== false };
  if (raw.snap && typeof raw.snap.sig === "string") out.snap = { sig: raw.snap.sig.slice(0, 80) };
  return out;
}
const personaSig = (p) => hashStr(JSON.stringify([p.name, p.title, p.description, p.addons.map((a) => [a.id, a.label, a.content, a.enabled])]));
const personaDirty = (p) => (p.created && p.snap && personaSig(p) !== p.snap.sig ? 1 : 0);
function personaFromLive(live) {
  const meta = live.metadata && typeof live.metadata === "object" ? live.metadata : {};
  return cleanPersona({
    name: live.name, title: live.title, description: live.description,
    addons: (Array.isArray(meta.addons) ? meta.addons : []).filter((a) => a && typeof a === "object").map((a) => ({
      id: String(a.id || ""), label: String(a.label || ""), content: String(a.content || ""), enabled: a.enabled !== false,
    })),
  });
}
const personaDraftText = (p) =>
  [`@@name\n${p.name}`, `@@title\n${p.title}`, `@@description\n${p.description}`, ...p.addons.map((a) => `@@addon ${a.label}\n${a.content}`)].join("\n");

const cardDirty = (d) => (d.created && d.snap ? CARD_FIELDS.filter((k) => d.fields[k] !== d.snap.fields[k]).length : 0);

function bookDraftText(b) {
  const lines = [`@@name\n${b.name}`, `@@description\n${b.description}`];
  for (const e of b.entries) {
    const sl = settingsLine(e.settings || ES_DEFAULTS);
    lines.push(`@@entry ${e.title} | ${e.keys.join(", ")}${sl ? `\n@@settings ${sl}` : ""}${e.why ? `\n@@why ${e.why}` : ""}\n${e.content}`);
  }
  return lines.join("\n");
}

function cleanDraft(raw) {
  const d = emptyDraft();
  const f = raw && raw.fields && typeof raw.fields === "object" ? raw.fields : {};
  for (const k of CARD_FIELDS) {
    if (typeof f[k] === "string") d.fields[k] = f[k].slice(0, k === "name" ? 200 : 40000);
  }
  const c = raw && raw.created;
  if (c && typeof c.id === "string") d.created = { id: c.id.slice(0, 100), name: clip(c.name, 200), owned: c.owned !== false };
  const b = raw && raw.base;
  if (b && typeof b.id === "string") d.base = { id: b.id.slice(0, 100), name: clip(b.name, 200) };
  d.book = cleanBook(raw && raw.book);
  d.persona = cleanPersona(raw && raw.persona);
  const sf = raw && raw.snap && raw.snap.fields;
  if (sf && typeof sf === "object") {
    d.snap = { fields: {} };
    for (const k of CARD_FIELDS) d.snap.fields[k] = typeof sf[k] === "string" ? sf[k].slice(0, k === "name" ? 200 : 40000) : "";
  }
  return d;
}

async function getDraft(userId, key, sid) {
  const ck = `${uk(userId)}|${key}|${sid}`;
  if (draftCache.has(ck)) return draftCache.get(ck);
  let raw = {};
  try {
    raw = await spindle.userStorage.getJson(draftPath(key, sid), { fallback: {}, userId });
  } catch (e) {
    spindle.log.warn("[Copilot] load draft failed: " + e.message);
  }
  const d = { key, sid, ...cleanDraft(raw) };
  if (draftCache.size > 12) draftCache.clear();
  draftCache.set(ck, d);
  return d;
}

async function saveDraft(userId, d) {
  try {
    await spindle.userStorage.setJson(draftPath(d.key, d.sid), { fields: d.fields, created: d.created, base: d.base, book: d.book, persona: d.persona, snap: d.snap }, { userId });
  } catch (e) {
    spindle.log.warn("[Copilot] save draft failed: " + e.message);
  }
}

const draftHas = (d) => CARD_FIELDS.some((k) => d.fields[k].trim());
const lightDraft = (d) => ({
  fields: d.fields, created: d.created, base: d.base, book: d.book, persona: d.persona, snap: d.snap,
  dirty: { card: cardDirty(d), book: bookDirty(d.book), persona: personaDirty(d.persona) },
});
const draftText = (d) =>
  CARD_FIELDS.filter((k) => d.fields[k].trim()).map((k) => `@@${k}\n${d.fields[k].trim()}`).join("\n");

const cardTags = (f, tagIt) => [...new Set([...f.tags.split(",").map((t) => t.trim()).filter(Boolean).slice(0, 30), ...(tagIt ? ["danny-copilot"] : [])])];
const cardAlts = (f) => f.alternate_greetings.split(/\n\s*-{3,}\s*\n/).map((x) => x.trim()).filter(Boolean).slice(0, 10);
const cardInput = (f, tagIt) => ({
  name: f.name.trim(), description: f.description, scenario: f.scenario, first_mes: f.first_message,
  creator_notes: f.creator_notes, tags: cardTags(f, tagIt !== false), alternate_greetings: cardAlts(f),
});
const cardLiveFields = (c) => ({
  name: String(c.name || ""), description: String(c.description || ""), scenario: String(c.scenario || ""),
  first_message: String(c.first_mes || ""), creator_notes: String(c.creator_notes || ""),
  tags: (Array.isArray(c.tags) ? c.tags : []).filter((t) => t !== "danny-copilot").join(", "),
  alternate_greetings: (Array.isArray(c.alternate_greetings) ? c.alternate_greetings : []).join("\n---\n"),
});

async function saveCard(userId, d, opts) {
  if (!d.created) throw new Error("There's no linked card to save to.");
  const f = d.fields;
  if (!f.name.trim()) throw new Error("The card needs a name.");
  const live = await spindle.characters.get(d.created.id, userId);
  if (!live) throw new Error("That card no longer exists. Detach it, then create it again.");
  if (!opts.force && d.snap) {
    const lf = cardLiveFields(live);
    const diffs = CARD_FIELDS.filter((k) => lf[k].trim() !== (d.snap.fields[k] || "").trim());
    if (diffs.length) return { ok: false, conflict: true, items: diffs.map((k) => k.replace("_", " ")) };
  }
  if (typeof spindle.characters.update !== "function") throw new Error("This version of Lumiverse can't update cards from extensions.");
  const input = cardInput(f, d.created.owned !== false || (Array.isArray(live.tags) && live.tags.includes("danny-copilot")));
  if (d.created.owned === false) {
    // opened from the library: send the fields this editor doesn't show unchanged, so nothing is lost
    for (const k of ["personality", "mes_example", "system_prompt", "post_history_instructions"]) {
      if (live[k] !== undefined && live[k] !== null) input[k] = live[k];
    }
  }
  await spindle.characters.update(d.created.id, input, userId);
  d.created.name = f.name.trim();
  d.snap = { fields: { ...f } };
  await saveDraft(userId, d);
  spindle.sendToFrontend({ type: "draft", draft: lightDraft(d), quiet: true }, userId);
  return { ok: true };
}

async function saveBook(userId, d, opts) {
  needWB();
  const b = d.book;
  if (!b.created) throw new Error("There's no linked lorebook to save to.");
  if (!b.snap) throw new Error("This lorebook was created before linked editing existed. Detach it, then use Open lorebook to edit the real one.");
  const bookId = b.created.id;
  const live = await listEntries(bookId, userId);
  const liveById = new Map(live.map((le) => [String(le.id), le]));
  if (!opts.force && b.snap) {
    const items = [];
    for (const x of b.snap.entries) {
      const le = liveById.get(x.entryId);
      if (!le) items.push(`${x.title || "An entry"} (deleted in Lumiverse)`);
      else if (entrySig(entryFromLive(le)) !== x.sig) items.push(x.title || "An entry");
    }
    if (items.length) return { ok: false, conflict: true, items: items.slice(0, 8) };
  }
  if (b.snap && (b.name !== b.snap.name || b.description !== b.snap.description)) {
    try {
      await spindle.world_books.update(bookId, { name: b.name || "Marginalia lorebook", description: b.description || "" }, userId);
      b.created.name = b.name || b.created.name;
    } catch (e) {
      spindle.log.warn("[Copilot] lorebook rename failed: " + e.message);
    }
  }
  const keep = new Set(b.entries.map((e) => e.entryId).filter(Boolean));
  for (const x of (b.snap && b.snap.entries) || []) {
    if (!keep.has(x.entryId) && liveById.has(x.entryId)) await spindle.world_books.entries.delete(x.entryId, userId);
  }
  for (const e of b.entries) {
    if (e.entryId && liveById.has(e.entryId)) {
      if (entrySig(e) !== entrySig(entryFromLive(liveById.get(e.entryId)))) await spindle.world_books.entries.update(e.entryId, bookEntryInput(e), userId);
    } else {
      const made = await spindle.world_books.entries.create(bookId, bookEntryInput(e), userId);
      e.entryId = String(made.id);
    }
  }
  syncBookFromLive(b, await listEntries(bookId, userId));
  b.created.count = b.entries.length;
  loreCache.clear();
  namesCache.clear();
  await saveDraft(userId, d);
  spindle.sendToFrontend({ type: "draft", draft: lightDraft(d), quiet: true }, userId);
  return { ok: true };
}

async function savePersona(userId, d, opts) {
  const p = d.persona;
  if (!p.created) throw new Error("There's no linked persona to save to.");
  if (!p.name.trim()) throw new Error("The persona needs a name.");
  const live = await spindle.personas.get(p.created.id, userId);
  if (!live) throw new Error("That persona no longer exists. Detach it, then create it again.");
  if (!opts.force && p.snap && personaSig(personaFromLive(live)) !== p.snap.sig) {
    return { ok: false, conflict: true, items: ["name, title, description or add-ons"] };
  }
  const meta = live.metadata && typeof live.metadata === "object" ? { ...live.metadata } : {};
  const byId = new Map((Array.isArray(meta.addons) ? meta.addons : []).filter((a) => a && a.id).map((a) => [String(a.id), a]));
  meta.addons = p.addons.map((a, i) => ({ ...(byId.get(a.id) || {}), id: a.id, label: a.label, content: a.content, enabled: a.enabled, sort_order: i }));
  await spindle.personas.update(p.created.id, { name: p.name.trim(), title: p.title, description: p.description, metadata: meta }, userId);
  p.created.name = p.name.trim();
  p.snap = { sig: personaSig(p) };
  await saveDraft(userId, d);
  spindle.sendToFrontend({ type: "draft", draft: lightDraft(d), quiet: true }, userId);
  return { ok: true };
}

async function autoSave(userId, d, kind) {
  try {
    const st = await getSettings(userId);
    if (!st.autoSave) return;
    let r = null;
    if (kind === "card" && d.created) r = await saveCard(userId, d, { force: false });
    else if (kind === "book" && d.book.created) r = await saveBook(userId, d, { force: false });
    else if (kind === "persona" && d.persona.created) r = await savePersona(userId, d, { force: false });
    if (r && !r.ok) {
      spindle.sendToFrontend({ type: "notice", text: `Auto-save skipped: the ${kind === "book" ? "lorebook" : kind} was changed in Lumiverse. Open Drafts to review.` }, userId);
    }
  } catch (e) {
    spindle.log.warn("[Copilot] auto-save failed: " + e.message);
    spindle.sendToFrontend({ type: "notice", text: "Auto-save failed: " + e.message }, userId);
  }
}

async function activeDraft(userId) {
  const { key } = await resolveKey(userId);
  const sidx = await getSessions(key, userId);
  return getDraft(userId, key, sidx.active);
}

// ---------- example cards (style references for the card maker) ----------
const exampleCache = new Map();
async function getExampleCard(id, userId) {
  const ck = `${uk(userId)}|${id}`;
  const hit = exampleCache.get(ck);
  if (hit && Date.now() - hit.at < 300000) return hit.val;
  const c = await spindle.characters.get(String(id), userId);
  const val = c ? { name: String(c.name || "Example"), description: clip(c.description, 12000) } : null;
  if (exampleCache.size > 12) exampleCache.clear();
  exampleCache.set(ck, { at: Date.now(), val });
  return val;
}

// the card a variant is based on (full text, so the variant keeps its structure)
async function getBaseCard(id, userId) {
  const c = await spindle.characters.get(String(id), userId);
  if (!c) return null;
  const parts = [
    ["name", c.name],
    ["tags", Array.isArray(c.tags) ? c.tags.filter((t) => t !== "danny-copilot").join(", ") : ""],
    ["creator_notes", clip(c.creator_notes, 3000)],
    ["scenario", clip(c.scenario, 4000)],
    ["first_message", clip(c.first_mes, 6000)],
    ["description", clip(c.description, 12000)],
  ].filter(([, v]) => v && String(v).trim());
  return { name: String(c.name || "Card"), text: parts.map(([k, v]) => `@@${k}\n${String(v).trim()}`).join("\n") };
}

// ---------- lorebooks for General chat ----------
// General sessions have no roleplay chat to scan, so each session gets its own attached lorebooks.
// Entries are matched against the recent Copilot conversation, or all included when "every entry" is on.
const gbooksCache = new Map();
const gbooksPath = (key, sid) => `copilot_gbooks_${san(key)}_${san(sid)}.json`;
const bookNames = new Map();
const entriesCache = new Map();

async function getGBooks(userId, key, sid) {
  const ck = `${uk(userId)}|${key}|${sid}`;
  if (gbooksCache.has(ck)) return gbooksCache.get(ck);
  let raw = {};
  try {
    raw = await spindle.userStorage.getJson(gbooksPath(key, sid), { fallback: {}, userId });
  } catch (e) {
    spindle.log.warn("[Copilot] load attached lorebooks failed: " + e.message);
  }
  const g = { key, sid, ids: strArr(raw && raw.ids, 10, 100), all: !!(raw && raw.all === true) };
  if (gbooksCache.size > 12) gbooksCache.clear();
  gbooksCache.set(ck, g);
  return g;
}

async function saveGBooks(userId, g) {
  try {
    await spindle.userStorage.setJson(gbooksPath(g.key, g.sid), { ids: g.ids, all: g.all }, { userId });
  } catch (e) {
    spindle.log.warn("[Copilot] save attached lorebooks failed: " + e.message);
  }
}

async function bookNameCached(id, userId) {
  const ck = `${uk(userId)}|${id}`;
  const hit = bookNames.get(ck);
  if (hit && Date.now() - hit.at < 300000) return hit.name;
  let name = "Lorebook";
  try {
    const bk = await spindle.world_books.get(id, userId);
    if (bk && bk.name) name = String(bk.name);
  } catch (e) {}
  if (bookNames.size > 100) bookNames.clear();
  bookNames.set(ck, { at: Date.now(), name });
  return name;
}

async function listEntriesCached(bookId, userId) {
  const ck = `${uk(userId)}|${bookId}`;
  const hit = entriesCache.get(ck);
  if (hit && Date.now() - hit.at < 20000) return hit.entries;
  const entries = await listEntries(bookId, userId);
  if (entriesCache.size > 20) entriesCache.clear();
  entriesCache.set(ck, { at: Date.now(), entries });
  return entries;
}

function matchKey(e, k, text) {
  const s = String(k).trim();
  if (!s) return false;
  if (e.use_regex) {
    try {
      const m = s.match(/^\/(.+)\/([a-z]*)$/i);
      const re = m ? new RegExp(m[1], m[2]) : new RegExp(s, e.case_sensitive ? "" : "i");
      return re.test(text);
    } catch (err) {
      return false;
    }
  }
  const hay = e.case_sensitive ? text : text.toLowerCase();
  const needle = e.case_sensitive ? s : s.toLowerCase();
  if (e.match_whole_words) {
    const esc = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^\\p{L}\\p{N}_])${esc}($|[^\\p{L}\\p{N}_])`, "u").test(hay);
  }
  return hay.includes(needle);
}

// A close approximation of Lumiverse's keyword matching (primary keys, secondary keys, regex, whole words).
function entryMatches(e, text) {
  if (e.constant) return true;
  const keys = (Array.isArray(e.key) ? e.key : []).filter((k) => typeof k === "string" && k.trim());
  if (!keys.length || !keys.some((k) => matchKey(e, k, text))) return false;
  const sec = (Array.isArray(e.keysecondary) ? e.keysecondary : []).filter((k) => typeof k === "string" && k.trim());
  if (!e.selective || !sec.length) return true;
  const n = sec.filter((k) => matchKey(e, k, text)).length;
  switch (e.selective_logic) {
    case 1: return n === 0;
    case 2: return n > 0;
    case 3: return n < sec.length;
    default: return n === sec.length;
  }
}

async function getGeneralLore(userId, bookIds, scan, all) {
  const out = [];
  for (const bid of bookIds.slice(0, 10)) {
    const bname = await bookNameCached(bid, userId);
    let entries = [];
    try {
      entries = await listEntriesCached(bid, userId);
    } catch (e) {
      spindle.log.warn("[Copilot] lorebook entries failed: " + e.message);
    }
    for (const e of entries) {
      if (!e || e.disabled) continue;
      const content = String(e.content || "");
      if (!content.trim()) continue;
      out.push({
        name: `World Info: ${e.comment || "Entry"}`,
        content,
        source: bname,
        triggered: all || entryMatches(e, scan),
      });
      if (out.length >= 400) return out;
    }
  }
  return out;
}

// Which prefs file holds the exclude/pin choices: the chat, or the General session.
async function loreScopeId(userId) {
  const { settings, active } = await resolveKey(userId);
  const st = await sessionState(settings, active, userId);
  if (!st.reading) return loreScope(st.key, st.sid);
  return active.id;
}

// ---------- lorebook books and entries (for proposals) ----------
function needWB() {
  if (!spindle.world_books) {
    throw new Error("Marginalia doesn't have the lorebook permission yet. Approve it in the extension's permissions.");
  }
}

async function listAllBooks(userId) {
  needWB();
  const out = [];
  for (let offset = 0; offset < 1000; offset += 200) {
    const r = await spindle.world_books.list({ limit: 200, offset, userId });
    const data = (r && r.data) || [];
    for (const b of data) out.push({ id: b.id, name: b.name });
    if (data.length < 200) break;
  }
  return out;
}

async function listEntries(bookId, userId) {
  needWB();
  const out = [];
  for (let offset = 0; offset < 1000; offset += 200) {
    const r = await spindle.world_books.entries.list(bookId, { limit: 200, offset, userId });
    const data = (r && r.data) || [];
    for (const e of data) out.push(e);
    if (data.length < 200) break;
  }
  return out;
}

// The lorebooks attached to the active chat's character card.
async function getAttached(userId) {
  const active = await spindle.chats.getActive(userId);
  if (!active || !active.character_id) return { characterName: "", books: [] };
  const ck = `${uk(userId)}|${active.id}`;
  const hit = attachedCache.get(ck);
  if (hit && Date.now() - hit.at < 30000) return hit.val;

  const c = await spindle.characters.get(active.character_id, userId);
  const books = [];
  if (spindle.world_books) {
    const ids = c && Array.isArray(c.world_book_ids) ? c.world_book_ids : [];
    for (const id of ids.slice(0, 10)) {
      try {
        const b = await spindle.world_books.get(id, userId);
        if (b) books.push({ id: b.id, name: b.name });
      } catch (e) {
        spindle.log.warn("[Copilot] attached book load failed: " + e.message);
      }
    }
  }
  const val = { characterName: (c && c.name) || "", books };
  attachedCache.set(ck, { at: Date.now(), val });
  return val;
}

async function getEntryNames(userId, books) {
  const key = `${uk(userId)}|${books.map((b) => b.id).join(",")}`;
  const hit = namesCache.get(key);
  if (hit && Date.now() - hit.at < 60000) return hit.names;
  const names = [];
  for (const b of books.slice(0, 3)) {
    try {
      for (const e of await listEntries(b.id, userId)) if (e.comment) names.push(String(e.comment));
    } catch (e) {
      spindle.log.warn("[Copilot] entry names failed: " + e.message);
    }
  }
  namesCache.set(key, { at: Date.now(), names });
  return names;
}

function proposalText(attached, names) {
  let t = PROPOSAL_RULES;
  if (attached.books.length && names.length) {
    t += `\n\nExisting entries in ${attached.books.map((b) => b.name).join(", ")}: ${clip(names.slice(0, 120).join("; "), 3000)}`;
  }
  return t;
}

function cardBlock(c) {
  const parts = [
    ["Description", c.description],
    ["Personality", c.personality],
    ["Scenario", c.scenario],
  ]
    .filter(([, v]) => v && String(v).trim())
    .map(([k, v]) => `${k}: ${clip(v, 6000)}`);
  return `<character_card name="${c.name}">\n${parts.join("\n\n")}\n</character_card>`;
}

function personaBlock(p) {
  const parts = [];
  if (p.title) parts.push(`Title: ${clip(p.title, 500)}`);
  if (p.description) parts.push(`Description: ${clip(p.description, 6000)}`);
  return `<user_persona name="${p.name}">\n${parts.join("\n\n")}\n</user_persona>`;
}

// Real triggered lorebook content, taken from a dry run of Lumiverse's own prompt assembly.
// Cached briefly so previews and sends don't re-run it for the same chat state.
const entryCache = new Map();
async function getEntryCached(id, userId) {
  const ck = `${uk(userId)}|${id}`;
  const hit = entryCache.get(ck);
  if (hit && Date.now() - hit.at < 120000) return hit.e;
  const e = await spindle.world_books.entries.get(String(id), userId);
  if (entryCache.size > 400) entryCache.clear();
  entryCache.set(ck, { at: Date.now(), e });
  return e;
}

// Triggered lorebook entries for the chat. Uses Lumiverse's own activation, which covers every attached
// lorebook (character, persona, chat and global). Falls back to a dry run on older versions.
async function getLore(chatId, userId, sig) {
  const key = `${uk(userId)}|${chatId}|${sig}`;
  const hit = loreCache.get(key);
  if (hit && Date.now() - hit.at < 60000) return hit;

  let blocks = [];
  let stats = null;
  let sources = null;
  try {
    if (!spindle.world_books || typeof spindle.world_books.getActivated !== "function") {
      throw new Error("getActivated isn't available");
    }
    const acts = await spindle.world_books.getActivated(chatId, userId);
    const list = Array.isArray(acts) ? acts.slice(0, 150) : [];
    const full = [];
    for (let i = 0; i < list.length; i += 10) {
      const part = await Promise.all(list.slice(i, i + 10).map((a) => getEntryCached(a.id, userId).catch(() => null)));
      full.push(...part);
    }
    sources = {};
    list.forEach((a, i) => {
      const e = full[i];
      const content = e && typeof e.content === "string" ? e.content : "";
      if (!content.trim()) return;
      const src = a.bookSource || "unknown";
      sources[src] = (sources[src] || 0) + 1;
      blocks.push({ name: `World Info: ${a.comment || (e && e.comment) || "Entry"}`, content, source: src });
    });
  } catch (e) {
    spindle.log.warn("[Copilot] getActivated failed, using a dry run instead: " + e.message);
    sources = null;
    const result = await spindle.generate.dryRun({ chatId }, userId);
    blocks = (result.breakdown || [])
      .filter((b) => b && b.type === "world_info" && typeof b.content === "string" && b.content.trim())
      .map((b) => ({ name: String(b.name || "World Info"), content: b.content, source: "" }));
    stats = result.worldInfoStats || null;
  }

  const entry = { at: Date.now(), blocks, stats, sources };
  if (loreCache.size > 20) loreCache.clear();
  loreCache.set(key, entry);
  return entry;
}

// "World Info Before: Souma Kagetora" -> "Souma Kagetora" (stable even if the entry's position changes)
function entryLabel(name) {
  const s = String(name || "");
  const i = s.indexOf(":");
  return (i >= 0 ? s.slice(i + 1) : s).trim() || s;
}

// Decides which triggered entries fit: excluded are dropped, pinned go first and always fit,
// the rest fill whatever budget is left in their original order.
function planLore(blocks, prefs, budgetTokens) {
  const excluded = new Set(prefs.excluded);
  const pinned = new Set(prefs.pinned);
  const items = blocks.map((b) => {
    const key = entryLabel(b.name);
    return {
      key,
      name: b.name,
      source: b.source || "",
      text: b.content,
      sent: b.content,
      tokens: Math.ceil(b.content.length / 4),
      excluded: excluded.has(key),
      pinned: pinned.has(key),
      active: b.triggered !== false,
      state: "over",
    };
  });

  let remaining = budgetTokens * 4;
  const live = items.filter((x) => !x.excluded && (x.active || x.pinned));
  const order = [...live.filter((x) => x.pinned), ...live.filter((x) => !x.pinned)];
  for (const it of order) {
    if (it.pinned) {
      it.state = "in";
      remaining = Math.max(0, remaining - it.text.length);
    } else if (remaining <= 0) {
      it.state = "over";
    } else if (it.text.length > remaining) {
      let cut = it.text.slice(0, remaining);
      const nl = cut.lastIndexOf("\n");
      if (nl > remaining * 0.5) cut = cut.slice(0, nl);
      it.sent = cut.trimEnd() + "\n[…trimmed to fit the lorebook budget]";
      it.state = "trimmed";
      remaining = 0;
    } else {
      it.state = "in";
      remaining -= it.text.length;
    }
  }
  for (const it of items) if (it.excluded) it.state = "off";
  for (const it of items) if (!it.excluded && !it.active && !it.pinned) it.state = "idle";
  return items;
}

// Builds everything that goes into the system message, as labelled sections.
// Used by both generation and the Context preview so they can never drift apart.
async function buildContext(userId, settings, opts = {}) {
  const active = await spindle.chats.getActive(userId);
  const sess = await sessionState(settings, active, userId);
  const useChat = sess.reading;
  const cfg = sess.cfg;
  if (useChat) settings = await withChatCtx({ ...settings, mode: settings.mode === "general" ? "chat" : settings.mode }, active, userId).then((s) => ({ ...s, mode: settings.mode }));
  if (cfg.voice) settings = { ...settings, voice: cfg.voice };
  if (cfg.length) settings = { ...settings, length: cfg.length };

  const sections = [
    { id: "system", label: "System prompt", text: settings.systemPrompt.trim() || DEFAULT_SYSTEM },
  ];
  if (settings.voice !== "default" && DEFAULT_VOICES[settings.voice]) {
    const dv = DEFAULT_VOICES[settings.voice];
    const vtext = (settings.voiceTexts[settings.voice] || "").trim() || dv.text;
    sections.push({ id: "voice", label: `Voice: ${dv.name}`, text: `VOICE\n${vtext}${VOICE_NOTE}` });
  }
  const notes = [];
  let loreItems = [];
  let msgsInfo = null;

  const rule = LENGTH_RULES[settings.length];
  if (rule) {
    sections.push({
      id: "length",
      label: `Response length (${LENGTH_LABELS[settings.length]})`,
      text: rule,
    });
  }

  if (settings.proposals) {
    let attached = { characterName: "", books: [] };
    let names = [];
    if (useChat) {
      try {
        attached = await getAttached(userId);
        names = await getEntryNames(userId, attached.books);
      } catch (e) {
        spindle.log.warn("[Copilot] proposal context failed: " + e.message);
      }
    }
    sections.push({
      id: "proposals",
      label: "Lorebook proposals (instructions)",
      text: proposalText(attached, names),
    });
  }

  if (settings.chatEdits && useChat) {
    sections.push({
      id: "chatedits",
      label: "Chat edit proposals (instructions)",
      text: CHAT_EDIT_RULES,
    });
  }

  // card maker: instructions when the writer asks for a card or a draft exists, plus the current draft
  let cardActive = false;
  if (settings.cardMaker) {
    try {
      const dkey = sessionKeyFor(settings, active);
      const dsx = await getSessions(dkey, userId);
      const dr = await getDraft(userId, dkey, dsx.active);
      const has = draftHas(dr);
      if (has || opts.cardIntent || dr.base) {
        cardActive = true;
        const lenSec = sections.find((x) => x.id === "length");
        if (lenSec) lenSec.text += "\nThis only applies to normal chat replies. Card drafts follow the card style rules instead, whatever the length setting says.";
        const tpl = CARD_TEMPLATES[settings.cardTemplate] || CARD_TEMPLATES.oc;
        let ct = `${CARD_RULES}\n\n${CARD_STYLE}\n\n${tpl.text}\n\n${CARD_NSFW}`;
        if (settings.cardNotes.trim()) ct += `\n\nThe writer's card style notes:\n${settings.cardNotes.trim()}`;
        sections.push({ id: "cardmaker", label: `Card maker (${tpl.name})`, text: ct });
        if (dr.base) {
          try {
            const bc = await getBaseCard(dr.base.id, userId);
            if (bc) {
              sections.push({
                id: "cardbase",
                label: `Variant base: ${bc.name}`,
                text: `VARIANT BASE: the writer wants a VARIANT of the existing card "${bc.name}". Use this card as the base: keep its structure, formatting, level of detail and every detail the writer doesn't mention. Change only what the writer asks for (an AU, a new setting, a different dynamic). Give the variant its own name unless told otherwise, and write the complete card in a card_draft block. Never copy a style from anywhere else.\n${bc.text}`,
              });
            } else {
              notes.push("The base card for this variant no longer exists.");
            }
          } catch (e) {
            spindle.log.warn("[Copilot] variant base failed: " + e.message);
          }
        }
        const exIds = dr.base ? [] : [].concat((settings.cardExamples || {})[settings.cardTemplate] || []).filter(Boolean).slice(0, 3);
        for (const [exIdx, exId] of exIds.entries()) {
          try {
            const ex = await getExampleCard(exId, userId);
            if (ex && ex.description.trim()) {
              sections.push({
                id: `cardexample${exIdx}`,
                label: `Card example: ${ex.name}`,
                text: `STYLE REFERENCE: "${ex.name}" is a finished card for this template. Match its structure, level of detail, tone and formatting exactly. Never copy its content.\n${ex.description}`,
              });
            }
          } catch (e) {
            spindle.log.warn("[Copilot] example card failed: " + e.message);
          }
        }
        if (has) {
          sections.push({
            id: "carddraft",
            label: "Card draft (current)",
            text: `CURRENT CARD DRAFT. Update it by writing a card_draft block with only the fields you change.\n${draftText(dr)}`,
          });
        }
      }
    } catch (e) {
      spindle.log.warn("[Copilot] card maker failed: " + e.message);
    }
  }

  let bookActive = false;
  let personaActive = false;
  // lorebook maker: instructions when the writer asks for a new lorebook or a book draft exists
  if (settings.bookMaker) {
    try {
      const bkey = sessionKeyFor(settings, active);
      const bsx = await getSessions(bkey, userId);
      const bd = await getDraft(userId, bkey, bsx.active);
      const hasBook = bd.book && bd.book.entries.length > 0;
      if (hasBook || opts.bookIntent) {
        bookActive = true;
        sections.push({ id: "bookmaker", label: "Lorebook maker (instructions)", text: BOOK_RULES });
        if (hasBook) {
          sections.push({
            id: "bookdraft",
            label: "Lorebook draft (current)",
            text: `CURRENT LOREBOOK DRAFT. To change it, write the full lorebook_draft block again, or add entries with @@mode append.\n${bookDraftText(bd.book)}`,
          });
        }
      }
    } catch (e) {
      spindle.log.warn("[Copilot] lorebook maker failed: " + e.message);
    }
  }

  // persona maker
  if (settings.personaMaker) {
    try {
      const pkey = sessionKeyFor(settings, active);
      const psx = await getSessions(pkey, userId);
      const pd = await getDraft(userId, pkey, psx.active);
      const hasPersona = !!(pd.persona.name || pd.persona.description || pd.persona.addons.length);
      if (hasPersona || opts.personaIntent) {
        personaActive = true;
        sections.push({ id: "personamaker", label: "Persona maker (instructions)", text: PERSONA_RULES });
        if (hasPersona) {
          sections.push({ id: "personadraft", label: "Persona draft (current)", text: `CURRENT PERSONA DRAFT. To change it, write the full persona_draft block again.\n${personaDraftText(pd.persona)}` });
        }
      }
    } catch (e) {
      spindle.log.warn("[Copilot] persona maker failed: " + e.message);
    }
  }

  // custom prompts: the writer's own standing instructions
  {
    const scopes = new Set(["all"]);
    if (cardActive) scopes.add("card");
    if (bookActive) scopes.add("book");
    if (personaActive) scopes.add("persona");
    for (const [i, cp] of (settings.customPrompts || []).entries()) {
      if (cp.on && cp.text.trim() && scopes.has(cp.scope) && !(cfg.offPrompts || []).includes(cp.id)) {
        sections.push({ id: `custom${i}`, label: `Custom prompt: ${cp.name || "Untitled"}`, text: cp.text.trim() });
      }
    }
  }

  // attachments: text files go into the system message, images ride on the last user message
  let images = [];
  let imgTokensTotal = 0;
  try {
    const shelfKey = sessionKeyFor(settings, active);
    const sidx = await getSessions(shelfKey, userId);
    const shelf = await getShelf(userId, shelfKey, sidx.active);
    if (shelf.items.some((x) => x.on && typeof x.src === "string" && x.src.startsWith("preset:"))) {
      sections.push({ id: "presetedits", label: "Preset edit proposals (instructions)", text: PRESET_EDIT_RULES });
    }
    shelf.items
      .filter((x) => x.on && x.kind === "text")
      .forEach((x, i) => {
        sections.push({
          id: `file${i}`,
          label: `Attachment: ${x.name}`,
          text: `<attached_file name="${x.name}">\n${x.text}\n</attached_file>`,
        });
      });
    const imgs = shelf.items.filter((x) => x.on && x.kind === "image");
    imgTokensTotal = imgs.reduce((a, x) => a + itemTokens(x), 0);
    if (imgs.length) {
      notes.push(
        `${imgs.length} image${imgs.length > 1 ? "s" : ""} attached (~${imgTokensTotal} tokens). Needs a vision-capable model.`,
      );
      if (opts.forSend) images = imgs.map((x) => ({ data: x.data, mime: x.mime }));
    }
  } catch (e) {
    spindle.log.warn("[Copilot] attachments failed: " + e.message);
  }

  // General chat: lorebooks attached to this Copilot session
  let generalInfo = null;
  if (!useChat) {
    try {
      const gkey = sessionKeyFor(settings, active);
      const gsx = await getSessions(gkey, userId);
      const gb = await getGBooks(userId, gkey, gsx.active);
      const named = [];
      for (const id of gb.ids) named.push({ id, name: await bookNameCached(id, userId) });
      // a linked card brings its own text and lorebooks along
      let linkedBooks = [];
      if (cfg.reads === "card") {
        const c = await spindle.characters.get(cfg.cardId, userId);
        if (c) {
          sections.push({ id: "card", label: `Linked card: ${c.name}`, text: cardBlock(c) });
          linkedBooks = (Array.isArray(c.world_book_ids) ? c.world_book_ids : []).slice(0, 10);
        } else notes.push("The linked card no longer exists.");
      }
      const bookIds = [...new Set([...gb.ids, ...linkedBooks])];
      const loreOn = settings.includeLore || linkedBooks.length > 0;
      generalInfo = { books: named, all: gb.all, off: !loreOn };
      if (loreOn && bookIds.length) {
        const hist = await loadHistory(sessPath(gkey, gsx.active), userId);
        const scan = [...hist.slice(-6).map((m) => m.content), opts.text || ""].join("\n");
        const gl = await getGeneralLore(userId, bookIds, scan, gb.all);
        const prefs = await getLorePrefs(loreScope(gkey, gsx.active), userId);
        loreItems = planLore(gl, prefs, settings.loreBudget);
        const inc = loreItems.filter((x) => x.state === "in" || x.state === "trimmed");
        inc.forEach((x, i) => {
          sections.push({
            id: `lore${i}`,
            label: `Lorebook: ${x.key}`,
            text: `<lorebook name="${x.name}">\n${x.sent}\n</lorebook>`,
          });
        });
        const idle = loreItems.filter((x) => x.state === "idle").length;
        const over = loreItems.filter((x) => x.state === "over").length;
        const off = loreItems.filter((x) => x.state === "off").length;
        const extra = [];
        if (idle) extra.push(`${idle} not triggered`);
        if (off) extra.push(`${off} turned off`);
        if (over) extra.push(`${over} over the ~${settings.loreBudget} token budget`);
        notes.push(
          `Lorebook: ${inc.length} of ${loreItems.length} entries included` +
            (extra.length ? ` (${extra.join(", ")})` : "") + ".",
        );
      } else if (loreOn) {
        notes.push("No lorebook attached to this chat yet.");
      }
    } catch (e) {
      spindle.log.warn("[Copilot] general lorebook failed: " + e.message);
      notes.push("Lorebook unavailable: " + e.message);
    }
  }

  if (useChat) {
    if (settings.includeCard && active.character_id) {
      try {
        const c = await spindle.characters.get(active.character_id, userId);
        if (c) sections.push({ id: "card", label: `Character card: ${c.name}`, text: cardBlock(c) });
      } catch (e) {
        spindle.log.warn("[Copilot] card load failed: " + e.message);
      }
    }

    if (settings.includePersona) {
      try {
        const p = await spindle.personas.getActive(userId);
        if (p) sections.push({ id: "persona", label: `Persona: ${p.name}`, text: personaBlock(p) });
      } catch (e) {
        spindle.log.warn("[Copilot] persona load failed: " + e.message);
      }
    }

    const pick = await getPick(active.id, userId);
    let msgs = [];
    if (settings.ctxCount > 0 || settings.includeLore || pick.mode === "manual" || opts.withMessages) {
      msgs = await readMessages(active.id);
    }

    if (settings.includeLore) {
      try {
        const last = msgs[msgs.length - 1];
        const sig = `${msgs.length}:${last && last.id ? last.id : ""}:${last ? String(last.content).length : 0}`;
        const lore = await getLore(active.id, userId, sig);
        const prefs = await getLorePrefs(active.id, userId);
        loreItems = planLore(lore.blocks, prefs, settings.loreBudget);

        const st = lore.stats;
        if (lore.sources) {
          const parts = Object.entries(lore.sources).map(([k, n]) => `${n} ${k}`);
          notes.push(`Lorebook: ${loreItems.length} entries triggered${parts.length ? " (" + parts.join(", ") + ")" : ""}.`);
        } else if (st) {
          notes.push(`Lorebook: ${st.activatedAfterBudget} of ${st.totalCandidates} entries triggered.`);
        }

        if (!loreItems.length) {
          notes.push("No lorebook entries are triggered right now.");
        } else {
          const inc = loreItems.filter((x) => x.state === "in" || x.state === "trimmed");
          const off = loreItems.filter((x) => x.state === "off").length;
          const over = loreItems.filter((x) => x.state === "over").length;
          inc.forEach((x, i) => {
            sections.push({
              id: `lore${i}`,
              label: `Lorebook: ${x.key}`,
              text: `<lorebook name="${x.name}">\n${x.sent}\n</lorebook>`,
            });
          });
          const extra = [];
          if (off) extra.push(`${off} turned off`);
          if (over) extra.push(`${over} over the ~${settings.loreBudget} token budget`);
          notes.push(
            `Included ${inc.length} of ${loreItems.length} triggered entries` +
              (extra.length ? ` (${extra.join(", ")})` : "") + ".",
          );
        }
      } catch (e) {
        spindle.log.warn("[Copilot] lorebook failed: " + e.message);
        notes.push("Lorebook unavailable: " + e.message);
      }
    }

    // which chat messages are included: hand-picked ids, or the last N
    let chosen = [];
    if (pick.mode === "manual") {
      const set = new Set(pick.ids);
      chosen = msgs.map((m, i) => ({ m, i })).filter((x) => set.has(String(x.m.id)));
    } else if (settings.ctxCount > 0) {
      chosen = msgs.map((m, i) => ({ m, i }));
    }
    if (!settings.readHidden) chosen = chosen.filter((x) => !isHidden(x.m));
    if (pick.mode !== "manual" && settings.ctxCount > 0) chosen = chosen.slice(-settings.ctxCount);

    if (chosen.length) {
      const parts = [];
      let prev = -2;
      for (const x of chosen) {
        if (prev >= 0 && x.i - prev > 1) parts.push("[…]");
        parts.push(`[${settings.chatEdits ? "#" + x.i + " " : ""}${x.m.role}] ${x.m.content}`);
        prev = x.i;
      }
      sections.push({
        id: "chat",
        label: `Chat messages (${chosen.length})`,
        text: `<roleplay_context>\n${parts.join("\n\n")}\n</roleplay_context>`,
      });
    }

    if (opts.withMessages) {
      const sel = new Set(chosen.map((x) => String(x.m.id)));
      const limit = opts.limit || 60;
      const startIdx = Math.max(0, msgs.length - limit);
      msgsInfo = {
        mode: pick.mode,
        total: msgs.length,
        selected: chosen.length,
        items: msgs.slice(startIdx).map((m, k) => ({
          id: String(m.id),
          i: startIdx + k,
          role: m.role,
          tokens: Math.ceil(String(m.content).length / 4),
          preview: String(m.content).replace(/\s+/g, " ").trim().slice(0, 160),
          sel: sel.has(String(m.id)),
          hidden: isHidden(m),
          locked: !settings.readHidden && isHidden(m),
        })),
      };
    }
  }

  const lore = loreItems.map((x) => ({
    key: x.key,
    name: x.name,
    tokens: x.tokens,
    state: x.state,
    pinned: x.pinned,
    excluded: x.excluded,
    source: x.source,
    text: x.text,
  }));

  const ctxOwn = useChat && !!(await getChatCtx(active.id, userId));

  return { ctxOwn, sections, notes, useChat, lore, msgs: msgsInfo, images, imgTokens: imgTokensTotal, cardActive, general: generalInfo };
}

async function sendPreview(userId) {
  const settings = await getSettings(userId);
  const limit = limitCache[uk(userId)] || 60;
  const { ctxOwn, sections, notes, useChat, lore, msgs, imgTokens, general } = await buildContext(userId, settings, {
    withMessages: true,
    limit,
  });
  spindle.sendToFrontend({ type: "context_preview", ctxOwn, sections, notes, useChat, lore, msgs, imgTokens, general }, userId);
}

spindle.log.info("[Copilot] backend started");

spindle.onFrontendMessage(async (payload, userId) => {
  switch (payload && payload.type) {
    case "init": {
      try {
        await sendInit(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] init failed: " + e.message);
      }
      break;
    }

    case "session_new": {
      try {
        const { key } = await resolveKey(userId);
        const idx = await getSessions(key, userId);
        if (idx.list.length >= 100) break;
        const id = "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
        await saveSessions(key, userId, {
          active: id,
          list: [...idx.list, { id, name: `Session ${idx.list.length + 1}` }],
        });
        await sendInit(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] session_new failed: " + e.message);
      }
      break;
    }

    case "session_switch": {
      try {
        const { key } = await resolveKey(userId);
        const idx = await getSessions(key, userId);
        const sid = String(payload.sid || "");
        if (!idx.list.some((s) => s.id === sid)) break;
        await saveSessions(key, userId, { active: sid, list: idx.list });
        await sendInit(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] session_switch failed: " + e.message);
      }
      break;
    }

    case "session_rename": {
      try {
        const { key } = await resolveKey(userId);
        const idx = await getSessions(key, userId);
        const sid = String(payload.sid || "");
        const name = String(payload.name || "").trim().slice(0, 60);
        if (!name || !idx.list.some((s) => s.id === sid)) break;
        await saveSessions(key, userId, {
          active: idx.active,
          list: idx.list.map((s) => (s.id === sid ? { ...s, name } : s)),
        });
        await sendInit(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] session_rename failed: " + e.message);
      }
      break;
    }

    case "session_delete": {
      try {
        const { key } = await resolveKey(userId);
        const idx = await getSessions(key, userId);
        const sid = String(payload.sid || "");
        const pos = idx.list.findIndex((s) => s.id === sid);
        if (pos < 0) break;
        await spindle.userStorage.setJson(sessPath(key, sid), [], { userId });
        filesCache.clear();
        await spindle.userStorage.setJson(filesPath(key, sid), { items: [] }, { userId });
        let list = idx.list.filter((s) => s.id !== sid);
        if (!list.length) list = [{ id: "s1", name: "Session 1" }];
        const active = idx.active === sid ? list[Math.max(0, pos - 1)].id : idx.active;
        await saveSessions(key, userId, { active, list });
        await sendInit(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] session_delete failed: " + e.message);
      }
      break;
    }

    case "session_cfg": {
      try {
        const { key } = await resolveKey(userId);
        const idx = await getSessions(key, userId);
        const sid = String(payload.sid || "");
        if (!idx.list.some((x) => x.id === sid)) break;
        const cfg = cleanCfg(payload.cfg);
        const name = String(payload.name || "").trim().slice(0, 60);
        const list = idx.list.map((x) => (x.id === sid ? { id: x.id, name: name || x.name, pin: payload.pin === true, cfg } : x));
        list.sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0));
        await saveSessions(key, userId, { active: idx.active, list });
        await sendInit(userId);
        await sendPreview(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] session_cfg failed: " + e.message);
      }
      break;
    }

    case "session_clear":
    case "session_duplicate": {
      try {
        const { key } = await resolveKey(userId);
        const idx = await getSessions(key, userId);
        const sid = String(payload.sid || "");
        const src = idx.list.find((x) => x.id === sid);
        if (!src) break;
        if (payload.type === "session_clear") {
          await spindle.userStorage.setJson(sessPath(key, sid), [], { userId });
          await sendInit(userId, true);
          break;
        }
        if (idx.list.length >= 100) break;
        const nid = "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
        const hist = await loadHistory(sessPath(key, sid), userId);
        await spindle.userStorage.setJson(sessPath(key, nid), hist, { userId });
        const shelf = await getShelf(userId, key, sid);
        if (shelf.items.length) await spindle.userStorage.setJson(filesPath(key, nid), { items: shelf.items }, { userId });
        const gb = await getGBooks(userId, key, sid);
        if (gb.ids.length) await saveGBooks(userId, { key, sid: nid, ids: gb.ids.slice(), all: gb.all });
        await saveSessions(key, userId, { active: nid, list: [...idx.list, { ...src, id: nid, pin: false, name: `${src.name} (copy)`.slice(0, 60) }] });
        await sendInit(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] " + payload.type + " failed: " + e.message);
      }
      break;
    }

    case "context_preview": {
      try {
        const lim = Number(payload.msgLimit);
        if (Number.isFinite(lim)) limitCache[uk(userId)] = Math.max(20, Math.min(500, Math.floor(lim)));
        await sendPreview(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] context preview failed: " + e.message);
      }
      break;
    }

    case "pick_toggle": {
      try {
        const id = String(payload.id || "");
        const active = await spindle.chats.getActive(userId);
        if (!id || !active) break;
        const settings = await withChatCtx({ ...(await getSettings(userId)), mode: "chat" }, active, userId);
        const pick = await getPick(active.id, userId);
        let ids = pick.ids;
        if (pick.mode === "auto") {
          const msgs = await readMessages(active.id);
          ids = settings.ctxCount > 0 ? readable(msgs, settings).slice(-settings.ctxCount).map((m) => String(m.id)) : [];
        }
        const s = new Set(ids);
        const on = typeof payload.on === "boolean" ? payload.on : !s.has(id);
        if (on) s.add(id);
        else s.delete(id);
        await savePick(active.id, userId, { mode: "manual", ids: [...s].slice(0, 1000) });
        await sendPreview(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] pick_toggle failed: " + e.message);
      }
      break;
    }

    case "pick_set": {
      try {
        const active = await spindle.chats.getActive(userId);
        if (!active) break;
        const pick = payload.action === "none" ? { mode: "manual", ids: [] } : { mode: "auto", ids: [] };
        await savePick(active.id, userId, pick);
        await sendPreview(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] pick_set failed: " + e.message);
      }
      break;
    }

    case "pick_range": {
      try {
        const active = await spindle.chats.getActive(userId);
        if (!active) break;
        const msgs = await readMessages(active.id);
        const a = msgs.findIndex((m) => String(m.id) === String(payload.from));
        const b = msgs.findIndex((m) => String(m.id) === String(payload.to));
        if (a < 0 || b < 0) break;
        const ids = msgs.slice(Math.min(a, b), Math.max(a, b) + 1).map((m) => String(m.id)).slice(0, 1000);
        await savePick(active.id, userId, { mode: "manual", ids });
        await sendPreview(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] pick_range failed: " + e.message);
      }
      break;
    }

    case "lore_set": {
      try {
        const key = String(payload.key || "");
        const scope = await loreScopeId(userId);
        if (!key || !scope) break;
        const prefs = await getLorePrefs(scope, userId);
        const toggle = (arr, on) => {
          const s = new Set(arr);
          if (on) s.add(key);
          else s.delete(key);
          return [...s].slice(0, 500);
        };
        const next = { excluded: prefs.excluded, pinned: prefs.pinned };
        if (typeof payload.excluded === "boolean") next.excluded = toggle(prefs.excluded, payload.excluded);
        if (typeof payload.pinned === "boolean") next.pinned = toggle(prefs.pinned, payload.pinned);
        await saveLorePrefs(scope, userId, next);
        await sendPreview(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] lore_set failed: " + e.message);
      }
      break;
    }

    case "lore_bulk": {
      try {
        const scope = await loreScopeId(userId);
        if (!scope) break;
        const prefs = await getLorePrefs(scope, userId);
        let excluded = [];
        if (payload.action === "none") {
          const settings = await getSettings(userId);
          const { lore } = await buildContext(userId, settings);
          excluded = [...new Set([...prefs.excluded, ...lore.map((x) => x.key)])].slice(0, 500);
        }
        await saveLorePrefs(scope, userId, { excluded, pinned: prefs.pinned });
        await sendPreview(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] lore_bulk failed: " + e.message);
      }
      break;
    }

    // ----- lorebook proposals -----
    case "lore_targets": {
      const rid = payload.rid;
      try {
        needWB();
        const att = await getAttached(userId);
        const all = att.books.length ? [] : await listAllBooks(userId);
        spindle.sendToFrontend({
          type: "lore_targets", rid, ok: true,
          characterName: att.characterName, attached: att.books, all,
        }, userId);
      } catch (e) {
        spindle.sendToFrontend({ type: "lore_targets", rid, ok: false, error: e.message }, userId);
      }
      break;
    }

    case "lore_lookup": {
      const rid = payload.rid;
      try {
        needWB();
        const att = await getAttached(userId);
        const books = att.books.length ? att.books : (await listAllBooks(userId)).slice(0, 20);
        const want = norm(payload.name);
        let hit = null;
        let hitBook = null;
        for (const b of books) {
          const found = (await listEntries(b.id, userId)).find((e) => norm(e.comment) === want);
          if (found) { hit = found; hitBook = b; break; }
        }
        if (!hit) {
          spindle.sendToFrontend({ type: "lore_lookup", rid, ok: true, found: false }, userId);
        } else {
          spindle.sendToFrontend({
            type: "lore_lookup", rid, ok: true, found: true,
            bookId: hitBook.id, bookName: hitBook.name, entryId: hit.id,
            name: String(hit.comment || ""), keys: strArr(hit.key, 200, 300), content: String(hit.content || ""),
          }, userId);
        }
      } catch (e) {
        spindle.sendToFrontend({ type: "lore_lookup", rid, ok: false, error: e.message }, userId);
      }
      break;
    }

    case "lore_apply": {
      const rid = payload.rid;
      try {
        needWB();
        const name = clip(payload.name, 300).trim();
        const content = clip(payload.content, 20000).trim();
        const keys = strArr(payload.keys);
        if (!content) throw new Error("The entry has no content.");

        let reply;
        if (payload.action === "update" && payload.entryId) {
          const cur = await spindle.world_books.entries.get(String(payload.entryId), userId);
          if (!cur) throw new Error("That entry no longer exists.");
          const prev = {
            key: strArr(cur.key, 200, 300),
            content: String(cur.content || ""),
            comment: String(cur.comment || ""),
          };
          const patch = { content };
          if (keys.length) patch.key = keys;
          if (name && name !== cur.comment) patch.comment = name;
          await spindle.world_books.entries.update(cur.id, patch, userId);
          const book = await spindle.world_books.get(cur.world_book_id, userId).catch(() => null);
          reply = {
            action: "update", bookId: cur.world_book_id, bookName: book ? book.name : "",
            entryId: cur.id, prev,
          };
        } else {
          const bookId = String(payload.bookId || "");
          if (!bookId) throw new Error("No lorebook selected.");
          const book = await spindle.world_books.get(bookId, userId);
          if (!book) throw new Error("That lorebook no longer exists.");
          const e = await spindle.world_books.entries.create(
            bookId,
            { key: keys, content, comment: name || "Untitled entry", disabled: false },
            userId,
          );
          reply = { action: "create", bookId, bookName: book.name, entryId: e.id };
        }
        loreCache.clear();
        namesCache.clear();
        spindle.sendToFrontend({ type: "lore_applied", rid, ok: true, ...reply }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] lore_apply failed: " + e.message);
        spindle.sendToFrontend({ type: "lore_applied", rid, ok: false, error: e.message }, userId);
      }
      break;
    }

    case "lore_undo": {
      const rid = payload.rid;
      try {
        needWB();
        const entryId = String(payload.entryId || "");
        if (!entryId) throw new Error("Nothing to undo.");
        if (payload.action === "create") {
          await spindle.world_books.entries.delete(entryId, userId);
        } else {
          const prev = payload.prev;
          if (!prev || typeof prev !== "object") throw new Error("The old version wasn't saved.");
          await spindle.world_books.entries.update(entryId, {
            content: String(prev.content || ""),
            key: strArr(prev.key, 200, 300),
            comment: String(prev.comment || ""),
          }, userId);
        }
        loreCache.clear();
        namesCache.clear();
        spindle.sendToFrontend({ type: "lore_undone", rid, ok: true }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] lore_undo failed: " + e.message);
        spindle.sendToFrontend({ type: "lore_undone", rid, ok: false, error: e.message }, userId);
      }
      break;
    }

    case "file_add": {
      try {
        const { key } = await resolveKey(userId);
        const sidx = await getSessions(key, userId);
        const shelf = await getShelf(userId, key, sidx.active);
        const name = clip(payload.name, 120).trim() || "file";
        let error;

        if (shelf.items.length >= MAX_FILES) {
          error = `You can attach up to ${MAX_FILES} files per session.`;
        } else if (payload.kind === "image") {
          const w = Math.floor(Number(payload.w));
          const h = Math.floor(Number(payload.h));
          const data = String(payload.data || "");
          const thumb = String(payload.thumb || "");
          if (shelf.items.filter((x) => x.kind === "image").length >= MAX_IMAGES) {
            error = `You can attach up to ${MAX_IMAGES} images per session.`;
          } else if (
            !(w >= 1 && w <= 4096 && h >= 1 && h <= 4096) ||
            !data || data.length > 1500000 || !/^[A-Za-z0-9+/]+={0,2}$/.test(data) ||
            thumb.length > 30000 || !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(thumb)
          ) {
            error = "That image couldn't be read.";
          } else {
            shelf.items.push({ id: newId(), kind: "image", name, on: true, data, mime: "image/jpeg", w, h, thumb });
          }
        } else {
          const raw = String(payload.text || "");
          const textTotal = shelf.items.filter((x) => x.kind === "text").reduce((a, x) => a + x.text.length, 0);
          if (!raw.trim()) error = "That file is empty.";
          else if (textTotal + Math.min(raw.length, MAX_ITEM_CHARS) > MAX_TEXT_TOTAL) {
            error = "That would be too much text for one session. Remove a file first.";
          } else {
            shelf.items.push({
              id: newId(), kind: "text", name, on: true,
              text: raw.slice(0, MAX_ITEM_CHARS), truncated: raw.length > MAX_ITEM_CHARS,
            });
          }
        }

        if (!error) await saveShelf(userId, shelf);
        spindle.sendToFrontend({ type: "files", files: lightFiles(shelf.items), error }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] file_add failed: " + e.message);
        spindle.sendToFrontend({ type: "files", error: "Couldn't attach that file." }, userId);
      }
      break;
    }

    case "file_toggle":
    case "file_remove":
    case "file_clear": {
      try {
        const { key } = await resolveKey(userId);
        const sidx = await getSessions(key, userId);
        const shelf = await getShelf(userId, key, sidx.active);
        const id = String(payload.id || "");
        if (payload.type === "file_toggle") {
          const it = shelf.items.find((x) => x.id === id);
          if (it) it.on = typeof payload.on === "boolean" ? payload.on : !it.on;
        } else if (payload.type === "file_remove") {
          shelf.items = shelf.items.filter((x) => x.id !== id);
        } else {
          shelf.items = [];
        }
        await saveShelf(userId, shelf);
        spindle.sendToFrontend({ type: "files", files: lightFiles(shelf.items) }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] file update failed: " + e.message);
      }
      break;
    }


    case "chat_lookup": {
      const rid = payload.rid;
      try {
        const chat = await assertChat(String(payload.chatId || ""), userId);
        const msgs = await readMessages(chat.id);
        const idx = Math.floor(Number(payload.index));
        if (!(idx >= 0 && idx < msgs.length)) throw new Error(`There is no message #${payload.index} in this chat.`);
        const m = msgs[idx];
        spindle.sendToFrontend({
          type: "chat_lookup", rid, ok: true,
          msgId: String(m.id), role: m.role, content: String(m.content || ""), chatName: String(chat.name || ""),
        }, userId);
      } catch (e) {
        spindle.sendToFrontend({ type: "chat_lookup", rid, ok: false, error: e.message }, userId);
      }
      break;
    }

    case "chat_apply": {
      const rid = payload.rid;
      try {
        const chat = await assertChat(String(payload.chatId || ""), userId);
        const content = clip(payload.content, 100000);
        if (!content.trim()) throw new Error("The new message is empty.");
        const msgs = await readMessages(chat.id);
        const cur = msgs.find((m) => String(m.id) === String(payload.msgId));
        if (!cur) throw new Error("That message no longer exists.");
        if (String(cur.content || "") !== String(payload.base || "")) {
          throw new Error("That message was changed after this card was made, so I didn't overwrite it. Reject this card and ask Danny again.");
        }
        await spindle.chat.updateMessage(chat.id, cur.id, { content });
        loreCache.clear();
        spindle.sendToFrontend({ type: "chat_applied", rid, ok: true }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] chat_apply failed: " + e.message);
        spindle.sendToFrontend({ type: "chat_applied", rid, ok: false, error: e.message }, userId);
      }
      break;
    }

    case "chat_undo": {
      const rid = payload.rid;
      try {
        const chat = await assertChat(String(payload.chatId || ""), userId);
        const prev = clip(payload.prev, 100000);
        if (!prev.trim()) throw new Error("The old version wasn't saved.");
        const msgs = await readMessages(chat.id);
        const cur = msgs.find((m) => String(m.id) === String(payload.msgId));
        if (!cur) throw new Error("That message no longer exists.");
        if (String(cur.content || "") !== String(payload.applied || "")) {
          throw new Error("That message was edited again after Danny's change, so I won't overwrite it.");
        }
        await spindle.chat.updateMessage(chat.id, cur.id, { content: prev });
        loreCache.clear();
        spindle.sendToFrontend({ type: "chat_undone", rid, ok: true }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] chat_undo failed: " + e.message);
        spindle.sendToFrontend({ type: "chat_undone", rid, ok: false, error: e.message }, userId);
      }
      break;
    }

    case "draft_merge": {
      try {
        const d = await activeDraft(userId);
        const src = payload.fields && typeof payload.fields === "object" ? payload.fields : {};
        for (const k of CARD_FIELDS) {
          if (typeof src[k] === "string" && src[k].trim()) {
            d.fields[k] = src[k].trim().slice(0, k === "name" ? 200 : 40000);
          }
        }
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
        await autoSave(userId, d, "card");
      } catch (e) {
        spindle.log.warn("[Copilot] draft_merge failed: " + e.message);
      }
      break;
    }

    case "draft_set": {
      try {
        const field = String(payload.field || "");
        if (!CARD_FIELDS.includes(field)) break;
        const d = await activeDraft(userId);
        d.fields[field] = String(payload.value || "").slice(0, field === "name" ? 200 : 40000);
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d), quiet: true }, userId);
        await autoSave(userId, d, "card");
      } catch (e) {
        spindle.log.warn("[Copilot] draft_set failed: " + e.message);
      }
      break;
    }

    case "draft_clear": {
      try {
        const d = await activeDraft(userId);
        d.fields = emptyDraft().fields;
        d.created = null;
        d.snap = null;
        d.base = null;
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] draft_clear failed: " + e.message);
      }
      break;
    }

    case "draft_variant": {
      try {
        const d = await activeDraft(userId);
        const id = String(payload.id || "");
        if (id) {
          const c = await spindle.characters.get(id, userId);
          if (!c) throw new Error("That card no longer exists.");
          d.fields = emptyDraft().fields;
          d.created = null;
          d.snap = null;
          d.base = { id, name: clip(c.name, 200) || "Card" };
        } else {
          d.base = null;
        }
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
        await sendPreview(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] draft_variant failed: " + e.message);
        spindle.sendToFrontend({ type: "notice", text: "Couldn't start a variant: " + e.message }, userId);
      }
      break;
    }

    case "card_create": {
      const rid = payload.rid;
      try {
        const d = await activeDraft(userId);
        const f = d.fields;
        const name = f.name.trim();
        if (!name) throw new Error("The card needs a name.");
        if (!f.description.trim() && !f.scenario.trim()) throw new Error("The card has no description yet.");
        const tags = [
          ...new Set([...f.tags.split(",").map((t) => t.trim()).filter(Boolean).slice(0, 30), "danny-copilot"]),
        ];
        const alts = f.alternate_greetings
          .split(/\n\s*-{3,}\s*\n/)
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 10);
        const c = await spindle.characters.create({
          name,
          description: f.description,
          scenario: f.scenario,
          first_mes: f.first_message,
          creator_notes: f.creator_notes,
          tags,
          alternate_greetings: alts,
        }, userId);
        d.created = { id: String(c.id), name, owned: true };
        d.snap = { fields: { ...f } };
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "card_created", rid, ok: true, id: String(c.id), name }, userId);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] card_create failed: " + e.message);
        spindle.sendToFrontend({ type: "card_created", rid, ok: false, error: e.message }, userId);
      }
      break;
    }

    case "card_save": {
      const rid = payload.rid;
      try {
        const d = await activeDraft(userId);
        const r = await saveCard(userId, d, { force: payload.force === true });
        spindle.sendToFrontend({ type: "card_saved", rid, ...r }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] card_save failed: " + e.message);
        spindle.sendToFrontend({ type: "card_saved", rid, ok: false, error: e.message || "Couldn't save." }, userId);
      }
      break;
    }

    case "card_reload": {
      const rid = payload.rid;
      try {
        const d = await activeDraft(userId);
        if (!d.created) throw new Error("There's no linked card.");
        const live = await spindle.characters.get(d.created.id, userId);
        if (!live) throw new Error("That card no longer exists.");
        d.fields = cardLiveFields(live);
        d.snap = { fields: { ...d.fields } };
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
        spindle.sendToFrontend({ type: "card_saved", rid, ok: true, reloaded: true }, userId);
      } catch (e) {
        spindle.sendToFrontend({ type: "card_saved", rid, ok: false, error: e.message || "Couldn't reload." }, userId);
      }
      break;
    }

    case "card_open": {
      try {
        const id = String(payload.id || "");
        const live = await spindle.characters.get(id, userId);
        if (!live) throw new Error("That card no longer exists.");
        const d = await activeDraft(userId);
        d.fields = cardLiveFields(live);
        d.base = null;
        d.created = { id, name: String(live.name || "Card"), owned: false };
        d.snap = { fields: { ...d.fields } };
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
        await sendPreview(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] card_open failed: " + e.message);
        spindle.sendToFrontend({ type: "notice", text: "Couldn't open that card: " + e.message }, userId);
      }
      break;
    }

    case "card_detach": {
      try {
        const d = await activeDraft(userId);
        d.created = null;
        d.snap = null;
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] card_detach failed: " + e.message);
      }
      break;
    }

    case "card_undo": {
      const rid = payload.rid;
      try {
        const d = await activeDraft(userId);
        if (!d.created) throw new Error("There's no created card to undo.");
        if (d.created.owned === false) throw new Error("This card wasn't created by Marginalia, so it can't be deleted from here.");
        const c = await spindle.characters.get(d.created.id, userId);
        if (c) {
          if (!(Array.isArray(c.tags) && c.tags.includes("danny-copilot"))) {
            throw new Error("That card no longer has the danny-copilot tag, so I won't delete it.");
          }
          await spindle.characters.delete(d.created.id, userId);
        }
        d.created = null;
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "card_undone", rid, ok: true }, userId);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] card_undo failed: " + e.message);
        spindle.sendToFrontend({ type: "card_undone", rid, ok: false, error: e.message }, userId);
      }
      break;
    }

    case "book_merge": {
      try {
        const d = await activeDraft(userId);
        const src = payload.book && typeof payload.book === "object" ? payload.book : {};
        const incoming = cleanBook({ ...src, entries: (Array.isArray(src.entries) ? src.entries : []).slice(0, 60).map((e) => ({ ...e, id: "", entryId: "" })) });
        if (payload.book && payload.book.mode === "append") {
          d.book.entries = d.book.entries.concat(incoming.entries).slice(0, 300);
        } else if (incoming.entries.length) {
          const old = new Map(d.book.entries.filter((x) => x.entryId).map((x) => [x.title.trim().toLowerCase(), x.entryId]));
          for (const e of incoming.entries) {
            const k = e.title.trim().toLowerCase();
            if (old.has(k)) {
              e.entryId = old.get(k);
              old.delete(k);
            }
          }
          d.book.entries = incoming.entries;
        }
        if (incoming.name) d.book.name = incoming.name;
        if (incoming.description) d.book.description = incoming.description;
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
        await sendPreview(userId);
        await autoSave(userId, d, "book");
      } catch (e) {
        spindle.log.warn("[Copilot] book_merge failed: " + e.message);
      }
      break;
    }

    case "book_edit": {
      try {
        const d = await activeDraft(userId);
        const nb = cleanBook(payload.book);
        d.book = { ...nb, created: d.book.created, snap: d.book.snap };
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d), quiet: true }, userId);
        await sendPreview(userId);
        await autoSave(userId, d, "book");
      } catch (e) {
        spindle.log.warn("[Copilot] book_edit failed: " + e.message);
      }
      break;
    }

    case "book_save": {
      const rid = payload.rid;
      try {
        const d = await activeDraft(userId);
        const r = await saveBook(userId, d, { force: payload.force === true });
        spindle.sendToFrontend({ type: "book_saved", rid, ...r }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] book_save failed: " + e.message);
        spindle.sendToFrontend({ type: "book_saved", rid, ok: false, error: e.message || "Couldn't save." }, userId);
      }
      break;
    }

    case "book_open": {
      const rid = payload.rid;
      try {
        needWB();
        const id = String(payload.id || "");
        const bk = await spindle.world_books.get(id, userId);
        if (!bk) throw new Error("That lorebook no longer exists.");
        const live = await listEntries(id, userId);
        if (live.length > 300) throw new Error("This lorebook has more than 300 entries, which is more than the editor can hold.");
        const d = await activeDraft(userId);
        d.book = cleanBook({ name: bk.name, description: bk.description || "", entries: live.map(entryFromLive), created: { id, name: bk.name, count: live.length, owned: false } });
        d.book.snap = bookSnapFrom(d.book);
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
        spindle.sendToFrontend({ type: "book_saved", rid, ok: true, reloaded: true }, userId);
        await sendPreview(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] book_open failed: " + e.message);
        spindle.sendToFrontend({ type: "book_saved", rid, ok: false, error: e.message || "Couldn't open that lorebook." }, userId);
      }
      break;
    }

    case "book_unlink": {
      try {
        const d = await activeDraft(userId);
        d.book.created = null;
        d.book.snap = null;
        for (const e of d.book.entries) e.entryId = "";
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] book_unlink failed: " + e.message);
      }
      break;
    }

    case "persona_merge": {
      try {
        const d = await activeDraft(userId);
        const src = payload.persona && typeof payload.persona === "object" ? payload.persona : {};
        const inc = cleanPersona({ ...src, addons: (Array.isArray(src.addons) ? src.addons : []).map((a) => ({ ...a, id: "" })) });
        const p = d.persona;
        if (inc.name) p.name = inc.name;
        if (inc.title) p.title = inc.title;
        if (inc.description) p.description = inc.description;
        if (inc.addons.length) {
          if (src.mode === "append") p.addons = p.addons.concat(inc.addons).slice(0, 40);
          else {
            const old = new Map(p.addons.map((a) => [a.label.trim().toLowerCase(), a]));
            p.addons = inc.addons.map((a) => {
              const o = old.get(a.label.trim().toLowerCase());
              return o ? { ...a, id: o.id, enabled: o.enabled } : a;
            });
          }
        }
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
        await sendPreview(userId);
        await autoSave(userId, d, "persona");
      } catch (e) {
        spindle.log.warn("[Copilot] persona_merge failed: " + e.message);
      }
      break;
    }

    case "persona_edit": {
      try {
        const d = await activeDraft(userId);
        const np = cleanPersona(payload.persona);
        d.persona = { ...np, created: d.persona.created, snap: d.persona.snap };
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d), quiet: true }, userId);
        await sendPreview(userId);
        await autoSave(userId, d, "persona");
      } catch (e) {
        spindle.log.warn("[Copilot] persona_edit failed: " + e.message);
      }
      break;
    }

    case "persona_clear": {
      try {
        const d = await activeDraft(userId);
        d.persona = cleanPersona(null);
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
        await sendPreview(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] persona_clear failed: " + e.message);
      }
      break;
    }

    case "persona_create": {
      const rid = payload.rid;
      try {
        const d = await activeDraft(userId);
        const p = d.persona;
        if (!p.name.trim()) throw new Error("The persona needs a name.");
        const made = await spindle.personas.create(
          {
            name: p.name.trim(), title: p.title, description: p.description,
            metadata: { addons: p.addons.map((a, i) => ({ id: a.id, label: a.label, content: a.content, enabled: a.enabled, sort_order: i })) },
          },
          userId,
        );
        p.created = { id: String(made.id), name: p.name.trim(), owned: true };
        p.snap = { sig: personaSig(p) };
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
        spindle.sendToFrontend({ type: "persona_created", rid, ok: true, id: String(made.id), name: p.name.trim() }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] persona_create failed: " + e.message);
        spindle.sendToFrontend({ type: "persona_created", rid, ok: false, error: e.message || "Couldn't create the persona." }, userId);
      }
      break;
    }

    case "persona_save": {
      const rid = payload.rid;
      try {
        const d = await activeDraft(userId);
        const r = await savePersona(userId, d, { force: payload.force === true });
        spindle.sendToFrontend({ type: "persona_saved", rid, ...r }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] persona_save failed: " + e.message);
        spindle.sendToFrontend({ type: "persona_saved", rid, ok: false, error: e.message || "Couldn't save." }, userId);
      }
      break;
    }

    case "persona_open": {
      const rid = payload.rid;
      try {
        const id = String(payload.id || "");
        const live = await spindle.personas.get(id, userId);
        if (!live) throw new Error("That persona no longer exists.");
        const d = await activeDraft(userId);
        const p = personaFromLive(live);
        p.created = { id, name: live.name, owned: false };
        p.snap = { sig: personaSig(p) };
        d.persona = p;
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
        spindle.sendToFrontend({ type: "persona_saved", rid, ok: true, reloaded: true }, userId);
        await sendPreview(userId);
      } catch (e) {
        spindle.sendToFrontend({ type: "persona_saved", rid, ok: false, error: e.message || "Couldn't open that persona." }, userId);
      }
      break;
    }

    case "persona_unlink": {
      try {
        const d = await activeDraft(userId);
        d.persona.created = null;
        d.persona.snap = null;
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] persona_unlink failed: " + e.message);
      }
      break;
    }

    case "persona_delete": {
      const rid = payload.rid;
      try {
        const d = await activeDraft(userId);
        const p = d.persona;
        if (!p.created || p.created.id !== String(payload.id || "")) throw new Error("That isn't the persona linked to this draft.");
        if (p.created.owned === false) throw new Error("This persona wasn't created by Marginalia, so it can't be deleted from here.");
        await spindle.personas.delete(p.created.id, userId);
        p.created = null;
        p.snap = null;
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
        spindle.sendToFrontend({ type: "persona_deleted", rid, ok: true }, userId);
      } catch (e) {
        spindle.sendToFrontend({ type: "persona_deleted", rid, ok: false, error: e.message || "Couldn't delete." }, userId);
      }
      break;
    }

    case "book_clear": {
      try {
        const d = await activeDraft(userId);
        d.book = cleanBook(null);
        await saveDraft(userId, d);
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
        await sendPreview(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] book_clear failed: " + e.message);
      }
      break;
    }

    case "book_create": {
      const rid = payload.rid;
      let madeId = "";
      try {
        needWB();
        const d = await activeDraft(userId);
        const b = d.book;
        const entries = b.entries.filter((e) => e.content.trim() || e.title.trim());
        if (!entries.length) throw new Error("There are no entries in the draft yet.");
        b.entries = entries;
        const name = b.name.trim() || "Marginalia lorebook";
        const book = await spindle.world_books.create({ name, description: b.description || "" }, userId);
        madeId = book.id;
        for (const e of entries) {
          const made = await spindle.world_books.entries.create(book.id, bookEntryInput(e), userId);
          e.entryId = String(made.id);
        }
        let activated = false;
        if (payload.activate === true) {
          try {
            await spindle.world_books.activateGlobal(book.id, userId);
            activated = true;
          } catch (err) {
            spindle.log.warn("[Copilot] activateGlobal failed: " + err.message);
          }
        }
        b.created = { id: book.id, name, count: entries.length, owned: true };
        syncBookFromLive(b, await listEntries(book.id, userId));
        await saveDraft(userId, d);
        loreCache.clear();
        namesCache.clear();
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
        spindle.sendToFrontend({ type: "book_created", rid, ok: true, id: book.id, name, count: entries.length, activated }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] book_create failed: " + e.message);
        if (madeId) {
          try {
            await spindle.world_books.delete(madeId, userId);
          } catch (err) {
            /* best effort */
          }
        }
        spindle.sendToFrontend({ type: "book_created", rid, ok: false, error: e.message || "Couldn't create the lorebook." }, userId);
      }
      break;
    }

    case "book_undo": {
      const rid = payload.rid;
      try {
        needWB();
        const d = await activeDraft(userId);
        const id = String(payload.id || "");
        if (!d.book.created || d.book.created.id !== id) throw new Error("That isn't the lorebook created from this draft.");
        if (d.book.created.owned === false) throw new Error("This lorebook wasn't created by Marginalia, so it can't be deleted from here.");
        await spindle.world_books.delete(id, userId);
        d.book.created = null;
        d.book.snap = null;
        for (const e of d.book.entries) e.entryId = "";
        await saveDraft(userId, d);
        loreCache.clear();
        namesCache.clear();
        spindle.sendToFrontend({ type: "draft", draft: lightDraft(d) }, userId);
        spindle.sendToFrontend({ type: "book_undone", rid, ok: true }, userId);
      } catch (e) {
        spindle.sendToFrontend({ type: "book_undone", rid, ok: false, error: e.message || "Couldn't undo." }, userId);
      }
      break;
    }

    case "preset_list": {
      const rid = payload.rid;
      try {
        needPresets();
        const presets = [];
        let offset = 0;
        for (let guard = 0; guard < 20; guard++) {
          const r = await spindle.presets.list({ limit: 100, offset, userId });
          const data = (r && r.data) || [];
          for (const p of data) presets.push({ id: String(p.id), name: String(p.name || "Unnamed"), blocks: presetTextBlocks(p).length });
          offset += data.length;
          if (!data.length || (r && typeof r.total === "number" && offset >= r.total)) break;
        }
        let activeId = "";
        try {
          const active = await spindle.chats.getActive(userId);
          const a = await spindle.presets.getActive(active && active.id ? active.id : undefined, userId);
          activeId = (a && a.preset_id) || "";
        } catch (e) {
          /* the picker still works without it */
        }
        presets.sort((x, y) => (x.id === activeId ? -1 : y.id === activeId ? 1 : x.name.localeCompare(y.name)));
        spindle.sendToFrontend({ type: "preset_list", rid, ok: true, presets, activeId }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] preset_list failed: " + e.message);
        spindle.sendToFrontend({ type: "preset_list", rid, ok: false, error: e.message }, userId);
      }
      break;
    }

    case "preset_lookup": {
      const rid = payload.rid;
      try {
        needPresets();
        const { key } = await resolveKey(userId);
        const sidx = await getSessions(key, userId);
        const shelf = await getShelf(userId, key, sidx.active);
        const cands = [];
        for (const x of shelf.items) {
          if (typeof x.src === "string" && x.src.startsWith("preset:")) {
            const p = await spindle.presets.get(x.src.slice(7), userId);
            if (p) cands.push(p);
          }
        }
        if (!cands.length) throw new Error("Attach the preset first (paperclip > Preset).");
        const want = String(payload.preset || "").trim().toLowerCase();
        const p = cands.find((c) => String(c.name).trim().toLowerCase() === want) || (cands.length === 1 ? cands[0] : null);
        if (!p) throw new Error(`I couldn't tell which attached preset “${payload.preset}” is.`);
        const blocks = presetTextBlocks(p);
        const ref = String(payload.block || "");
        const mm = ref.match(/^(?:#\s*(\d+))?\s*[:.\-]?\s*(.*)$/);
        const idx = mm && mm[1] ? parseInt(mm[1], 10) - 1 : -1;
        const nm = ((mm && mm[2]) || "").trim().toLowerCase();
        const blk = (nm && blocks.find((b) => String(b.name).trim().toLowerCase() === nm)) || (idx >= 0 ? blocks[idx] : null);
        if (!blk) throw new Error(`I couldn't find the block “${ref}” in that preset.`);
        spindle.sendToFrontend(
          { type: "preset_lookup", rid, ok: true, presetId: p.id, presetName: p.name, blockId: blk.id, blockName: blk.name || "Untitled", before: String(blk.content || "") },
          userId,
        );
      } catch (e) {
        spindle.sendToFrontend({ type: "preset_lookup", rid, ok: false, error: e.message || "Lookup failed." }, userId);
      }
      break;
    }

    case "preset_apply": {
      const rid = payload.rid;
      try {
        needPresets();
        const content = String(payload.content == null ? "" : payload.content).slice(0, 300000);
        const p = await spindle.presets.get(String(payload.presetId || ""), userId);
        if (!p) throw new Error("That preset no longer exists.");
        const blk = (p.prompt_order || []).find((b) => b.id === payload.blockId);
        if (!blk) throw new Error("That block no longer exists.");
        let target = p;
        if (payload.copy === true) {
          const copyName = `${p.name} (Copilot edit)`;
          let found = null;
          for (let offset = 0; offset < 1000 && !found; offset += 100) {
            const r = await spindle.presets.list({ limit: 100, offset, userId });
            const data = (r && r.data) || [];
            found = data.find((x) => x.name === copyName && x.metadata && x.metadata.copilot_copy_of === p.id) || null;
            if (data.length < 100) break;
          }
          target =
            found ||
            (await spindle.presets.create(
              {
                name: copyName,
                provider: p.provider,
                engine: p.engine,
                parameters: p.parameters || {},
                prompt_order: p.prompt_order || [],
                prompts: p.prompts || {},
                metadata: { ...(p.metadata || {}), copilot_copy_of: p.id },
              },
              userId,
            ));
        } else if (typeof payload.base === "string" && String(blk.content || "") !== payload.base) {
          throw new Error("That block changed since Danny read it. Re-attach the preset and ask again.");
        }
        const tb = (target.prompt_order || []).find((b) => b.id === payload.blockId);
        if (!tb) throw new Error("That block isn't in the copy.");
        const prev = String(tb.content || "");
        await spindle.presets.blocks.update(target.id, payload.blockId, { content }, userId);
        spindle.sendToFrontend(
          { type: "preset_apply", rid, ok: true, presetId: target.id, presetName: target.name, copy: target.id !== p.id, prev },
          userId,
        );
      } catch (e) {
        spindle.log.warn("[Copilot] preset_apply failed: " + e.message);
        spindle.sendToFrontend({ type: "preset_apply", rid, ok: false, error: e.message || "Couldn't apply that." }, userId);
      }
      break;
    }

    case "preset_plan": {
      const rid = payload.rid;
      try {
        needPresets();
        const p = await attachedPreset(payload.preset, userId);
        const plan = planPreset(p, payload.body, await presetActiveInfo(p.id, userId));
        spindle.sendToFrontend(
          { type: "preset_plan", rid, ok: true, presetId: p.id, presetName: p.name, note: plan.note, lines: plan.lines, warnings: plan.warnings, added: plan.added },
          userId,
        );
      } catch (e) {
        spindle.sendToFrontend({ type: "preset_plan", rid, ok: false, error: e.message || "Lookup failed." }, userId);
      }
      break;
    }

    case "preset_change_apply": {
      const rid = payload.rid;
      try {
        needPresets();
        const p = await spindle.presets.get(String(payload.presetId || ""), userId);
        if (!p) throw new Error("That preset no longer exists.");
        const target = payload.copy === true ? await presetCopy(p, userId) : p;
        const plan = planPreset(target, payload.body, await presetActiveInfo(target.id, userId));
        if (!plan.lines.length) throw new Error("There's nothing left to change.");
        const done = await applyPlan(target, plan, userId);
        spindle.sendToFrontend(
          { type: "preset_change_apply", rid, ok: true, undo: JSON.stringify({ presetId: target.id, presetName: target.name, copy: target.id !== p.id, lines: plan.lines, done }) },
          userId,
        );
      } catch (e) {
        spindle.log.warn("[Copilot] preset_change_apply failed: " + e.message);
        spindle.sendToFrontend({ type: "preset_change_apply", rid, ok: false, error: e.message || "Couldn't apply that." }, userId);
      }
      break;
    }

    case "preset_change_undo": {
      const rid = payload.rid;
      try {
        needPresets();
        const u = JSON.parse(payload.undo);
        const kept = await undoPlan(u.presetId, u.done, userId);
        spindle.sendToFrontend({ type: "preset_change_undo", rid, ok: true, kept }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] preset_change_undo failed: " + e.message);
        spindle.sendToFrontend({ type: "preset_change_undo", rid, ok: false, error: e.message || "Couldn't undo that." }, userId);
      }
      break;
    }

    case "persona_list": {
      const rid = payload.rid;
      try {
        const personas = [];
        let offset = 0;
        for (let guard = 0; guard < 40; guard++) {
          const r = await spindle.personas.list({ limit: 100, offset, userId });
          const data = (r && r.data) || [];
          for (const p of data) {
            personas.push({ id: String(p.id), name: String(p.name || "Unnamed"), title: String(p.title || ""), addons: personaAddons(p).length });
          }
          offset += data.length;
          if (!data.length || (r && typeof r.total === "number" && offset >= r.total)) break;
        }
        personas.sort((x, y) => x.name.localeCompare(y.name));
        spindle.sendToFrontend({ type: "persona_list", rid, ok: true, personas }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] persona_list failed: " + e.message);
        spindle.sendToFrontend({ type: "persona_list", rid, ok: false, error: e.message }, userId);
      }
      break;
    }

    case "attach_info": {
      const rid = payload.rid;
      try {
        const what = String(payload.what || "");
        const id = String(payload.id || "");
        let out = {};
        if (what === "persona") {
          const p = await spindle.personas.get(id, userId);
          if (!p) throw new Error("That persona no longer exists.");
          out = {
            name: p.name,
            baseTokens: tok4(personaAttachText(p, [])),
            addons: personaAddons(p).map((a) => ({
              id: String(a.id || ""), label: String(a.label || "Untitled"), enabled: a.enabled !== false, tokens: tok4(a.content),
            })),
          };
        } else if (what === "lorebook") {
          needWB();
          const bk = await spindle.world_books.get(id, userId);
          if (!bk) throw new Error("That lorebook no longer exists.");
          const entries = await listEntries(id, userId);
          out = {
            name: bk.name,
            entries: entries.map((e) => ({
              id: String(e.id), title: String(e.comment || "Entry"), tokens: tok4(e.content), disabled: !!e.disabled,
            })),
          };
        } else if (what === "preset") {
          needPresets();
          const p = await spindle.presets.get(id, userId);
          if (!p) throw new Error("That preset no longer exists.");
          const nums = presetTextBlocks(p);
          const pinfo = await presetActiveInfo(p.id, userId);
          out = {
            name: p.name,
            entries: nums.map((b, i) => ({
              id: String(b.id), title: `#${i + 1} ${b.name || "Untitled"}`, tokens: tok4(b.content),
              disabled: !(pinfo.states[b.id] !== undefined ? pinfo.states[b.id] : b.enabled),
            })),
          };
        } else if (what === "card") {
          const c = await spindle.characters.get(id, userId);
          if (!c) throw new Error("That card no longer exists.");
          out = { name: c.name, tokens: tok4(cardAttachText(c)) };
        } else {
          throw new Error("Unknown attachment type.");
        }
        spindle.sendToFrontend({ type: "attach_info", rid, ok: true, what, ...out }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] attach_info failed: " + e.message);
        spindle.sendToFrontend({ type: "attach_info", rid, ok: false, error: e.message }, userId);
      }
      break;
    }

    case "attach_add": {
      try {
        const what = String(payload.what || "");
        const id = String(payload.id || "");
        let name = "";
        let text = "";
        if (what === "persona") {
          const p = await spindle.personas.get(id, userId);
          if (!p) throw new Error("That persona no longer exists.");
          const ids = new Set((Array.isArray(payload.addonIds) ? payload.addonIds : []).map(String));
          const addons = personaAddons(p).filter((a) => ids.has(String(a.id)));
          name = `Persona: ${p.name}${addons.length ? ` +${addons.length}` : ""}`;
          text = personaAttachText(p, addons);
        } else if (what === "lorebook") {
          needWB();
          const bk = await spindle.world_books.get(id, userId);
          if (!bk) throw new Error("That lorebook no longer exists.");
          const ids = new Set((Array.isArray(payload.entryIds) ? payload.entryIds : []).map(String));
          const entries = (await listEntries(id, userId)).filter((e) => ids.has(String(e.id)));
          if (!entries.length) throw new Error("Pick at least one entry.");
          name = `Lorebook: ${bk.name} (${entries.length})`;
          text = bookAttachText(bk.name, entries);
        } else if (what === "preset") {
          needPresets();
          const p = await spindle.presets.get(id, userId);
          if (!p) throw new Error("That preset no longer exists.");
          const ids = new Set((Array.isArray(payload.entryIds) ? payload.entryIds : []).map(String));
          const blocks = presetTextBlocks(p).filter((b) => ids.has(String(b.id)));
          if (!blocks.length) throw new Error("Pick at least one block.");
          name = `Preset: ${p.name} (${blocks.length})`;
          text = presetAttachText(p, blocks, await presetActiveInfo(p.id, userId));
        } else if (what === "card") {
          const c = await spindle.characters.get(id, userId);
          if (!c) throw new Error("That card no longer exists.");
          name = `Card: ${c.name}`;
          text = cardAttachText(c);
        } else {
          throw new Error("Unknown attachment type.");
        }

        const { key } = await resolveKey(userId);
        const sidx = await getSessions(key, userId);
        const shelf = await getShelf(userId, key, sidx.active);
        const src = `${what}:${id}`;
        const at = shelf.items.findIndex((x) => x.src === src);
        let error;
        const textTotal = shelf.items.filter((x, i) => x.kind === "text" && i !== at).reduce((a, x) => a + x.text.length, 0);
        if (at < 0 && shelf.items.length >= MAX_FILES) {
          error = `You can attach up to ${MAX_FILES} files per session.`;
        } else if (textTotal + Math.min(text.length, MAX_ITEM_CHARS) > MAX_TEXT_TOTAL) {
          error = "That would be too much text for one session. Remove an attachment first.";
        } else {
          const item = {
            id: at >= 0 ? shelf.items[at].id : newId(), kind: "text", name: clip(name, 120), on: true, src,
            text: text.slice(0, MAX_ITEM_CHARS), truncated: text.length > MAX_ITEM_CHARS,
          };
          if (at >= 0) shelf.items[at] = item;
          else shelf.items.push(item);
          await saveShelf(userId, shelf);
        }
        spindle.sendToFrontend({ type: "files", files: lightFiles(shelf.items), error }, userId);
        if (!error) await sendPreview(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] attach_add failed: " + e.message);
        spindle.sendToFrontend({ type: "files", error: e.message || "Couldn't attach that." }, userId);
      }
      break;
    }

    case "card_list": {
      const rid = payload.rid;
      try {
        const cards = [];
        let offset = 0;
        for (let guard = 0; guard < 40; guard++) {
          const r = await spindle.characters.list({ limit: 100, offset, userId });
          const data = (r && r.data) || [];
          for (const c of data) cards.push({ id: String(c.id), name: String(c.name || "Unnamed") });
          offset += data.length;
          if (!data.length || (r && typeof r.total === "number" && offset >= r.total)) break;
        }
        cards.sort((x, y) => x.name.localeCompare(y.name));
        spindle.sendToFrontend({ type: "card_list", rid, ok: true, cards }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] card_list failed: " + e.message);
        spindle.sendToFrontend({ type: "card_list", rid, ok: false, error: e.message }, userId);
      }
      break;
    }

    case "session_share": {
      try {
        const { active, key } = await resolveKey(userId);
        if (!active || !active.character_id || key === "general" || key.startsWith("char_")) {
          throw new Error("Switch to “This chat” on a chat that has a character first.");
        }
        const ckey = "char_" + active.character_id;
        const idx = await getSessions(key, userId);
        const sid = String(payload.sid || "");
        const src = idx.list.find((s) => s.id === sid);
        if (!src) break;
        const cidx = await getSessions(ckey, userId);
        if (cidx.list.length >= 100) throw new Error("This character already has 100 sessions.");
        const nid = "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

        const hist = (await loadHistory(sessPath(key, sid), userId)).slice(-200).map((m) =>
          m.role === "assistant" && !m.chat ? { ...m, chat: key } : m,
        );
        await spindle.userStorage.setJson(sessPath(ckey, nid), hist, { userId });
        const shelf = await getShelf(userId, key, sid);
        if (shelf.items.length) {
          await spindle.userStorage.setJson(filesPath(ckey, nid), { items: shelf.items }, { userId });
        }
        const dr = await getDraft(userId, key, sid);
        if (draftHas(dr)) {
          await spindle.userStorage.setJson(draftPath(ckey, nid), { fields: dr.fields, created: dr.created, base: dr.base }, { userId });
        }
        await saveSessions(ckey, userId, { active: cidx.active, list: [...cidx.list, { id: nid, name: src.name }] });
        spindle.sendToFrontend({
          type: "notice",
          text: `Copied “${src.name}” to this character. Switch to “This character” to use it.`,
        }, userId);
      } catch (e) {
        spindle.log.warn("[Copilot] session_share failed: " + e.message);
        spindle.sendToFrontend({ type: "notice", text: "Couldn't copy that session: " + e.message }, userId);
      }
      break;
    }

    case "resync": {
      const rid = Number(payload.reqId);
      const g2 = activeGens.get(uk(userId));
      if (g2 && g2.reqId === rid && !g2.done) {
        spindle.sendToFrontend({ type: "gen_state", reqId: rid, text: g2.text, done: false }, userId);
      } else {
        const l = lastGens.get(uk(userId));
        if (l && l.reqId === rid) {
          spindle.sendToFrontend({ type: "gen_state", reqId: rid, text: l.text, done: true }, userId);
        } else {
          spindle.sendToFrontend({ type: "gen_state", reqId: rid, text: "", done: true, lost: true }, userId);
        }
      }
      break;
    }

    case "book_list": {
      const rid = payload.rid;
      try {
        const books = await listAllBooks(userId);
        books.sort((x, y) => x.name.localeCompare(y.name));
        spindle.sendToFrontend({ type: "book_list", rid, ok: true, books }, userId);
      } catch (e) {
        spindle.sendToFrontend({ type: "book_list", rid, ok: false, error: e.message }, userId);
      }
      break;
    }

    case "gbook_attach":
    case "gbook_detach":
    case "gbook_all": {
      try {
        const { settings, active } = await resolveKey(userId);
        const st = await sessionState(settings, active, userId);
        if (st.reading) break;
        const g = await getGBooks(userId, st.key, st.sid);
        const id = String(payload.id || "");
        if (payload.type === "gbook_attach") {
          if (id && !g.ids.includes(id) && g.ids.length < 10) g.ids = [...g.ids, id];
        } else if (payload.type === "gbook_detach") {
          g.ids = g.ids.filter((x) => x !== id);
        } else {
          g.all = payload.on === true;
        }
        await saveGBooks(userId, g);
        await sendPreview(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] attached lorebook update failed: " + e.message);
      }
      break;
    }

    case "save_settings": {
      const s = cleanSettings(payload.settings);
      const chatId = typeof payload.ctxChat === "string" ? payload.ctxChat : "";
      const prev = cache[uk(userId)] || (await getSettings(userId));
      let global = s;
      let own = null;
      if (chatId && !payload.all) {
        const had = await getChatCtx(chatId, userId);
        global = { ...s, ...onlyCtx(prev) };
        // a chat only gets its own copy once something differs from the defaults
        if (had || CTX_KEYS.some((k) => s[k] !== prev[k])) own = onlyCtx(s);
      }
      cache[uk(userId)] = global;
      if (chatId && (own || payload.all)) await saveChatCtx(chatId, userId, own);
      try {
        await spindle.userStorage.setJson("copilot_settings.json", global, { userId });
      } catch (e) {
        spindle.log.warn("[Copilot] save settings failed: " + e.message);
      }
      break;
    }

    case "ctx_default":
    case "ctx_reset": {
      try {
        const chatId = String(payload.ctxChat || "");
        if (!chatId) break;
        const own = await getChatCtx(chatId, userId);
        if (payload.type === "ctx_default" && own) {
          const next = { ...(await getSettings(userId)), ...own };
          cache[uk(userId)] = next;
          await spindle.userStorage.setJson("copilot_settings.json", next, { userId });
        }
        await saveChatCtx(chatId, userId, null);
        await sendInit(userId);
      } catch (e) {
        spindle.log.warn("[Copilot] chat context update failed: " + e.message);
      }
      break;
    }

    case "save_history": {
      if (!payload.key || !payload.sid) break;
      try {
        await spindle.userStorage.setJson(
          sessPath(payload.key, String(payload.sid)),
          cleanHistory(payload.history).slice(-200),
          { userId },
        );
      } catch (e) {
        spindle.log.warn("[Copilot] save history failed: " + e.message);
      }
      break;
    }

    case "stop":
      if (controller) controller.abort();
      break;

    case "send": {
      if (controller) controller.abort();
      const ctl = new AbortController();
      controller = ctl;
      const reqId = payload.reqId;
      let gen = null;

      try {
        const settings = await getSettings(userId);
        const text = String(payload.text || "");
        const cardForce = settings.cardMaker && payload.cardForce === true;
        const cardIntent = settings.cardMaker && (cardForce || CARD_INTENT_RE.test(text));
        const bookForce = settings.bookMaker && payload.bookForce === true;
        const bookIntent = settings.bookMaker && (bookForce || BOOK_INTENT_RE.test(text));
        const personaForce = settings.personaMaker && payload.personaForce === true;
        const personaIntent = settings.personaMaker && (personaForce || PERSONA_INTENT_RE.test(text));
        const llmText = personaForce
          ? `${text}\n\n(Write the persona now: one short reply, then the complete persona_draft block in the exact format from the persona maker instructions.)`
          : bookForce
          ? `${text}\n\n(Write the lorebook now: one short reply, then the complete lorebook_draft block in the exact format from the lorebook maker instructions.)`
          : cardForce
          ? `${text}\n\n(Write the card now: one short reply, then the complete card_draft block in the exact format from the card maker instructions.)`
          : text;
        const { sections, images, cardActive } = await buildContext(userId, settings, { forSend: true, cardIntent, bookIntent, personaIntent, text });

        const fullHistory = cleanHistory(payload.history);
        const past = fullHistory
          .slice(cardActive || bookIntent || personaIntent ? -200 : -40)
          .map(({ role, content }) => ({ role, content }));
        const lastContent = images.length
          ? [{ type: "text", text: llmText }, ...images.map((im) => ({ type: "image", data: im.data, mime_type: im.mime }))]
          : llmText;

        const messages = [
          { role: "system", content: sections.map((s) => s.text).join("\n\n") },
          ...past,
          { role: "user", content: lastContent },
        ];

        const input = { type: "quiet", messages, userId, signal: ctl.signal };
        const own = (await sessionState(settings, await spindle.chats.getActive(userId), userId)).cfg.connectionId;
        if (own || settings.connectionId) input.connection_id = own || settings.connectionId;

        // track this reply on the server so it survives a refresh or a dropped connection
        const { key: gkey, active: gactive } = await resolveKey(userId);
        const gsx = await getSessions(gkey, userId);
        const cont = payload.cont === true;
        const base = fullHistory.slice();
        if (!cont) base.push({ role: "user", content: text });
        gen = {
          reqId,
          key: gkey,
          sid: gsx.active,
          cont,
          chatId: gactive ? gactive.id : null,
          userText: text,
          baseLast: cont && base.length ? base[base.length - 1].content : "",
          base,
          text: "",
          done: false,
          last: 0,
          chain: Promise.resolve(),
        };
        activeGens.set(uk(userId), gen);

        for await (const chunk of spindle.generate.quietStream(input)) {
          if (chunk.type === "token") {
            gen.text += chunk.token;
            spindle.sendToFrontend({ type: "token", reqId, token: chunk.token }, userId);
            if (Date.now() - gen.last >= 2000) persistGen(userId, gen);
          }
        }
        gen.done = true;
        await persistGen(userId, gen);
        lastGens.set(uk(userId), { reqId, text: gen.text });
        spindle.sendToFrontend({ type: "done", reqId }, userId);
      } catch (err) {
        if (gen) {
          gen.done = true;
          await persistGen(userId, gen);
          lastGens.set(uk(userId), { reqId, text: gen.text });
        }
        if (err && err.name === "AbortError") {
          spindle.sendToFrontend({ type: "stopped", reqId }, userId);
        } else {
          spindle.sendToFrontend({ type: "error", reqId, message: String((err && err.message) || err) }, userId);
        }
      } finally {
        if (gen && activeGens.get(uk(userId)) === gen) activeGens.delete(uk(userId));
      }
      break;
    }
  }
});