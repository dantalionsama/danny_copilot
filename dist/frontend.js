const svg = (inner, size = 16) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

const VERSION = "1.7.6";
const ICONS = {
  tab: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  sliders: '<line x1="21" y1="4" x2="14" y2="4"/><line x1="10" y1="4" x2="3" y2="4"/><line x1="21" y1="12" x2="12" y2="12"/><line x1="8" y1="12" x2="3" y2="12"/><line x1="21" y1="20" x2="16" y2="20"/><line x1="12" y1="20" x2="3" y2="20"/><line x1="14" y1="2" x2="14" y2="6"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="16" y1="18" x2="16" y2="22"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  refresh: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
  send: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  pin: '<line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"/>',
  paperclip: '<path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
  minimize: '<path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  forward: '<polygon points="13 19 22 12 13 5 13 19"/><polygon points="2 19 11 12 2 5 2 19"/>',
  idcard: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 17c.5-1.6 1.7-2.5 3-2.5s2.5.9 3 2.5"/><line x1="15" y1="9" x2="18" y2="9"/><line x1="15" y1="13" x2="18" y2="13"/>',  chevron: '<polyline points="6 9 12 15 18 9"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  presetIco: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  arrowdown: '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
};

const STYLES = `
  .cp-root, .cp-modal {
    --cp-primary: var(--lumiverse-primary, #7c6dfa);
    --cp-muted: var(--lumiverse-text-muted, rgba(127,127,127,0.85));
    --cp-border: var(--lumiverse-border, rgba(127,127,127,0.28));
    --cp-fill: var(--lumiverse-fill-subtle, rgba(127,127,127,0.08));
    --cp-fill-hover: var(--lumiverse-fill-hover, rgba(127,127,127,0.16));
    --cp-surface: var(--lumiverse-bg-elevated, rgba(127,127,127,0.1));
    --cp-tint: var(--lumiverse-primary-010, rgba(124,109,250,0.1));
    --cp-radius: var(--lumiverse-radius, 10px);
    --cp-on-primary: var(--lumiverse-primary-text, #fff);
    display:flex; flex-direction:column; height:100%; gap:8px; padding:10px; box-sizing:border-box;
    color:var(--lumiverse-text, inherit); font-family:var(--lumiverse-font-family, inherit); font-size:13px;
  }
  .cp-root select, .cp-root input, .cp-root textarea, .cp-root button,
  .cp-modal select, .cp-modal input, .cp-modal textarea, .cp-modal button { font:inherit; color:inherit; box-sizing:border-box; }

  .cp-row { display:flex; gap:6px; align-items:center; }
  .cp-ico { display:grid; place-items:center; flex:none; color:var(--cp-muted); }
  .cp-dim { font-size:11px; color:var(--cp-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }

  .cp-sel {
    appearance:none; -webkit-appearance:none; height:30px; padding:0 26px 0 10px; min-width:0; cursor:pointer;
    background-color:var(--cp-surface); border:1px solid var(--cp-border); border-radius:var(--cp-radius);
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
    background-repeat:no-repeat; background-position:right 8px center; text-overflow:ellipsis;
  }
  .cp-sel option { background:var(--lumiverse-bg-elevated, #1a1a1f); color:var(--lumiverse-text, inherit); }
  .cp-sel:focus, .cp-num:focus, .cp-field:focus, .cp-input:focus, .cp-edit:focus, .cp-set textarea:focus { outline:none; border-color:var(--cp-primary); }

  .cp-field { flex:1; min-width:0; height:30px; padding:0 10px;
    background:var(--cp-surface); border:1px solid var(--cp-border); border-radius:var(--cp-radius); }

  .cp-ibtn {
    width:30px; height:30px; flex:none; display:grid; place-items:center; padding:0; cursor:pointer;
    background:var(--cp-surface); border:1px solid var(--cp-border); border-radius:var(--cp-radius);
    transition:background 0.15s, border-color 0.15s, color 0.15s;
  }
  .cp-ibtn:hover { background:var(--cp-fill-hover); }
  .cp-ibtn.on { border-color:var(--cp-primary); color:var(--cp-primary); }

  .cp-ctx { flex:1; min-width:0; display:flex; align-items:center; gap:6px; color:var(--cp-muted); font-size:11px; letter-spacing:0.04em; }
  .cp-ctx input[type=range] { flex:1; min-width:30px; accent-color:var(--cp-primary); }
  .cp-num { width:44px; height:30px; flex:none; text-align:center; padding:0 4px;
    background:var(--cp-surface); border:1px solid var(--cp-border); border-radius:var(--cp-radius); }

  .cp-modal { display:none; flex-direction:row; align-items:center; justify-content:center; position:fixed; inset:0;
    z-index:2147483100; height:auto; gap:0; padding:16px; font-size:13px; background:rgba(0,0,0,0.55); }
  .cp-modal.open { display:flex; }
  .cp-modal-card { width:min(660px,100%); max-height:min(880px,100%); display:flex; flex-direction:column; overflow:hidden;
    background:var(--lumiverse-bg, #101014); border:1px solid var(--cp-border); border-radius:calc(var(--cp-radius) + 4px);
    box-shadow:0 20px 60px rgba(0,0,0,0.5); }
  .cp-modal-head { display:flex; align-items:center; justify-content:space-between; padding:12px 14px;
    border-bottom:1px solid var(--cp-border); }
  .cp-modal-title { font-size:15px; font-weight:600; }
  .cp-set { flex:1; min-height:0; overflow-y:auto; display:flex; flex-direction:column; gap:16px; padding:16px;
    font-size:13px; scrollbar-width:thin; }
  .cp-grp { display:flex; flex-direction:column; gap:9px; padding-bottom:14px; border-bottom:1px solid var(--cp-border); }
  .cp-grp:last-child { border-bottom:none; padding-bottom:0; }
  .cp-grp-title { font-size:13px; font-weight:600; letter-spacing:0.01em; color:var(--lumiverse-text, inherit); }
  .cp-line { justify-content:space-between; cursor:default; }
  .cp-line .cp-sel { width:180px !important; }
  .cp-line .cp-num { width:90px !important; }
  .cp-adv { padding-bottom:14px; border-bottom:1px solid var(--cp-border); }
  .cp-adv > summary { cursor:pointer; font-size:13px; font-weight:600; margin-bottom:8px; }
  .cp-adv textarea { width:100%; margin-bottom:8px; }
  .cp-check { display:flex; gap:8px; align-items:center; cursor:pointer; }
  .cp-check input { accent-color:var(--cp-primary); }
  .cp-set textarea { height:110px; resize:vertical; padding:8px 10px; line-height:1.4;
    background:var(--cp-surface); border:1px solid var(--cp-border); border-radius:var(--cp-radius); }

  .cp-btn { height:28px; padding:0 12px; cursor:pointer; background:var(--cp-surface);
    border:1px solid var(--cp-border); border-radius:var(--cp-radius); }
  .cp-btn:hover { background:var(--cp-fill-hover); }
  .cp-btn.primary { background:var(--cp-primary); border-color:transparent; color:var(--cp-on-primary); }
  .cp-btn.icon { display:inline-flex; align-items:center; gap:6px; padding:0 10px; }
  .cp-btn.on { border-color:var(--cp-primary); color:var(--cp-primary); }

  .cp-log { flex:1; min-height:0; overflow-y:auto; display:flex; flex-direction:column; gap:10px; padding:2px; scrollbar-width:thin; }
  .cp-wrap { display:flex; flex-direction:column; gap:3px; min-width:0; }
  .cp-wrap.user { align-self:flex-end; align-items:flex-end; max-width:88%; }
  .cp-wrap.assistant { align-self:stretch; }
  .cp-msg { white-space:pre-wrap; padding:9px 12px; line-height:1.5; word-break:break-word;
    border:1px solid var(--cp-border); border-radius:var(--cp-radius); }
  .cp-msg.user { background:var(--cp-tint); border-color:color-mix(in srgb, var(--cp-primary) 35%, transparent); }
  .cp-msg.assistant { background:var(--cp-fill); }

  .cp-bar { display:flex; gap:2px; align-items:center; opacity:0.5; transition:opacity 0.15s; }
  .cp-wrap:hover .cp-bar, .cp-bar.show { opacity:1; }
  .cp-act { width:24px; height:24px; display:grid; place-items:center; padding:0; background:none;
    border:none; border-radius:6px; cursor:pointer; color:inherit; flex:none; }
  .cp-act:hover { background:var(--cp-fill-hover); }
  .cp-edit { width:100%; min-height:80px; resize:vertical; padding:8px 10px; line-height:1.4;
    background:var(--cp-surface); border:1px solid var(--cp-border); border-radius:var(--cp-radius); }

  .cp-root { --cp-fs:13px; }
  .cp-root.cp-full { --cp-fs:14px; }
  .cp-root[data-fs="small"] { --cp-fs:12px; }
  .cp-root.cp-full[data-fs="small"] { --cp-fs:13px; }
  .cp-root[data-fs="large"] { --cp-fs:15px; }
  .cp-root.cp-full[data-fs="large"] { --cp-fs:16px; }
  .cp-log, .cp-input { font-size:var(--cp-fs); }
  .cp-md code { font-size:0.92em; }

  .cp-menu { position:absolute; left:14px; bottom:calc(100% + 6px); z-index:5; display:none; flex-direction:column;
    min-width:190px; padding:6px; background:var(--cp-surface); border:1px solid var(--cp-border);
    border-radius:12px; box-shadow:0 10px 30px rgba(0,0,0,0.4); }
  .cp-menu.open { display:flex; }
  .cp-menuitem { display:flex; align-items:center; gap:10px; padding:8px 10px; background:none; border:none;
    border-radius:8px; cursor:pointer; text-align:left; font-size:13px; }
  .cp-menuitem:hover { background:var(--cp-fill-hover); }
  .cp-pickcard { width:min(780px,100%); height:min(88vh,900px); }
  .cp-exbox, .cp-cpbox { display:flex; flex-direction:column; gap:8px; }
  .cp-exrow { display:flex; align-items:center; gap:8px; }
  .cp-exlab { flex:none; width:110px; font-size:12px; }
  .cp-exsum { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .cp-cpcard { display:flex; flex-direction:column; gap:6px; padding:8px; border:1px solid var(--cp-border); border-radius:var(--cp-radius); }
  .cp-cpcard .cp-field { flex:1; min-width:0; }
  .cp-cpcard select { width:130px; flex:none; }
  .cp-tilesub { font-size:10px; line-height:1.25; color:var(--cp-muted); display:-webkit-box; -webkit-line-clamp:1; -webkit-box-orient:vertical; overflow:hidden; word-break:break-word; margin-top:-3px; }
  .cp-linkbar { display:flex; flex-direction:column; gap:6px; padding:8px 10px; border:1px solid var(--cp-primary);
    border-radius:var(--cp-radius); background:var(--cp-tint); }
  .cp-linktop { display:flex; align-items:baseline; justify-content:space-between; gap:8px; flex-wrap:wrap; }
  .cp-tabs { display:flex; gap:6px; margin-bottom:6px; }
  .cp-tab { flex:1; height:30px; padding:0 10px; cursor:pointer; background:none; border:1px solid var(--cp-border);
    border-radius:var(--cp-radius); font-size:12px; }
  .cp-tab:hover { background:var(--cp-fill-hover); }
  .cp-tab.on { border-color:var(--cp-primary); background:var(--cp-tint); font-weight:600; }
  .cp-btoolbar { display:flex; align-items:center; gap:6px; }
  .cp-btoolbar .cp-field { flex:1; min-width:0; }
  .cp-bhead { display:flex; align-items:center; gap:8px; min-width:0; cursor:pointer; user-select:none; }
  .cp-bname { flex:none; max-width:55%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:12px; font-weight:600; }
  .cp-bmeta { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:11px; color:var(--cp-muted); }
  .cp-bdot { flex:none; width:7px; height:7px; border-radius:50%; background:var(--cp-primary); }
  .cp-bbody { display:flex; flex-direction:column; gap:6px; }
  .cp-spanel { display:flex; flex-direction:column; gap:12px; padding:10px; border:1px dashed var(--cp-border); border-radius:var(--cp-radius); }
  .cp-sphead { display:flex; align-items:center; justify-content:space-between; gap:8px; }
  .cp-ssec { display:flex; flex-direction:column; gap:6px; }
  .cp-ssec-title { font-size:10px; font-weight:600; text-transform:uppercase; letter-spacing:0.06em; color:var(--cp-muted); }
  .cp-sgrid { display:grid; grid-template-columns:repeat(auto-fit,minmax(230px,1fr)); gap:6px 18px; }
  .cp-srow { display:flex; align-items:center; justify-content:space-between; gap:8px; min-height:26px; }
  .cp-stext { min-width:0; }
  .cp-slabel { font-size:12px; }
  .cp-shelp { display:none; margin-top:1px; font-size:11px; line-height:1.3; color:var(--cp-muted); }
  .bhints .cp-shelp { display:block; }
  .cp-srow input[type=number], .cp-srow select, .cp-srow input.cp-field { width:96px; flex:none; height:26px; font-size:12px; }
  .cp-srow input.cp-field.sec { width:130px; }
  .cp-swhy { font-size:11px; line-height:1.4; color:var(--cp-muted); }
  .cp-more { display:flex; align-items:center; gap:6px; }
  .cp-more input { width:60px; flex:none; }
  .cp-bentries { display:flex; flex-direction:column; gap:8px; }
  .cp-bentry { display:flex; flex-direction:column; gap:6px; padding:8px; border:1px solid var(--cp-border);
    border-radius:var(--cp-radius); }
  .cp-bentry .cp-field { width:100%; }
  .cp-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(84px,1fr)); gap:10px 8px; padding:4px 0; }
  .cp-grid.books { grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:6px; }
  .cp-tile { position:relative; display:flex; flex-direction:column; gap:6px; min-width:0; padding:0;
    background:none; border:none; cursor:pointer; text-align:left; }
  .cp-tilepic { position:relative; width:100%; aspect-ratio:3/4; display:grid; place-items:center; overflow:hidden;
    border-radius:var(--cp-radius); border:1px solid var(--cp-border); background:var(--cp-fill-hover);
    font-size:22px; font-weight:600; color:var(--cp-muted); }
  .cp-tilepic img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
  .cp-tile:hover .cp-tilepic { border-color:var(--cp-primary); }
  .cp-tilename { font-size:11px; line-height:1.3; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical;
    overflow:hidden; word-break:break-word; }
  .cp-tilebadge { position:absolute; left:4px; bottom:4px; padding:1px 6px; font-size:9px; border-radius:999px;
    background:rgba(0,0,0,0.7); color:#fff; }
  .cp-tilebadge.on { background:var(--cp-primary); }
  .cp-tile.on .cp-tilepic { border-color:var(--cp-primary); box-shadow:0 0 0 2px var(--cp-primary); }
  .cp-tile.on .cp-tilepic img { filter:brightness(0.6) saturate(0.7); }
  .cp-tile.on .cp-tilename { color:var(--cp-primary); font-weight:600; }
  .cp-grid.books .cp-tile.on { border-color:var(--cp-primary); background:var(--cp-tint); box-shadow:0 0 0 1px var(--cp-primary); }
  .cp-grid.books .cp-tile { flex-direction:row; align-items:center; justify-content:space-between; gap:8px; padding:10px 12px;
    border:1px solid var(--cp-border); border-radius:var(--cp-radius); }
  .cp-grid.books .cp-tile:hover { border-color:var(--cp-primary); background:var(--cp-fill-hover); }
  .cp-grid.books .cp-tilepic { display:none; }
  .cp-grid.books .cp-tilebadge { position:static; flex:none; }
  .cp-pickq { flex:none !important; height:34px; margin:0 16px 4px; width:calc(100% - 32px); }
  .cp-picktools, .cp-pickfoot, .cp-modal-head { flex:none; }
  .cp-pickbody { flex:1; min-height:0; overflow-y:auto; display:flex; flex-direction:column; gap:4px;
    padding:6px 16px 12px; scrollbar-width:thin; }
  .cp-pickrow { display:flex; align-items:center; justify-content:space-between; gap:10px; width:100%;
    padding:9px 10px; background:none; border:1px solid transparent; border-radius:var(--cp-radius);
    cursor:pointer; text-align:left; font-size:13px; }
  .cp-pickrow:hover { background:var(--cp-fill-hover); border-color:var(--cp-border); }
  .cp-pickrow.dis .cp-pickname { opacity:0.5; }
  .cp-pickname { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .cp-pickmsg { padding:16px 4px; white-space:normal; }
  .cp-pickfoot { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:12px 16px;
    border-top:1px solid var(--cp-border); font-size:12px; }
  .cp-picktools { display:flex; gap:6px; padding:0 16px 4px; }
  .cp-tighten { display:flex; align-items:center; gap:10px; flex-wrap:wrap; padding:8px 10px;
    border:1px solid var(--cp-border); border-radius:var(--cp-radius); }
  .cp-tighten input[type=range] { flex:1; min-width:90px; accent-color:var(--cp-primary); }
  .cp-tighten .cp-dim { min-width:62px; }
  .cp-tobottom { position:absolute; right:14px; top:-46px; width:34px; height:34px; display:none; place-items:center;
    padding:0; cursor:pointer; border-radius:50%; color:inherit; background:var(--cp-surface);
    border:1px solid var(--cp-border); box-shadow:0 4px 14px rgba(0,0,0,0.3); }
  .cp-tobottom.show { display:grid; }
  .cp-tobottom:hover { border-color:var(--cp-primary); }
  .cp-full .cp-bottom { position:relative; }

  .cp-budget { display:flex; flex-direction:column; gap:8px; padding:10px 12px; border:1px solid var(--cp-border);
    border-radius:var(--cp-radius); }
  .cp-budget-top { display:flex; align-items:baseline; gap:8px; }
  .cp-budget-num { font-size:20px; font-weight:700; }
  .cp-tokbar { display:flex; height:8px; border-radius:4px; overflow:hidden; background:var(--cp-fill-hover); }
  .cp-tokbar.over { outline:1px solid var(--lumiverse-danger, #e5484d); }
  .cp-tokbar > span { display:block; height:100%; min-width:2px; }
  .cp-legend { display:flex; flex-wrap:wrap; gap:4px 12px; font-size:11px; color:var(--cp-muted); }
  .cp-legend i { display:inline-block; width:8px; height:8px; margin-right:5px; border-radius:2px; vertical-align:baseline; }
  .cp-warn { padding:6px 10px; font-size:12px; line-height:1.4; border-radius:var(--cp-radius);
    background:color-mix(in srgb, var(--lumiverse-warning, #e5a13d) 16%, transparent);
    border:1px solid color-mix(in srgb, var(--lumiverse-warning, #e5a13d) 45%, transparent); }
  .cp-notes > summary { cursor:pointer; font-size:11px; color:var(--cp-muted); }
  .cp-notes > div { font-size:11px; line-height:1.5; color:var(--cp-muted); padding:4px 0 0 12px; }

  .cp-vbase { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:6px 10px;
    border:1px solid var(--cp-border); border-radius:var(--cp-radius); background:var(--cp-fill-hover); }
  .cp-empty select { max-width:100%; }

  /* fullscreen header, row 1: session + its buttons; row 2: mode, connection, CTX, settings, fullscreen */
  .cp-full .cp-o2 { order:1; } .cp-full .cp-o3 { order:2; }
  .cp-full > .cp-top::after { content:""; order:3; flex-basis:100%; height:0; }
  .cp-full .cp-o1 { order:4; } .cp-full .cp-o4 { order:5; } .cp-full .cp-o5 { order:6; }
  .cp-full .cp-o6 { order:7; } .cp-full .cp-o7 { order:8; } .cp-full .cp-o8 { order:9; }
  .cp-full > .cp-top { display:flex; flex-direction:row; flex-wrap:wrap; align-items:center; align-content:flex-start; gap:8px 10px; }
  .cp-full .cp-top > .cp-row { display:contents; }
  .cp-full .cp-top .cp-ico { display:none; }
  .cp-full .cp-sess { flex:1 1 0 !important; min-width:0; }
  .cp-full .cp-top input.cp-field { flex:1 1 0 !important; min-width:0; }
  .cp-full .cp-conn { flex:1 1 0 !important; min-width:0; }

  .cp-edit.big { min-height:160px; max-height:60vh; }
  .cp-full .cp-edit.big { min-height:220px; }
  .cp-wrap.editing { align-self:stretch; width:100%; max-width:100%; }

  .cp-empty { flex:1; min-height:200px; display:flex; flex-direction:column; align-items:center; justify-content:center;
    gap:8px; padding:24px 18px; text-align:center; color:var(--cp-muted);
    border:1px dashed var(--cp-border); border-radius:var(--cp-radius); }
  .cp-empty-title { font-size:14px; font-weight:600; color:var(--lumiverse-text, inherit); }
  .cp-empty-hint { font-size:12px; line-height:1.5; max-width:30ch; }
  .cp-empty .cp-btn.primary { height:32px; margin-top:6px; padding:0 16px; font-weight:600; color:#fff; }

  .cp-foot { justify-content:space-between; }
  .cp-readout { font-size:11px; color:var(--cp-muted); white-space:nowrap; }

  .cp-ctxview { flex:1; min-height:0; overflow-y:auto; display:none; flex-direction:column; gap:8px; scrollbar-width:thin; }
  .cp-ctxview.open { display:flex; }
  .cp-sec { padding:8px 10px; cursor:pointer; background:var(--cp-fill);
    border:1px solid var(--cp-border); border-radius:var(--cp-radius); }
  .cp-sec:hover { background:var(--cp-fill-hover); }
  .cp-sec-top { display:flex; gap:8px; align-items:center; }
  .cp-sec-name { flex:1; min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .cp-meter { height:4px; margin-top:6px; border-radius:2px; background:var(--cp-fill-hover); overflow:hidden; }
  .cp-meter-fill { height:100%; background:var(--cp-primary); border-radius:2px; }
  .cp-pre { margin:8px 0 0; padding:8px; max-height:240px; overflow:auto; cursor:text; white-space:pre-wrap;
    word-break:break-word; font-family:var(--lumiverse-font-mono, monospace); font-size:11px; line-height:1.45;
    background:var(--cp-fill-hover); border-radius:8px; }

  .cp-lore { display:flex; flex-direction:column; gap:2px; padding:8px 10px; background:var(--cp-fill);
    border:1px solid var(--cp-border); border-radius:var(--cp-radius); }
  .cp-lore-head { display:flex; gap:6px; align-items:center; margin-bottom:4px; }
  .cp-lrow { display:flex; gap:6px; align-items:center; cursor:pointer; padding:1px 0; }
  .cp-lrow input { accent-color:var(--cp-primary); flex:none; margin:0; }
  .cp-lrow.dim .cp-sec-name { opacity:0.5; }
  .cp-cs { display:flex; flex-direction:column; gap:10px; padding:12px 14px; overflow-y:auto; }
  .cp-csrow { display:flex; flex-direction:column; gap:4px; }
  .cp-csrow select, .cp-csrow input { width:100%; }
  .cp-cs > .cp-dim { white-space:normal; }
  .cp-loretools { display:flex; gap:6px; margin-bottom:4px; }
  .cp-loretools input { flex:1; min-width:0; }
  .cp-loretools select { flex:none; max-width:45%; }
  .cp-ownctx { display:flex; flex-wrap:wrap; align-items:center; gap:6px; }
  .cp-ownctx .cp-dim { flex:1; min-width:150px; white-space:normal; }
  .cp-ownctx .cp-btn { height:24px; padding:0 8px; font-size:11px; }
  .cp-prow.locked { cursor:default; }
  .cp-changes-head { margin-top:6px; font-size:12px; font-weight:700; color:var(--cp-muted); }
  .cp-changes { margin:4px 0; padding-left:18px; font-size:12px; line-height:1.6; overflow-wrap:anywhere; }
  .cp-act.pinned { color:var(--cp-primary); }
  .cp-act.pinned svg { fill:currentColor; }

  .cp-top, .cp-bottom { position:sticky; z-index:5; display:flex; flex-direction:column; gap:8px;
    background:var(--lumiverse-bg, #101014);
    background:color-mix(in srgb, var(--lumiverse-bg, #101014) 94%, transparent);
    -webkit-backdrop-filter:blur(12px); backdrop-filter:blur(12px);
    border:1px solid var(--cp-border); border-radius:16px; box-shadow:0 6px 20px rgba(0,0,0,0.28); }
  .cp-top { top:4px; margin:0; padding:10px; }
  .cp-bottom { bottom:4px; margin:0; padding:10px; }

  .cp-ghead { cursor:pointer; user-select:none; }
  .cp-chev { display:grid; place-items:center; flex:none; color:var(--cp-muted); transition:transform 0.15s; }
  .cp-chev.closed { transform:rotate(-90deg); }
  .cp-lore.shut .cp-lore-head { margin-bottom:0; }
  .cp-gbody { display:flex; flex-direction:column; gap:8px; margin-top:8px; }
  .cp-plist { max-height:min(50vh, 420px); overflow-y:auto; display:flex; flex-direction:column; gap:2px; scrollbar-width:thin; }
  .cp-prow { display:flex; gap:6px; align-items:flex-start; padding:3px 4px; border-radius:6px; cursor:pointer; }
  .cp-prow:hover { background:var(--cp-fill-hover); }
  .cp-prow input { accent-color:var(--cp-primary); flex:none; margin:2px 0 0; pointer-events:none; }
  .cp-prow.off .cp-ptext { opacity:0.5; }
  .cp-prow.start { outline:1px solid var(--cp-primary); }
  .cp-ptag { flex:none; min-width:52px; white-space:nowrap; padding-top:2px; font-size:10px; text-transform:uppercase; color:var(--cp-muted); }
  .cp-ptext { flex:1; min-width:0; font-size:12px; line-height:1.35; word-break:break-word; overflow:hidden;
    display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; }

  .cp-card { margin-top:6px; padding:10px; display:flex; flex-direction:column; gap:6px;
    background:var(--cp-fill); border:1px solid var(--cp-border);
    border-left:3px solid var(--cp-primary); border-radius:var(--cp-radius); }
  .cp-card.approved { border-left-color:var(--lumiverse-success, var(--cp-primary)); }
  .cp-card.rejected, .cp-card.undone { opacity:0.55; border-left-color:var(--cp-border); }
  .cp-card-head { font-size:11px; text-transform:uppercase; letter-spacing:0.04em; color:var(--cp-muted); }
  .cp-card-title { font-weight:600; word-break:break-word; }
  .cp-card-keys { font-size:11px; color:var(--cp-muted); word-break:break-word; }
  .cp-card-body { white-space:pre-wrap; font-size:12px; line-height:1.45; max-height:8.5em; overflow:hidden;
    cursor:pointer; word-break:break-word; }
  .cp-card-body.open { max-height:none; }
  .cp-card-actions { display:flex; gap:6px; flex-wrap:wrap; align-items:center; }
  .cp-card-err { font-size:11px; color:var(--lumiverse-danger, #e5484d); }
  .cp-confirm { display:flex; flex-direction:column; gap:8px; padding:8px 10px; font-size:12px; line-height:1.4;
    background:var(--cp-tint); border:1px solid color-mix(in srgb, var(--cp-primary) 40%, transparent);
    border-radius:var(--cp-radius); }

  .cp-clip { width:38px; height:38px; flex:none; display:grid; place-items:center; padding:0; cursor:pointer;
    background:var(--cp-surface); border:1px solid var(--cp-border); border-radius:50%; }
  .cp-clip:hover { background:var(--cp-fill-hover); }
  .cp-chips { display:flex; flex-wrap:wrap; gap:6px; }
  .cp-chip { display:flex; align-items:center; gap:6px; max-width:100%; padding:3px 4px 3px 7px; font-size:11px;
    cursor:pointer; background:var(--cp-fill); border:1px solid var(--cp-border); border-radius:999px; }
  .cp-chip.off { opacity:0.5; }
  .cp-chip-name { max-width:120px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .cp-thumb { width:18px; height:18px; object-fit:cover; border-radius:4px; flex:none; }
  .cp-chip .cp-act { width:18px; height:18px; }

  .cp-diff { white-space:pre-wrap; font-size:12px; line-height:1.5; word-break:break-word;
    max-height:14em; overflow:auto; cursor:pointer; }
  .cp-diff.open { max-height:none; }
  .cp-add { background:color-mix(in srgb, var(--lumiverse-success, #3fb27f) 28%, transparent); border-radius:3px; }
  .cp-del { background:color-mix(in srgb, var(--lumiverse-danger, #e5484d) 28%, transparent);
    text-decoration:line-through; opacity:0.85; border-radius:3px; }

  .cp-side { display:none; flex-direction:column; gap:10px; min-height:0; overflow-y:auto; scrollbar-width:thin; }

  /* ----- fullscreen ----- */
  .cp-root.cp-full { position:fixed; inset:0; z-index:2147483000; width:auto; height:auto; padding:0; gap:0;
    background:var(--lumiverse-bg, #0d0d11); overflow:hidden; font-size:14px; }
  .cp-full .cp-top, .cp-full .cp-bottom { position:relative; top:auto; bottom:auto; margin:0; background:none;
    -webkit-backdrop-filter:none; backdrop-filter:none;
    border:none; border-radius:0; box-shadow:none; }
  .cp-full > .cp-top, .cp-full > .cp-chatline, .cp-full > .cp-log, .cp-full > .cp-bottom {
    box-sizing:border-box; width:100%; max-width:880px; padding-left:28px; padding-right:28px; }
  .cp-full .cp-push { margin-left:auto; }
  .cp-full .cp-toprow .cp-ctx { flex:0 1 200px; }
  .cp-full > .cp-chatline { padding-top:4px; padding-bottom:8px; }
  .cp-full .cp-log { gap:16px; padding-top:8px; padding-bottom:20px; }
  .cp-full .cp-msg { padding:12px 16px; line-height:1.65; }
  .cp-full .cp-wrap.user { max-width:78%; }
  .cp-full .cp-foot { padding:0 4px; }
  .cp-full .cp-inputbar { padding:8px; gap:6px; background:var(--cp-surface); border:1px solid var(--cp-border);
    border-radius:22px; box-shadow:0 8px 28px rgba(0,0,0,0.22); transition:border-color 0.15s; }
  .cp-full .cp-inputbar:focus-within { border-color:var(--cp-primary); }
  .cp-full .cp-input { background:transparent; border:none; padding:9px 8px; }
  .cp-full .cp-clip { background:transparent; border-color:transparent; }
  .cp-full .cp-clip:hover { background:var(--cp-fill-hover); }

  .cp-full:not(.wide) > .cp-top, .cp-full:not(.wide) > .cp-chatline,
  .cp-full:not(.wide) > .cp-log, .cp-full:not(.wide) > .cp-bottom { align-self:center; }
  .cp-full:not(.wide) > .cp-top { padding-top:16px; }
  .cp-full:not(.wide) > .cp-bottom { padding-bottom:18px; }
  .cp-full:not(.wide) > .cp-ctxview, .cp-full:not(.wide) > .cp-draftview {
    box-sizing:border-box; width:calc(100% - 40px); max-width:840px; align-self:center; margin-top:8px; }

  .cp-root.cp-full.wide { display:grid; --lw:0px; --rw:0px;
    grid-template-columns:var(--lw) minmax(0,1fr) var(--rw);
    grid-template-rows:auto auto minmax(0,1fr) auto; }
  .cp-root.cp-full.wide.showl { --lw:var(--lwu, minmax(330px,400px)); }
  .cp-root.cp-full.wide.showr { --rw:var(--rwu, minmax(350px,440px)); }
  .cp-rz { display:none; position:relative; z-index:5; width:10px; cursor:col-resize; touch-action:none; }
  .cp-rz::after { content:""; position:absolute; left:50%; top:0; bottom:0; width:2px; transform:translateX(-50%); background:var(--cp-primary); opacity:0; transition:opacity 0.15s; }
  .cp-rz:hover::after, .cp-rz.drag::after { opacity:0.55; }
  .cp-full.wide.showl > .cp-rzL { display:block; grid-column:1; grid-row:1 / 5; justify-self:end; margin-right:-5px; }
  .cp-full.wide.showr > .cp-rzR { display:block; grid-column:3; grid-row:1 / 5; justify-self:start; margin-left:-5px; }
  .cp-full.wide > .cp-top { grid-column:2; grid-row:1; justify-self:center; padding-top:22px; }
  .cp-full.wide > .cp-chatline { grid-column:2; grid-row:2; justify-self:center; }
  .cp-full.wide > .cp-log { grid-column:2; grid-row:3; justify-self:center; }
  .cp-full.wide > .cp-bottom { grid-column:2; grid-row:4; justify-self:center; padding-bottom:24px; }
  .cp-full.wide > .cp-side { grid-column:3; grid-row:1 / 5; padding:22px 20px 26px;
    background:var(--cp-surface); border-left:1px solid var(--cp-border); }
  .cp-full.wide > .cp-sideL { grid-column:1; border-left:none; border-right:1px solid var(--cp-border); }
  .cp-full.wide > .cp-sideL::before { content:"Context"; font-size:15px; font-weight:600; margin-bottom:2px; }
  .cp-full.wide > .cp-side.show { display:flex; }

  .cp-draftview { flex:1; min-height:0; overflow-y:auto; display:none; flex-direction:column; gap:10px; scrollbar-width:thin; }
  .cp-draftview.open { display:flex; }
  .cp-fblk { display:flex; flex-direction:column; gap:4px; }
  .cp-fhead { display:flex; justify-content:space-between; align-items:center; gap:8px; font-size:11px;
    text-transform:uppercase; letter-spacing:0.04em; color:var(--cp-muted); }
  .cp-badge { display:inline-block; width:7px; height:7px; margin-left:2px; border-radius:50%; background:var(--cp-primary); }

  .cp-inputbar { display:flex; align-items:flex-end; gap:8px; }
  .cp-input { flex:1; min-width:0; resize:none; min-height:38px; max-height:140px; padding:9px 14px; line-height:1.4;
    background:var(--cp-surface); border:1px solid var(--cp-border); border-radius:19px; }
  .cp-send { width:38px; height:38px; flex:none; display:grid; place-items:center; padding:0; cursor:pointer;
    border:1px solid transparent; border-radius:50%; background:var(--cp-primary); color:var(--cp-on-primary); }
  .cp-send.busy { background:var(--cp-surface); color:inherit; border-color:var(--cp-border); }

  .cp-md { white-space:normal; }
  .cp-md p, .cp-md ul, .cp-md ol, .cp-md blockquote, .cp-md pre { margin:0 0 0.6em; }
  .cp-md > :last-child { margin-bottom:0; }
  .cp-md ul, .cp-md ol { padding-left:1.4em; }
  .cp-md h1, .cp-md h2, .cp-md h3, .cp-md h4 { font-size:1em; font-weight:700; margin:0.4em 0 0.3em; }
  .cp-md h1 { font-size:1.15em; }
  .cp-md h2 { font-size:1.08em; }
  .cp-md blockquote { border-left:3px solid var(--cp-border); padding-left:10px; opacity:0.85; }
  .cp-md pre { overflow-x:auto; padding:8px 10px; background:var(--cp-fill-hover); border-radius:8px; }
  .cp-md code { font-family:var(--lumiverse-font-mono, monospace); font-size:12px; background:var(--cp-fill-hover); padding:0 4px; border-radius:4px; }
  .cp-md pre code { background:none; padding:0; }
  .cp-md a { color:var(--cp-primary); text-decoration:underline; }
  .cp-md hr { border:none; border-top:1px solid var(--cp-border); margin:0.6em 0; }
`;

// ---------- markdown ----------
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function inline(s) {
  const codes = [];
  s = s.replace(/`([^`\n]+)`/g, (m, c) => {
    codes.push(c);
    return "\uE000" + (codes.length - 1) + "\uE000";
  });
  s = esc(s);
  s = s.replace(
    /\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
  );
  s = s.replace(/\*\*(?!\s)([^*\n]+?)(?<!\s)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/__(?!\s)([^_\n]+?)(?<!\s)__/g, "<strong>$1</strong>");
  s = s.replace(/\*(?!\s)([^*\n]+?)(?<!\s)\*/g, "<em>$1</em>");
  s = s.replace(/(^|[^\w])_(?!\s)([^_\n]+?)(?<!\s)_(?=[^\w]|$)/g, "$1<em>$2</em>");
  s = s.replace(/~~(?!\s)([^~\n]+?)(?<!\s)~~/g, "<del>$1</del>");
  s = s.replace(/\uE000(\d+)\uE000/g, (m, i) => "<code>" + esc(codes[i]) + "</code>");
  return s;
}

const RE = {
  fence: /^\s*```/,
  fenceEnd: /^\s*```\s*$/,
  h: /^(#{1,6})\s+(.*)$/,
  hr: /^\s*([-*_])(?:\s*\1){2,}\s*$/,
  quote: /^\s*>/,
  ul: /^\s*[-*+]\s+/,
  ol: /^\s*\d+[.)]\s+/,
};
const startsBlock = (l) =>
  RE.fence.test(l) || RE.h.test(l) || RE.hr.test(l) || RE.quote.test(l) || RE.ul.test(l) || RE.ol.test(l);

function renderMarkdown(src) {
  const lines = String(src).replace(/\r\n?/g, "\n").split("\n");
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    if (RE.fence.test(line)) {
      const buf = [];
      i++;
      while (i < lines.length && !RE.fenceEnd.test(lines[i])) { buf.push(lines[i]); i++; }
      i++;
      out.push("<pre><code>" + esc(buf.join("\n")) + "</code></pre>");
      continue;
    }

    let m = line.match(RE.h);
    if (m) {
      const n = Math.min(m[1].length, 4);
      out.push(`<h${n}>${inline(m[2])}</h${n}>`);
      i++;
      continue;
    }

    if (RE.hr.test(line)) { out.push("<hr>"); i++; continue; }

    if (RE.quote.test(line)) {
      const buf = [];
      while (i < lines.length && RE.quote.test(lines[i])) {
        buf.push(lines[i].replace(/^\s*>\s?/, ""));
        i++;
      }
      out.push("<blockquote>" + renderMarkdown(buf.join("\n")) + "</blockquote>");
      continue;
    }

    if (RE.ul.test(line)) {
      const items = [];
      while (i < lines.length && RE.ul.test(lines[i])) {
        items.push(lines[i].replace(RE.ul, ""));
        i++;
      }
      out.push("<ul>" + items.map((t) => "<li>" + inline(t) + "</li>").join("") + "</ul>");
      continue;
    }

    if (RE.ol.test(line)) {
      const items = [];
      while (i < lines.length && RE.ol.test(lines[i])) {
        items.push(lines[i].replace(RE.ol, ""));
        i++;
      }
      out.push("<ol>" + items.map((t) => "<li>" + inline(t) + "</li>").join("") + "</ol>");
      continue;
    }

    const buf = [line];
    i++;
    while (i < lines.length && lines[i].trim() && !startsBlock(lines[i])) { buf.push(lines[i]); i++; }
    out.push("<p>" + buf.map(inline).join("<br>") + "</p>");
  }
  return out.join("");
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {}
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

const est = (s) => Math.ceil(String(s).length / 4);
const fmt = (n) => (n >= 1000 ? (n / 1000).toFixed(1) + "k" : String(n));

// Joins a continuation onto the message it continues
function joinContinuation(base, add) {
  if (!base) return add;
  if (/^\s/.test(add) || /\s$/.test(base)) return base + add;
  if (/[.!?…"”’)\]*_~]$/.test(base)) return base + " " + add;
  return base + add;
}

// Free session title: the first few words of the first message
function nameFromText(t) {
  const words = String(t)
    .replace(/[`*_#>~\[\]]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);
  if (!words.length) return "";
  let n = words.slice(0, 6).join(" ");
  let cut = words.length > 6;
  if (n.length > 40) {
    n = n.slice(0, 40).replace(/\s+\S*$/, "") || n.slice(0, 40);
    cut = true;
  }
  return n.charAt(0).toUpperCase() + n.slice(1) + (cut ? "…" : "");
}

// ---------- lorebook proposals (blocks Danny writes at the end of a reply) ----------
const PROP_RE = /<(lorebook_entry|chat_edit|card_draft|lorebook_draft|preset_edit|preset_change|persona_draft)\b([^>]*)>([\s\S]*?)<\/\1>/gi;
const DRAFT_FIELDS = ["name", "tags", "creator_notes", "scenario", "first_message", "description", "alternate_greetings"];

function parseDraftBody(body) {
  const fields = {};
  let cur = null;
  let buf = [];
  const flush = () => {
    if (cur && !fields[cur]) {
      const v = buf.join("\n").trim();
      if (v) fields[cur] = v;
    }
    buf = [];
  };
  for (const line of body.replace(/\r/g, "").split("\n")) {
    const m = line.match(/^@@\s*([a-z_]+)\s*$/i);
    if (m && DRAFT_FIELDS.includes(m[1].toLowerCase())) {
      flush();
      cur = m[1].toLowerCase();
      continue;
    }
    if (cur) buf.push(line);
  }
  flush();
  return fields;
}

const SETTING_NAMES = {
  constant: "constant", secondary: "secondary", position: "position", depth: "depth", role: "role", order: "order",
  priority: "priority", probability: "probability", scan_depth: "scanDepth", prevent_recursion: "preventRecursion",
  exclude_recursion: "excludeRecursion", delay_until_recursion: "delayUntilRecursion", sticky: "sticky", cooldown: "cooldown", delay: "delay",
};

function parseSettingsLine(text) {
  const out = {};
  for (const part of String(text).split(",")) {
    const m = part.match(/^\s*([a-z_]+)\s*=\s*(.*?)\s*$/i);
    if (!m) continue;
    const key = SETTING_NAMES[m[1].toLowerCase()];
    if (key) out[key] = m[2];
  }
  return out;
}

function parseBookBody(body) {
  const out = { name: "", description: "", mode: "replace", entries: [] };
  let cur = null;
  let buf = [];
  const flush = () => {
    const v = buf.join("\n").trim();
    if (cur === "name") out.name = v.split("\n")[0].trim();
    else if (cur === "description") out.description = v;
    else if (cur && cur.entry) {
      cur.entry.content = v;
      if (cur.entry.title || cur.entry.content) out.entries.push(cur.entry);
    }
    buf = [];
  };
  for (const line of body.replace(/\r/g, "").split("\n")) {
    let m = line.match(/^@@\s*mode\s+(\w+)/i);
    if (m) {
      flush();
      cur = null;
      out.mode = /append/i.test(m[1]) ? "append" : "replace";
      continue;
    }
    m = line.match(/^@@\s*(name|description)\s*$/i);
    if (m) {
      flush();
      cur = m[1].toLowerCase();
      continue;
    }
    m = line.match(/^@@\s*settings\s*[:=]?\s*(.*)$/i);
    if (m && cur && cur.entry) {
      cur.entry.settings = parseSettingsLine(m[1]);
      continue;
    }
    m = line.match(/^@@\s*why\s*[:=]?\s*(.*)$/i);
    if (m && cur && cur.entry) {
      cur.entry.why = m[1].trim();
      continue;
    }
    m = line.match(/^@@\s*entry\s+(.*)$/i);
    if (m) {
      flush();
      const parts = m[1].split("|");
      const title = (parts.shift() || "").trim();
      const keys = parts.join("|").split(",").map((k) => k.trim()).filter(Boolean).slice(0, 30);
      cur = { entry: { title, keys, content: "" } };
      continue;
    }
    if (cur) buf.push(line);
  }
  flush();
  return out;
}

function parsePersonaBody(body) {
  const out = { name: "", title: "", description: "", mode: "replace", addons: [] };
  let cur = null;
  let buf = [];
  const flush = () => {
    const v = buf.join("\n").trim();
    if (cur === "name") out.name = v.split("\n")[0].trim();
    else if (cur === "title") out.title = v.split("\n")[0].trim();
    else if (cur === "description") out.description = v;
    else if (cur && cur.addon) {
      cur.addon.content = v;
      if (cur.addon.label || cur.addon.content) out.addons.push(cur.addon);
    }
    buf = [];
  };
  for (const line of body.replace(/\r/g, "").split("\n")) {
    let m = line.match(/^@@\s*mode\s+(\w+)/i);
    if (m) {
      flush();
      cur = null;
      out.mode = /append/i.test(m[1]) ? "append" : "replace";
      continue;
    }
    m = line.match(/^@@\s*(name|title|description)\s*$/i);
    if (m) {
      flush();
      cur = m[1].toLowerCase();
      continue;
    }
    m = line.match(/^@@\s*add-?on\s+(.*)$/i);
    if (m) {
      flush();
      cur = { addon: { label: m[1].trim(), content: "", enabled: true } };
      continue;
    }
    if (cur) buf.push(line);
  }
  flush();
  return out;
}

function parseProposals(text) {
  const blocks = [];
  const src = String(text).replace(
    /```[a-z]*\s*(<(?:lorebook_entry|chat_edit|card_draft|lorebook_draft|preset_edit|preset_change|persona_draft)\b[\s\S]*?<\/(?:lorebook_entry|chat_edit|card_draft|lorebook_draft|preset_edit|preset_change|persona_draft)>)\s*```/gi,
    "$1",
  );
  const clean = src.replace(PROP_RE, (whole, tagName, attrs, body) => {
    const tag = tagName.toLowerCase();
    if (tag === "card_draft") {
      const fields = parseDraftBody(body);
      if (!Object.keys(fields).length) return whole;
      blocks.push({ kind: "draft", fields });
      return "";
    }
    if (tag === "lorebook_draft") {
      const book = parseBookBody(body);
      if (!book.entries.length) return whole;
      blocks.push({ kind: "book", book });
      return "";
    }
    if (tag === "persona_draft") {
      const persona = parsePersonaBody(body);
      if (!persona.name && !persona.description && !persona.addons.length) return whole;
      blocks.push({ kind: "persona", persona });
      return "";
    }
    if (tag === "preset_change") {
      if (!/^@@(on|off|new|var|set)\b/im.test(body)) return whole;
      const pm = attrs.match(/preset\s*=\s*["']([^"']*)["']/i);
      blocks.push({ kind: "pchange", preset: pm ? pm[1].trim() : "", body });
      return "";
    }
    if (tag === "preset_edit") {
      const pb = { kind: "preset", preset: "", block: "", note: "", content: "" };
      const pm = attrs.match(/preset\s*=\s*["']([^"']*)["']/i);
      if (pm) pb.preset = pm[1].trim();
      let inC = false;
      const cl = [];
      for (const line of body.replace(/\r/g, "").split("\n")) {
        if (inC) { cl.push(line); continue; }
        const mm = line.match(/^\s*(block|note|content)\s*:\s?(.*)$/i);
        if (!mm) continue;
        const f = mm[1].toLowerCase();
        if (f === "block") pb.block = mm[2].trim();
        else if (f === "note") pb.note = mm[2].trim().slice(0, 200);
        else {
          inC = true;
          if (mm[2].trim()) cl.push(mm[2]);
        }
      }
      pb.content = cl.join("\n").trim();
      if (!pb.block || !pb.content) return whole;
      blocks.push(pb);
      return "";
    }
    const kind = tag === "chat_edit" ? "chat" : "lore";
    const b = { kind, action: "create", name: "", keys: [], update: "", note: "", message: -1, content: "" };
    if (kind === "lore") {
      b.action = /action\s*=\s*["']?update/i.test(attrs) ? "update" : "create";
    } else {
      const mm = attrs.match(/message\s*=\s*["']?#?(\d+)/i);
      if (!mm) return whole;
      b.message = parseInt(mm[1], 10);
    }
    const lines = body.replace(/\r/g, "").split("\n");
    const contentLines = [];
    let inContent = false;
    for (const line of lines) {
      if (inContent) { contentLines.push(line); continue; }
      const mm = line.match(/^\s*(name|keys?|update|note|content)\s*:\s?(.*)$/i);
      if (!mm) continue;
      const f = mm[1].toLowerCase();
      const v = mm[2];
      if (f === "name") b.name = v.trim();
      else if (f === "update") b.update = v.trim();
      else if (f === "note") b.note = v.trim().slice(0, 200);
      else if (f.startsWith("key")) b.keys = v.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 30);
      else {
        inContent = true;
        if (v.trim()) contentLines.push(v);
      }
    }
    b.content = contentLines.join("\n").trim();
    if (!b.content) return whole;
    if (kind === "lore") {
      if (b.action === "update" && !b.update) b.update = b.name;
      if (!b.name) b.name = b.update || "Untitled entry";
    }
    blocks.push(b);
    return "";
  });
  return { text: clean.replace(/\n{3,}/g, "\n\n").trim(), blocks };
}

// ---------- extension ----------
export function setup(ctx) {
  console.log("[danny_copilot] frontend setup running");

  let busy = false;
  let reqId = 0;
  let history = [];
  let assistantText = "";
  let currentBubble = null;
  let currentKey = undefined; // "<chatId or general>|<sessionId>"
  let currentBase = null;
  let currentSid = null;
  let sendKey = null;
  let raf = 0;
  let defaultSystem = "";
  let delArmed = false;
  let delTimer = 0;
  let previewTimer = 0;
  let ctxSections = null;
  let ctxUseChat = false;
  let ctxNotes = [];
  let ctxLore = [];
  let ctxGeneral = null;
  let bookChoices = [];
  let bookChoicesAt = 0;
  let ctxOpen = false;
  let ctxMsgs = null;
  let msgLimit = 60;
  let rangeArmed = false;
  let rangeStart = null;
  let pickScrollTop = null;
  const openGroups = new Set();
  let loreScrollTop = 0;
  let ridN = 0;
  const pendingCbs = new Map();
  let files = [];
  let ctxImgTokens = 0;
  let noteTimer = 0;
  let hasChat = false;
  let activeChatId = null;
  let sendChat = null;
  let lastTokenAt = 0;
  let lastResync = 0;
  let contIdx = -1;
  let contBase = "";
  let draft = null;
  let variantOpen = false;
  let draftTab = "card";
  const bookOpen = new Map(); // entry id -> expanded?
  const bookSetOpen = new Set(); // entry ids whose settings section is open
  let bookFilter = "";
  let bookMoreN = 10;
  let bookHints = false;
  const ES_DEF = {
    constant: false, secondary: [], position: 0, depth: 4, role: "system", order: 100, priority: 10, probability: 100,
    scanDepth: null, preventRecursion: false, excludeRecursion: false, delayUntilRecursion: false, sticky: 0, cooldown: 0, delay: 0,
  };
  const esOf = (e) => {
    if (!e.settings) e.settings = JSON.parse(JSON.stringify(ES_DEF));
    return e.settings;
  };
  const esCustom = (e) => {
    const st = esOf(e);
    return Object.keys(ES_DEF).some((k) => JSON.stringify(st[k]) !== JSON.stringify(ES_DEF[k]));
  };
  let variantPick = "";
  let draftOpen = false;
  let draftConfirm = false;
  let draftMsg = "";
  let cardChoices = [];
  let cardChoicesAt = 0;
  let defaultVoices = {};
  let sessions = { active: null, list: [] };
  const openIds = new Set();
  let settings = {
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
  let ctxChat = null;
  let ctxOwn = false;
  let loreQuery = "";
  const BASE_SETTINGS = JSON.parse(JSON.stringify(settings));

  const removeStyle = ctx.dom.addStyle(STYLES);

  const tab = ctx.ui.registerDrawerTab({
    id: "copilot",
    title: "Marginalia",
    shortName: "Marginalia",
    description: "OOC assistant for brainstorming and lore",
    keywords: ["copilot", "ooc", "assistant", "brainstorm"],
    headerTitle: "Marginalia",
    iconSvg: svg(ICONS.tab, 24),
  });

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };
  const iconBtn = (icon, title, cls) => {
    const b = el("button", cls || "cp-ibtn");
    b.innerHTML = svg(icon, 16);
    b.title = title;
    b.setAttribute("aria-label", title);
    return b;
  };

  const root = el("div", "cp-root");

  // row 1: mode, CTX slider, settings
  const topRow = el("div", "cp-row");
  const modeSelect = el("select", "cp-sel");
  modeSelect.style.width = "124px";
  for (const [v, t] of [["chat", "This chat"], ["character", "This character"], ["general", "General"]]) {
    const o = el("option", "", t);
    o.value = v;
    modeSelect.appendChild(o);
  }

  const ctxWrap = el("div", "cp-ctx");
  const ctxRange = el("input");
  ctxRange.type = "range";
  ctxRange.min = "0";
  ctxRange.max = "50";
  ctxRange.title = "How many recent chat messages Marginalia can see";
  const ctxNum = el("input", "cp-num");
  ctxNum.type = "number";
  ctxNum.min = "0";
  ctxNum.max = "200";
  ctxWrap.append(el("span", "", "CTX"), ctxRange);

  const settingsBtn = iconBtn(ICONS.sliders, "Settings");
  const fullBtn = iconBtn(ICONS.maximize, "Fullscreen");
  topRow.append(modeSelect, ctxWrap, ctxNum, settingsBtn, fullBtn);
  topRow.classList.add("cp-toprow");
  modeSelect.classList.add("cp-o1");
  ctxWrap.classList.add("cp-o5");
  ctxNum.classList.add("cp-o6");
  settingsBtn.classList.add("cp-o7");
  fullBtn.classList.add("cp-o8");
  settingsBtn.classList.add("cp-push");

  // row 2: connection
  const connRow = el("div", "cp-row");
  const connIco = el("span", "cp-ico");
  connIco.innerHTML = svg(ICONS.cpu, 16);
  const connSelect = el("select", "cp-sel");
  connSelect.style.flex = "1";
  connSelect.title = "Connection used for Marginalia";
  connIco.classList.add("cp-o4");
  connSelect.classList.add("cp-o4", "cp-conn");
  connRow.append(connIco, connSelect);

  // row 3: sessions
  const sessRow = el("div", "cp-row");
  const sessSelect = el("select", "cp-sel");
  sessSelect.style.flex = "1";
  sessSelect.title = "Marginalia session";
  const renameInput = el("input", "cp-field");
  renameInput.style.display = "none";
  renameInput.maxLength = 60;
  const newBtn = iconBtn(ICONS.plus, "New session");
  const renBtn = iconBtn(ICONS.edit, "Rename session");
  const delBtn = iconBtn(ICONS.trash, "Delete session");
  const shareBtn = iconBtn(ICONS.link, "Copy this session to \u201cThis character\u201d so every chat with this character can use it");
  shareBtn.style.display = "none";
  shareBtn.addEventListener("click", () => ctx.sendToBackend({ type: "session_share", sid: sessions.active }));
  sessSelect.classList.add("cp-o2", "cp-sess");
  renameInput.classList.add("cp-o2");
  for (const b of [newBtn, renBtn, shareBtn, delBtn]) b.classList.add("cp-o3");
  const chatBtn = iconBtn(ICONS.sliders, "Chat settings");
  chatBtn.addEventListener("click", () => openChatSettings());
  chatBtn.classList.add("cp-o3");
  sessRow.append(sessSelect, renameInput, newBtn, renBtn, shareBtn, chatBtn, delBtn);

  // settings panel
  const setPanel = el("div", "cp-set");
  const cardRow = el("label", "cp-check");
  const cardCb = el("input");
  cardCb.type = "checkbox";
  cardRow.append(cardCb, el("span", "", "Include character card"));
  const personaRow = el("label", "cp-check");
  const personaCb = el("input");
  personaCb.type = "checkbox";
  personaRow.append(personaCb, el("span", "", "Include persona"));
  const propRow = el("label", "cp-check");
  const propCb = el("input");
  propCb.type = "checkbox";
  propRow.append(propCb, el("span", "", "Allow lorebook proposals"));
  const editRow = el("label", "cp-check");
  const editCb = el("input");
  editCb.type = "checkbox";
  editRow.append(editCb, el("span", "", "Allow chat edit proposals"));
  const hiddenRow = el("label", "cp-check");
  const hiddenCb = el("input");
  hiddenCb.type = "checkbox";
  hiddenRow.append(hiddenCb, el("span", "", "Read hidden chat messages"));
  const mkRow = el("label", "cp-check");
  const mkCb = el("input");
  mkCb.type = "checkbox";
  mkRow.append(mkCb, el("span", "", "Allow card drafts"));
  const personaMakerRow = el("label", "cp-check");
  const personaMakerCb = el("input");
  personaMakerCb.type = "checkbox";
  personaMakerRow.append(personaMakerCb, el("span", "", "Allow persona drafts"));
  const autoRow = el("label", "cp-check");
  const autoCb = el("input");
  autoCb.type = "checkbox";
  autoRow.title = "Changes you make to a linked card, lorebook or persona (or that Danny drafts) are saved straight away";
  autoRow.append(autoCb, el("span", "", "Auto-save changes to linked cards, lorebooks and personas"));
  const cpBox = el("div", "cp-cpbox");
  const cpAdd = textBtn("Add prompt", false, () => {
    settings.customPrompts = [...(settings.customPrompts || []), { id: "p" + Date.now().toString(36), name: "", text: "", on: true, scope: "all" }];
    saveSettings();
    renderCustomPrompts();
  });
  cpAdd.style.alignSelf = "flex-start";
  function renderCustomPrompts() {
    cpBox.replaceChildren();
    const list = settings.customPrompts || [];
    if (!list.length) cpBox.appendChild(el("div", "cp-dim", "No custom prompts yet."));
    list.forEach((c, i) => {
      const card = el("div", "cp-cpcard");
      const top = el("div", "cp-row");
      const on = el("input");
      on.type = "checkbox";
      on.checked = c.on !== false;
      on.title = "Switched on";
      on.addEventListener("change", () => { c.on = on.checked; saveSettings(); });
      const name = el("input", "cp-field");
      name.placeholder = "Name, e.g. Better names";
      name.value = c.name || "";
      name.addEventListener("change", () => { c.name = name.value; saveSettings(); });
      const scope = el("select", "cp-sel");
      for (const [v, t] of [["all", "Every reply"], ["card", "Card drafts"], ["book", "Lorebook drafts"], ["persona", "Persona drafts"]]) {
        const o = el("option", "", t);
        o.value = v;
        scope.appendChild(o);
      }
      scope.value = c.scope || "all";
      scope.title = "When this prompt is sent";
      scope.addEventListener("change", () => { c.scope = scope.value; saveSettings(); });
      const rm = actBtn(ICONS.trash, "Delete prompt", () => {
        settings.customPrompts.splice(i, 1);
        saveSettings();
        renderCustomPrompts();
      });
      top.append(on, name, scope, rm);
      const ta = el("textarea", "cp-edit");
      ta.placeholder = "e.g. Avoid generic fantasy names like Elara, Kael, Lyra or Aria. Pick names that fit the character's culture and setting.";
      ta.style.minHeight = "70px";
      ta.value = c.text || "";
      ta.addEventListener("change", () => { c.text = ta.value; saveSettings(); });
      card.append(top, ta);
      cpBox.appendChild(card);
    });
  }
  const bookRow = el("label", "cp-check");
  const bookCb = el("input");
  bookCb.type = "checkbox";
  bookRow.append(bookCb, el("span", "", "Allow lorebook drafts"));
  const tplRow = el("label", "cp-check");
  const tplSelect = el("select", "cp-sel");
  tplSelect.style.width = "170px";
  for (const [v, t] of [["oc", "Character (OC)"], ["ip", "Known character (IP)"], ["rpg", "Scenario / RPG"]]) {
    const o = el("option", "", t);
    o.value = v;
    tplSelect.appendChild(o);
  }
  tplRow.append(el("span", "", "Card template"), tplSelect);
  const exBox = el("div", "cp-exbox");
  const notesLabel = el("span", "cp-dim", "Card style notes (optional)");
  const notesTa = el("textarea");
  notesTa.style.height = "80px";
  notesTa.placeholder = "e.g. third person, my usual layout, how to handle NSFW blocks…";
  const voiceRow = el("label", "cp-check");
  const voiceSelect = el("select", "cp-sel");
  voiceSelect.style.width = "150px";
  voiceRow.append(el("span", "", "Assistant voice"), voiceSelect);
  const voiceTa = el("textarea");
  voiceTa.style.height = "90px";
  const voiceReset = el("button", "cp-btn", "Reset voice");
  voiceReset.style.alignSelf = "flex-start";
  const loreRow = el("label", "cp-check");
  const loreCb = el("input");
  loreCb.type = "checkbox";
  loreRow.append(loreCb, el("span", "", "Include triggered lorebook entries"));
  const budgetRow = el("label", "cp-check");
  const budgetNum = el("input", "cp-num");
  budgetNum.type = "number";
  budgetNum.min = "200";
  budgetNum.max = "1000000";
  budgetNum.step = "100";
  budgetNum.style.width = "70px";
  budgetRow.append(el("span", "", "Lorebook budget (tokens)"), budgetNum);
  const lenRow = el("label", "cp-check");
  const lenSelect = el("select", "cp-sel");
  lenSelect.style.width = "120px";
  lenSelect.title = "Adds a length rule to the system prompt. Auto adds nothing.";
  for (const [v, t] of [["auto", "Auto"], ["short", "Short"], ["medium", "Medium"], ["long", "Long"]]) {
    const o = el("option", "", t);
    o.value = v;
    lenSelect.appendChild(o);
  }
  lenRow.append(el("span", "", "Reply length"), lenSelect);
  const promptTa = el("textarea");
  const resetBtn = el("button", "cp-btn", "Reset prompt");
  resetBtn.style.alignSelf = "flex-start";
  const windowRow = el("label", "cp-check");
  const windowNum = el("input", "cp-num");
  windowNum.type = "number";
  windowNum.min = "0";
  windowNum.max = "2000000";
  windowNum.step = "1000";
  windowNum.placeholder = "off";
  windowRow.title = "Optional. Your model's context size, so the Context bar can show how full it is. 0 turns it off.";
  windowRow.append(el("span", "", "Model context window (tokens)"), windowNum);
  const fontRow = el("label", "cp-check");
  const fontSelect = el("select", "cp-sel");
  for (const [v, t] of [["small", "Small"], ["medium", "Medium"], ["large", "Large"]]) {
    const o = el("option", "", t);
    o.value = v;
    fontSelect.appendChild(o);
  }
  fontRow.append(el("span", "", "Chat font size"), fontSelect);
  const resetAll = el("button", "cp-btn", "Reset all settings");
  resetAll.style.alignSelf = "flex-start";
  resetAll.title = "Puts every setting back to its default. Your connection, mode and custom prompts stay as they are.";
  for (const r of [budgetRow, windowRow, lenRow, tplRow, voiceRow, fontRow]) r.classList.add("cp-line");
  const group = (title, ...rows) => {
    const g = el("div", "cp-grp");
    g.appendChild(el("div", "cp-grp-title", title));
    g.append(...rows);
    return g;
  };
  const promptDet = el("details", "cp-adv");
  promptDet.append(el("summary", "", "System prompt (advanced)"), promptTa, resetBtn);
  setPanel.append(
    group("Context sent to Danny", cardRow, personaRow, loreRow, budgetRow, windowRow, hiddenRow),
    group("Replies & voice", lenRow, voiceRow, voiceTa, voiceReset),
    group("Proposals", propRow, editRow),
    group("Card maker", mkRow, bookRow, personaMakerRow, autoRow, tplRow, exBox, notesLabel, notesTa),
    group(
      "Custom prompts",
      el("div", "cp-dim", "Your own standing instructions. Choose whether each is sent with every reply or only while drafting cards, lorebooks or personas."),
      cpBox,
      cpAdd,
    ),
    group("Appearance", fontRow),
    promptDet,
    group(
      "About",
      el("div", "cp-dim", "Marginalia v" + VERSION),
      Object.assign(
        el("div", "cp-dim", "Shortcuts (while Marginalia is focused): Alt+F fullscreen · Alt+X context · Alt+D drafts · Alt+, settings · Alt+B jump to latest"),
        { style: "white-space:normal;line-height:1.5;" },
      ),
      resetAll,
    ),
  );

  // settings popup (lives on body so it works in the sidebar and fullscreen)
  const setModal = el("div", "cp-modal");
  const setCard = el("div", "cp-modal-card");
  const setHead = el("div", "cp-modal-head");
  const setClose = iconBtn(ICONS.x, "Close", "cp-act");
  setHead.append(el("span", "cp-modal-title", "Settings"), setClose);
  setCard.append(setHead, setPanel);
  setModal.appendChild(setCard);
  document.body.appendChild(setModal);

  // ---------- per-session chat settings ----------
  const csModal = el("div", "cp-modal");
  const csCard = el("div", "cp-modal-card");
  const csHead = el("div", "cp-modal-head");
  const csClose = iconBtn(ICONS.x, "Close", "cp-act");
  csHead.append(el("span", "cp-modal-title", "Chat settings"), csClose);
  const csBody = el("div", "cp-cs");
  csCard.append(csHead, csBody);
  csModal.appendChild(csCard);
  document.body.appendChild(csModal);
  const closeChatSettings = () => csModal.classList.remove("open");
  csClose.addEventListener("click", closeChatSettings);
  csModal.addEventListener("mousedown", (e) => {
    if (e.target === csModal) closeChatSettings();
  });

  const chatLine = el("div", "cp-dim", "No active chat");
  const log = el("div", "cp-log");
  const ctxView = el("div", "cp-ctxview");

  // footer: context button + readout
  const foot = el("div", "cp-row cp-foot");
  const ctxBtn = el("button", "cp-btn icon");
  ctxBtn.innerHTML = svg(ICONS.layers, 14) + "<span>Context</span>";
  ctxBtn.title = "See exactly what gets sent to the model";
  const readout = el("span", "cp-readout", "");
  const cardBtn = el("button", "cp-btn icon");
  cardBtn.title = "Card and lorebook drafts";
  const footL = el("div", "cp-row");
  footL.append(ctxBtn, cardBtn);
  foot.append(footL, readout);

  // input
  const inputBar = el("div", "cp-inputbar");
  const input = el("textarea", "cp-input");
  input.rows = 1;
  input.placeholder = "Ask about the roleplay…";
  const sendBtn = el("button", "cp-send");
  const clipBtn = el("button", "cp-clip");
  clipBtn.innerHTML = svg(ICONS.paperclip, 18);
  clipBtn.title = "Attach files, cards, personas, lorebooks or presets";
  clipBtn.setAttribute("aria-label", "Attach files");
  const fileInput = el("input");
  fileInput.type = "file";
  fileInput.multiple = true;
  fileInput.accept = "image/*,text/*,.txt,.md,.markdown,.json,.csv,.log,.html,.xml,.yaml,.yml,.srt,.vtt,.rtf";
  fileInput.style.display = "none";
  inputBar.append(clipBtn, input, sendBtn, fileInput);

  const chipBar = el("div", "cp-chips");
  chipBar.style.display = "none";

  function renderChips(note) {
    chipBar.replaceChildren();
    for (const f of files) {
      const chip = el("div", "cp-chip" + (f.on ? "" : " off"));
      chip.title = (f.on ? "Included. Click to leave it out: " : "Left out. Click to include: ") + f.name;
      if (f.kind === "image" && f.thumb) {
        const im = el("img", "cp-thumb");
        im.src = f.thumb;
        chip.appendChild(im);
      } else {
        const ico = el("span", "cp-ico");
        ico.innerHTML = svg(ICONS.file, 14);
        chip.appendChild(ico);
      }
      chip.append(el("span", "cp-chip-name", f.name), el("span", "cp-dim", "~" + fmt(f.tokens)));
      const rm = actBtn(ICONS.x, "Remove", (e) => {
        e.stopPropagation();
        ctx.sendToBackend({ type: "file_remove", id: f.id });
      });
      chip.appendChild(rm);
      chip.addEventListener("click", () => ctx.sendToBackend({ type: "file_toggle", id: f.id, on: !f.on }));
      chipBar.appendChild(chip);
    }
    if (note) {
      const n = el("div", "cp-card-err", note);
      n.style.width = "100%";
      chipBar.appendChild(n);
    }
    chipBar.style.display = files.length || note ? "flex" : "none";
  }

  function flashNote(msg) {
    renderChips(msg);
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => renderChips(), 6000);
  }

  function loadImage(url) {
    return new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => reject(new Error("can't read this image"));
      im.src = url;
    });
  }

  function drawJpeg(img, w, h, q) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    g.fillStyle = "#fff";
    g.fillRect(0, 0, w, h);
    g.drawImage(img, 0, 0, w, h);
    return c.toDataURL("image/jpeg", q);
  }

  async function prepareImage(file) {
    const url = URL.createObjectURL(file);
    try {
      const img = await loadImage(url);
      const w0 = img.naturalWidth;
      const h0 = img.naturalHeight;
      if (!w0 || !h0) throw new Error("can't read this image");
      let max = 1280;
      let q = 0.82;
      let data = "";
      let w = 0;
      let h = 0;
      for (let pass = 0; pass < 4; pass++) {
        const s = Math.min(1, max / Math.max(w0, h0));
        w = Math.max(1, Math.round(w0 * s));
        h = Math.max(1, Math.round(h0 * s));
        data = drawJpeg(img, w, h, q).split(",")[1] || "";
        if (data.length <= 1000000) break;
        max = Math.round(max * 0.75);
        q = Math.max(0.6, q - 0.08);
      }
      if (!data || data.length > 1400000) throw new Error("that image is too large");
      const ts = Math.min(1, 72 / Math.max(w0, h0));
      const thumb = drawJpeg(img, Math.max(1, Math.round(w0 * ts)), Math.max(1, Math.round(h0 * ts)), 0.6);
      return { data, w, h, thumb };
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  fileInput.addEventListener("change", async () => {
    const list = Array.from(fileInput.files || []);
    fileInput.value = "";
    for (const f of list) {
      try {
        if (f.type.startsWith("image/")) {
          if (f.size > 20 * 1024 * 1024) throw new Error("that image is over 20 MB");
          const im = await prepareImage(f);
          ctx.sendToBackend({ type: "file_add", kind: "image", name: f.name, ...im });
        } else {
          if (f.size > 400 * 1024) throw new Error("that file is over 400 KB");
          const text = await f.text();
          const bad = (text.slice(0, 4000).match(/[\u0000\uFFFD]/g) || []).length;
          if (bad > 20) throw new Error("that doesn't look like a text file");
          ctx.sendToBackend({ type: "file_add", kind: "text", name: f.name, text });
        }
      } catch (e) {
        flashNote(`Couldn't attach ${f.name}: ${e.message}`);
      }
    }
  });

  const topGroup = el("div", "cp-top");
  topGroup.append(topRow, connRow, sessRow);
  const bottomGroup = el("div", "cp-bottom");
  const toBottom = el("button", "cp-tobottom");
  toBottom.innerHTML = svg(ICONS.arrowdown, 16);
  toBottom.title = "Jump to latest (Alt+B)";

  // ---------- attach menu + pickers (cards, personas, lorebooks) ----------
  const attachMenu = el("div", "cp-menu");
  for (const [label, icon, fn] of [
    ["Upload file", ICONS.paperclip, () => fileInput.click()],
    ["Character card", ICONS.idcard, () => openPicker("card")],
    ["Persona", ICONS.user, () => openPicker("persona")],
    ["Lorebook", ICONS.book, () => openPicker("lorebook")],
    ["Preset", ICONS.presetIco, () => openPicker("preset")],
  ]) {
    const b = el("button", "cp-menuitem");
    const ic = el("span", "cp-ico");
    ic.innerHTML = svg(icon, 15);
    b.append(ic, el("span", "", label));
    b.addEventListener("click", () => {
      attachMenu.classList.remove("open");
      fn();
    });
    attachMenu.appendChild(b);
  }
  clipBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    attachMenu.classList.toggle("open");
  });
  const onDocDown = (e) => {
    if (!attachMenu.classList.contains("open")) return;
    if (attachMenu.contains(e.target) || clipBtn.contains(e.target)) return;
    attachMenu.classList.remove("open");
  };
  document.addEventListener("mousedown", onDocDown);

  const pickModal = el("div", "cp-modal");
  const pickCard = el("div", "cp-modal-card");
  const pickHead = el("div", "cp-modal-head");
  const pickTitle = el("span", "cp-modal-title", "");
  const pickBack = iconBtn(ICONS.chevron, "Back", "cp-act");
  pickBack.style.transform = "rotate(90deg)";
  const pickClose = iconBtn(ICONS.x, "Close", "cp-act");
  const pickLeft = el("div");
  pickLeft.style.cssText = "display:flex;align-items:center;gap:6px;min-width:0;";
  pickLeft.append(pickBack, pickTitle);
  pickHead.append(pickLeft, pickClose);
  const pickSearch = el("input", "cp-field cp-pickq");
  pickSearch.placeholder = "Search\u2026";
  const pickTools = el("div", "cp-picktools");
  const pickBody = el("div", "cp-pickbody");
  const pickFoot = el("div", "cp-pickfoot");
  pickCard.classList.add("cp-pickcard");
  pickCard.append(pickHead, pickSearch, pickTools, pickBody, pickFoot);
  pickModal.appendChild(pickCard);
  document.body.appendChild(pickModal);

  const PICK_TITLES = { card: "Attach a character card", persona: "Attach a persona", lorebook: "Attach a lorebook", preset: "Attach a preset" };
  const PICK_MAX_TOKENS = 250000;
  let pick = { what: "", step: "list", items: [], loading: false, error: "", detail: null, sel: new Set(), q: "", id: "" };

  function closePicker() {
    pickModal.classList.remove("open");
    pick.what = "";
  }
  pickClose.addEventListener("click", closePicker);
  pickModal.addEventListener("mousedown", (e) => {
    if (e.target === pickModal) closePicker();
  });
  pickBack.addEventListener("click", () => {
    pick.step = "list";
    pick.detail = null;
    pick.error = "";
    pick.q = "";
    pickSearch.value = "";
    renderPicker();
  });
  pickSearch.addEventListener("input", () => {
    pick.q = pickSearch.value;
    renderPicker();
  });

  async function openPicker(what, mode, tpl) {
    pick = { what, mode: mode || "", tpl: tpl || "", step: "list", items: [], loading: true, error: "", detail: null, sel: new Set(mode === "examples" ? exampleIds(tpl) : []), q: "", id: "", activeId: "" };
    pickSearch.value = "";
    pickModal.classList.add("open");
    renderPicker();
    const r = await rpc({ type: what === "card" ? "card_list" : what === "persona" ? "persona_list" : what === "preset" ? "preset_list" : "book_list" });
    if (pick.what !== what) return;
    pick.loading = false;
    if (!r || !r.ok) pick.error = (r && r.error) || "Couldn't load the list.";
    else {
      pick.items = (what === "card" ? r.cards : what === "persona" ? r.personas : what === "preset" ? r.presets : r.books) || [];
      pick.activeId = r.activeId || "";
    }
    renderPicker();
  }

  async function pickDetail(item) {
    const what = pick.what;
    pick.step = "detail";
    pick.id = item.id;
    pick.detail = null;
    pick.loading = true;
    pick.error = "";
    pick.q = "";
    pickSearch.value = "";
    renderPicker();
    const r = await rpc({ type: "attach_info", what, id: item.id });
    if (pick.what !== what || pick.id !== item.id || pick.step !== "detail") return;
    pick.loading = false;
    if (!r || !r.ok) {
      pick.error = (r && r.error) || "Couldn't load that.";
    } else {
      pick.detail = r;
      pick.sel = new Set(
        what === "persona"
          ? (r.addons || []).filter((a) => a.enabled).map((a) => a.id)
          : (r.entries || []).filter((x) => !x.disabled).map((x) => x.id),
      );
    }
    renderPicker();
  }

  function pickRow(checkable) {
    return el("label", "cp-pickrow" + (checkable ? " cp-check" : ""));
  }

  function renderPicker() {
    const detail = pick.step === "detail";
    const tplLabel = ([...tplSelect.options].find((o) => o.value === pick.tpl) || {}).textContent || "";
    pickTitle.textContent = detail && pick.detail ? pick.detail.name : pick.mode === "examples" ? `Example cards for ${tplLabel}` : pick.mode === "edit" ? { card: "Open a card to edit", persona: "Open a persona to edit", lorebook: "Open a lorebook to edit" }[pick.what] || "" : PICK_TITLES[pick.what] || "";
    pickBack.style.display = detail ? "" : "none";
    pickSearch.style.display = !detail || pick.what !== "persona" ? "" : "none";
    pickSearch.placeholder = detail ? "Search entries\u2026" : "Search\u2026";
    pickTools.replaceChildren();
    pickTools.style.display = "none";
    pickBody.replaceChildren();
    pickFoot.replaceChildren();
    pickFoot.style.display = "none";

    if (pick.loading) {
      pickBody.appendChild(el("div", "cp-dim cp-pickmsg", "Loading\u2026"));
      return;
    }
    if (pick.error) {
      pickBody.appendChild(el("div", "cp-card-err cp-pickmsg", pick.error));
      return;
    }
    const q = pick.q.trim().toLowerCase();

    if (!detail) {
      const rows = pick.items.filter((x) => !q || x.name.toLowerCase().includes(q) || String(x.title || "").toLowerCase().includes(q));
      if (!rows.length) {
        pickBody.appendChild(el("div", "cp-dim cp-pickmsg", pick.items.length ? "No matches." : "Nothing here yet."));
      }
      const grid = el("div", "cp-grid" + (pick.what === "lorebook" || pick.what === "preset" ? " books" : ""));
      for (const it of rows) {
        const on = pick.mode === "examples" ? pick.sel.has(it.id) : pick.mode !== "edit" && files.some((f) => f.src === `${pick.what}:${it.id}`);
        const tile = el("button", "cp-tile" + (on ? " on" : ""));
        tile.title = it.name;
        const pic = el("div", "cp-tilepic");
        if (pick.what === "card" || pick.what === "persona") {
          const initial = (String(it.name).trim()[0] || "?").toUpperCase();
          pic.textContent = initial;
          const img = el("img");
          img.loading = "lazy";
          img.alt = "";
          img.src = `/api/v1/${pick.what === "card" ? "characters" : "personas"}/${encodeURIComponent(it.id)}/avatar`;
          img.addEventListener("error", () => img.remove());
          pic.appendChild(img);
        }
        let badge = null;
        if (on) badge = el("span", "cp-tilebadge on", pick.mode === "examples" ? "Example \u2713" : "Attached \u2713");
        else if (pick.what === "persona" && it.addons) badge = el("span", "cp-tilebadge", `${it.addons} add-on${it.addons > 1 ? "s" : ""}`);
        if (!badge && pick.what === "preset" && pick.activeId === it.id) badge = el("span", "cp-tilebadge", "Current");
        if (badge) (pick.what === "card" || pick.what === "persona" ? pic : tile).appendChild(badge);
        tile.append(pic, el("span", "cp-tilename", it.name));
        if (pick.what === "persona" && it.title) {
          tile.append(el("span", "cp-tilesub", it.title));
          tile.title = `${it.name} \u2014 ${it.title}`;
        }
        tile.addEventListener("click", () => {
          if (pick.mode === "examples") {
            if (pick.sel.has(it.id)) pick.sel.delete(it.id);
            else if (pick.sel.size < 3) pick.sel.add(it.id);
            const st = pickBody.scrollTop;
            renderPicker();
            pickBody.scrollTop = st;
            return;
          }
          if (pick.mode === "edit") {
            ctx.sendToBackend({ type: { card: "card_open", persona: "persona_open", lorebook: "book_open" }[pick.what], id: it.id });
            draftTab = { card: "card", persona: "persona", lorebook: "book" }[pick.what];
            closePicker();
            setDraftOpen(true);
            return;
          }
          if (pick.what === "card") ctx.sendToBackend({ type: "attach_add", what: "card", id: it.id });
          else pickDetail(it);
        });
        grid.appendChild(tile);
      }
      pickBody.appendChild(grid);
      if (pick.mode === "examples") {
        pickFoot.style.display = "flex";
        const right = el("div", "cp-card-actions");
        right.append(
          textBtn("Clear", false, () => { pick.sel.clear(); renderPicker(); }),
          textBtn("Done", true, () => {
            settings.cardExamples = { ...(settings.cardExamples || {}), [pick.tpl]: [...pick.sel] };
            saveSettings();
            renderExampleSelect();
            closePicker();
          }),
        );
        pickFoot.append(el("span", "cp-dim", `${pick.sel.size} of 3 selected`), right);
      }
      return;
    }

    const d = pick.detail;
    if (!d) return;
    const isPersona = pick.what === "persona";
    const list = isPersona ? d.addons || [] : (d.entries || []).filter((x) => !q || x.title.toLowerCase().includes(q));

    if (!isPersona) {
      pickTools.style.display = "flex";
      const all = el("button", "cp-btn", "All");
      const none = el("button", "cp-btn", "None");
      all.addEventListener("click", () => {
        for (const x of d.entries) pick.sel.add(x.id);
        renderPicker();
      });
      none.addEventListener("click", () => {
        pick.sel.clear();
        renderPicker();
      });
      pickTools.append(all, none);
    } else {
      const base = pickRow(false);
      base.style.cursor = "default";
      base.append(el("span", "cp-pickname", "Persona description (always sent)"), el("span", "cp-dim", "~" + fmt(d.baseTokens || 0)));
      pickBody.appendChild(base);
      if (!list.length) pickBody.appendChild(el("div", "cp-dim cp-pickmsg", "This persona has no add-ons."));
    }

    for (const x of list) {
      const row = pickRow(true);
      if (x.disabled) row.classList.add("dis");
      const cb = el("input");
      cb.type = "checkbox";
      cb.checked = pick.sel.has(x.id);
      cb.addEventListener("change", () => {
        if (cb.checked) pick.sel.add(x.id);
        else pick.sel.delete(x.id);
        renderPickFoot();
      });
      row.append(cb, el("span", "cp-pickname", isPersona ? x.label : x.title), el("span", "cp-dim", "~" + fmt(x.tokens)));
      pickBody.appendChild(row);
    }
    pickFoot.style.display = "flex";
    renderPickFoot();
  }

  function renderPickFoot() {
    const d = pick.detail;
    if (!d) return;
    const isPersona = pick.what === "persona";
    const picked = isPersona ? (d.addons || []).filter((a) => pick.sel.has(a.id)) : (d.entries || []).filter((x) => pick.sel.has(x.id));
    const total = (isPersona ? d.baseTokens || 0 : 0) + picked.reduce((a, x) => a + (x.tokens || 0), 0);
    pickFoot.replaceChildren();
    const info = el("span", total > PICK_MAX_TOKENS ? "cp-card-err" : "cp-dim");
    info.textContent =
      (isPersona ? `${picked.length} add-on${picked.length === 1 ? "" : "s"}` : `${picked.length} of ${(d.entries || []).length} ${pick.what === "preset" ? "blocks" : "entries"}`) +
      ` \u00B7 ~${fmt(total)} tokens` +
      (total > PICK_MAX_TOKENS ? ` \u00B7 over ~${fmt(PICK_MAX_TOKENS)}, the end gets trimmed` : "");
    const go = el("button", "cp-btn primary", "Attach");
    go.disabled = !isPersona && !picked.length;
    go.addEventListener("click", () => {
      ctx.sendToBackend(
        isPersona
          ? { type: "attach_add", what: "persona", id: pick.id, addonIds: [...pick.sel] }
          : { type: "attach_add", what: pick.what, id: pick.id, entryIds: [...pick.sel] },
      );
      pick.step = "list";
      pick.detail = null;
      pick.q = "";
      pickSearch.value = "";
      renderPicker();
    });
    pickFoot.append(info, go);
  }

  bottomGroup.append(foot, chipBar, inputBar, toBottom, attachMenu);
  chatLine.classList.add("cp-chatline");
  const side = el("div", "cp-side");
  const sideL = el("div", "cp-side cp-sideL");
  const draftView = el("div", "cp-draftview");
  root.append(topGroup, chatLine, log, ctxView, draftView, bottomGroup, sideL, side);
  tab.root.appendChild(root);

  input.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 140) + "px";
  });

  // ---------- example card + forced draft ----------
  async function loadCardChoices(force) {
    if (!force && cardChoices.length && Date.now() - cardChoicesAt < 60000) return;
    const r = await rpc({ type: "card_list" });
    if (r && r.ok) {
      cardChoices = r.cards || [];
      cardChoicesAt = Date.now();
      renderExampleSelect();
    }
  }

  const exampleIds = (tpl) => {
    const v = (settings.cardExamples || {})[tpl];
    return Array.isArray(v) ? v : v ? [v] : [];
  };

  function renderExampleSelect() {
    exBox.replaceChildren();
    const head = el("div", "cp-slabel", "Example cards");
    head.title = "Finished cards Danny copies the style of (structure, detail level, tone), never their content. Each style has its own, up to 3.";
    exBox.appendChild(head);
    for (const o of [...tplSelect.options]) {
      const ids = exampleIds(o.value);
      const names = ids.length ? ids.map((id) => (cardChoices.find((c) => c.id === id) || {}).name || "(saved card)").join(", ") : "None";
      const sum = el("span", "cp-dim cp-exsum", names);
      sum.title = names;
      const row = el("div", "cp-exrow");
      row.append(el("span", "cp-exlab", o.textContent), sum, textBtn("Choose\u2026", false, () => openPicker("card", "examples", o.value)));
      exBox.appendChild(row);
    }
  }

  // Button path: always switches Danny into card mode, even when the message wouldn't have triggered it
  function requestCardDraft() {
    if (busy) return;
    if (draftOpen && !(full && fullBoth)) setDraftOpen(false);
    if (ctxOpen && !(full && fullBoth)) setCtxOpen(false);
    const vb = draft && draft.base;
    const text = vb
      ? draftHasContent()
        ? `Redo the variant of "${vb.name}" from what we've discussed, updating the draft.`
        : `Make the variant of "${vb.name}" now, using the base card and what I've asked for.`
      : draftHasContent()
        ? "Make the card again from everything we've discussed, updating the draft."
        : "Make a card from everything we've discussed.";
    if (history.length === 0) autoNameSession(text);
    const prior = history.slice();
    history.push({ role: "user", content: text });
    saveHistory();
    generate(text, prior, false, true);
  }

  function requestTighten() {
    if (busy) return;
    if (draftOpen && !(full && fullBoth)) setDraftOpen(false);
    if (ctxOpen && !(full && fullBoth)) setCtxOpen(false);
    const pct = settings.tightenPct || 30;
    const text = `Tighten the card draft by about ${pct}%: cut repeats, filler and flowery wording, and keep every key fact and the structure.`;
    const prior = history.slice();
    history.push({ role: "user", content: text });
    saveHistory();
    generate(text, prior, false, true);
  }

  // ---------- card maker ----------
  const FIELD_LABELS = {
    name: "Name",
    tags: "Tags (comma separated)",
    description: "Description (main card text)",
    scenario: "Scenario",
    first_message: "First message",
    alternate_greetings: "Alternate greetings (separate with a line of -----)",
    creator_notes: "Creator notes (not sent to the AI)",
  };
  const FIELD_ORDER = ["name", "tags", "description", "scenario", "first_message", "alternate_greetings", "creator_notes"];

  function draftHasContent() {
    return !!draft && Object.values(draft.fields || {}).some((v) => String(v).trim());
  }

  function updateCardBtn() {
    const hasBook = !!(draft && draft.book && draft.book.entries && draft.book.entries.length);
    const hasPersona = !!(draft && draft.persona && (draft.persona.name || draft.persona.description || (draft.persona.addons || []).length));
    cardBtn.innerHTML =
      svg(ICONS.idcard, 14) + "<span>Drafts</span>" + (draftHasContent() || hasBook || hasPersona ? '<i class="cp-badge"></i>' : "");
    cardBtn.classList.toggle("on", draftOpen);
    cardBtn.style.display = settings.cardMaker === false && settings.bookMaker === false && settings.personaMaker === false ? "none" : "";
  }

  function buildDraftChip(block) {
    const card = el("div", "cp-card");
    card.appendChild(el("div", "cp-card-head", "Card draft updated"));
    card.appendChild(el("div", "cp-card-keys", Object.keys(block.fields).join(", ")));
    const row = el("div", "cp-card-actions");
    row.appendChild(textBtn("Open draft", true, () => setDraftOpen(true)));
    card.appendChild(row);
    return card;
  }

  const linkRefs = { card: null, book: null, persona: null };
  const dirtyOf = (kind) => (draft && draft.dirty && draft.dirty[kind]) || 0;

  function refreshLinkStatus() {
    for (const kind of ["card", "book", "persona"]) {
      const r = linkRefs[kind];
      if (!r || !r.el.isConnected) continue;
      const n = dirtyOf(kind);
      r.status.textContent = settings.autoSave
        ? n ? "Auto-saving\u2026" : "All changes saved"
        : n ? `${n} unsaved change${n === 1 ? "" : "s"}` : "No unsaved changes";
      r.save.disabled = n === 0;
    }
  }

  function armedBtn(label, armedLabel, fn) {
    let timer = null;
    const b = textBtn(label, false, () => {
      if (!timer) {
        b.textContent = armedLabel;
        timer = setTimeout(() => { timer = null; b.textContent = label; }, 4000);
        return;
      }
      clearTimeout(timer);
      timer = null;
      b.textContent = label;
      fn();
    });
    return b;
  }

  // shown above a draft that is linked to a real card, lorebook or persona
  function linkBar(kind, name, cfg) {
    const bar = el("div", "cp-linkbar");
    const top = el("div", "cp-linktop");
    const status = el("span", "cp-dim");
    top.append(el("span", "cp-sec-name", `Linked: \u201C${name}\u201D`), status);
    const msg = el("div", "cp-card-err");
    msg.style.display = "none";
    const fix = el("div", "cp-card-actions");
    const row = el("div", "cp-card-actions");

    const doSave = async (force) => {
      save.disabled = true;
      msg.style.display = "none";
      fix.replaceChildren();
      const r = await rpc({ type: cfg.save, force });
      if (r && r.ok) {
        refreshLinkStatus();
        return;
      }
      if (r && r.conflict) {
        msg.textContent = `This ${cfg.noun} was changed in Lumiverse since you opened it (${(r.items || []).join(", ")}). Saving now overwrites those changes.`;
        fix.append(textBtn("Save anyway", true, () => doSave(true)), textBtn("Reload from Lumiverse", false, cfg.reload));
      } else {
        msg.textContent = "Couldn't save: " + ((r && r.error) || "unknown error");
      }
      msg.style.display = "";
      refreshLinkStatus();
    };
    const save = textBtn("Save changes", true, () => doSave(false));
    const revert = armedBtn("Revert", "Discard changes?", async () => {
      const r = await cfg.reload();
      if (r && !r.ok) {
        msg.textContent = "Couldn't reload: " + (r.error || "unknown error");
        msg.style.display = "";
      }
    });
    revert.title = "Reload it from Lumiverse and drop your unsaved changes";
    const detach = textBtn("Detach", false, () => ctx.sendToBackend({ type: cfg.detach }));
    detach.title = `Unlink this draft from the ${cfg.noun}, so Create makes a new one`;
    const del = cfg.canDelete === false ? null : armedBtn(`Delete ${cfg.noun}\u2026`, "Click again to delete", async () => {
      const r = await rpc(cfg.del);
      if (!r || !r.ok) {
        msg.textContent = "Couldn't delete: " + ((r && r.error) || "unknown error");
        msg.style.display = "";
      }
    });
    row.append(save, revert, detach);
    if (del) row.appendChild(del);
    bar.append(top, row, msg, fix);
    linkRefs[kind] = { el: bar, status, save };
    refreshLinkStatus();
    return bar;
  }

  function buildPersonaChip(block) {
    const card = el("div", "cp-card");
    const n = block.persona.addons.length;
    card.appendChild(el("div", "cp-card-head", block.persona.mode === "append" ? "Persona draft: add-ons added" : "Persona draft updated"));
    card.appendChild(el("div", "cp-card-keys", `${block.persona.name || "Persona"}${n ? ` \u00B7 ${n} add-on${n === 1 ? "" : "s"}` : ""}`));
    const row = el("div", "cp-card-actions");
    row.appendChild(
      textBtn("Open persona draft", true, () => {
        draftTab = "persona";
        setDraftOpen(true);
        renderDraftView();
      }),
    );
    card.appendChild(row);
    return card;
  }

  function requestPersonaDraft() {
    if (busy) return;
    if (draftOpen && !(full && fullBoth)) setDraftOpen(false);
    if (ctxOpen && !(full && fullBoth)) setCtxOpen(false);
    const pr = draft && draft.persona;
    const has = pr && (pr.name || pr.description || (pr.addons || []).length);
    const text = has ? "Redo the persona draft from what we've discussed, updating it." : "Draft a persona from everything we've discussed.";
    if (history.length === 0) autoNameSession(text);
    const prior = history.slice();
    history.push({ role: "user", content: text });
    saveHistory();
    generate(text, prior, false, "persona");
  }

  function renderPersonaPanel() {
    if (!draft) draft = { fields: {}, created: null, base: null, book: null, persona: null };
    if (!draft.persona) draft.persona = { name: "", title: "", description: "", addons: [], created: null };
    const pr = draft.persona;
    const empty = !pr.name && !pr.title && !pr.description && !pr.addons.length && !pr.created;
    const send = () => ctx.sendToBackend({ type: "persona_edit", persona: pr });
    const grow = (ta, max) => {
      const fit = () => {
        ta.style.height = "auto";
        ta.style.height = Math.min(ta.scrollHeight + 2, Math.round(window.innerHeight * max)) + "px";
      };
      ta.addEventListener("input", fit);
      requestAnimationFrame(fit);
    };

    if (empty) {
      const box = el("div", "cp-empty");
      const ico = el("span", "cp-ico");
      ico.innerHTML = svg(ICONS.user, 30);
      box.append(
        ico,
        el("div", "cp-empty-title", "No persona draft yet"),
        el("div", "cp-empty-hint", "Chat about who you want to play as, then draft a persona. You can edit everything, including add-ons, before creating it."),
        textBtn("Draft a persona from this chat", true, requestPersonaDraft),
        textBtn("Open an existing persona\u2026", false, () => openPicker("persona", "edit")),
      );
      draftView.appendChild(box);
      return;
    }

    if (pr.created) {
      draftView.appendChild(
        linkBar("persona", pr.created.name, {
          noun: "persona", save: "persona_save", detach: "persona_unlink", canDelete: pr.created.owned !== false,
          reload: () => rpc({ type: "persona_open", id: pr.created.id }),
          del: { type: "persona_delete", id: pr.created.id },
        }),
      );
    }

    const nameIn = el("input", "cp-field");
    nameIn.placeholder = "Persona name";
    nameIn.style.flex = "none";
    nameIn.value = pr.name;
    nameIn.addEventListener("change", () => { pr.name = nameIn.value; send(); });
    const titleIn = el("input", "cp-field");
    titleIn.placeholder = "Short title (optional)";
    titleIn.style.flex = "none";
    titleIn.value = pr.title;
    titleIn.addEventListener("change", () => { pr.title = titleIn.value; send(); });
    const desc = el("textarea", "cp-edit");
    desc.placeholder = "Description";
    desc.style.minHeight = "120px";
    desc.value = pr.description;
    desc.addEventListener("input", () => { pr.description = desc.value; upTotal(); });
    desc.addEventListener("change", () => { pr.description = desc.value; send(); });
    grow(desc, 0.5);
    draftView.append(nameIn, titleIn, desc);

    const totalEl = el("span", "cp-dim");
    const upTotal = () => {
      const tok = est(pr.name + pr.title + pr.description) + pr.addons.reduce((a, x) => a + (x.enabled ? est(x.label + x.content) : 0), 0);
      totalEl.textContent = `${pr.addons.length} add-on${pr.addons.length === 1 ? "" : "s"} \u00B7 ~${fmt(tok)} tokens (enabled add-ons)`;
    };

    const list = el("div", "cp-bentries");
    pr.addons.forEach((a, idx) => {
      const box = el("div", "cp-bentry");
      const top = el("div", "cp-row");
      const cb = el("input");
      cb.type = "checkbox";
      cb.checked = a.enabled !== false;
      cb.title = "Add-on switched on";
      cb.addEventListener("change", () => { a.enabled = cb.checked; send(); upTotal(); });
      const li = el("input", "cp-field");
      li.placeholder = "Add-on label";
      li.value = a.label;
      li.addEventListener("change", () => { a.label = li.value; send(); upTotal(); });
      const rm = actBtn(ICONS.trash, "Remove add-on", () => {
        pr.addons.splice(idx, 1);
        send();
        renderDraftView();
      });
      top.append(cb, li, rm);
      const ta = el("textarea", "cp-edit");
      ta.value = a.content;
      ta.style.minHeight = "70px";
      ta.addEventListener("input", () => { a.content = ta.value; upTotal(); });
      ta.addEventListener("change", () => { a.content = ta.value; send(); });
      grow(ta, 0.5);
      box.append(top, ta);
      list.appendChild(box);
    });
    draftView.appendChild(list);

    const tools = el("div", "cp-card-actions");
    tools.appendChild(
      textBtn("Add add-on", false, () => {
        const id = ctx.uuid.v4();
        pr.addons.push({ id, label: "", content: "", enabled: true });
        send();
        renderDraftView();
      }),
    );
    if (!pr.created) tools.appendChild(textBtn("Draft again from chat", false, requestPersonaDraft));
    draftView.appendChild(tools);
    draftView.appendChild(totalEl);
    upTotal();

    if (!pr.created) {
      const err = el("div", "cp-card-err");
      err.style.display = "none";
      const foot = el("div", "cp-card-actions");
      let armed = false;
      const create = textBtn("Create persona", true, async () => {
        create.disabled = true;
        err.style.display = "none";
        const r = await rpc({ type: "persona_create" });
        if (!r || !r.ok) {
          create.disabled = false;
          err.textContent = "Couldn't create it: " + ((r && r.error) || "unknown error");
          err.style.display = "";
        }
      });
      const clear = textBtn("Clear draft", false, () => {
        if (!armed) {
          armed = true;
          clear.textContent = "Click again to clear";
          setTimeout(() => { armed = false; clear.textContent = "Clear draft"; }, 4000);
          return;
        }
        ctx.sendToBackend({ type: "persona_clear" });
      });
      foot.append(create, clear);
      draftView.append(foot, err);
    }
  }

  function requestBookDraft(more) {
    if (busy) return;
    if (draftOpen && !(full && fullBoth)) setDraftOpen(false);
    if (ctxOpen && !(full && fullBoth)) setCtxOpen(false);
    const has = draft && draft.book && draft.book.entries.length;
    const text = more
      ? `Add ${bookMoreN} more entries to the lorebook draft that fit what we've discussed. Don't repeat the existing ones.`
      : has
        ? "Redo the lorebook draft from what we've discussed, updating it."
        : "Draft a lorebook from everything we've discussed.";
    if (history.length === 0) autoNameSession(text);
    const prior = history.slice();
    history.push({ role: "user", content: text });
    saveHistory();
    generate(text, prior, false, "book");
  }

  function bookSend() {
    ctx.sendToBackend({ type: "book_edit", book: draft.book });
  }

  function renderBookPanel() {
    if (!draft) draft = { fields: {}, created: null, base: null, book: null };
    if (!draft.book) draft.book = { name: "", description: "", entries: [], created: null };
    const bk = draft.book;
    draftView.classList.toggle("bhints", bookHints);

    if (!bk.entries.length && !bk.name) {
      const empty = el("div", "cp-empty");
      const ico = el("span", "cp-ico");
      ico.innerHTML = svg(ICONS.book, 30);
      empty.append(
        ico,
        el("div", "cp-empty-title", "No lorebook draft yet"),
        el("div", "cp-empty-hint", "Chat about your world, then draft a lorebook. Every entry shows up here so you can edit it before creating the book."),
        textBtn("Draft a lorebook from this chat", true, () => requestBookDraft(false)),
        textBtn("Open an existing lorebook\u2026", false, () => openPicker("lorebook", "edit")),
      );
      draftView.appendChild(empty);
      return;
    }

    if (bk.created) {
      draftView.appendChild(
        linkBar("book", bk.created.name, {
          noun: "lorebook", save: "book_save", detach: "book_unlink", canDelete: bk.created.owned !== false,
          reload: () => rpc({ type: "book_open", id: bk.created.id }),
          del: { type: "book_undo", id: bk.created.id },
        }),
      );
    }
    const nameIn = el("input", "cp-field");
    nameIn.placeholder = "Lorebook name";
    nameIn.style.flex = "none";
    nameIn.value = bk.name;
    nameIn.addEventListener("change", () => { bk.name = nameIn.value; bookSend(); });
    const descIn = el("input", "cp-field");
    descIn.placeholder = "Short description (optional)";
    descIn.style.flex = "none";
    descIn.value = bk.description;
    descIn.addEventListener("change", () => { bk.description = descIn.value; bookSend(); });
    draftView.append(nameIn, descIn);

    const totalEl = el("span", "cp-dim");
    const upTotal = () => {
      const tok = bk.entries.reduce((a, e) => a + est(e.title + "\n" + e.keys.join(", ") + "\n" + e.content), 0);
      totalEl.textContent = `${bk.entries.length} entr${bk.entries.length === 1 ? "y" : "ies"} \u00B7 ~${fmt(tok)} tokens`;
    };

    const many = bk.entries.length > 8;
    const rows = [];
    const setOpen = (row, open) => {
      bookOpen.set(row.e.id, open);
      row.body.style.display = open ? "" : "none";
      row.chev.classList.toggle("closed", !open);
      row.meta.style.display = open ? "none" : "";
    };

    // toolbar: expand / collapse all + filter
    if (bk.entries.length > 1) {
      const bar = el("div", "cp-btoolbar");
      const small = (label, fn) => {
        const b = textBtn(label, false, fn);
        b.style.cssText = "height:26px;padding:0 8px;font-size:11px;";
        return b;
      };
      bar.append(
        small("Expand all", () => rows.forEach((r) => setOpen(r, true))),
        small("Collapse all", () => rows.forEach((r) => setOpen(r, false))),
      );
      if (bk.entries.length > 5) {
        const fi = el("input", "cp-field");
        fi.placeholder = "Filter entries\u2026";
        fi.value = bookFilter;
        const applyFilter = () => {
          const q = bookFilter.trim().toLowerCase();
          for (const r of rows) {
            const hay = (r.e.title + " " + r.e.keys.join(" ") + " " + r.e.content).toLowerCase();
            r.box.style.display = !q || hay.includes(q) ? "" : "none";
          }
        };
        fi.addEventListener("input", () => { bookFilter = fi.value; applyFilter(); });
        bar.appendChild(fi);
        requestAnimationFrame(applyFilter);
      }
      draftView.appendChild(bar);
    }

    const list = el("div", "cp-bentries");
    bk.entries.forEach((e, idx) => {
      const st = esOf(e);
      const box = el("div", "cp-bentry");

      // header (click to collapse)
      const head = el("div", "cp-bhead");
      const open0 = bookOpen.has(e.id) ? bookOpen.get(e.id) : !many;
      const chev = el("span", "cp-chev" + (open0 ? "" : " closed"));
      chev.innerHTML = svg(ICONS.chevron, 14);
      const nameEl = el("span", "cp-bname", e.title || "Untitled");
      const meta = el("span", "cp-bmeta", e.keys.slice(0, 4).join(", "));
      const dot = el("span", "cp-bdot");
      dot.title = "Has custom activation settings";
      dot.style.display = esCustom(e) ? "" : "none";
      const tokEl = el("span", "cp-dim");
      const upTok = () => { tokEl.textContent = "~" + fmt(est(e.title + "\n" + e.keys.join(", ") + "\n" + e.content)); };
      upTok();
      const rm = actBtn(ICONS.trash, "Remove entry", () => {
        bk.entries.splice(idx, 1);
        bookSend();
        renderDraftView();
      });
      head.append(chev, nameEl, meta, dot, tokEl, rm);

      // body
      const body = el("div", "cp-bbody");
      const ti = el("input", "cp-field");
      ti.value = e.title;
      ti.placeholder = "Entry title";
      ti.addEventListener("change", () => {
        e.title = ti.value;
        nameEl.textContent = e.title || "Untitled";
        bookSend();
        upTok();
        upTotal();
      });
      const ki = el("input", "cp-field");
      ki.value = e.keys.join(", ");
      ki.placeholder = "keys, separated by commas";
      ki.addEventListener("change", () => {
        e.keys = ki.value.split(",").map((x) => x.trim()).filter(Boolean).slice(0, 30);
        meta.textContent = e.keys.slice(0, 4).join(", ");
        bookSend();
        upTok();
        upTotal();
      });
      const ta = el("textarea", "cp-edit");
      ta.value = e.content;
      ta.style.minHeight = "70px";
      const fit = () => {
        ta.style.height = "auto";
        ta.style.height = Math.min(ta.scrollHeight + 2, Math.round(window.innerHeight * 0.5)) + "px";
      };
      ta.addEventListener("input", () => { e.content = ta.value; fit(); upTok(); upTotal(); });
      ta.addEventListener("change", () => { e.content = ta.value; bookSend(); });

      // activation settings (collapsed by default)
      const setBtn = el("button", "cp-btn");
      setBtn.style.cssText = "align-self:flex-start;height:26px;padding:0 8px;font-size:11px;display:flex;align-items:center;gap:6px;";
      const setLabel = () => {
        setBtn.innerHTML = svg(ICONS.gear, 12) + `<span>Activation settings${esCustom(e) ? " (custom)" : ""}</span>`;
      };
      setLabel();
      const panel = el("div", "cp-spanel");
      panel.style.display = bookSetOpen.has(e.id) ? "" : "none";
      setBtn.addEventListener("click", () => {
        const on = panel.style.display === "none";
        panel.style.display = on ? "" : "none";
        if (on) { bookSetOpen.add(e.id); fit(); } else bookSetOpen.delete(e.id);
      });

      const changed = () => {
        dot.style.display = esCustom(e) ? "" : "none";
        setLabel();
        bookSend();
      };
      const srow = (label, help, ctrl) => {
        const r = el("label", "cp-srow");
        r.title = help;
        const t = el("div", "cp-stext");
        t.append(el("div", "cp-slabel", label), el("div", "cp-shelp", help));
        r.append(t, ctrl);
        return r;
      };
      const cbCtl = (key) => {
        const c = el("input");
        c.type = "checkbox";
        c.checked = !!st[key];
        c.addEventListener("change", () => { st[key] = c.checked; changed(); });
        return c;
      };
      const numCtl = (key, min, max, allowEmpty) => {
        const n = el("input", "cp-field");
        n.type = "number";
        n.min = String(min);
        n.max = String(max);
        n.value = st[key] === null || st[key] === undefined ? "" : String(st[key]);
        n.addEventListener("change", () => {
          if (allowEmpty && n.value === "") st[key] = null;
          else st[key] = Math.max(min, Math.min(max, Math.round(Number(n.value) || 0)));
          n.value = st[key] === null ? "" : String(st[key]);
          changed();
        });
        return n;
      };
      const selCtl = (key, opts) => {
        const sel = el("select", "cp-sel");
        for (const [v, t] of opts) {
          const o = el("option", "", t);
          o.value = String(v);
          sel.appendChild(o);
        }
        sel.value = String(st[key]);
        sel.addEventListener("change", () => {
          st[key] = typeof ES_DEF[key] === "number" ? Number(sel.value) : sel.value;
          if (key === "position") depthRows.forEach((r) => { r.style.display = st.position === 4 ? "" : "none"; });
          changed();
        });
        return sel;
      };
      const secIn = el("input", "cp-field");
      secIn.value = (st.secondary || []).join(", ");
      secIn.placeholder = "optional";
      secIn.classList.add("sec");
      secIn.addEventListener("change", () => {
        st.secondary = secIn.value.split(/[;,]/).map((x) => x.trim()).filter(Boolean).slice(0, 30);
        changed();
      });

      const depthRows = [
        srow("Depth", "How many messages from the end it goes in.", numCtl("depth", 0, 100, false)),
        srow("Role", "Who the injected text appears to come from.", selCtl("role", [["system", "System"], ["user", "User"], ["assistant", "Assistant"]])),
      ];
      depthRows.forEach((r) => { r.style.display = st.position === 4 ? "" : "none"; });

      const ph = el("div", "cp-sphead");
      const hintLab = el("label", "cp-check");
      const hintCb = el("input");
      hintCb.type = "checkbox";
      hintCb.className = "cp-hintcb";
      hintCb.checked = bookHints;
      hintCb.addEventListener("change", () => {
        bookHints = hintCb.checked;
        draftView.classList.toggle("bhints", bookHints);
        draftView.querySelectorAll(".cp-hintcb").forEach((c) => { c.checked = bookHints; });
      });
      hintLab.append(hintCb, el("span", "", "Show hints"));
      const resetSet = textBtn("Reset to defaults", false, () => {
        Object.assign(st, JSON.parse(JSON.stringify(ES_DEF)));
        bookSend();
        renderDraftView();
      });
      resetSet.style.cssText = "height:24px;padding:0 8px;font-size:11px;";
      ph.append(hintLab, resetSet);
      panel.appendChild(ph);
      if (e.why) panel.appendChild(el("div", "cp-swhy", "Danny\u2019s reason: " + e.why));
      const sec = (title, ...rows) => {
        const g = el("div", "cp-ssec");
        g.appendChild(el("div", "cp-ssec-title", title));
        const grid = el("div", "cp-sgrid");
        grid.append(...rows);
        g.appendChild(grid);
        return g;
      };
      panel.append(
        sec(
          "Activation",
          srow("Always active", "Sent every message, no keys needed. Costs tokens each time, so save it for short essentials.", cbCtl("constant")),
          srow("Secondary keys", "The entry only fires if one of these also shows up.", secIn),
          srow("Chance %", "How often it fires when its keys match. Default 100.", numCtl("probability", 0, 100, false)),
          srow("Scan depth", "How many recent messages to check for keys. Empty uses the default.", numCtl("scanDepth", 0, 100, true)),
        ),
        sec(
          "Placement",
          srow("Position", "Where in the prompt it goes.", selCtl("position", [[0, "Before"], [1, "After"], [4, "At depth"]])),
          ...depthRows,
          srow("Order", "Lower goes earlier within its position. Default 100.", numCtl("order", 0, 10000, false)),
          srow("Priority", "Higher wins when the lorebook budget runs out. Default 10.", numCtl("priority", 0, 1000, false)),
        ),
        sec(
          "Recursion",
          srow("Doesn\u2019t trigger others", "Its text can\u2019t set off other entries.", cbCtl("preventRecursion")),
          srow("Can\u2019t be triggered by others", "Only the chat can set it off, not other entries\u2019 text.", cbCtl("excludeRecursion")),
          srow("Only via other entries", "Waits until another entry\u2019s text triggers it. Good for deep lore.", cbCtl("delayUntilRecursion")),
        ),
        sec(
          "Timing",
          srow("Sticky (turns)", "Stays active this many turns after it fires.", numCtl("sticky", 0, 1000, false)),
          srow("Cooldown (turns)", "Can\u2019t fire again for this many turns after.", numCtl("cooldown", 0, 1000, false)),
          srow("Delay (turns)", "Waits this many turns into the chat before it can first fire.", numCtl("delay", 0, 1000, false)),
        ),
      );

      body.append(ti, ki, ta, setBtn, panel);
      box.append(head, body);
      list.appendChild(box);

      const row = { e, box, body, chev, meta };
      rows.push(row);
      body.style.display = open0 ? "" : "none";
      meta.style.display = open0 ? "none" : "";
      head.addEventListener("click", (ev) => {
        if (ev.target.closest("button")) return;
        setOpen(row, body.style.display === "none");
        if (body.style.display !== "none") fit();
      });
      if (open0) requestAnimationFrame(fit);
    });
    draftView.appendChild(list);

    const tools = el("div", "cp-card-actions");
    const moreWrap = el("div", "cp-more");
    const moreIn = el("input", "cp-field");
    moreIn.type = "number";
    moreIn.min = "1";
    moreIn.max = "60";
    moreIn.value = String(bookMoreN);
    moreIn.title = "How many entries to ask for";
    moreIn.addEventListener("change", () => {
      bookMoreN = Math.max(1, Math.min(60, Math.floor(Number(moreIn.value) || 10)));
      moreIn.value = String(bookMoreN);
    });
    moreWrap.append(moreIn, textBtn("more entries from Danny", false, () => requestBookDraft(true)));
    tools.append(
      textBtn("Add entry", false, () => {
        const id = "n" + Date.now().toString(36);
        bk.entries.push({ id, title: "", keys: [], content: "", settings: JSON.parse(JSON.stringify(ES_DEF)), why: "" });
        bookOpen.set(id, true);
        bookSend();
        renderDraftView();
      }),
      moreWrap,
    );
    draftView.appendChild(tools);

    if (bk.created) {
      draftView.appendChild(totalEl);
      upTotal();
      return;
    }
    const act = el("label", "cp-check");
    const actCb = el("input");
    actCb.type = "checkbox";
    act.append(actCb, el("span", "", "Also switch it on globally (all chats)"));
    const err = el("div", "cp-card-err");
    err.style.display = "none";
    const foot = el("div", "cp-card-actions");
    let clearArmed = false;
    const create = textBtn("Create lorebook", true, async () => {
      create.disabled = true;
      err.style.display = "none";
      const r = await rpc({ type: "book_create", activate: actCb.checked });
      if (!r || !r.ok) {
        create.disabled = false;
        err.textContent = "Couldn't create it: " + ((r && r.error) || "unknown error");
        err.style.display = "";
      }
    });
    const clear = textBtn("Clear draft", false, () => {
      if (!clearArmed) {
        clearArmed = true;
        clear.textContent = "Click again to clear";
        setTimeout(() => { clearArmed = false; clear.textContent = "Clear draft"; }, 4000);
        return;
      }
      ctx.sendToBackend({ type: "book_clear" });
    });
    foot.append(create, clear);
    draftView.append(totalEl, act, foot, err);
    upTotal();
  }

  function renderDraftView() {
    draftView.replaceChildren();
    const tabDefs = [
      ["card", "Card", settings.cardMaker !== false],
      ["book", "Lorebook", settings.bookMaker !== false],
      ["persona", "Persona", settings.personaMaker !== false],
    ].filter((t) => t[2]);
    if (tabDefs.length && !tabDefs.some((t) => t[0] === draftTab)) draftTab = tabDefs[0][0];
    if (tabDefs.length > 1) {
      const tabs = el("div", "cp-tabs");
      for (const [id, label] of tabDefs) {
        const b = el("button", "cp-tab" + (draftTab === id ? " on" : ""), label);
        b.addEventListener("click", () => { draftTab = id; renderDraftView(); });
        tabs.appendChild(b);
      }
      draftView.appendChild(tabs);
    }
    linkRefs.card = linkRefs.book = linkRefs.persona = null;
    if (draftTab === "book") {
      renderBookPanel();
      return;
    }
    if (draftTab === "persona") {
      renderPersonaPanel();
      return;
    }
    const f = (draft && draft.fields) || {};
    const created = draft && draft.created;

    const head = el("div", "cp-row");
    const tpl = el("select", "cp-sel");
    tpl.style.width = "180px";
    tpl.title = "Template Danny follows when drafting";
    for (const [v, t] of [["oc", "Character (OC)"], ["ip", "Known character (IP)"], ["rpg", "Scenario / RPG"]]) {
      const o = el("option", "", t);
      o.value = v;
      tpl.appendChild(o);
    }
    tpl.value = settings.cardTemplate || "oc";
    tpl.addEventListener("change", () => {
      settings.cardTemplate = tpl.value;
      saveSettings();
      syncSettingsUI();
    });
    head.append(el("span", "cp-sec-name", "Card draft"), tpl);
    draftView.appendChild(head);

    if (created) {
      draftView.appendChild(
        linkBar("card", created.name, {
          noun: "card", save: "card_save", detach: "card_detach", canDelete: created.owned !== false,
          reload: () => rpc({ type: "card_reload" }),
          del: { type: "card_undo" },
        }),
      );
    }

    if (draft && draft.base) {
      const vb = el("div", "cp-vbase");
      const rm = el("button", "cp-btn", "Remove");
      rm.style.cssText = "height:24px;padding:0 8px;font-size:11px;";
      rm.title = "Stop using this card as the base (keeps your draft)";
      rm.addEventListener("click", () => ctx.sendToBackend({ type: "draft_variant", id: "" }));
      vb.append(el("span", "cp-sec-name", "Variant of " + draft.base.name), rm);
      draftView.appendChild(vb);
    }

    if (!draftHasContent()) {
      const empty = el("div", "cp-empty");
      const ico = el("span", "cp-ico");
      ico.innerHTML = svg(ICONS.idcard, 30);
      const isVar = !!(draft && draft.base);
      const make = textBtn(isVar ? "Draft the variant" : "Draft a card from this chat", true, requestCardDraft);
      empty.append(
        ico,
        el("div", "cp-empty-title", "No draft yet"),
        el(
          "div",
          "cp-empty-hint",
          isVar
            ? "Tell Danny what to change (like \u201cAU where he's a vampire\u201d), then draft. Everything else stays as in the base card."
            : "Chat about your character, then draft a card. Danny's draft shows up here so you can edit it before creating the card.",
        ),
        make,
      );
      if (!isVar) {
        empty.appendChild(
          textBtn("Open an existing card\u2026", false, () => openPicker("card", "edit")),
        );
        empty.appendChild(
          textBtn(variantOpen ? "Cancel" : "Make a variant of a card\u2026", false, () => {
            variantOpen = !variantOpen;
            renderDraftView();
            if (variantOpen) loadCardChoices(false).then(() => { if (variantOpen) renderDraftView(); });
          }),
        );
        if (variantOpen) {
          const sel = el("select", "cp-sel");
          const ph = el("option", "", cardChoices.length ? "Pick a card\u2026" : "Loading cards\u2026");
          ph.value = "";
          sel.appendChild(ph);
          for (const c of cardChoices) {
            const o = el("option", "", c.name);
            o.value = c.id;
            sel.appendChild(o);
          }
          sel.value = variantPick;
          const go = textBtn("Start variant", true, () => {
            if (!variantPick) return;
            ctx.sendToBackend({ type: "draft_variant", id: variantPick });
            variantOpen = false;
            variantPick = "";
          });
          go.disabled = !variantPick;
          sel.addEventListener("change", () => {
            variantPick = sel.value;
            go.disabled = !variantPick;
          });
          empty.append(sel, go);
        }
      }
      draftView.appendChild(empty);
      return;
    }

    const perm = est(f.description || "") + est(f.scenario || "");
    let total = 0;
    for (const k of FIELD_ORDER) total += est(f[k] || "");
    const sum = el(
      "div",
      "cp-dim",
      `~${fmt(total)} tokens in all · ~${fmt(perm)} sent with every message (description + scenario)`,
    );
    sum.style.whiteSpace = "normal";
    draftView.appendChild(sum);

    for (const k of FIELD_ORDER) {
      const blk = el("div", "cp-fblk");
      const tk = el("span", "", "~" + fmt(est(f[k] || "")));
      const hd = el("div", "cp-fhead");
      hd.append(el("span", "", FIELD_LABELS[k]), tk);
      const single = k === "name" || k === "tags";
      const inp = single ? el("input", "cp-field") : el("textarea", "cp-edit");
      if (single) inp.style.flex = "none";
      else inp.style.minHeight = k === "description" ? "260px" : k === "first_message" ? "160px" : "80px";
      inp.value = f[k] || "";
      inp.addEventListener("input", () => { tk.textContent = "~" + fmt(est(inp.value)); });
      inp.addEventListener("change", () => ctx.sendToBackend({ type: "draft_set", field: k, value: inp.value }));
      blk.append(hd, inp);
      draftView.appendChild(blk);
    }

    if (draftMsg) {
      const m = el("div", "cp-dim", draftMsg);
      m.style.whiteSpace = "normal";
      draftView.appendChild(m);
    }

    if (draftConfirm) {
      const box = el("div", "cp-confirm");
      const text =
        draftConfirm === "create"
          ? `This will create a new character card “${(f.name || "").trim() || "Untitled"}” in your library, tagged danny-copilot.`
          : draftConfirm === "undo"
            ? `This deletes “${created ? created.name : "the card"}” from your library, only while it still has the danny-copilot tag. Any chats using it would lose their card.`
            : "Clear the whole draft? This can't be undone.";
      box.appendChild(el("div", "", text));
      const row = el("div", "cp-card-actions");
      const cancel = textBtn("Cancel", false, () => { draftConfirm = false; renderDraftView(); });
      const label = draftConfirm === "create" ? "Create card" : draftConfirm === "undo" ? "Delete card" : "Clear draft";
      const go = textBtn(label, true, async () => {
        const kind = draftConfirm;
        go.disabled = true;
        cancel.disabled = true;
        if (kind === "clear") {
          ctx.sendToBackend({ type: "draft_clear" });
          draftConfirm = false;
          draftMsg = "";
          renderDraftView();
          return;
        }
        const r = await rpc({ type: kind === "create" ? "card_create" : "card_undo" });
        draftConfirm = false;
        draftMsg =
          r && r.ok
            ? kind === "create"
              ? `Created “${r.name}”. Find it in your characters, tagged danny-copilot.`
              : "Card deleted."
            : "Couldn't do that: " + ((r && r.error) || "unknown error");
        renderDraftView();
      });
      row.append(go, cancel);
      box.appendChild(row);
      draftView.appendChild(box);
    } else {
      if (draft && draft.fields && String(draft.fields.description || "").trim()) {
        const tg = el("div", "cp-tighten");
        const go = textBtn("Tighten draft", false, requestTighten);
        go.title = "Ask Danny to cut repeats and filler from the draft";
        const lab = el("span", "cp-dim", `Cut ~${settings.tightenPct || 30}%`);
        const rng = el("input");
        rng.type = "range";
        rng.min = "10";
        rng.max = "60";
        rng.step = "5";
        rng.value = String(settings.tightenPct || 30);
        rng.addEventListener("input", () => {
          lab.textContent = `Cut ~${rng.value}%`;
        });
        rng.addEventListener("change", () => {
          settings.tightenPct = Number(rng.value);
          saveSettings();
        });
        tg.append(go, rng, lab);
        draftView.appendChild(tg);
      }
      const area = el("div", "cp-card-actions");
      area.appendChild(
        textBtn(created ? "Save as a new card" : "Create card", !created, () => { draftConfirm = "create"; renderDraftView(); }),
      );
      area.appendChild(textBtn("Draft again from chat", false, requestCardDraft));
      if (created) {
        area.appendChild(
          textBtn("Use as example", false, () => {
            const tplId = settings.cardTemplate || "oc";
            const keep = exampleIds(tplId).filter((x) => x !== created.id);
            settings.cardExamples = { ...(settings.cardExamples || {}), [tplId]: [...keep, created.id].slice(-3) };
            saveSettings();
            renderExampleSelect();
            draftMsg = `“${created.name}” is now one of Danny's style examples for this template.`;
            renderDraftView();
            loadCardChoices(true);
          }),
        );
      }
      if (created) {
        area.appendChild(
          textBtn("Make a variant", false, () => ctx.sendToBackend({ type: "draft_variant", id: created.id })),
        );
      }
      area.appendChild(textBtn("Clear draft", false, () => { draftConfirm = "clear"; renderDraftView(); }));
      draftView.appendChild(area);
    }
  }

  function setDraftOpen(v) {
    if (v && ctxOpen && !(full && fullBoth)) setCtxOpen(false);
    draftOpen = v;
    draftView.classList.toggle("open", v);
    if (v) {
      draftConfirm = false;
      draftMsg = "";
      renderDraftView();
    }
    updateCardBtn();
    syncLog();
    if (full) updateSide();
  }

  cardBtn.addEventListener("click", () => setDraftOpen(!draftOpen));
  updateCardBtn();

  // ---------- fullscreen ----------
  let full = false;
  let fullWide = false;
  let autoCtx = false;
  let autoDraft = false;
  let fullBoth = false;

  function updateSide() {
    const wide = full && fullWide;
    const openR = draftOpen || (!fullBoth && ctxOpen);
    const showR = wide && openR;
    const showL = wide && fullBoth && ctxOpen;
    side.classList.toggle("show", showR);
    sideL.classList.toggle("show", showL);
    root.classList.toggle("showr", showR);
    root.classList.toggle("showl", showL);
  }

  function applyPanels() {
    if (settings.panelL > 0) root.style.setProperty("--lwu", settings.panelL + "px");
    else root.style.removeProperty("--lwu");
    if (settings.panelR > 0) root.style.setProperty("--rwu", settings.panelR + "px");
    else root.style.removeProperty("--rwu");
  }

  const rzL = el("div", "cp-rz cp-rzL");
  const rzR = el("div", "cp-rz cp-rzR");
  rzL.title = rzR.title = "Drag to resize (double-click to reset)";
  root.append(rzL, rzR);
  function bindResizer(h, left) {
    h.addEventListener("pointerdown", (ev) => {
      ev.preventDefault();
      const panel = left ? sideL : side;
      const startX = ev.clientX;
      const startW = panel.getBoundingClientRect().width;
      let nw = 0;
      h.setPointerCapture(ev.pointerId);
      h.classList.add("drag");
      document.body.style.userSelect = "none";
      const move = (e2) => {
        const dx = e2.clientX - startX;
        const w = left ? startW + dx : startW - dx;
        nw = Math.max(280, Math.min(Math.round(window.innerWidth * 0.42), Math.round(w)));
        root.style.setProperty(left ? "--lwu" : "--rwu", nw + "px");
      };
      const up = () => {
        h.removeEventListener("pointermove", move);
        h.removeEventListener("pointerup", up);
        h.removeEventListener("pointercancel", up);
        h.classList.remove("drag");
        document.body.style.userSelect = "";
        if (nw) {
          settings[left ? "panelL" : "panelR"] = nw;
          saveSettings();
        }
      };
      h.addEventListener("pointermove", move);
      h.addEventListener("pointerup", up);
      h.addEventListener("pointercancel", up);
    });
    h.addEventListener("dblclick", () => {
      settings[left ? "panelL" : "panelR"] = 0;
      applyPanels();
      saveSettings();
    });
  }
  bindResizer(rzL, true);
  bindResizer(rzR, false);

  function layoutFull() {
    if (!full) return;
    fullWide = window.innerWidth >= 1000;
    fullBoth = fullWide && window.innerWidth >= 1450;
    root.classList.toggle("wide", fullWide);
    if (fullBoth) {
      sideL.append(ctxView);
      side.append(draftView);
    } else if (fullWide) {
      side.append(ctxView, draftView);
    } else {
      root.insertBefore(ctxView, bottomGroup);
      root.insertBefore(draftView, bottomGroup);
    }
    syncLog();
    updateSide();
  }

  function setFull(v) {
    if (v === full) return;
    if (v) {
      full = true;
      document.body.appendChild(root);
      root.classList.add("cp-full");
      layoutFull();
      if (fullBoth) {
        if (!ctxOpen) {
          autoCtx = true;
          setCtxOpen(true);
        }
        if (!draftOpen && settings.cardMaker !== false) {
          autoDraft = true;
          setDraftOpen(true);
        }
      } else if (fullWide && !ctxOpen) {
        autoCtx = true;
        setCtxOpen(true);
      }
    } else {
      if (autoCtx) {
        autoCtx = false;
        setCtxOpen(false);
      }
      if (autoDraft) {
        autoDraft = false;
        setDraftOpen(false);
      }
      full = false;
      fullWide = false;
      fullBoth = false;
      root.classList.remove("cp-full", "wide", "showl", "showr");
      side.classList.remove("show");
      sideL.classList.remove("show");
      tab.root.appendChild(root);
      root.insertBefore(ctxView, bottomGroup);
      root.insertBefore(draftView, bottomGroup);
      syncLog();
    }
    fullBtn.innerHTML = svg(full ? ICONS.minimize : ICONS.maximize, 16);
    fullBtn.title = full ? "Exit fullscreen (Esc)" : "Fullscreen";
    fullBtn.classList.toggle("on", full);
    scrollSoon();
  }

  fullBtn.addEventListener("click", () => setFull(!full));
  const onKey = (e) => {
    if (e.altKey && !e.ctrlKey && !e.metaKey && (full || root.contains(document.activeElement))) {
      const act = {
        KeyF: () => setFull(!full),
        KeyX: () => ctxBtn.click(),
        KeyD: () => { if (!cardBtn.disabled && cardBtn.style.display !== "none") cardBtn.click(); },
        Comma: () => setSettingsOpen(!setModal.classList.contains("open")),
        KeyB: () => scrollToBottom(),
      }[e.code];
      if (act) {
        e.preventDefault();
        act();
        return;
      }
    }
    if (e.key !== "Escape") return;
    if (attachMenu.classList.contains("open")) {
      attachMenu.classList.remove("open");
      return;
    }
    if (pickModal.classList.contains("open")) {
      closePicker();
      return;
    }
    if (setModal.classList.contains("open")) {
      setSettingsOpen(false);
      return;
    }
    if (!full) return;
    const t = e.target;
    if (t && (t.tagName === "TEXTAREA" || t.tagName === "INPUT" || t.tagName === "SELECT")) return;
    setFull(false);
  };
  const onResize = () => layoutFull();
  document.addEventListener("keydown", onKey);
  window.addEventListener("resize", onResize);


  // ---------- open at the bottom ----------
  // Scrolls the log, and also the drawer when the drawer (not the log) is what scrolls.
  function scrollToBottom() {
    log.scrollTop = log.scrollHeight;
    let p = root.parentElement;
    while (p && p !== document.body && p !== document.documentElement) {
      const oy = getComputedStyle(p).overflowY;
      if ((oy === "auto" || oy === "scroll") && p.scrollHeight > p.clientHeight + 1) {
        p.scrollTop = p.scrollHeight;
        break;
      }
      p = p.parentElement;
    }
  }

  function getScroller() {
    if (log.scrollHeight > log.clientHeight + 1) return log;
    let p = root.parentElement;
    while (p && p !== document.body && p !== document.documentElement) {
      const oy = getComputedStyle(p).overflowY;
      if ((oy === "auto" || oy === "scroll") && p.scrollHeight > p.clientHeight + 1) return p;
      p = p.parentElement;
    }
    return document.scrollingElement || log;
  }
  function updateToBottom() {
    const sc = getScroller();
    toBottom.classList.toggle("show", sc.scrollHeight - sc.scrollTop - sc.clientHeight > 240);
  }
  const onAnyScroll = (e) => {
    const t = e.target;
    if (t === log || t === document || (t && t.contains && t.contains(root))) updateToBottom();
  };
  document.addEventListener("scroll", onAnyScroll, true);
  toBottom.addEventListener("click", () => {
    scrollToBottom();
    toBottom.classList.remove("show");
  });

  function scrollSoon() {
    requestAnimationFrame(() => {
      scrollToBottom();
      requestAnimationFrame(scrollToBottom);
    });
    setTimeout(scrollToBottom, 150);
  }

  // If Copilot isn't on screen yet (drawer closed), wait until it becomes visible, then jump to the bottom.
  let pendingBottom = true;
  const bottomObserver =
    typeof IntersectionObserver === "function"
      ? new IntersectionObserver((entries) => {
          if (pendingBottom && entries.some((e) => e.isIntersecting)) {
            pendingBottom = false;
            scrollSoon();
          }
        })
      : null;
  if (bottomObserver) bottomObserver.observe(root);

  function wantBottom() {
    if (full || root.offsetParent !== null) {
      pendingBottom = false;
      scrollSoon();
    } else {
      pendingBottom = true;
    }
  }

  // ---------- sessions ----------
  async function openChatSettings() {
    const cur = sessions.list.find((x) => x.id === sessions.active);
    if (!cur) return;
    await loadCardChoices(false);
    const cfg = { ...(cur.cfg || {}) };
    let pin = !!cur.pin;
    csBody.replaceChildren();

    const field = (label, node) => {
      const row = el("label", "cp-csrow");
      row.append(el("span", "cp-slabel", label), node);
      csBody.appendChild(row);
      return node;
    };
    const select = (options, value) => {
      const node = el("select", "cp-sel");
      for (const [v, text] of options) {
        const o = el("option", "", text);
        o.value = v;
        node.appendChild(o);
      }
      node.value = value;
      return node;
    };
    const copied = (source) => [...source.options].map((o) => [o.value, o.textContent]);

    const name = el("input", "cp-field");
    name.value = cur.name;
    name.maxLength = 60;
    field("Name", name);

    const readOptions = [["", "Same as the mode selector"], ["general", "Nothing (general chat)"], ["chat", "The open chat"]];
    const cards = cardChoices.slice();
    if (cfg.cardId && !cards.some((c) => c.id === cfg.cardId)) cards.push({ id: cfg.cardId, name: cfg.cardName || "Linked card" });
    for (const c of cards) readOptions.push(["card:" + c.id, "Card: " + c.name]);
    const reads = field("Reads from", select(readOptions, cfg.reads === "card" ? "card:" + cfg.cardId : cfg.reads || ""));
    csBody.appendChild(el("div", "cp-dim", "A linked card brings its lorebook too. Your conversation here stays as it is."));

    const usual = (list) => [["", "Usual"], ...list.filter(([v]) => v !== "")];
    const conn = field("Connection", select(usual(copied(connSelect)), cfg.connectionId || ""));
    const voice = field("Voice", select([["", "Usual"], ["default", "Default"], ...Object.entries(defaultVoices).filter(([id]) => id !== "default").map(([id, v]) => [id, v.name])], cfg.voice || ""));
    const len = field("Reply length", select([["", "Usual"], ...copied(lenSelect)], cfg.length || ""));

    const prompts = (settings.customPrompts || []).filter((p) => p.on);
    const boxes = [];
    if (prompts.length) {
      csBody.appendChild(el("div", "cp-slabel", "Custom prompts in this chat"));
      for (const p of prompts) {
        const row = el("label", "cp-check");
        const cb = el("input");
        cb.type = "checkbox";
        cb.checked = !(cfg.offPrompts || []).includes(p.id);
        row.append(cb, el("span", "", p.name || "Untitled"));
        csBody.appendChild(row);
        boxes.push([p.id, cb]);
      }
    }

    const pinRow = el("label", "cp-check");
    const pinCb = el("input");
    pinCb.type = "checkbox";
    pinCb.checked = pin;
    pinRow.append(pinCb, el("span", "", "Pin to the top of the list"));
    csBody.appendChild(pinRow);

    const save = textBtn("Save", true, () => {
      const v = reads.value;
      const card = v.startsWith("card:") ? cards.find((c) => "card:" + c.id === v) : null;
      ctx.sendToBackend({
        type: "session_cfg",
        sid: cur.id,
        name: name.value,
        pin: pinCb.checked,
        cfg: {
          reads: card ? "card" : v,
          cardId: card ? card.id : "",
          cardName: card ? card.name : "",
          connectionId: conn.value,
          voice: voice.value,
          length: len.value,
          offPrompts: boxes.filter(([, cb]) => !cb.checked).map(([id]) => id),
        },
      });
      closeChatSettings();
    });

    let armed = false;
    const clear = textBtn("Clear messages", false, () => {
      if (!armed) {
        armed = true;
        clear.textContent = "Click again to clear";
        return;
      }
      ctx.sendToBackend({ type: "session_clear", sid: cur.id });
      closeChatSettings();
    });
    const dupe = textBtn("Duplicate", false, () => {
      ctx.sendToBackend({ type: "session_duplicate", sid: cur.id });
      closeChatSettings();
    });
    const exp = textBtn("Export", false, () => {
      const text = history.map((m) => `${m.role === "user" ? "You" : "Marginalia"}:\n${m.content}`).join("\n\n");
      const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
      const a = el("a");
      a.href = url;
      a.download = (cur.name.replace(/[\\/:*?"<>|]+/g, "-") || "chat") + ".txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    clear.disabled = dupe.disabled = busy;

    const row = el("div", "cp-card-actions");
    row.append(save, dupe, exp, clear);
    csBody.appendChild(row);
    csModal.classList.add("open");
  }

  function renderSessionSelect() {
    sessSelect.replaceChildren();
    for (const s of sessions.list) {
      const o = el("option", "", (s.pin ? "\u{1F4CC} " : "") + s.name);
      o.value = s.id;
      sessSelect.appendChild(o);
    }
    if (sessions.active) sessSelect.value = sessions.active;
  }

  sessSelect.addEventListener("change", () => {
    ctx.sendToBackend({ type: "session_switch", sid: sessSelect.value });
  });
  newBtn.addEventListener("click", () => ctx.sendToBackend({ type: "session_new" }));

  function startRename() {
    const cur = sessions.list.find((s) => s.id === sessions.active);
    if (!cur) return;
    renameInput.value = cur.name;
    sessSelect.style.display = "none";
    renameInput.style.display = "";
    renameInput.focus();
    renameInput.select();
  }
  function endRename(save) {
    if (renameInput.style.display === "none") return;
    const v = renameInput.value.trim();
    renameInput.style.display = "none";
    sessSelect.style.display = "";
    if (save && v) ctx.sendToBackend({ type: "session_rename", sid: sessions.active, name: v });
  }
  renBtn.addEventListener("click", startRename);
  renameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); endRename(true); }
    else if (e.key === "Escape") { e.preventDefault(); endRename(false); }
  });
  renameInput.addEventListener("blur", () => endRename(true));

  function disarmDelete() {
    delArmed = false;
    clearTimeout(delTimer);
    delBtn.classList.remove("on");
    delBtn.title = "Delete session";
  }

  delBtn.addEventListener("click", () => {
    if (busy) return;
    if (!delArmed) {
      delArmed = true;
      delBtn.classList.add("on");
      delBtn.title = "Click again to delete this session";
      delTimer = setTimeout(disarmDelete, 2500);
      return;
    }
    disarmDelete();
    if (sessions.list.length <= 1) {
      history = [];
      renderHistory();
    }
    ctx.sendToBackend({ type: "session_delete", sid: sessions.active });
  });

  // ---------- context view ----------
  function requestPreview() {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(() => ctx.sendToBackend({ type: "context_preview", msgLimit }), 150);
  }

  function convoText() {
    return history.slice(-40).map((m) => `[${m.role}] ${m.content}`).join("\n\n");
  }

  function totalTokens() {
    let total = 0;
    for (const s of ctxSections || []) total += est(s.text);
    total += ctxImgTokens;
    total += est(convoText());
    return total;
  }

  function updateReadout() {
    readout.textContent = ctxSections
      ? `~${fmt(totalTokens())} tkns · ${history.length} msgs`
      : `${history.length} msgs`;
  }

  function secEl(it, total) {
    const t = est(it.text);
    const sec = el("div", "cp-sec");
    const top = el("div", "cp-sec-top");
    top.append(el("span", "cp-sec-name", it.label), el("span", "cp-dim", "~" + fmt(t)));
    const meter = el("div", "cp-meter");
    const fill = el("div", "cp-meter-fill");
    fill.style.width = (total ? Math.max(2, Math.round((t / total) * 100)) : 0) + "%";
    meter.appendChild(fill);
    sec.append(top, meter);
    if (openIds.has(it.id)) {
      const pre = el("pre", "cp-pre");
      pre.textContent = it.text;
      sec.appendChild(pre);
    }
    sec.addEventListener("click", (e) => {
      if (e.target.closest(".cp-pre")) return;
      if (openIds.has(it.id)) openIds.delete(it.id);
      else openIds.add(it.id);
      renderContextView();
    });
    return sec;
  }

  async function loadBookChoices(force) {
    if (!force && bookChoices.length && Date.now() - bookChoicesAt < 60000) return;
    const r = await rpc({ type: "book_list" });
    if (r && r.ok) {
      bookChoices = r.books || [];
      bookChoicesAt = Date.now();
      if (ctxOpen && ctxGeneral) renderContextView();
    }
  }

  // General chat has no roleplay chat, so lorebooks are attached to the Copilot session instead
  function generalLoreEl() {
    const g = ctxGeneral;
    const box = el("div", "cp-lore");
    const head = el("div", "cp-lore-head");
    head.appendChild(el("span", "cp-sec-name", "Lorebooks for this chat"));
    box.appendChild(head);

    if (g.off) {
      const n = el("div", "cp-dim", "Turn on “Include triggered lorebook entries” in ⚙ so Danny can read them.");
      n.style.whiteSpace = "normal";
      box.appendChild(n);
    }

    if (g.books.length) {
      const chips = el("div", "cp-chips");
      for (const b of g.books) {
        const chip = el("div", "cp-chip");
        chip.appendChild(el("span", "cp-chip-name", b.name));
        chip.appendChild(actBtn(ICONS.x, "Detach", () => ctx.sendToBackend({ type: "gbook_detach", id: b.id })));
        chips.appendChild(chip);
      }
      box.appendChild(chips);
    }

    const sel = el("select", "cp-sel");
    sel.style.width = "100%";
    const first = el("option", "", bookChoices.length ? "Attach a lorebook…" : "Loading lorebooks…");
    first.value = "";
    sel.appendChild(first);
    for (const b of bookChoices) {
      if (g.books.some((x) => x.id === b.id)) continue;
      const o = el("option", "", b.name);
      o.value = b.id;
      sel.appendChild(o);
    }
    sel.addEventListener("change", () => {
      if (sel.value) ctx.sendToBackend({ type: "gbook_attach", id: sel.value });
    });
    box.appendChild(sel);

    const lab = el("label", "cp-check");
    const cb = el("input");
    cb.type = "checkbox";
    cb.checked = !!g.all;
    cb.addEventListener("change", () => ctx.sendToBackend({ type: "gbook_all", on: cb.checked }));
    lab.append(cb, el("span", "", "Include every entry (ignore keywords)"));
    box.appendChild(lab);

    const hint = el(
      "div",
      "cp-dim",
      g.books.length
        ? "Entries are read when their keywords appear in this conversation. Tick, untick or pin entries below."
        : "Attach a lorebook, then choose which of its entries Danny can read.",
    );
    hint.style.whiteSpace = "normal";
    box.appendChild(hint);
    return box;
  }

  // collapsible context group: chevron + click-to-toggle on the header, body hidden when closed
  function finishGroup(id, box, head, force) {
    const open = force || openGroups.has(id);
    head.classList.add("cp-ghead");
    const chev = el("span", "cp-chev" + (open ? "" : " closed"));
    chev.innerHTML = svg(ICONS.chevron, 14);
    head.prepend(chev);
    head.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      if (openGroups.has(id)) openGroups.delete(id);
      else openGroups.add(id);
      renderContextView();
    });
    if (!open) {
      while (box.lastChild !== head) box.removeChild(box.lastChild);
      box.classList.add("shut");
    }
    return box;
  }

  function loreGroupEl() {
    const box = el("div", "cp-lore");
    const head = el("div", "cp-lore-head");
    const inCount = ctxLore.filter((x) => x.state === "in" || x.state === "trimmed").length;
    const loreTok = ctxLore.filter((x) => x.state === "in" || x.state === "trimmed").reduce((a, x) => a + (x.tokens || 0), 0);
    head.append(el("span", "cp-sec-name", `Lorebook · ${inCount} of ${ctxLore.length}`), el("span", "cp-dim", "~" + fmt(loreTok)));
    for (const [label, action] of [["All", "all"], ["None", "none"]]) {
      const b = el("button", "cp-btn", label);
      b.style.cssText = "height:24px;padding:0 8px;font-size:11px;";
      b.title = action === "all" ? "Include every triggered entry" : "Exclude every triggered entry";
      b.addEventListener("click", () => ctx.sendToBackend({ type: "lore_bulk", action }));
      head.appendChild(b);
    }
    box.appendChild(head);
    const tools = el("div", "cp-loretools");
    const search = el("input", "cp-field");
    search.placeholder = "Search entries\u2026";
    search.value = loreQuery;
    const sort = el("select", "cp-sel");
    sort.title = "How entries are listed here. It doesn't change which ones fit the budget.";
    for (const [value, label] of [["original", "Original order"], ["az", "A\u2013Z"], ["size", "Biggest first"]]) {
      const o = el("option", "", label);
      o.value = value;
      sort.appendChild(o);
    }
    sort.value = settings.loreSort || "original";
    sort.addEventListener("change", () => {
      settings.loreSort = sort.value;
      loreScrollTop = 0;
      saveSettings();
      renderContextView();
    });
    tools.append(search, sort);
    box.appendChild(tools);
    const list = el("div", "cp-plist");
    const filterRows = () => {
      const q = loreQuery.trim().toLowerCase();
      for (const row of list.children) row.style.display = !q || row.dataset.name.includes(q) ? "" : "none";
    };
    search.addEventListener("input", () => {
      loreQuery = search.value;
      filterRows();
    });

    const shown = ctxLore.slice();
    if (settings.loreSort === "az") shown.sort((a, b) => a.key.localeCompare(b.key, undefined, { numeric: true, sensitivity: "base" }));
    if (settings.loreSort === "size") shown.sort((a, b) => (b.tokens || 0) - (a.tokens || 0));

    for (const x of shown) {
      const id = "lk:" + x.key;
      const item = el("div");
      const row = el("div", "cp-lrow" + (x.state === "over" || x.state === "off" || x.state === "idle" ? " dim" : ""));

      const cb = el("input");
      cb.type = "checkbox";
      cb.checked = !x.excluded;
      cb.addEventListener("click", (e) => e.stopPropagation());
      cb.addEventListener("change", () =>
        ctx.sendToBackend({ type: "lore_set", key: x.key, excluded: !cb.checked }));

      const pin = el("button", "cp-act" + (x.pinned ? " pinned" : ""));
      pin.innerHTML = svg(ICONS.pin, 14);
      pin.title = x.pinned ? "Unpin" : "Pin: always include this entry, even without a keyword match";
      pin.addEventListener("click", (e) => {
        e.stopPropagation();
        ctx.sendToBackend({ type: "lore_set", key: x.key, pinned: !x.pinned });
      });

      const tag =
        x.state === "over" ? "over budget" :
        x.state === "idle" ? "not triggered" :
        x.state === "off" ? "off" :
        x.state === "trimmed" ? "trimmed" : "~" + fmt(x.tokens);

      row.title = x.source ? "From the " + x.source + " lorebook" : "";
      row.append(cb, pin, el("span", "cp-sec-name", x.key), el("span", "cp-dim", tag));
      row.addEventListener("click", () => {
        if (openIds.has(id)) openIds.delete(id);
        else openIds.add(id);
        renderContextView();
      });
      item.appendChild(row);
      if (openIds.has(id)) {
        const pre = el("pre", "cp-pre");
        pre.textContent = x.text;
        item.appendChild(pre);
      }
      item.dataset.name = x.key.toLowerCase();
      list.appendChild(item);
    }
    filterRows();
    list.addEventListener("scroll", () => { loreScrollTop = list.scrollTop; });
    box.appendChild(list);
    requestAnimationFrame(() => { list.scrollTop = loreScrollTop; });
    return finishGroup("g:lore", box, head);
  }

  function pickGroupEl() {
    const m = ctxMsgs;
    const box = el("div", "cp-lore");
    const head = el("div", "cp-lore-head");
    const how = m.mode === "manual" ? "hand-picked" : "last " + settings.ctxCount;
    const msgTok = m.items.filter((x) => x.sel).reduce((a, x) => a + (x.tokens || 0), 0);
    const nameEl = el("span", "cp-sec-name", `Chat messages · ${m.selected} of ${m.total}`);
    nameEl.title = how;
    head.append(nameEl, el("span", "cp-dim", "~" + fmt(msgTok)));

    const mk = (label, title, fn, on) => {
      const b = el("button", "cp-btn" + (on ? " on" : ""), label);
      b.style.cssText = "height:24px;padding:0 8px;font-size:11px;";
      b.title = title;
      b.addEventListener("click", fn);
      return b;
    };
    head.append(
      mk("Auto", "Back to the last N messages (CTX slider)", () =>
        ctx.sendToBackend({ type: "pick_set", action: "auto" })),
      mk("None", "Deselect every message", () =>
        ctx.sendToBackend({ type: "pick_set", action: "none" })),
      mk("Range", "Tap a first and last message to select everything between", () => {
        rangeArmed = !rangeArmed;
        rangeStart = null;
        renderContextView();
      }, rangeArmed),
    );
    box.appendChild(head);

    if (rangeArmed) {
      box.appendChild(
        el("div", "cp-dim", rangeStart ? "Now tap the last message." : "Tap the first message of the range."),
      );
    }

    const list = el("div", "cp-plist");
    if (m.total > m.items.length) {
      const more = el("button", "cp-btn", `Show older (${m.total - m.items.length} more)`);
      more.style.cssText = "height:24px;font-size:11px;align-self:center;";
      more.addEventListener("click", () => {
        msgLimit += 60;
        requestPreview();
      });
      list.appendChild(more);
    }

    for (const x of m.items) {
      const row = el("div", "cp-prow" + (x.sel ? "" : " off") + (x.locked ? " locked" : "") + (rangeStart === x.id ? " start" : ""));
      const cb = el("input");
      cb.type = "checkbox";
      cb.checked = x.sel;
      cb.disabled = !!x.locked;
      if (x.locked) row.title = "Hidden in chat. Turn on \u201cRead hidden chat messages\u201d in settings to include it.";
      const tag = x.role === "user" ? "you" : x.role === "assistant" ? "ai" : "sys";
      row.append(
        cb,
        el("span", "cp-ptag", `${tag} #${x.i}${x.hidden ? " hidden" : ""}`),
        el("span", "cp-ptext", x.preview || "(empty)"),
        el("span", "cp-dim", "~" + fmt(x.tokens)),
      );
      row.addEventListener("click", () => {
        if (rangeArmed) {
          if (rangeStart === null) {
            rangeStart = x.id;
            renderContextView();
          } else {
            ctx.sendToBackend({ type: "pick_range", from: rangeStart, to: x.id });
            rangeArmed = false;
            rangeStart = null;
          }
          return;
        }
        if (!x.locked) ctx.sendToBackend({ type: "pick_toggle", id: x.id, on: !x.sel });
      });
      list.appendChild(row);
    }

    list.addEventListener("scroll", () => { pickScrollTop = list.scrollTop; });
    box.appendChild(list);
    requestAnimationFrame(() => {
      list.scrollTop = pickScrollTop === null ? list.scrollHeight : pickScrollTop;
    });
    return finishGroup("g:msgs", box, head, rangeArmed);
  }

  function renderContextView() {
    ctxView.replaceChildren();
    if (!ctxSections) {
      ctxView.appendChild(el("div", "cp-dim", "Loading…"));
      return;
    }

    const isLore = (s) => /^lore\d+$/.test(s.id);
    const isFile = (s) => /^file\d+$/.test(s.id);
    const allItems = ctxSections
      .filter((s) => !isLore(s) && s.id !== "chat")
      .map((s) => ({ id: s.id, label: s.label, text: s.text }));
    const items = allItems.filter((s) => !isFile(s));
    const attItems = allItems.filter(isFile);
    const convo = history.slice(-40);
    const total = totalTokens();

    {
      const winTok = settings.ctxWindow || 0;
      const defTok = items.reduce((a, it) => a + est(it.text), 0);
      const attTok = attItems.reduce((a, it) => a + est(it.text), 0);
      const loreTok = ctxSections.filter(isLore).reduce((a, x) => a + est(x.text), 0);
      const msgTok = ctxSections.filter((x) => x.id === "chat").reduce((a, x) => a + est(x.text), 0);
      const convoTok = est(convoText());
      const otherTok = Math.max(0, total - defTok - attTok - loreTok - msgTok - convoTok);
      const scale = Math.max(winTok, total) || 1;

      const box = el("div", "cp-budget");
      box.title = "Rough estimate of what gets sent with your next message";
      const topLine = el("div", "cp-budget-top");
      topLine.append(
        el("span", "cp-budget-num", "~" + fmt(total)),
        el(
          "span",
          "cp-dim",
          winTok ? `of ${fmt(winTok)} · ${Math.round((total / winTok) * 100)}% used` : "tokens with your next message",
        ),
      );
      const bar = el("div", "cp-tokbar" + (winTok && total > winTok ? " over" : ""));
      const segs = [
        ["Defaults", defTok, 1],
        ["Attached", attTok, 0.85],
        ["Lorebook", loreTok, 0.7],
        ["Messages", msgTok, 0.45],
        ["Conversation", convoTok, 0.25],
        ["Other", otherTok, 0.12],
      ].filter((x) => x[1] > 0);
      const legend = el("div", "cp-legend");
      for (const [name, tok, op] of segs) {
        const col = `color-mix(in srgb, var(--cp-primary) ${Math.round(op * 100)}%, transparent)`;
        const seg = el("span");
        seg.style.width = (tok / scale) * 100 + "%";
        seg.style.background = col;
        seg.title = `${name} ~${fmt(tok)}`;
        bar.appendChild(seg);
        const lg = el("span");
        const dot = el("i");
        dot.style.background = col;
        lg.append(dot, document.createTextNode(`${name} ${fmt(tok)}`));
        legend.appendChild(lg);
      }
      box.append(topLine, bar, legend);
      ctxView.appendChild(box);

      const warns = [];
      const infos = [];
      if (!ctxUseChat) infos.push("General mode: no chat context is included.");
      for (const n of ctxNotes) {
        const m = n.match(/(\d+) over the ~(\d+) token budget/);
        if (m) warns.push(`${m[1]} lorebook ${m[1] === "1" ? "entry is" : "entries are"} over the ${m[2]}-token budget`);
        if (/unavailable|no longer|Needs a vision|Turn on|No lorebook attached/.test(n)) warns.push(n);
        else infos.push(n);
      }
      for (const w of [...new Set(warns)]) ctxView.appendChild(el("div", "cp-warn", "\u26A0 " + w));
      if (infos.length) {
        const det = el("details", "cp-notes");
        det.appendChild(el("summary", "", "Details"));
        for (const n of infos) det.appendChild(el("div", "", n));
        ctxView.appendChild(det);
      }
    }

    if (items.length) {
      const dbox = el("div", "cp-lore");
      const dhead = el("div", "cp-lore-head");
      const dname = el("span", "cp-sec-name", "Defaults");
      dname.title = items.map((it) => it.label).join(", ");
      dhead.append(dname, el("span", "cp-dim", "~" + fmt(items.reduce((a, it) => a + est(it.text), 0))));
      dbox.appendChild(dhead);
      const dbody = el("div", "cp-gbody");
      for (const it of items) dbody.appendChild(secEl(it, total));
      dbox.appendChild(dbody);
      ctxView.appendChild(finishGroup("g:defaults", dbox, dhead));
    }
    if (attItems.length) {
      const abox = el("div", "cp-lore");
      const ahead = el("div", "cp-lore-head");
      ahead.append(
        el("span", "cp-sec-name", `Attached \u00B7 ${attItems.length}`),
        el("span", "cp-dim", "~" + fmt(attItems.reduce((a, it) => a + est(it.text), 0))),
      );
      abox.appendChild(ahead);
      const abody = el("div", "cp-gbody");
      for (const it of attItems) abody.appendChild(secEl(it, total));
      abox.appendChild(abody);
      ctxView.appendChild(finishGroup("g:attached", abox, ahead));
    }
    if (ctxGeneral) ctxView.appendChild(generalLoreEl());
    if (ctxOwn && ctxChat) {
      const bar = el("div", "cp-ownctx");
      bar.appendChild(el("span", "cp-dim", "This chat has its own context settings"));
      for (const [label, type, title] of [
        ["Make default", "ctx_default", "Use these for new chats and any chat without its own"],
        ["Reset", "ctx_reset", "Go back to the default context settings"],
      ]) {
        const b = el("button", "cp-btn", label);
        b.title = title;
        b.addEventListener("click", () => ctx.sendToBackend({ type, ctxChat }));
        bar.appendChild(b);
      }
      ctxView.appendChild(bar);
    }
    if (ctxLore.length) ctxView.appendChild(loreGroupEl());
    if (ctxMsgs) ctxView.appendChild(pickGroupEl());
    if (convo.length) {
      ctxView.appendChild(
        secEl({ id: "convo", label: `Marginalia conversation (${convo.length})`, text: convoText() }, total),
      );
    }
  }

  function syncLog() {
    log.style.display = (ctxOpen || draftOpen) && !(full && fullWide) ? "none" : "";
  }

  function setCtxOpen(v) {
    if (v && draftOpen && !(full && fullBoth)) setDraftOpen(false);
    ctxOpen = v;
    ctxView.classList.toggle("open", v);
    ctxBtn.classList.toggle("on", v);
    if (v) {
      pickScrollTop = null;
      loreScrollTop = 0;
      rangeArmed = false;
      rangeStart = null;
      requestPreview();
      renderContextView();
    }
    syncLog();
    if (full) updateSide();
  }

  ctxBtn.addEventListener("click", () => setCtxOpen(!ctxOpen));

  // ---------- settings ----------
  function saveSettings(all) {
    ctx.sendToBackend({ type: "save_settings", settings, ctxChat, all: all === true });
    requestPreview();
  }

  function syncSettingsUI() {
    modeSelect.value = settings.mode;
    renderExampleSelect();
    renderCustomPrompts();
    ctxNum.value = String(settings.ctxCount);
    ctxRange.value = String(Math.min(50, settings.ctxCount));
    cardCb.checked = !!settings.includeCard;
    personaCb.checked = !!settings.includePersona;
    loreCb.checked = !!settings.includeLore;
    budgetNum.value = String(settings.loreBudget);
    windowNum.value = settings.ctxWindow ? String(settings.ctxWindow) : "";
    fontSelect.value = settings.fontSize || "medium";
    root.dataset.fs = settings.fontSize || "medium";
    applyPanels();
    lenSelect.value = settings.length || "auto";
    promptTa.value = settings.systemPrompt || defaultSystem;
    propCb.checked = settings.proposals !== false;
    editCb.checked = settings.chatEdits !== false;
    hiddenCb.checked = settings.readHidden === true;
    mkCb.checked = settings.cardMaker !== false;
    bookCb.checked = settings.bookMaker !== false;
    personaMakerCb.checked = settings.personaMaker !== false;
    autoCb.checked = settings.autoSave === true;
    tplSelect.value = settings.cardTemplate || "oc";
    renderExampleSelect();
    notesTa.value = settings.cardNotes || "";
    updateCardBtn();
  }

  function commitCtx(n) {
    settings.ctxCount = Math.max(0, Math.min(200, Math.floor(Number(n) || 0)));
    ctxNum.value = String(settings.ctxCount);
    ctxRange.value = String(Math.min(50, settings.ctxCount));
    saveSettings();
  }

  function setSettingsOpen(open) {
    setModal.classList.toggle("open", open);
    settingsBtn.classList.toggle("on", open);
    if (open) loadCardChoices(false);
  }
  settingsBtn.addEventListener("click", () => setSettingsOpen(!setModal.classList.contains("open")));
  setClose.addEventListener("click", () => setSettingsOpen(false));
  setModal.addEventListener("mousedown", (e) => {
    if (e.target === setModal) setSettingsOpen(false);
  });
  modeSelect.addEventListener("change", () => {
    settings.mode = modeSelect.value;
    saveSettings();
    ctx.sendToBackend({ type: "init" });
  });
  connSelect.addEventListener("change", () => {
    settings.connectionId = connSelect.value;
    saveSettings();
  });
  windowNum.addEventListener("change", () => {
    const n = Math.floor(Number(windowNum.value) || 0);
    settings.ctxWindow = n <= 0 ? 0 : Math.max(2000, Math.min(2000000, n));
    windowNum.value = settings.ctxWindow ? String(settings.ctxWindow) : "";
    saveSettings();
    if (ctxSections) renderContextView();
  });
  fontSelect.addEventListener("change", () => {
    settings.fontSize = fontSelect.value;
    root.dataset.fs = settings.fontSize;
    saveSettings();
  });
  let resetTimer = null;
  resetAll.addEventListener("click", () => {
    if (!resetTimer) {
      resetAll.textContent = "Click again to confirm";
      resetTimer = setTimeout(() => {
        resetTimer = null;
        resetAll.textContent = "Reset all settings";
      }, 4000);
      return;
    }
    clearTimeout(resetTimer);
    resetTimer = null;
    resetAll.textContent = "Reset all settings";
    settings = { ...JSON.parse(JSON.stringify(BASE_SETTINGS)), connectionId: settings.connectionId, mode: settings.mode, customPrompts: settings.customPrompts || [] };
    saveSettings(true);
    syncSettingsUI();
    syncVoiceUI();
    renderDraftView();
  });
  lenSelect.addEventListener("change", () => {
    settings.length = lenSelect.value;
    saveSettings();
  });
  ctxRange.addEventListener("input", () => { ctxNum.value = ctxRange.value; });
  ctxRange.addEventListener("change", () => commitCtx(ctxRange.value));
  ctxNum.addEventListener("change", () => commitCtx(ctxNum.value));
  cardCb.addEventListener("change", () => { settings.includeCard = cardCb.checked; saveSettings(); });
  personaCb.addEventListener("change", () => { settings.includePersona = personaCb.checked; saveSettings(); });
  propCb.addEventListener("change", () => { settings.proposals = propCb.checked; saveSettings(); });
  hiddenCb.addEventListener("change", () => { settings.readHidden = hiddenCb.checked; saveSettings(); });
  editCb.addEventListener("change", () => { settings.chatEdits = editCb.checked; saveSettings(); });
  mkCb.addEventListener("change", () => { settings.cardMaker = mkCb.checked; saveSettings(); updateCardBtn(); });
  bookCb.addEventListener("change", () => { settings.bookMaker = bookCb.checked; saveSettings(); renderDraftView(); });
  personaMakerCb.addEventListener("change", () => { settings.personaMaker = personaMakerCb.checked; saveSettings(); updateCardBtn(); renderDraftView(); });
  autoCb.addEventListener("change", () => { settings.autoSave = autoCb.checked; saveSettings(); refreshLinkStatus(); });
  tplSelect.addEventListener("change", () => { settings.cardTemplate = tplSelect.value; saveSettings(); renderExampleSelect(); });
  notesTa.addEventListener("change", () => { settings.cardNotes = notesTa.value.trim(); saveSettings(); });
  loreCb.addEventListener("change", () => { settings.includeLore = loreCb.checked; saveSettings(); });
  budgetNum.addEventListener("change", () => {
    settings.loreBudget = Math.max(200, Math.min(1000000, Math.floor(Number(budgetNum.value) || 1500)));
    budgetNum.value = String(settings.loreBudget);
    saveSettings();
  });
  promptTa.addEventListener("change", () => {
    const v = promptTa.value.trim();
    settings.systemPrompt = v === defaultSystem.trim() ? "" : v;
    saveSettings();
  });
  resetBtn.addEventListener("click", () => {
    settings.systemPrompt = "";
    promptTa.value = defaultSystem;
    saveSettings();
  });

  // ---------- assistant voice ----------
  function updatePlaceholder() {
    const dv = defaultVoices[settings.voice];
    const name = dv ? dv.name : "Marginalia";
    input.placeholder =
      !hasChat ? `Ask ${name} anything…` : `Ask ${name} about the roleplay…`;
  }

  function renderVoiceOptions() {
    voiceSelect.replaceChildren();
    const d = el("option", "", "Default");
    d.value = "default";
    voiceSelect.appendChild(d);
    for (const id of Object.keys(defaultVoices)) {
      const o = el("option", "", defaultVoices[id].name);
      o.value = id;
      voiceSelect.appendChild(o);
    }
  }

  function syncVoiceUI() {
    const v = settings.voice || "default";
    const dv = defaultVoices[v];
    voiceSelect.value = v;
    voiceTa.style.display = dv ? "" : "none";
    voiceReset.style.display = dv ? "" : "none";
    if (dv) voiceTa.value = (settings.voiceTexts && settings.voiceTexts[v]) || dv.text;
    updatePlaceholder();
  }

  voiceSelect.addEventListener("change", () => {
    settings.voice = voiceSelect.value;
    saveSettings();
    syncVoiceUI();
  });
  voiceTa.addEventListener("change", () => {
    const v = settings.voice;
    const dv = defaultVoices[v];
    if (!dv) return;
    const t = voiceTa.value.trim();
    settings.voiceTexts = { ...(settings.voiceTexts || {}) };
    if (!t || t === dv.text.trim()) delete settings.voiceTexts[v];
    else settings.voiceTexts[v] = t;
    saveSettings();
  });
  voiceReset.addEventListener("click", () => {
    const v = settings.voice;
    if (!defaultVoices[v]) return;
    settings.voiceTexts = { ...(settings.voiceTexts || {}) };
    delete settings.voiceTexts[v];
    voiceTa.value = defaultVoices[v].text;
    saveSettings();
  });

  // ---------- history + rendering ----------
  function saveHistory() {
    if (!currentBase || !currentSid) return;
    ctx.sendToBackend({
      type: "save_history",
      key: currentBase,
      sid: currentSid,
      history: history.slice(-200),
    });
  }

  function actBtn(icon, title, fn) {
    const b = el("button", "cp-act");
    b.innerHTML = svg(icon, 14);
    b.title = title;
    b.setAttribute("aria-label", title);
    b.addEventListener("click", fn);
    return b;
  }

  function textBtn(label, primary, fn) {
    const b = el("button", "cp-btn" + (primary ? " primary" : ""), label);
    b.addEventListener("click", fn);
    return b;
  }

  function rpc(msg) {
    return new Promise((resolve) => {
      const rid = ++ridN;
      pendingCbs.set(rid, resolve);
      ctx.sendToBackend({ ...msg, rid });
      setTimeout(() => {
        if (pendingCbs.delete(rid)) resolve({ ok: false, error: "Timed out waiting for Lumiverse." });
      }, 20000);
    });
  }

  function setProp(i, k, patch) {
    const m = history[i];
    if (!m) return;
    if (!Array.isArray(m.props)) m.props = [];
    while (m.props.length <= k) m.props.push({ status: "pending" });
    m.props[k] = { ...m.props[k], ...patch };
    saveHistory();
    renderHistory();
  }

  function cardData(block, st) {
    if (!st.edit) return block;
    return {
      ...block,
      name: st.edit.name || block.name,
      keys: st.edit.keys || [],
      content: st.edit.content || block.content,
    };
  }

  function startCardEdit(card, i, k, data) {
    card.replaceChildren();
    const nameIn = el("input", "cp-field");
    nameIn.value = data.name;
    nameIn.placeholder = "Entry name";
    const keysIn = el("input", "cp-field");
    keysIn.value = data.keys.join(", ");
    keysIn.placeholder = "Keywords, comma separated";
    nameIn.style.flex = "none";
    keysIn.style.flex = "none";
    const ta = el("textarea", "cp-edit");
    ta.value = data.content;
    ta.style.minHeight = "140px";
    const row = el("div", "cp-card-actions");
    row.append(
      textBtn("Save", true, () => {
        const content = ta.value.trim();
        if (!content) return;
        setProp(i, k, {
          edit: {
            name: nameIn.value.trim() || data.name,
            keys: keysIn.value.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 30),
            content,
          },
        });
      }),
      textBtn("Cancel", false, () => renderHistory()),
    );
    card.append(nameIn, keysIn, ta, row);
  }

  async function openConfirm(card, area, i, k, data, block) {
    area.style.display = "none";
    const box = el("div", "cp-confirm");
    box.appendChild(el("div", "", "Checking your lorebooks…"));
    card.appendChild(box);
    const close = () => { box.remove(); area.style.display = ""; };

    const t = await rpc({ type: "lore_targets" });
    let found = null;
    if (t && t.ok && data.action === "update") {
      const r = await rpc({ type: "lore_lookup", name: block.update });
      if (r && r.ok && r.found) found = r;
    }

    box.replaceChildren();
    const line = (txt) => box.appendChild(el("div", "", txt));
    const row = el("div", "cp-card-actions");
    const cancelBtn = textBtn("Cancel", false, close);

    if (!t || !t.ok) {
      line("Couldn't reach your lorebooks: " + ((t && t.error) || "unknown error"));
      row.appendChild(cancelBtn);
      box.appendChild(row);
      return;
    }

    let payload;
    if (found) {
      line(`This will update “${found.name}” in the lorebook “${found.bookName}”. The old text is kept so you can undo.`);
      payload = () => ({ action: "update", entryId: found.entryId, bookId: found.bookId });
    } else {
      if (data.action === "update") {
        line(`I couldn't find an entry called “${block.update}”, so this would be added as a new entry.`);
      }
      const who = t.characterName || "this card";
      if (t.attached.length === 1) {
        line(`This will be added to the lorebook attached to ${who}: “${t.attached[0].name}”.`);
        payload = () => ({ action: "create", bookId: t.attached[0].id });
      } else {
        const list = t.attached.length ? t.attached : t.all;
        line(
          t.attached.length
            ? `${who} has ${t.attached.length} lorebooks attached. Add it to:`
            : `${t.characterName ? who + " has no lorebook attached." : "No lorebook is attached to this card."} Pick one of your lorebooks:`,
        );
        if (!list.length) {
          line("You don't have any lorebooks yet.");
          row.appendChild(cancelBtn);
          box.appendChild(row);
          return;
        }
        const pickSel = el("select", "cp-sel");
        pickSel.style.width = "100%";
        for (const b of list) {
          const o = el("option", "", b.name);
          o.value = b.id;
          pickSel.appendChild(o);
        }
        box.appendChild(pickSel);
        payload = () => ({ action: "create", bookId: pickSel.value });
      }
    }

    const msg = el("div", "cp-card-err");
    msg.style.display = "none";
    const go = textBtn(found ? "Update entry" : "Add entry", true, async () => {
      go.disabled = true;
      cancelBtn.disabled = true;
      const r = await rpc({
        type: "lore_apply",
        ...payload(),
        name: data.name,
        keys: data.keys,
        content: data.content,
      });
      if (r && r.ok) {
        setProp(i, k, {
          status: "approved",
          action: r.action,
          bookId: r.bookId,
          bookName: r.bookName,
          entryId: r.entryId,
          prev: r.prev,
        });
      } else {
        go.disabled = false;
        cancelBtn.disabled = false;
        msg.textContent = "Couldn't save: " + ((r && r.error) || "unknown error");
        msg.style.display = "";
      }
    });
    row.append(go, cancelBtn);
    box.append(msg, row);
  }

  // ----- chat edit cards -----
  const lookups = new Set();
  const lookupErr = new Map();

  function diffWords(a, b) {
    const A = a.split(/(\s+)/);
    const B = b.split(/(\s+)/);
    const n = A.length;
    const m = B.length;
    if (n * m > 4000000) return null;
    const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    const out = [];
    let i = 0;
    let j = 0;
    while (i < n && j < m) {
      if (A[i] === B[j]) { out.push(["=", A[i]]); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push(["-", A[i]]); i++; }
      else { out.push(["+", B[j]]); j++; }
    }
    while (i < n) out.push(["-", A[i++]]);
    while (j < m) out.push(["+", B[j++]]);
    return out;
  }

  function diffEl(before, after) {
    const box = el("div", "cp-diff");
    box.addEventListener("click", () => box.classList.toggle("open"));
    const ops = diffWords(before, after);
    if (!ops) {
      box.textContent = after;
      return box;
    }
    let cur = null;
    for (const [t, s] of ops) {
      if (!cur || cur.t !== t) {
        const node = t === "=" ? document.createTextNode("") : el("span", t === "+" ? "cp-add" : "cp-del");
        cur = { t, node };
        box.appendChild(node);
      }
      cur.node.textContent += s;
    }
    return box;
  }

  function plainEl(text) {
    const box = el("div", "cp-diff", text);
    box.addEventListener("click", () => box.classList.toggle("open"));
    return box;
  }

  function ensureBase(i, k, block) {
    const key = `${currentKey}|${i}|${k}`;
    if (lookups.has(key) || lookupErr.has(key)) return;
    lookups.add(key);
    const keyAtStart = currentKey;
    const msgRef = history[i];
    const cid = (msgRef && msgRef.chat) || currentBase;
    rpc({ type: "chat_lookup", chatId: cid, index: block.message }).then((r) => {
      lookups.delete(key);
      if (currentKey !== keyAtStart || history[i] !== msgRef) return;
      if (r && r.ok) {
        setProp(i, k, {
          chatId: cid,
          chatName: r.chatName,
          msgId: r.msgId,
          msgRole: r.role,
          before: r.content,
        });
      } else {
        lookupErr.set(key, (r && r.error) || "unknown error");
        renderHistory();
      }
    });
  }

  function openChatConfirm(card, area, i, k, st, content, block) {
    area.style.display = "none";
    const box = el("div", "cp-confirm");
    box.appendChild(
      el(
        "div",
        "",
        `This will change message #${block.message} (${st.msgRole || "message"}) in “${st.chatName || "this chat"}”. The old text is saved here so you can undo.`,
      ),
    );
    const msg = el("div", "cp-card-err");
    msg.style.display = "none";
    const row = el("div", "cp-card-actions");
    const cancel = textBtn("Cancel", false, () => { box.remove(); area.style.display = ""; });
    const go = textBtn("Apply change", true, async () => {
      go.disabled = true;
      cancel.disabled = true;
      const r = await rpc({ type: "chat_apply", chatId: st.chatId, msgId: st.msgId, base: st.before, content });
      if (r && r.ok) {
        setProp(i, k, { status: "approved" });
      } else {
        go.disabled = false;
        cancel.disabled = false;
        msg.textContent = "Couldn't apply: " + ((r && r.error) || "unknown error");
        msg.style.display = "";
      }
    });
    row.append(go, cancel);
    box.append(msg, row);
    card.appendChild(box);
  }

  function startChatCardEdit(card, i, k, content) {
    card.replaceChildren();
    const ta = el("textarea", "cp-edit");
    ta.value = content;
    ta.style.minHeight = "160px";
    const row = el("div", "cp-card-actions");
    row.append(
      textBtn("Save", true, () => {
        const v = ta.value.trim();
        if (v) setProp(i, k, { edit: { name: "", keys: [], content: v } });
      }),
      textBtn("Cancel", false, () => renderHistory()),
    );
    card.append(ta, row);
  }

  function buildChatCard(i, k, block) {
    const m = history[i];
    const st = (Array.isArray(m.props) && m.props[k]) || { status: "pending" };
    const content = st.edit && st.edit.content ? st.edit.content : block.content;
    const card = el("div", "cp-card " + st.status);
    const key = `${currentKey}|${i}|${k}`;
    const hasBase = typeof st.before === "string";

    const label = `Edit chat message #${block.message}`;
    const tag = { approved: "applied", rejected: "rejected", undone: "undone" }[st.status];
    card.appendChild(el("div", "cp-card-head", tag ? `${label} · ${tag}` : label));
    if (block.note) card.appendChild(el("div", "cp-card-keys", block.note));

    if (hasBase) {
      card.appendChild(
        el("div", "cp-card-keys", `${st.msgRole || "message"} in ${st.chatName ? "“" + st.chatName + "”" : "this chat"}`),
      );
      const view = el("div");
      let showDiff = true;
      const toggle = textBtn("Show new text", false, () => {
        showDiff = !showDiff;
        draw();
      });
      toggle.style.cssText = "height:22px;padding:0 8px;font-size:11px;align-self:flex-start;";
      const draw = () => {
        view.replaceChildren(showDiff ? diffEl(st.before, content) : plainEl(content));
        toggle.textContent = showDiff ? "Show new text" : "Show changes";
      };
      draw();
      card.append(view, toggle);
    } else if (lookupErr.has(key)) {
      const e = el("div", "cp-card-err", "Couldn't load that message: " + lookupErr.get(key));
      card.appendChild(e);
      card.appendChild(textBtn("Try again", false, () => { lookupErr.delete(key); renderHistory(); }));
    } else {
      card.appendChild(el("div", "cp-dim", "Loading the current message…"));
      if (st.status === "pending") ensureBase(i, k, block);
    }

    const area = el("div", "cp-card-actions");
    const err = el("div", "cp-card-err");
    err.style.display = "none";

    if (st.status === "pending") {
      const approve = textBtn("Approve", true, () => openChatConfirm(card, area, i, k, st, content, block));
      approve.disabled = !hasBase;
      area.append(
        approve,
        textBtn("Edit", false, () => startChatCardEdit(card, i, k, content)),
        textBtn("Reject", false, () => setProp(i, k, { status: "rejected" })),
      );
    } else if (st.status === "approved") {
      area.appendChild(el("span", "cp-dim", "Applied to the chat"));
      const undo = textBtn("Undo", false, async () => {
        undo.disabled = true;
        const r = await rpc({ type: "chat_undo", chatId: st.chatId, msgId: st.msgId, prev: st.before, applied: content });
        if (r && r.ok) {
          setProp(i, k, { status: "undone" });
        } else {
          undo.disabled = false;
          err.textContent = "Couldn't undo: " + ((r && r.error) || "unknown error");
          err.style.display = "";
        }
      });
      area.appendChild(undo);
    } else {
      area.appendChild(textBtn("Restore", false, () => setProp(i, k, { status: "pending" })));
    }
    card.append(area, err);
    return card;
  }

  function buildBookChip(block) {
    const card = el("div", "cp-card");
    const n = block.book.entries.length;
    card.appendChild(el("div", "cp-card-head", block.book.mode === "append" ? "Lorebook draft: entries added" : "Lorebook draft updated"));
    card.appendChild(el("div", "cp-card-keys", `${n} entr${n === 1 ? "y" : "ies"}${block.book.name ? " \u00B7 " + block.book.name : ""}`));
    const row = el("div", "cp-card-actions");
    row.appendChild(
      textBtn("Open lorebook draft", true, () => {
        draftTab = "book";
        setDraftOpen(true);
        renderDraftView();
      }),
    );
    card.appendChild(row);
    return card;
  }

  function ensurePresetBase(i, k, block) {
    const key = `${currentKey}|${i}|${k}`;
    if (lookups.has(key) || lookupErr.has(key)) return;
    lookups.add(key);
    const keyAtStart = currentKey;
    const msgRef = history[i];
    rpc({ type: "preset_lookup", preset: block.preset, block: block.block }).then((r) => {
      lookups.delete(key);
      if (currentKey !== keyAtStart || history[i] !== msgRef) return;
      if (r && r.ok) {
        setProp(i, k, { presetId: r.presetId, presetName: r.presetName, blockId: r.blockId, blockName: r.blockName, before: r.before });
      } else {
        lookupErr.set(key, (r && r.error) || "unknown error");
        renderHistory();
      }
    });
  }

  function openPresetConfirm(card, area, i, k, st, content) {
    area.style.display = "none";
    const box = el("div", "cp-confirm");
    box.appendChild(
      el(
        "div",
        "",
        `This changes the block \u201C${st.blockName}\u201D in the preset \u201C${st.presetName}\u201D, for every chat that uses it. Or apply it to a copy (\u201C${st.presetName} (Copilot edit)\u201D) and leave your original alone. You can undo either way.`,
      ),
    );
    const msg = el("div", "cp-card-err");
    msg.style.display = "none";
    const row = el("div", "cp-card-actions");
    const buttons = [];
    const run = async (copy) => {
      buttons.forEach((b) => { b.disabled = true; });
      const r = await rpc({ type: "preset_apply", presetId: st.presetId, blockId: st.blockId, content, base: st.before, copy });
      if (r && r.ok) {
        setProp(i, k, { status: "approved", applied: { presetId: r.presetId, presetName: r.presetName, copy: r.copy, prev: r.prev } });
      } else {
        buttons.forEach((b) => { b.disabled = false; });
        msg.textContent = "Couldn't apply: " + ((r && r.error) || "unknown error");
        msg.style.display = "";
      }
    };
    const cancel = textBtn("Cancel", false, () => { box.remove(); area.style.display = ""; });
    const onPreset = textBtn("Apply to preset", true, () => run(false));
    const onCopy = textBtn("Apply to a copy", false, () => run(true));
    buttons.push(cancel, onPreset, onCopy);
    row.append(onPreset, onCopy, cancel);
    box.append(msg, row);
    card.appendChild(box);
  }

  function buildPresetCard(i, k, block) {
    const m = history[i];
    const st = (Array.isArray(m.props) && m.props[k]) || { status: "pending" };
    const content = st.edit && st.edit.content ? st.edit.content : block.content;
    const key = `${currentKey}|${i}|${k}`;
    const hasBase = typeof st.before === "string";
    const card = el("div", "cp-card " + st.status);

    const tag = { approved: "applied", rejected: "rejected", undone: "undone" }[st.status];
    card.appendChild(el("div", "cp-card-head", tag ? `Edit preset block \u00B7 ${tag}` : "Edit preset block"));
    card.appendChild(el("div", "cp-card-title", `${st.presetName || block.preset || "Preset"} \u203A ${st.blockName || block.block}`));
    if (block.note) card.appendChild(el("div", "cp-card-keys", block.note));

    if (hasBase) {
      const view = el("div");
      let showDiff = true;
      const toggle = textBtn("Show new text", false, () => {
        showDiff = !showDiff;
        draw();
      });
      toggle.style.cssText = "height:22px;padding:0 8px;font-size:11px;align-self:flex-start;";
      const draw = () => {
        view.replaceChildren(showDiff ? diffEl(st.before, content) : plainEl(content));
        toggle.textContent = showDiff ? "Show new text" : "Show changes";
      };
      draw();
      card.append(view, toggle);
    } else if (lookupErr.has(key)) {
      card.appendChild(el("div", "cp-card-err", "Couldn't load that block: " + lookupErr.get(key)));
      card.appendChild(textBtn("Try again", false, () => { lookupErr.delete(key); renderHistory(); }));
    } else {
      card.appendChild(el("div", "cp-dim", "Loading the current block\u2026"));
      if (st.status === "pending") ensurePresetBase(i, k, block);
    }

    const area = el("div", "cp-card-actions");
    const err = el("div", "cp-card-err");
    err.style.display = "none";

    if (st.status === "pending") {
      const approve = textBtn("Approve", true, () => openPresetConfirm(card, area, i, k, st, content));
      approve.disabled = !hasBase;
      area.append(
        approve,
        textBtn("Edit", false, () => startChatCardEdit(card, i, k, content)),
        textBtn("Reject", false, () => setProp(i, k, { status: "rejected" })),
      );
    } else if (st.status === "approved") {
      const ap = st.applied || {};
      area.appendChild(el("span", "cp-dim", ap.copy ? `Applied to the copy \u201C${ap.presetName}\u201D` : "Applied to the preset"));
      const undo = textBtn("Undo", false, async () => {
        undo.disabled = true;
        const r = await rpc({ type: "preset_apply", presetId: ap.presetId, blockId: st.blockId, content: ap.prev, copy: false });
        if (r && r.ok) {
          setProp(i, k, { status: "undone" });
        } else {
          undo.disabled = false;
          err.textContent = "Couldn't undo: " + ((r && r.error) || "unknown error");
          err.style.display = "";
        }
      });
      area.appendChild(undo);
    } else {
      area.appendChild(textBtn("Restore", false, () => setProp(i, k, { status: "pending" })));
    }
    card.append(area, err);
    return card;
  }

  const plans = new Map(); // previews of pending preset changes

  function buildChangeCard(i, k, block) {
    const m = history[i];
    const st = (Array.isArray(m.props) && m.props[k]) || { status: "pending" };
    const key = `${currentKey}|${i}|${k}|${block.body}`;
    let done = null;
    try {
      done = st.undo ? JSON.parse(st.undo) : null;
    } catch (e) {
      done = null;
    }
    const plan = plans.get(key);
    const card = el("div", "cp-card " + st.status);
    const tag = { approved: "applied", rejected: "rejected", undone: "undone" }[st.status];
    card.appendChild(el("div", "cp-card-head", tag ? `Preset changes \u00B7 ${tag}` : "Preset changes"));
    card.appendChild(el("div", "cp-card-title", (done && done.presetName) || (plan && plan.presetName) || block.preset || "Preset"));
    if (plan && plan.note) card.appendChild(el("div", "cp-card-keys", plan.note));

    const lines = st.status === "approved" && done ? done.lines : plan && plan.ok ? plan.lines : [];
    if (lines.length) {
      // variable lines share one heading per block; everything else comes first
      const groups = new Map([["", []]]);
      for (const line of lines) {
        const name = typeof line === "string" ? "" : String(line.group || "").trim();
        if (!groups.has(name)) groups.set(name, []);
        groups.get(name).push(typeof line === "string" ? line : line.text);
      }
      for (const [name, items] of groups) {
        if (!items.length) continue;
        if (name) card.appendChild(el("div", "cp-changes-head", name));
        const ul = el("ul", "cp-changes");
        for (const item of items) ul.appendChild(el("li", "", item));
        card.appendChild(ul);
      }
    }
    if (st.status === "pending" && plan && plan.ok) {
      for (const a of plan.added) {
        const det = el("details", "cp-adv");
        det.append(el("summary", "", `Text of \u201C${a.name}\u201D`), plainEl(a.content || "(empty)"));
        card.appendChild(det);
      }
      for (const w of plan.warnings) card.appendChild(el("div", "cp-warn", w));
    }

    const area = el("div", "cp-card-actions");
    const err = el("div", "cp-card-err");
    err.style.display = "none";
    const fail = (text) => {
      err.textContent = text;
      err.style.display = "";
    };

    if (st.status === "pending") {
      if (!plan) {
        card.appendChild(el("div", "cp-dim", "Checking the preset\u2026"));
        const msgRef = history[i];
        plans.set(key, { loading: true, warnings: [], added: [], lines: [] });
        rpc({ type: "preset_plan", preset: block.preset, body: block.body }).then((r) => {
          plans.set(key, r);
          if (history[i] === msgRef) renderHistory();
        });
      } else if (plan.loading) {
        card.appendChild(el("div", "cp-dim", "Checking the preset\u2026"));
      } else if (!plan.ok) {
        fail("Couldn't check that preset: " + (plan.error || "unknown error"));
        area.appendChild(textBtn("Try again", false, () => { plans.delete(key); renderHistory(); }));
      } else if (!plan.lines.length) {
        card.appendChild(el("div", "cp-dim", "Nothing to change."));
      }
      const approve = textBtn("Approve", true, () => {
        area.style.display = "none";
        const box = el("div", "cp-confirm");
        box.appendChild(el("div", "", `Apply to \u201C${plan.presetName}\u201D (affects every chat that uses it), or to a copy and leave the original alone. You can undo either way.`));
        const row = el("div", "cp-card-actions");
        const run = async (copy) => {
          row.querySelectorAll("button").forEach((b) => { b.disabled = true; });
          const r = await rpc({ type: "preset_change_apply", presetId: plan.presetId, body: block.body, copy });
          if (r && r.ok) {
            plans.delete(key);
            setProp(i, k, { status: "approved", undo: r.undo });
          } else {
            row.querySelectorAll("button").forEach((b) => { b.disabled = false; });
            fail("Couldn't apply: " + ((r && r.error) || "unknown error"));
          }
        };
        row.append(
          textBtn("Apply to preset", true, () => run(false)),
          textBtn("Apply to a copy", false, () => run(true)),
          textBtn("Cancel", false, () => { box.remove(); area.style.display = ""; }),
        );
        box.appendChild(row);
        card.insertBefore(box, err);
      });
      approve.disabled = !(plan && plan.ok && plan.lines.length);
      area.append(approve, textBtn("Reject", false, () => setProp(i, k, { status: "rejected" })));
    } else if (st.status === "approved" && done) {
      area.appendChild(el("span", "cp-dim", done.copy ? `Applied to the copy \u201C${done.presetName}\u201D` : "Applied to the preset"));
      const undo = textBtn("Undo", false, async () => {
        undo.disabled = true;
        const r = await rpc({ type: "preset_change_undo", undo: st.undo });
        if (r && r.ok) {
          setProp(i, k, { status: "undone" });
          if (r.kept) flashNote(`Undone, but ${r.kept} thing(s) you changed since were left as they are.`);
        } else {
          undo.disabled = false;
          fail("Couldn't undo: " + ((r && r.error) || "unknown error"));
        }
      });
      area.appendChild(undo);
    } else {
      area.appendChild(textBtn("Restore", false, () => { plans.delete(key); setProp(i, k, { status: "pending" }); }));
    }
    card.append(area, err);
    return card;
  }

  function buildCard(i, k, block) {
    if (block.kind === "draft") return buildDraftChip(block);
    if (block.kind === "book") return buildBookChip(block);
    if (block.kind === "persona") return buildPersonaChip(block);
    if (block.kind === "preset") return buildPresetCard(i, k, block);
    if (block.kind === "pchange") return buildChangeCard(i, k, block);
    if (block.kind === "chat") return buildChatCard(i, k, block);
    const m = history[i];
    const st = (Array.isArray(m.props) && m.props[k]) || { status: "pending" };
    const data = cardData(block, st);
    const card = el("div", "cp-card " + st.status);

    const label = block.action === "update" ? "Update lorebook entry" : "New lorebook entry";
    const tag = { approved: "added", rejected: "rejected", undone: "undone" }[st.status];
    card.appendChild(el("div", "cp-card-head", tag ? `${label} · ${tag}` : label));
    card.appendChild(el("div", "cp-card-title", data.name));
    if (block.action === "update") {
      card.appendChild(el("div", "cp-card-keys", "Replaces the text of: " + block.update));
    }
    if (data.keys.length) card.appendChild(el("div", "cp-card-keys", "Keys: " + data.keys.join(", ")));

    const body = el("div", "cp-card-body", data.content);
    body.title = "Click to expand";
    body.addEventListener("click", () => body.classList.toggle("open"));
    card.appendChild(body);

    const area = el("div", "cp-card-actions");
    const err = el("div", "cp-card-err");
    err.style.display = "none";

    if (st.status === "pending") {
      area.append(
        textBtn("Approve", true, () => openConfirm(card, area, i, k, data, block)),
        textBtn("Edit", false, () => startCardEdit(card, i, k, data)),
        textBtn("Reject", false, () => setProp(i, k, { status: "rejected" })),
      );
    } else if (st.status === "approved") {
      area.appendChild(el("span", "cp-dim", st.bookName ? `In “${st.bookName}”` : "In your lorebook"));
      const undo = textBtn("Undo", false, async () => {
        undo.disabled = true;
        const r = await rpc({ type: "lore_undo", action: st.action, entryId: st.entryId, prev: st.prev });
        if (r && r.ok) {
          setProp(i, k, { status: "undone" });
        } else {
          undo.disabled = false;
          err.textContent = "Couldn't undo: " + ((r && r.error) || "unknown error");
          err.style.display = "";
        }
      });
      area.appendChild(undo);
    } else {
      area.appendChild(textBtn("Restore", false, () => setProp(i, k, { status: "pending" })));
    }
    card.append(area, err);
    return card;
  }

  function buildMessage(i, m) {
    const wrap = el("div", "cp-wrap " + m.role);
    const parsed = m.role === "assistant" ? parseProposals(m.content) : null;

    if (!parsed || parsed.text || !parsed.blocks.length) {
      const bubble = el("div", "cp-msg " + m.role);
      if (parsed) {
        bubble.classList.add("cp-md");
        bubble.innerHTML = renderMarkdown(parsed.text);
      } else {
        bubble.textContent = m.content;
      }
      wrap.appendChild(bubble);
    }
    if (parsed) parsed.blocks.forEach((b, k) => wrap.appendChild(buildCard(i, k, b)));

    const bar = el("div", "cp-bar");
    const copyBtn = actBtn(ICONS.copy, "Copy text", async () => {
      const ok = await copyText(m.content);
      copyBtn.innerHTML = svg(ok ? ICONS.check : ICONS.copy, 14);
      setTimeout(() => { copyBtn.innerHTML = svg(ICONS.copy, 14); }, 1200);
    });
    bar.appendChild(copyBtn);

    if (!busy) {
      bar.appendChild(actBtn(ICONS.edit, "Edit message", () => startEdit(i, wrap)));
      bar.appendChild(actBtn(ICONS.trash, "Delete message", () => {
        history.splice(i, 1);
        saveHistory();
        renderHistory();
      }));
      if (i === history.length - 1) {
        bar.appendChild(actBtn(ICONS.refresh, m.role === "assistant" ? "Regenerate" : "Retry", regen));
        if (m.role === "assistant") bar.appendChild(actBtn(ICONS.forward, "Continue", continueMsg));
      }
    }

    wrap.appendChild(bar);
    return wrap;
  }

  function startEdit(i, wrap) {
    const ta = el("textarea", "cp-edit big");
    ta.value = history[i].content;
    wrap.classList.add("editing");
    const fit = () => {
      ta.style.height = "auto";
      ta.style.height = Math.min(ta.scrollHeight + 2, Math.round(window.innerHeight * 0.6)) + "px";
    };
    ta.addEventListener("input", fit);
    const bar = el("div", "cp-bar show");
    bar.append(
      textBtn("Save", true, () => {
        const v = ta.value.trim();
        if (v) {
          history[i].content = v;
          saveHistory();
        }
        renderHistory();
      }),
      textBtn("Cancel", false, () => renderHistory()),
    );
    bar.style.gap = "6px";
    wrap.replaceChildren(ta, bar);
    ta.focus();
    fit();
  }

  function renderHistory() {
    log.replaceChildren();
    history.forEach((m, i) => log.appendChild(buildMessage(i, m)));
    log.scrollTop = log.scrollHeight;
    updateReadout();
    if (ctxOpen) renderContextView();
  }

  // ---------- generation ----------
  function setBusy(v) {
    busy = v;
    sendBtn.innerHTML = svg(v ? ICONS.stop : ICONS.send, 18);
    sendBtn.classList.toggle("busy", v);
    sendBtn.title = v ? "Stop" : "Send";
    sendBtn.setAttribute("aria-label", v ? "Stop" : "Send");
  }
  setBusy(false);

  function paintStream() {
    raf = 0;
    if (!currentBubble) return;
    const p = parseProposals(contBase ? joinContinuation(contBase, assistantText) : assistantText);
    let t = p.text;
    const open = t.search(/<(lorebook_entry|chat_edit|card_draft|lorebook_draft|preset_edit|preset_change|persona_draft)\b/i);
    if (open >= 0) t = t.slice(0, open).trimEnd();
    currentBubble.innerHTML =
      renderMarkdown(t) + (open >= 0 ? '<p class="cp-dim">drafting a proposal…</p>' : "");
    log.scrollTop = log.scrollHeight;
  }

  // A reply is still being written on the server (page refreshed or reconnected): pick it back up.
  function applyGen(g) {
    if (!g) return;
    if (busy) {
      if (g.reqId === reqId && typeof g.text === "string" && g.text.length > assistantText.length) {
        assistantText = g.text;
        lastTokenAt = Date.now();
        if (!raf) raf = requestAnimationFrame(paintStream);
      }
      return;
    }
    reqId = g.reqId;
    sendKey = currentKey;
    sendChat = activeChatId;
    assistantText = g.text || "";
    contIdx = g.cont && history.length ? history.length - 1 : -1;
    contBase = contIdx >= 0 ? history[contIdx].content : "";
    currentBubble = null;
    lastTokenAt = Date.now();
    setBusy(true);
    renderHistory();
    if (contIdx >= 0) {
      const last = log.lastElementChild;
      currentBubble = last ? last.querySelector(".cp-md") : null;
    }
    if (!currentBubble) {
      const wrap = el("div", "cp-wrap assistant");
      currentBubble = el("div", "cp-msg assistant cp-md", "…");
      wrap.appendChild(currentBubble);
      log.appendChild(wrap);
    }
    paintStream();
  }

  function generate(text, prior, cont, force) {
    sendKey = currentKey;
    sendChat = activeChatId;
    assistantText = "";
    contIdx = -1;
    contBase = "";
    currentBubble = null;
    reqId++;
    setBusy(true);
    renderHistory();
    if (cont && history.length && history[history.length - 1].role === "assistant") {
      contIdx = history.length - 1;
      contBase = history[contIdx].content;
      const last = log.lastElementChild;
      currentBubble = last ? last.querySelector(".cp-md") : null;
    }
    if (!currentBubble) {
      const wrap = el("div", "cp-wrap assistant");
      currentBubble = el("div", "cp-msg assistant cp-md", "…");
      wrap.appendChild(currentBubble);
      log.appendChild(wrap);
    }
    log.scrollTop = log.scrollHeight;
    lastTokenAt = Date.now();
    ctx.sendToBackend({ type: "send", reqId, text, history: prior.slice(-200), cardForce: force === true || force === "card", bookForce: force === "book", personaForce: force === "persona", cont: !!cont });
  }

  const CONTINUE_PROMPT =
    "Continue exactly where your last message stopped. If it ended mid-word or mid-sentence, pick up right there; otherwise carry on naturally. Don't repeat anything and don't add any preamble or commentary, just the continuation.";

  function continueMsg() {
    if (busy || !history.length || history[history.length - 1].role !== "assistant") return;
    generate(CONTINUE_PROMPT, history.slice(), true);
  }

  function autoNameSession(text) {
    const cur = sessions.list.find((s) => s.id === sessions.active);
    if (!cur || !/^Session \d+$/.test(cur.name)) return;
    const name = nameFromText(text);
    if (!name) return;
    cur.name = name;
    renderSessionSelect();
    ctx.sendToBackend({ type: "session_rename", sid: cur.id, name });
  }

  function finish() {
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    const sameKey = sendKey === currentKey;
    if (assistantText && sameKey) {
      const target = contIdx >= 0 ? history[contIdx] : null;
      let finalText = assistantText;
      if (target && target.role === "assistant") {
        target.content = joinContinuation(contBase, assistantText);
        finalText = target.content;
      } else {
        const msg = { role: "assistant", content: assistantText };
        if (sendChat) msg.chat = sendChat;
        history.push(msg);
      }
      for (const b of parseProposals(finalText).blocks) {
        if (b.kind === "draft") ctx.sendToBackend({ type: "draft_merge", fields: b.fields });
        if (b.kind === "book") ctx.sendToBackend({ type: "book_merge", book: b.book });
        if (b.kind === "persona") ctx.sendToBackend({ type: "persona_merge", persona: b.persona });
      }
    }
    contIdx = -1;
    contBase = "";
    assistantText = "";
    currentBubble = null;
    setBusy(false);
    if (sameKey) {
      saveHistory();
      renderHistory();
    }
  }

  function send() {
    if (busy) {
      ctx.sendToBackend({ type: "stop" });
      return;
    }
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    input.style.height = "auto";
    if (ctxOpen && !(full && fullBoth)) setCtxOpen(false);
    if (history.length === 0) autoNameSession(text);
    const prior = history.slice();
    history.push({ role: "user", content: text });
    saveHistory();
    generate(text, prior);
  }

  function regen() {
    if (busy || !history.length) return;
    if (history[history.length - 1].role === "assistant") history.pop();
    const last = history[history.length - 1];
    saveHistory();
    if (!last || last.role !== "user") {
      renderHistory();
      return;
    }
    generate(last.content, history.slice(0, -1));
  }

  sendBtn.addEventListener("click", send);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  });

  // ---------- backend messages ----------
  const unsubBackend = ctx.onBackendMessage((p) => {
    switch (p && p.type) {
      case "init": {
        if (p.settings) settings = p.settings;
        if ((p.ctxChat || null) !== ctxChat) loreQuery = "";
        ctxChat = p.ctxChat || null;
        if (typeof p.defaultSystem === "string") defaultSystem = p.defaultSystem;

        connSelect.replaceChildren();
        const def = el("option", "", "Active connection");
        def.value = "";
        connSelect.appendChild(def);
        for (const c of p.connections || []) {
          const o = el("option", "", `${c.name} (${c.model})`);
          o.value = c.id;
          connSelect.appendChild(o);
        }
        connSelect.value = settings.connectionId;
        if (connSelect.value !== settings.connectionId) {
          settings.connectionId = "";
          connSelect.value = "";
        }
        syncSettingsUI();

        sessions = p.sessions || { active: p.sessionId, list: [] };
        renderSessionSelect();
        files = Array.isArray(p.files) ? p.files : [];
        renderChips();

        draft = p.draft || null;
        updateCardBtn();
        if (draftOpen) renderDraftView();

        const general = settings.mode === "general" || !p.chat;
        chatLine.textContent =
          settings.mode === "general"
            ? "General chat (no chat context)"
            : settings.mode === "character" && String(p.sessionKey).startsWith("char_")
              ? "Character: " + (p.charName || "this character") + (p.chat ? " · chat: " + p.chat.name : "")
              : p.chat
                ? "Chat: " + p.chat.name
                : "No active chat, using General";
        hasChat = !!p.reading;
        const own = (sessions.list.find((x) => x.id === sessions.active) || {}).cfg || {};
        if (own.reads === "card") chatLine.textContent = "Linked card: " + own.cardName;
        else if (own.reads === "general") chatLine.textContent = "General chat (no chat context)";
        else if (own.reads === "chat" && p.chat) chatLine.textContent = "Chat: " + p.chat.name;
        updatePlaceholder();
        activeChatId = p.chat ? p.chat.id : null;
        shareBtn.style.display = settings.mode === "chat" && p.hasChar ? "" : "none";
        if (p.defaultVoices) defaultVoices = p.defaultVoices;
        renderVoiceOptions();
        syncVoiceUI();

        const composite = p.sessionKey + "|" + p.sessionId;
        if (p.reload) currentKey = "";
        if (composite !== currentKey) {
          if (busy) {
            ctx.sendToBackend({ type: "stop" });
            reqId++;
            if (raf) { cancelAnimationFrame(raf); raf = 0; }
            assistantText = "";
            currentBubble = null;
            setBusy(false);
          }
          currentKey = composite;
          currentBase = p.sessionKey;
          currentSid = p.sessionId;
          history = Array.isArray(p.history) ? p.history : [];
          renderHistory();
          wantBottom();
        }
        applyGen(p.gen);
        requestPreview();
        break;
      }

      case "context_preview":
        ctxSections = Array.isArray(p.sections) ? p.sections : [];
        ctxUseChat = !!p.useChat;
        ctxOwn = !!p.ctxOwn;
        ctxNotes = Array.isArray(p.notes) ? p.notes : [];
        ctxLore = Array.isArray(p.lore) ? p.lore : [];
        ctxGeneral = p.general || null;
        if (ctxGeneral) loadBookChoices(false);
        ctxMsgs = p.msgs || null;
        ctxImgTokens = Number(p.imgTokens) || 0;
        updateReadout();
        if (ctxOpen) renderContextView();
        break;
      case "lore_targets":
      case "lore_lookup":
      case "lore_applied":
      case "lore_undone":
      case "chat_lookup":
      case "chat_applied":
      case "chat_undone":
      case "card_created":
      case "card_undone":
      case "card_list":
      case "book_created":
      case "book_saved":
      case "card_saved":
      case "persona_saved":
      case "persona_created":
      case "persona_deleted":
      case "book_undone":
      case "preset_list":
      case "preset_lookup":
      case "preset_apply":
      case "preset_plan":
      case "preset_change_apply":
      case "preset_change_undo":
      case "persona_list":
      case "attach_info":
      case "book_list": {
        const cb = pendingCbs.get(p.rid);
        if (cb) {
          pendingCbs.delete(p.rid);
          cb(p);
        }
        break;
      }
      case "files":
        if (Array.isArray(p.files)) files = p.files;
        if (pickModal.classList.contains("open") && pick.step === "list" && !pick.loading) renderPicker();
        if (p.error) flashNote(p.error);
        else renderChips();
        updateReadout();
        requestPreview();
        break;
      case "draft":
        draft = p.draft || null;
        updateCardBtn();
        if (draftOpen && !p.quiet) renderDraftView();
        else refreshLinkStatus();
        requestPreview();
        break;
      case "gen_state":
        if (p.reqId !== reqId || !busy) return;
        if (typeof p.text === "string" && p.text.length > assistantText.length) assistantText = p.text;
        lastTokenAt = Date.now();
        if (p.done) {
          if (p.lost && !assistantText) flashNote("Lost the connection to that reply. Try sending it again.");
          finish();
        } else if (!raf) {
          raf = requestAnimationFrame(paintStream);
        }
        break;
      case "notice":
        flashNote(p.text);
        break;
      case "token":
        if (p.reqId !== reqId || !currentBubble) return;
        lastTokenAt = Date.now();
        assistantText += p.token;
        if (!raf) raf = requestAnimationFrame(paintStream);
        break;
      case "done":
      case "stopped":
        if (p.reqId !== reqId) return;
        finish();
        break;
      case "error": {
        if (p.reqId !== reqId) return;
        assistantText = "";
        finish();
        const w = el("div", "cp-wrap assistant");
        w.appendChild(el("div", "cp-msg assistant", "Error: " + p.message));
        log.appendChild(w);
        log.scrollTop = log.scrollHeight;
        break;
      }
    }
  });

  const unsubChatSwitch = ctx.events.on("CHAT_SWITCHED", () => {
    ctx.sendToBackend({ type: "init" });
  });

  tab.onActivate(() => {
    ctx.sendToBackend({ type: "init" });
    if (busy) ctx.sendToBackend({ type: "resync", reqId });
    wantBottom();
  });

  // If a reply stalls (weak or dropped connection), ask the server where it is.
  const onVisible = () => {
    if (!document.hidden && busy) ctx.sendToBackend({ type: "resync", reqId });
  };
  document.addEventListener("visibilitychange", onVisible);
  const watchdog = setInterval(() => {
    if (!busy) return;
    const now = Date.now();
    if (now - lastTokenAt > 12000 && now - lastResync > 12000) {
      lastResync = now;
      ctx.sendToBackend({ type: "resync", reqId });
    }
  }, 4000);
  ctx.sendToBackend({ type: "init" });

  return () => {
    document.removeEventListener("keydown", onKey);
    window.removeEventListener("resize", onResize);
    root.remove();
    setModal.remove();
    csModal.remove();
    pickModal.remove();
    document.removeEventListener("mousedown", onDocDown);
    document.removeEventListener("scroll", onAnyScroll, true);
    document.removeEventListener("visibilitychange", onVisible);
    clearInterval(watchdog);
    if (bottomObserver) bottomObserver.disconnect();
    if (raf) cancelAnimationFrame(raf);
    clearTimeout(delTimer);
    clearTimeout(previewTimer);
    unsubBackend();
    unsubChatSwitch();
    removeStyle();
    tab.destroy();
  };
}