/**
 * Headscale Tunnel Card - companion card for the Headscale Monitor integration
 * https://github.com/teddybaerd/headscale-ha
 *
 * MIT License. Header illustration and layout adapted from ha-vpn-card,
 * Copyright (c) 2026 juju35 (https://github.com/juju35/ha-vpn-card).
 * Copyright (c) 2026 teddybaerd. See LICENSE.
 */

/* ── Illustration, taken from ha-vpn-card (MIT, © juju35) ── */
const vpHouseDefs = (u) => `<linearGradient id="${u}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8cf3f"/><stop offset="1" stop-color="#6fae28"/></linearGradient><linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f6790"/><stop offset="1" stop-color="#48607f"/></linearGradient><linearGradient id="${u}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#375a80"/><stop offset="1" stop-color="#405874"/></linearGradient><linearGradient id="${u}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a2a"/><stop offset="1" stop-color="#f6461a"/></linearGradient><linearGradient id="${u}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f63dc"/><stop offset="1" stop-color="#1450bd"/></linearGradient><linearGradient id="${u}c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f8f8f"/><stop offset="1" stop-color="#b9b9b9"/></linearGradient><linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset="1" stop-color="#ffd94a"/></linearGradient><linearGradient id="${u}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17d0b4"/><stop offset="1" stop-color="#0bb79c"/></linearGradient><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cc63a"/><stop offset="1" stop-color="#5a9e24"/></linearGradient>`;
const vpHouse = (u, x, y, s) => `<g transform="translate(${x - 414 * s} ${y - 690 * s}) scale(${s})"><path d="M445 350L638 190L820 350V690H445Z" fill="url(#${u}w)"/><path d="M820 345H1285V690H820Z" fill="url(#${u}v)"/><path d="M820 345H1285V372H820Z" fill="#0c1f38" opacity=".25"/><path d="M638 160H1085L1312 345V356H832Z" fill="url(#${u}r)"/><path d="M830 342H1312V357H830Z" fill="#dd3a10"/><path d="M414 345L638 163L834 340V357H820L638 197L446 357H414Z" fill="url(#${u}r)"/><path d="M416 344L638 164L832 341" stroke="#ff9a4a" stroke-width="6" fill="none"/><path d="M676 82H772V190H730L676 160Z" fill="url(#${u}c)"/><rect x="661" y="45" width="126" height="38" rx="7" fill="#a6a6a6"/><path d="M728 45V188" stroke="#fff" stroke-width="3" opacity=".4"/><path d="M756 197H818L878 300H816Z" fill="url(#${u}p)" stroke="#cfe0ff" stroke-width="5"/><path d="M820 197H882L942 300H880Z" fill="url(#${u}p)" stroke="#cfe0ff" stroke-width="5"/><path d="M786 249H913" stroke="#cfe0ff" stroke-width="4"/><path d="M948 197H1010L1070 300H1008Z" fill="url(#${u}p)" stroke="#cfe0ff" stroke-width="5"/><path d="M1012 197H1074L1134 300H1072Z" fill="url(#${u}p)" stroke="#cfe0ff" stroke-width="5"/><path d="M978 249H1105" stroke="#cfe0ff" stroke-width="4"/><circle cx="638" cy="286" r="25" fill="#17304f" stroke="#5a7796" stroke-width="4"/><rect x="531" y="412" width="210" height="138" rx="4" fill="#a5680f"/><rect x="543" y="423" width="85.0" height="118" fill="url(#${u}g)"/><rect x="644.0" y="423" width="85.0" height="118" fill="url(#${u}g)"/><path d="M543 482H729" stroke="#a5680f" stroke-width="5"/><path d="M555 536L622.0 440M658.0 536L719 440" stroke="#fff" stroke-width="9" opacity=".4"/><rect x="1057" y="412" width="178" height="138" rx="4" fill="#a5680f"/><rect x="1069" y="423" width="69.0" height="118" fill="url(#${u}g)"/><rect x="1154.0" y="423" width="69.0" height="118" fill="url(#${u}g)"/><path d="M1069 482H1223" stroke="#a5680f" stroke-width="5"/><path d="M1081 536L1132.0 440M1168.0 536L1213 440" stroke="#fff" stroke-width="9" opacity=".4"/><path d="M880 414H1010V668H880Z" fill="#1b3350"/><rect x="882" y="420" width="112" height="250" fill="url(#${u}d)"/><rect x="917" y="465" width="42" height="44" fill="#ffe680"/><circle cx="894" cy="556" r="8" fill="#e6c25a"/><rect x="855" y="669" width="177" height="21" rx="3" fill="#8593a3"/></g>`;
const vpTree = (u, x, y, s) => `<g transform="translate(${x - 264 * s} ${y - 690 * s}) scale(${s})"><ellipse cx="253" cy="280" rx="205" ry="182" fill="url(#${u}t)" stroke="#c0e05a" stroke-width="6"/><path d="M264 262V690M264 365L196 314M268 395L334 350" stroke="#6e4027" stroke-linecap="round" stroke-width="18"/><path d="M250 420L247 690H282L279 420Z" fill="#6e4027"/></g>`;
const vpLg = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const VP_LOCK = "M12 17a2 2 0 0 0 2-2 2 2 0 0 0-2-2 2 2 0 0 0-2 2 2 2 0 0 0 2 2m6-9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10c0-1.110.9-2 2-2h1V6a5 5 0 0 1 5-5 5 5 0 0 1 5 5v2h1m-6-5a3 3 0 0 0-3 3v2h6V6a3 3 0 0 0-3-3Z";
const vpScene = ({ night, alert, live, animate, uid }) => {
  const u = `vp${uid}`;
  const G = !live ? "#8b96a5" : night ? "#5fd39a" : "#1f7a44";
  const R = alert ? (night ? "#ff8a8a" : "#c62f2f") : G;
  const wall = night ? "#0f1622" : "#5b6675";
  const pipe = night ? "#2c3a50" : "#dfe8f3";
  const run = live && animate ? `<animate attributeName="stroke-dashoffset" values="9;0" dur="0.8s" repeatCount="indefinite"/>` : "";
  const main = "M92 54V66Q92 73 100 73H192Q199 73 199 66V54";
  const tunnel = `<g fill="none"><path d="${main}M154 73V54" stroke="${wall}" stroke-width="8"/><path d="${main}M154 73V54" stroke="${pipe}" stroke-width="5"/>
    <path class="flow" d="M92 54V66Q92 73 100 73H154V54" stroke="${G}" stroke-width="1.8" stroke-dasharray="5 4">${run}</path><path class="flow" d="M154 73H192Q199 73 199 66V54" stroke="${R}" stroke-width="1.8" stroke-dasharray="5 4">${alert ? "" : run}</path></g>
    <circle cx="123" cy="73" r="6.5" fill="${night ? "#1e2633" : "#fff"}" stroke="${G}" stroke-width="1.4"/><path transform="translate(118.800 68.600) scale(.35)" d="${VP_LOCK}" fill="${G}"/>`;
  const office = `<path d="M136 54V31H172V54Z" fill="${night ? "#39465a" : "#c9d3df"}"/><path d="M134 31H174V28H134Z" fill="${night ? "#55637a" : "#8a97a8"}"/>${[35, 43].map((y) => [140, 149, 158, 166].map((x, i) => `<rect x="${x}" y="${y}" width="5" height="5" fill="${night ? (i % 3 ? "#ffe08a" : "#2a3444") : "#7db2ff"}"/>`).join("")).join("")}<rect x="150" y="49" width="8" height="5" fill="${night ? "#2a3444" : "#5b6675"}"/>
    <path d="M164 28V22M160 24q4 -4 8 0" stroke="${night ? "#aeb9c9" : "#5b6675"}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
  const cabin = `<path d="M180 54V38L199 25L218 38V54Z" fill="${night ? "#6b4a33" : "#b98052"}"/>${[42, 46, 50].map((y) => `<path d="M180 ${y}H218" stroke="#7d5230" stroke-width=".7"/>`).join("")}<path d="M176 39L199 22L222 39L219 42L199 27L179 42Z" fill="${night ? "#d5dde8" : "#5f6b7a"}"/>
    <rect x="185" y="41" width="10" height="8" fill="${alert || !live ? "#3a4250" : "#ffe08a"}" stroke="#6e4527"/><rect x="202" y="40" width="9" height="14" fill="#6e4527"/>
    ${alert ? `<circle cx="181" cy="29" r="6.5" fill="${R}"/><path d="M181 25.800V30M181 32V32.300" stroke="${night ? "#1e222a" : "#fff"}" stroke-width="1.8" stroke-linecap="round"/>` : ""}`;
  return `<defs>${vpHouseDefs(u)}</defs>${vpTree(u, 50, 55, 0.045)}${vpHouse(u, 58, 55, 0.062)}${tunnel}${office}${cabin}`;
};

// Behind the scene, edge to edge: the hills, the ground cut open and its stones.
const vpBack = (night, uid) =>
  `<defs>${vpLg(`vp${uid}e`, night ? "#4a3a2c" : "#c29d76", night ? "#33281e" : "#a98360")}</defs><path d="M0 56Q70 42 140 50T270 40T380 46V80H0Z" fill="${night ? "#1b3329" : "#c0d9ab"}"/><path d="M0 54.500H380V80H0Z" fill="url(#vp${uid}e)"/><path d="M0 53H380V57H0Z" fill="${night ? "#2f5a3b" : "#7fb35f"}"/>${[20, 60, 118, 160, 248, 322, 366].map((x, n) => `<ellipse cx="${x}" cy="${63 + (n % 3) * 5}" rx="4" ry="1.8" fill="#000" opacity=".12"/>`).join("")}`;

const DOMAIN = "headscale_monitor";
const TAG = "headscale-tunnel-card";
const VERSION = "0.1.2";
const REPO = "https://github.com/teddybaerd/ha-headscale-card";
const KEYS = ["online", "ip", "last_seen", "expiry", "available_routes", "approved_routes"];
const EXIT_ROUTES = ["0.0.0.0/0", "::/0"];
const MIN = 60000, DAY = 86400000, GRACE = 5 * MIN, REFRESH = 5 * MIN, SLOTS = 48;

const TEXT = {
  de: {
    online: "Online", offline: "Getrennt", asleep: "Ruhezustand", unknown: "Keine Daten", disconnected: "Verbindung verloren",
    home: "Zuhause", tunnels: (n) => `${n} ${n === 1 ? "Verbindung" : "Verbindungen"} aktiv`,
    of: (a, b) => `${a} von ${b} online`, ofN: (n) => `von ${n}`,
    st_ok: "Alles online", st_up: "Verbunden", st_alert: (n) => `${n} Router getrennt`, st_check: "Bitte prüfen", st_none: "Keine Verbindung",
    none: "Gerade ist keine Verbindung aktiv.", empty: "Keine Headscale-Nodes gefunden. Prüfe die Integration und die Filter der Karte.",
    uptime: "Router 24 h", drops: "Aussetzer", look: "Zu prüfen", day: "Letzte 24 Stunden", devices: "Geräte",
    seen: "Gesehen", exit: "Exit-Node", since: (t) => `seit ${t}`,
    unapproved: (r) => `Route nicht freigegeben: ${r}`, expired: "Schlüssel abgelaufen",
    expires: (d) => d === 0 ? "Schlüssel läuft in unter 1 Tag ab" : `Schlüssel läuft in ${d} ${d === 1 ? "Tag" : "Tagen"} ab`,
    now: "jetzt", up: "online", down: "Router getrennt", away: "offline", history_error: "Verlauf nicht verfügbar.",
    summary: (p, d) => `${p} % · ${d} Aussetzer`,
    fields: {
      title: "Titel", config_entry: "Headscale-Server", only_devices: "Nur diese Nodes", hidden_devices: "Ausgeblendete Nodes",
      router_devices: "Router manuell festlegen", device_order: "Diese Nodes zuerst", show_ip: "IP-Adresse anzeigen",
      show_last_seen: "„Zuletzt gesehen“ anzeigen", illustration: "Grafik im Kopfbereich", animations: "Animationen",
      history: "Letzte 24 Stunden", list: "Geräteliste", expiry_warning_days: "Warnung vor Schlüsselablauf",
    },
    helpers: {
      only_devices: "Leer = alle. Bei einer Auswahl erscheinen neue Nodes NICHT automatisch.",
      router_devices: "Leer = automatisch (alle Nodes mit Routen). Ein getrennter Router wird als Störung gemeldet.",
    },
    folded: "Eingeklappt", open: "Ausgeklappt", hidden: "Nicht anzeigen", days: "Tage",
  },
  en: {
    online: "Online", offline: "Offline", asleep: "Asleep", unknown: "No data", disconnected: "Connection lost",
    home: "Home", tunnels: (n) => `${n} active ${n === 1 ? "connection" : "connections"}`,
    of: (a, b) => `${a} of ${b} online`, ofN: (n) => `of ${n}`,
    st_ok: "All online", st_up: "Connected", st_alert: (n) => `${n} ${n === 1 ? "router" : "routers"} offline`, st_check: "Please check", st_none: "No connection",
    none: "No connection is active right now.", empty: "No Headscale nodes found. Check the integration and the card filters.",
    uptime: "Routers 24 h", drops: "Drops", look: "To look at", day: "Last 24 hours", devices: "Devices",
    seen: "Seen", exit: "Exit node", since: (t) => `since ${t}`,
    unapproved: (r) => `Route not approved: ${r}`, expired: "Key expired",
    expires: (d) => d === 0 ? "Key expires in less than 1 day" : `Key expires in ${d} ${d === 1 ? "day" : "days"}`,
    now: "now", up: "online", down: "router offline", away: "offline", history_error: "History not available.",
    summary: (p, d) => `${p} % · ${d} drops`,
    fields: {
      title: "Title", config_entry: "Headscale server", only_devices: "Only these nodes", hidden_devices: "Hidden nodes",
      router_devices: "Set routers manually", device_order: "Show these nodes first", show_ip: "Show IP address",
      show_last_seen: "Show “last seen”", illustration: "Header illustration", animations: "Animations",
      history: "Last 24 hours", list: "Device list", expiry_warning_days: "Key expiry warning",
    },
    helpers: {
      only_devices: "Empty = all. With a selection, new nodes do NOT appear automatically.",
      router_devices: "Empty = automatic (all nodes with routes). An offline router is reported as a fault.",
    },
    folded: "Folded", open: "Open", hidden: "Hidden", days: "days",
  },
};

const language = (hass) => String(hass?.locale?.language || hass?.language || "en").startsWith("de") ? "de" : "en";
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const list = (v) => (Array.isArray(v) ? v : v ? [v] : []);
const valid = (s) => s && !["unknown", "unavailable", ""].includes(s.state);

/* ── Discovery: all entities of the integration, grouped by device ── */
function findNodes(hass) {
  const nodes = new Map();
  for (const entry of Object.values(hass.entities || {})) {
    if (entry.platform !== DOMAIN || !entry.device_id || !KEYS.includes(entry.translation_key)) continue;
    const device = hass.devices?.[entry.device_id];
    if (!device || device.disabled_by) continue;
    let node = nodes.get(entry.device_id);
    if (!node) {
      node = { id: entry.device_id, name: device.name_by_user || device.name || entry.device_id,
        entries: list(device.config_entry_id || device.config_entries), entities: {} };
      nodes.set(entry.device_id, node);
    }
    node.entities[entry.translation_key] = entry.entity_id;
  }
  return [...nodes.values()];
}

function selectNodes(nodes, config) {
  const only = new Set(list(config.only_devices)), hidden = new Set(list(config.hidden_devices)), order = list(config.device_order);
  const rank = (n) => (order.includes(n.id) ? order.indexOf(n.id) : order.length);
  return nodes
    .filter((n) => (!config.config_entry || n.entries.includes(config.config_entry)) && (!only.size || only.has(n.id)) && !hidden.has(n.id))
    .sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name, undefined, { numeric: true }));
}

const routesOf = (s) => (Array.isArray(s?.attributes?.routes) ? s.attributes.routes.map(String) : []);

function daysLeft(state, now) {
  if (!valid(state)) return null;
  const date = new Date(state.state);
  if (Number.isNaN(date.getTime()) || date.getUTCFullYear() < 2000) return null; // "never" is year 1
  const diff = date.getTime() - now;
  return diff <= 0 ? -1 : Math.floor(diff / DAY);
}

function iconFor(node) {
  if (node.router) return /vps|cloud/i.test(node.name) ? "mdi:cloud-outline" : "mdi:router-network";
  if (/tab|ipad/i.test(node.name)) return "mdi:tablet";
  if (/laptop|book/i.test(node.name)) return "mdi:laptop";
  if (/phone|ultra|pixel|galaxy|s\d\d/i.test(node.name)) return "mdi:cellphone";
  return "mdi:devices";
}

/* ── Last 24 hours from the recorder ── */
function dayOf(rows, now) {
  const from = now - DAY;
  const spans = rows.map((r, i) => [Math.max(from, r[0]), Math.min(now, rows[i + 1]?.[0] ?? now), r[1]])
    .filter(([a, b, s]) => b > a && (s === "on" || s === "off"));
  const known = spans.reduce((x, s) => x + s[1] - s[0], 0);
  if (!known) return null;
  const down = spans.filter((s) => s[2] === "off" && s[1] - s[0] >= GRACE);
  const lost = down.reduce((x, s) => x + s[1] - s[0], 0);
  const over = (l, a, b) => l.reduce((x, s) => x + Math.max(0, Math.min(b, s[1]) - Math.max(a, s[0])), 0);
  const slot = DAY / SLOTS;
  const slots = Array.from({ length: SLOTS }, (_, i) => {
    const a = from + i * slot, b = a + slot;
    if (!over(spans, a, b)) return "none";
    return over(spans.filter((s) => s[2] === "off"), a, b) >= Math.min(GRACE, slot / 2) ? "down" : "up";
  });
  return { slots, share: 1 - lost / known, drops: down.length };
}

/* ── Styles: layout and header adapted from ha-vpn-card (MIT, © juju35) ── */
const STYLE = `
  :host { display: block; min-width: 0; --green: var(--success-color, #43a047); --red: var(--error-color, #db4437);
    --amber: var(--warning-color, #ffa600); --violet: #8e6fd8; --grey: var(--secondary-text-color, #9e9e9e);
    --box: var(--secondary-background-color, rgba(127,127,127,.08)); --bg: var(--ha-card-background, var(--card-background-color, #fff)); }
  ha-card { padding: 12px; overflow: hidden; container-type: inline-size; }
  .lvl-ok, .lvl-up { --c: var(--green); } .lvl-alert { --c: var(--red); } .lvl-check { --c: var(--amber); } .lvl-none { --c: var(--grey); }
  .t-green { --t: var(--green); } .t-red { --t: var(--red); } .t-amber { --t: var(--amber); } .t-violet { --t: var(--violet); } .t-grey { --t: var(--grey); }

  .banner { position: relative; display: flex; align-items: flex-start; height: 108px; margin: -12px -12px 0; overflow: hidden;
    background: linear-gradient(#d6e6f8, #eff6fd); --bt: #0d2a45; --bs: #35536f; --sw: min(230px, 55%); --sk: 1; }
  .banner.night { background: linear-gradient(#121b30, #22304c); --bt: #fff; --bs: rgba(255,255,255,.82); }
  .hills { position: absolute; left: 0; bottom: 10px; width: 100%; height: calc(80px * var(--sk)); }
  .room { position: absolute; right: 0; bottom: 10px; width: var(--sw); height: calc(80px * var(--sk)); }
  .ground { position: absolute; left: 0; right: 0; bottom: 0; height: 10px; background: #8f6a48; }
  .night .ground { background: #2a2018; }
  .head { position: relative; z-index: 1; flex: 1; min-width: 0; display: flex; gap: 10px; align-items: center; min-height: 66px; padding: 4px 8px 0 14px; }
  .banner .head { padding-right: calc(var(--sw) - 30px); }
  .badge { flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; color: var(--c);
    background: color-mix(in srgb, var(--c) 16%, transparent); }
  .banner .badge { background: rgba(255,255,255,.62); color: color-mix(in srgb, var(--c) 85%, #10283f); }
  .banner.night .badge { background: rgba(255,255,255,.12); color: color-mix(in srgb, var(--c) 72%, #fff); }
  .tt { min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; }
  .trow { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 8px; }
  .title { font-size: 16px; font-weight: 600; color: var(--bt, var(--primary-text-color)); }
  .pill { display: inline-flex; align-items: center; gap: 4px; padding: 1px 8px; border-radius: 12px; font-size: 11px; font-weight: 500; line-height: 16px; white-space: nowrap;
    background: color-mix(in srgb, var(--c) 18%, rgba(255,255,255,.78)); color: color-mix(in srgb, var(--c) 45%, #0d2a45); }
  .night .pill { background: color-mix(in srgb, var(--c) 30%, rgba(8,18,38,.55)); color: color-mix(in srgb, var(--c) 35%, #fff); }
  .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--c); }
  .subt { font-size: 13px; color: var(--bs, var(--secondary-text-color)); }

  .plan { display: grid; grid-template-columns: 100px minmax(30px, 1fr) minmax(0, 186px); align-items: center; margin-top: 12px; }
  .links { align-self: stretch; }
  .home { box-sizing: border-box; height: 112px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 0 6px; border-radius: 10px; text-align: center; background: var(--box); }
  .home svg { width: 70px; height: 50px; } .home b { font-size: 13.5px; } .home span { font-size: 11.5px; line-height: 1.2; color: var(--grey); }
  .links { position: relative; } .links svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
  .links path { fill: none; vector-effect: non-scaling-stroke; }
  .tn { stroke: color-mix(in srgb, var(--t) 62%, var(--bg)); stroke-width: 3; }
  .run { stroke: var(--bg); stroke-width: 1.4; stroke-dasharray: 4 12; stroke-linecap: round; opacity: .85; }
  .nds { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
  button { all: unset; box-sizing: border-box; cursor: pointer; }
  button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
  .nd { display: flex; align-items: center; gap: 9px; min-width: 0; padding: 5px 9px; border-radius: 10px; background: var(--box); }
  .nd ha-icon { flex: none; --mdc-icon-size: 20px; color: var(--t); }
  .px { display: flex; flex-direction: column; min-width: 0; flex: 1; }
  .cn { font-size: 13px; font-weight: 600; line-height: 1.3; overflow-wrap: anywhere; }
  .cs { font-size: 11.5px; line-height: 1.35; font-weight: 500; color: color-mix(in srgb, var(--t) 70%, var(--primary-text-color)); overflow-wrap: anywhere; }
  .cm { font-size: 11px; line-height: 1.35; color: var(--grey); overflow-wrap: anywhere; font-variant-numeric: tabular-nums; }
  .nw { display: inline-block; white-space: nowrap; }
  .hint { margin-top: 12px; border-radius: 10px; padding: 10px 12px; font-size: 13px; color: var(--grey); background: var(--box); }

  .b3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(86px, 1fr)); gap: 8px; margin-top: 12px; }
  .k { min-width: 0; padding: 9px 10px; border-radius: 10px; background: var(--box); }
  .k span { font-size: 12px; color: var(--grey); } .k b { display: block; font-size: 19px; white-space: nowrap; } .k small { font-size: 12px; font-weight: 500; color: var(--grey); }

  .sec { margin-top: 12px; }
  .sh, .fold { display: flex; justify-content: space-between; align-items: center; gap: 8px; width: 100%; min-height: 28px; padding: 0 2px; }
  .sl { flex: none; font-size: 11px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--grey); }
  .sr { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; font-weight: 500; color: var(--grey); white-space: nowrap; }
  .sr ha-icon { --mdc-icon-size: 18px; }
  .stack { display: flex; flex-direction: column; gap: 8px; }
  .cg { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 165px), 1fr)); gap: 8px; margin-top: 6px; }
  .ct { display: flex; align-items: center; gap: 10px; min-width: 0; padding: 10px; border-radius: 10px; background: var(--box); }
  .ci { flex: none; width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; color: var(--t); background: color-mix(in srgb, var(--t) 16%, transparent); }
  .ci ha-icon { --mdc-icon-size: 18px; }
  .days { display: flex; flex-direction: column; gap: 7px; margin-top: 6px; }
  .dr { display: grid; grid-template-columns: minmax(0, 120px) minmax(0, 1fr) 46px; align-items: center; gap: 8px; }
  .dr .cn { font-size: 12px; } .dr b { font-size: 12px; text-align: right; white-space: nowrap; }
  .strip { display: block; width: 100%; height: 14px; }
  .s-up { fill: color-mix(in srgb, var(--green) 62%, var(--bg)); } .s-down { fill: var(--red); }
  .s-away { fill: color-mix(in srgb, var(--primary-text-color) 24%, transparent); } .s-none { fill: color-mix(in srgb, var(--primary-text-color) 8%, transparent); }
  .axis { display: flex; justify-content: space-between; margin: -2px 54px 0 128px; font-size: 11px; color: var(--grey); }
  .legend { display: flex; flex-wrap: wrap; gap: 4px 12px; font-size: 11.5px; color: var(--grey); }
  .legend span { display: inline-flex; align-items: center; gap: 5px; } .legend i { width: 8px; height: 8px; border-radius: 50%; }
  @container (max-width: 420px) { .banner { --sw: 150px; --sk: .72; } .plan { grid-template-columns: 82px minmax(22px, 1fr) minmax(0, 180px); }
    .dr { grid-template-columns: minmax(0, 96px) minmax(0, 1fr) 46px; } .axis { margin-left: 104px; } }
  @container (max-width: 290px) { .room { display: none; } .banner .head { padding-right: 8px; } .plan { grid-template-columns: 60px minmax(14px, 1fr) minmax(0, 160px); } .home svg { width: 46px; height: 34px; } .home span { display: none; } }
`;

class HeadscaleTunnelCard extends HTMLElement {
  static getStubConfig() { return {}; }

  static getConfigForm() {
    const t = TEXT[language(document.querySelector("home-assistant")?.hass)];
    const devices = (name) => ({ name, selector: { device: { multiple: true, filter: { integration: DOMAIN }, entity: { integration: DOMAIN, domain: "binary_sensor" } } } });
    const bool = (name) => ({ name, default: true, selector: { boolean: {} } });
    const fold = (name) => ({ name, default: "folded", selector: { select: { mode: "dropdown", options: [
      { value: "folded", label: t.folded }, { value: "open", label: t.open }, { value: "none", label: t.hidden }] } } });
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        bool("show_ip"), bool("show_last_seen"), bool("illustration"), bool("animations"),
        fold("history"), fold("list"),
        devices("only_devices"), devices("hidden_devices"), devices("router_devices"), devices("device_order"),
        { name: "config_entry", selector: { config_entry: { integration: DOMAIN } } },
        { name: "expiry_warning_days", default: 14, selector: { number: { min: 0, max: 365, mode: "box", unit_of_measurement: t.days } } },
      ],
      computeLabel: (s) => t.fields[s.name],
      computeHelper: (s) => t.helpers[s.name],
    };
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._roles = new Map();
    this._open = {};
    this._history = {};
    this._uid = Math.random().toString(36).slice(2, 7);
    this._resize = window.ResizeObserver ? new ResizeObserver(() => this._layout()) : null;
    this.shadowRoot.addEventListener("click", (ev) => {
      const fold = ev.target.closest?.("[data-fold]")?.dataset.fold;
      if (fold) {
        this._open[fold] = !this._isOpen(fold);
        this._render();
        return;
      }
      const entityId = ev.target.closest?.("[data-entity]")?.dataset.entity;
      if (entityId) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId } }));
    });
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    this._config = { ...config };
    this._open = {};
    this._html = undefined;
    this._render();
  }

  set hass(hass) { this._hass = hass; this._render(); }
  connectedCallback() { this._timer = setInterval(() => this._render(), MIN); }
  disconnectedCallback() { clearInterval(this._timer); }
  getCardSize() { return 9; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }

  _isOpen(key) { return this._open[key] ?? this._config[key] === "open"; }

  _fetchHistory(ids) {
    const key = ids.join();
    const now = Date.now();
    if (!ids.length || !this._hass.callWS || this._busy || (key === this._historyKey && now - this._fetched < REFRESH)) return;
    this._busy = true;
    this._historyKey = key;
    this._fetched = now;
    this._hass.callWS({ type: "history/history_during_period", start_time: new Date(now - DAY).toISOString(), end_time: new Date(now).toISOString(),
      entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false })
      .then((res) => {
        this._history = Object.fromEntries(Object.entries(res || {}).map(([id, rows]) => [id, rows.map((r) => [(r.lc ?? r.lu) * 1000, r.s])]));
        this._historyError = false;
      })
      .catch(() => { this._historyError = true; })
      .finally(() => { this._busy = false; this._render(); });
  }

  _date(iso, timeOnly) {
    const date = new Date(iso);
    if (!iso || Number.isNaN(date.getTime())) return "–";
    const hass = this._hass;
    const o = { hour: "2-digit", minute: "2-digit" };
    if (!timeOnly) Object.assign(o, { day: "2-digit", month: "2-digit" });
    if (hass.locale?.time_zone === "server") o.timeZone = hass.config?.time_zone;
    if (hass.locale?.time_format === "12") o.hour12 = true;
    if (hass.locale?.time_format === "24") o.hourCycle = "h23";
    return new Intl.DateTimeFormat(language(hass) === "de" ? "de-DE" : hass.locale?.language || "en", o).format(date);
  }

  _read(entry, now) {
    const get = (k) => this._hass.states[entry.entities[k]];
    const raw = get("online")?.state;
    const advertised = routesOf(get("available_routes")), approved = routesOf(get("approved_routes"));
    const hasList = (k) => Array.isArray(get(k)?.attributes?.routes);
    const both = hasList("available_routes") && hasList("approved_routes");
    // Route attributes vanish while a node is unavailable: keep the last known role.
    if (advertised.length || approved.length) this._roles.set(entry.id, true);
    else if (both) this._roles.set(entry.id, false);
    const manual = list(this._config.router_devices);
    const router = manual.length ? manual.includes(entry.id) : Boolean(this._roles.get(entry.id));
    const days = daysLeft(get("expiry"), now);
    const warn = Number(this._config.expiry_warning_days ?? 14);
    const all = [...new Set([...advertised, ...approved])];
    const node = { ...entry, router,
      status: raw === "on" ? "online" : raw === "off" ? "offline" : "unknown",
      ip: valid(get("ip")) ? get("ip").state : "–",
      seen: valid(get("last_seen")) ? get("last_seen").state : null,
      changed: get("online")?.last_changed,
      exit: all.some((r) => EXIT_ROUTES.includes(r)),
      routes: all.filter((r) => !EXIT_ROUTES.includes(r)),
      unapproved: both ? advertised.filter((r) => !approved.includes(r)) : [],
      expiry: days !== null && (days < 0 || days <= warn) ? days : null,
      entity: entry.entities.online || Object.values(entry.entities)[0] };
    node.icon = iconFor(node);
    node.day = dayOf(this._history[entry.entities.online] || [], now);
    return node;
  }

  _meta(n, t) {
    return (this._config.show_ip !== false ? `<span class="cm">${esc(n.ip)}</span>` : "") +
      (this._config.show_last_seen !== false ? `<span class="cm">${esc(t.seen)}: ${this._date(n.seen).split(" ").map((part) => `<span class="nw">${esc(part)}</span>`).join(" ")}</span>` : "");
  }

  _banner(state, label, sub) {
    const c = this._config;
    const night = Boolean(this._hass.themes?.darkMode);
    const animate = c.animations !== false && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const head = `<div class="head"><div class="badge"><ha-icon icon="mdi:vpn"></ha-icon></div><div class="tt">
      <div class="trow"><span class="title">${esc(c.title || "Headscale")}</span><span class="pill"><span class="dot"></span>${esc(label)}</span></div>
      <span class="subt">${esc(sub)}</span></div></div>`;
    if (c.illustration === false) return head;
    return `<div class="banner${night ? " night" : ""}">
      <svg class="hills" viewBox="0 0 380 80" preserveAspectRatio="none" aria-hidden="true">${vpBack(night, this._uid)}</svg>${head}
      <svg class="room" viewBox="0 0 230 80" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${vpScene({ night, alert: state === "alert", live: state !== "none", animate, uid: this._uid })}</svg>
      <div class="ground"></div></div>`;
  }

  /* Only active connections are drawn. */
  _plan(nodes, t) {
    const up = nodes.filter((n) => n.status === "online");
    if (!up.length) return `<div class="hint">${esc(t.none)}</div>`;
    const c = this._config;
    const lines = 1 + (c.show_ip !== false) + (c.show_last_seen !== false);
    const h = lines === 3 ? 56 : 44, gap = 8;
    const inner = up.length * (h + gap) - gap, H = Math.max(inner, 112), top = (H - inner) / 2, cy = H / 2;
    const move = c.animations !== false && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const paths = up.map((n, i) => {
      const d = `M0 ${cy}C46 ${cy} 40 ${top + i * (h + gap) + h / 2} 100 ${top + i * (h + gap) + h / 2}`;
      return `<path class="tn t-${n.exit ? "violet" : "green"}" d="${d}"/>` +
        (move ? `<path class="run" d="${d}"><animate attributeName="stroke-dashoffset" values="16;0" dur="1.6s" repeatCount="indefinite"/></path>` : "");
    });
    const tiles = up.map((n) => `<button class="nd t-${n.exit ? "violet" : "green"}" style="min-height:${h}px" data-entity="${esc(n.entity)}" title="${esc(n.name)}">
      <ha-icon icon="${n.icon}"></ha-icon><span class="px"><span class="cn">${esc(n.name)}</span>${lines === 1 ? `<span class="cs">${esc(n.exit ? t.exit : t.online)}</span>` : this._meta(n, t)}</span></button>`);
    const u = `vp${this._uid}h`;
    return `<div class="plan" style="min-height:${H}px"><div class="home"><svg viewBox="0 0 76 54" aria-hidden="true"><defs>${vpHouseDefs(u)}</defs>${vpHouse(u, 8, 54, 0.068)}</svg>
      <b>${esc(t.home)}</b><span>${esc(t.tunnels(up.length))}</span></div>
      <div class="links"><svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true">${paths.join("")}</svg></div>
      <div class="nds">${tiles.join("")}</div></div>`;
  }

  /* Tiles wrap their text, so their height is only known after rendering: aim each line at its tile. */
  _layout() {
    const box = this.shadowRoot.querySelector(".nds");
    const svg = this.shadowRoot.querySelector(".links svg");
    const height = svg?.parentElement.clientHeight;
    if (!box || !height) return;
    const top = svg.parentElement.getBoundingClientRect().top;
    const paths = [...svg.querySelectorAll("path")];
    const tiles = [...box.children];
    const each = paths.length / tiles.length; // line, plus the moving dashes if animated
    svg.setAttribute("viewBox", `0 0 100 ${height}`);
    tiles.forEach((tile, i) => {
      const r = tile.getBoundingClientRect();
      const y = r.top + r.height / 2 - top;
      for (let k = 0; k < each; k++) paths[i * each + k].setAttribute("d", `M0 ${height / 2}C46 ${height / 2} 40 ${y} 100 ${y}`);
    });
  }

  _tile(icon, name, text, tone, entity, meta = "") {
    return `<button class="ct t-${tone}" data-entity="${esc(entity)}"><span class="ci"><ha-icon icon="${icon}"></ha-icon></span>
      <span class="px"><span class="cn">${esc(name)}</span><span class="cs">${esc(text)}</span>${meta}</span></button>`;
  }

  _alerts(nodes, t) {
    const out = [];
    for (const n of nodes) {
      if (n.router && n.status === "offline") out.push(this._tile("mdi:lan-disconnect", n.name, `${t.disconnected}${n.changed ? ` · ${t.since(this._date(n.changed))}` : ""}`, "red", n.entity));
      if (n.unapproved.length) out.push(this._tile("mdi:routes", n.name, t.unapproved(n.unapproved.join(", ")), "amber", n.entities.available_routes));
      if (n.expiry !== null) out.push(this._tile("mdi:key-alert-outline", n.name, n.expiry < 0 ? t.expired : t.expires(n.expiry), n.expiry < 0 ? "red" : "amber", n.entities.expiry));
    }
    return out.length ? `<div class="sec"><div class="sh"><span class="sl">${esc(t.look)}</span><span class="sr">${out.length}</span></div><div class="stack">${out.join("")}</div></div>` : "";
  }

  _fold(key, title, right, body) {
    if (this._config[key] === "none") return "";
    const open = this._isOpen(key);
    return `<div class="sec"><button class="fold" data-fold="${key}" aria-expanded="${open}"><span class="sl">${esc(title)}</span>
      <span class="sr">${esc(right)}<ha-icon icon="mdi:chevron-${open ? "down" : "right"}"></ha-icon></span></button>${open ? body() : ""}</div>`;
  }

  _dayHtml(nodes, total, t) {
    const rows = nodes.filter((n) => n.day);
    const right = total ? t.summary(total.share, total.drops) : "";
    return this._fold("history", t.day, right, () => {
      if (!rows.length) return `<div class="hint">${esc(this._historyError ? t.history_error : t.unknown)}</div>`;
      const strip = (n) => `<svg class="strip" viewBox="0 0 ${SLOTS * 3} 14" preserveAspectRatio="none">${n.day.slots.map((s, i) =>
        `<rect class="s-${s === "down" && !n.router ? "away" : s}" x="${i * 3}" width="2.4" height="14"/>`).join("")}</svg>`;
      const key = (cls, label) => `<span><i style="background:${cls}"></i>${esc(label)}</span>`;
      return `<div class="days">${rows.map((n) => `<button class="dr" data-entity="${esc(n.entity)}"><span class="cn">${esc(n.name)}</span>${strip(n)}<b>${n.router ? `${this._num(n.day.share * 100)} %` : ""}</b></button>`).join("")}
        <div class="axis"><span>${esc(this._date(Date.now() - DAY + MIN, true))}</span><span>${esc(t.now)}</span></div>
        <div class="legend">${key("var(--green)", t.up)}${key("var(--red)", t.down)}${key("color-mix(in srgb, var(--primary-text-color) 30%, transparent)", t.away)}</div></div>`;
    });
  }

  _num(v) { return new Intl.NumberFormat(language(this._hass) === "de" ? "de-DE" : "en", { maximumFractionDigits: 1 }).format(Math.floor(v * 10) / 10); }

  _render() {
    const hass = this._hass, config = this._config;
    if (!hass || !config) return;
    if (this._entities !== hass.entities || this._devices !== hass.devices) {
      this._entities = hass.entities;
      this._devices = hass.devices;
      this._nodes = findNodes(hass);
    }
    const t = TEXT[language(hass)];
    const now = Date.now();
    const selected = selectNodes(this._nodes, config);
    this._fetchHistory(selected.map((n) => n.entities.online).filter(Boolean));
    const nodes = selected.map((n) => this._read(n, now));
    const up = nodes.filter((n) => n.status === "online").length;
    const lost = nodes.filter((n) => n.router && n.status === "offline").length;
    const check = nodes.some((n) => n.unapproved.length || n.expiry !== null || (n.router && n.status === "unknown"));
    const state = lost ? "alert" : !up ? "none" : check ? "check" : up === nodes.length ? "ok" : "up";
    const label = lost ? t.st_alert(lost) : !up ? t.st_none : check ? t.st_check : up === nodes.length ? t.st_ok : t.st_up;

    // Availability and drops count routers only: a sleeping phone is not a drop.
    const watched = nodes.filter((n) => n.router && n.day);
    const total = watched.length ? { share: this._num((watched.reduce((a, n) => a + n.day.share, 0) / watched.length) * 100), drops: watched.reduce((a, n) => a + n.day.drops, 0) } : null;
    const fig = (name, value, unit, tone) => `<div class="k"><span>${esc(name)}</span><b${tone ? ` style="color:var(--${tone})"` : ""}>${esc(value)} <small>${esc(unit)}</small></b></div>`;
    const figures = `<div class="b3">${fig(t.online, up, t.ofN(nodes.length))}${total ? fig(t.uptime, total.share, "%") + fig(t.drops, total.drops, "24 h", total.drops ? "amber" : "") : ""}</div>`;

    const body = nodes.length
      ? this._plan(nodes, t) + figures + this._alerts(nodes, t) + this._dayHtml(nodes, total, t) +
        this._fold("list", t.devices, t.of(up, nodes.length), () => `<div class="cg">${nodes.map((n) =>
          this._tile(n.icon, n.name, [t[n.status === "offline" && !n.router ? "asleep" : n.status], n.exit ? t.exit : "", ...n.routes].filter(Boolean).join(" · "),
            n.status === "online" ? "green" : n.status === "offline" && n.router ? "red" : "grey", n.entity, this._meta(n, t))).join("")}</div>`)
      : `<div class="hint">${esc(t.empty)}</div>`;

    const html = `<ha-card class="lvl-${state}">${this._banner(state, label, nodes.length ? t.of(up, nodes.length) : "")}${body}</ha-card>`;
    // Redraw only on a real change, so the animations do not restart with every state update in HA.
    if (html === this._html) return;
    this._html = html;
    const active = this.shadowRoot.activeElement?.dataset;
    const focus = active?.fold ? `[data-fold="${active.fold}"]` : active?.entity ? `[data-entity="${CSS.escape(active.entity)}"]` : null;
    this.shadowRoot.innerHTML = `<style>${STYLE}</style>${html}`;
    if (focus) this.shadowRoot.querySelector(focus)?.focus();
    this._resize?.disconnect();
    const tiles = this.shadowRoot.querySelector(".nds");
    if (tiles) this._resize?.observe(tiles);
    this._layout();
  }
}

if (!customElements.get(TAG)) {
  customElements.define(TAG, HeadscaleTunnelCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: "Headscale Tunnel Card", preview: true,
    description: "Active Headscale connections as an illustrated plan", documentationURL: REPO });
  console.info(`%c ${TAG} %c ${VERSION} `, "background:#1e3a5f;color:#fff", "");
}
