/* Simple SPA with hash-based routing to emulate YouTube screens (placeholders) */

// ----- Data stubs -----
const sampleChannels = [
  { id: "ch1", name: "Tech Sphere", handle: "@techsphere", subscribers: "1.2M", avatarColor: "#6a5acd" },
  { id: "ch2", name: "Daily Cooking", handle: "@dailycooking", subscribers: "534K", avatarColor: "#2e8b57" },
  { id: "ch3", name: "GameHub Live", handle: "@gamehub", subscribers: "2.4M", avatarColor: "#ff8c00" },
];

const sampleVideos = Array.from({ length: 24 }).map((_, idx) => {
  const ch = sampleChannels[idx % sampleChannels.length];
  return {
    id: `vid${idx + 1}`,
    title: `Sample Video Title ${idx + 1} — A great placeholder showing YouTube screen` ,
    channelId: ch.id,
    channelName: ch.name,
    views: `${(idx + 1) * 12}K views`,
    age: `${(idx % 12) + 1} days ago`,
    duration: `${Math.floor(Math.random() * 9) + 1}:${String(Math.floor(Math.random()*60)).padStart(2, "0")}`,
    thumbHue: (idx * 35) % 360,
  };
});

const samplePlaylists = [
  { id: "pl1", title: "My Favorites", count: 42, owner: "You", description: "All-time favorites" },
  { id: "pl2", title: "Watch Later", count: 19, owner: "You", description: "Saved to watch later" },
  { id: "pl3", title: "Tech Tutorials", count: 87, owner: "Tech Sphere", description: "Learn to build stuff" },
];

const exploreTopics = ["Trending", "Music", "Gaming", "News", "Sports", "Learning", "Fashion & Beauty", "Podcasts"];

// ----- DOM helpers -----
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") el.className = v;
    else if (k === "style") Object.assign(el.style, v);
    else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (v !== false && v != null) el.setAttribute(k, v);
  }
  for (const child of children.flat()) {
    if (child == null) continue;
    el.append(child.nodeType ? child : document.createTextNode(String(child)));
  }
  return el;
}

function navigate(path) {
  if (location.hash !== `#${path}`) location.hash = path;
}

// ----- Layout -----
function renderAppShell() {
  const app = document.getElementById("app");
  app.innerHTML = "";
  const shell = h("div", { class: "app" }, renderHeader(), renderSidebar(), h("main", { class: "main" }, h("div", { class: "content", id: "content" })));
  app.append(shell);
}

function renderHeader() {
  const onSearch = () => {
    const q = searchInput.value.trim();
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
  };
  const searchInput = h("input", { type: "text", placeholder: "Search", onkeydown: (e) => { if (e.key === "Enter") onSearch(); } });
  return h("header", { class: "header" },
    h("div", { class: "brand" },
      h("div", { class: "logo", title: "YouTube" }, svgPlayIcon()),
      h("div", { class: "yt" }, "YouTube")
    ),
    h("div", { class: "search" },
      h("div", { class: "bar" }, searchInput, h("button", { onclick: onSearch }, svgSearchIcon())),
      h("button", { class: "action", onclick: () => navigate("/upload") }, svgPlusIcon(), "Create")
    ),
    h("div", { class: "actions" },
      h("div", { class: "action", onclick: () => navigate("/notifications") }, svgBellIcon(), "Notifications"),
      h("div", { class: "action", onclick: () => navigate("/settings") }, svgSettingsIcon(), "Settings"),
      h("div", { class: "action", onclick: () => navigate("/library") }, "Sign in")
    )
  );
}

function renderSidebar() {
  const nav = (label, path, icon) => h("div", { class: `nav-item ${isActive(path) ? "active" : ""}`, onclick: () => navigate(path) },
    h("span", { class: "icon" }, icon),
    h("span", { class: "label" }, label)
  );

  const section = (...items) => h("div", { class: "nav-section" }, ...items);

  return h("aside", { class: "sidebar" },
    section(
      nav("Home", "/", svgHomeIcon()),
      nav("Shorts", "/shorts", svgShortsIcon()),
      nav("Subscriptions", "/subscriptions", svgSubsIcon()),
    ),
    section(
      nav("Library", "/library", svgLibraryIcon()),
      nav("History", "/history", svgHistoryIcon()),
      nav("Playlists", "/playlists", svgPlaylistIcon()),
      nav("Watch later", "/watch-later", svgClockIcon()),
      nav("Liked videos", "/liked", svgLikeIcon()),
      nav("Downloads", "/downloads", svgDownloadIcon()),
    ),
    section(
      nav("Explore", "/explore", svgCompassIcon()),
      ...exploreTopics.map(t => nav(t, `/explore/${encodeURIComponent(t.toLowerCase())}` , svgDotIcon())),
    ),
    section(
      nav("Settings", "/settings", svgSettingsIcon()),
      nav("Report history", "/report-history", svgFlagIcon()),
      nav("Help", "/help", svgHelpIcon()),
      nav("Send feedback", "/feedback", svgFeedbackIcon()),
    ),
  );
}

function isActive(path) {
  const [p] = location.hash.slice(1).split("?");
  return p === path;
}

// ----- Screens -----
function renderHome() {
  const content = h("div");
  const chips = ["All", "Music", "Gaming", "Live", "Podcasts", "Mixes", "Recently uploaded", "Watched", "New to you", "News", "Sports", "Tech"];
  content.append(h("div", { class: "chips" }, ...chips.map((c, i) => h("div", { class: `chip ${i === 0 ? "active" : ""}`, onclick: () => {} }, c))));
  const grid = h("div", { class: "grid-videos" }, ...sampleVideos.map(renderVideoCard));
  content.append(grid);
  return content;
}

function renderVideoCard(v) {
  return h("div", { class: "card-video", onclick: () => navigate(`/watch/${v.id}`) },
    h("div", { class: "thumb", style: { background: `hsl(${v.thumbHue} 50% 35%)` } }, h("div", { class: "duration" }, v.duration)),
    h("div", { class: "meta" },
      h("div", { class: "avatar", style: { background: channelById(v.channelId)?.avatarColor || "#333" } }),
      h("div", {}, h("div", { class: "title" }, v.title), h("div", { class: "subtle" }, `${v.channelName}`), h("div", { class: "subtle" }, `${v.views} • ${v.age}`))
    )
  );
}

function channelById(id) { return sampleChannels.find(c => c.id === id); }

function renderWatch({ id }) {
  const video = sampleVideos.find(x => x.id === id) || sampleVideos[0];
  const rightList = sampleVideos.slice(0, 12);
  return h("div", { class: "watch-layout" },
    h("div", {},
      h("div", { class: "player" }),
      h("h2", {}, video.title),
      h("div", { class: "subtle" }, `${video.views} • ${video.age}`),
      h("div", { class: "section-title" }, "Description"),
      h("p", { class: "subtle" }, "This is placeholder content for the video description. Comments, chapters, and more would appear here."),
      h("div", { class: "section-title" }, "Comments"),
      h("div", { class: "subtle" }, "Comments are not implemented in this placeholder.")
    ),
    h("div", {},
      h("div", { class: "section-title" }, "Up next"),
      h("div", { class: "list" }, ...rightList.map(v => h("div", { class: "list-item", onclick: () => navigate(`/watch/${v.id}`) },
        h("div", { class: "thumb", style: { background: `hsl(${v.thumbHue} 50% 35%)` } }, h("div", { class: "duration" }, v.duration)),
        h("div", {}, h("div", { class: "title" }, v.title), h("div", { class: "subtle" }, `${v.channelName}`), h("div", { class: "subtle" }, `${v.views} • ${v.age}`))
      )))
    )
  );
}

function renderSearch({ q }) {
  const term = decodeURIComponent(q || "");
  const results = sampleVideos.filter(v => v.title.toLowerCase().includes(term.toLowerCase()) || v.channelName.toLowerCase().includes(term.toLowerCase()));
  return h("div", {},
    h("div", { class: "section-title" }, `Search results for "${term}"`),
    h("div", { class: "list" }, ...results.map(v => h("div", { class: "list-item", onclick: () => navigate(`/watch/${v.id}`) },
      h("div", { class: "thumb", style: { background: `hsl(${v.thumbHue} 50% 35%)` } }, h("div", { class: "duration" }, v.duration)),
      h("div", {}, h("div", { class: "title" }, v.title), h("div", { class: "subtle" }, `${v.channelName}`), h("div", { class: "subtle" }, `${v.views} • ${v.age}`))
    )))
  );
}

function renderShorts(feedOnly = false) {
  const shorts = sampleVideos.slice(0, 18);
  if (feedOnly) {
    return h("div", {}, h("div", { class: "section-title" }, "Shorts"), h("div", { class: "shorts-grid" }, ...shorts.map(v => h("div", { class: "short-card", onclick: () => navigate(`/shorts/${v.id}`), style: { background: `hsl(${v.thumbHue} 50% 30%)` } }))));
  }
  return renderShorts(true);
}

function renderSubscriptions() {
  const channels = sampleChannels;
  const vids = sampleVideos.slice(0, 12);
  return h("div", {},
    h("div", { class: "section-title" }, "Latest from your subscriptions"),
    h("div", { class: "grid-videos" }, ...vids.map(renderVideoCard)),
    h("div", { class: "section-title" }, "Channels"),
    h("div", { class: "grid-videos" }, ...channels.map((c, i) => h("div", { class: "card-video", onclick: () => navigate(`/channel/${c.id}`) },
      h("div", { class: "thumb", style: { background: c.avatarColor } }),
      h("div", { class: "meta" }, h("div", { class: "avatar", style: { background: c.avatarColor } }), h("div", {}, h("div", { class: "title" }, c.name), h("div", { class: "subtle" }, `${c.subscribers} subscribers`)))
    )))
  );
}

function renderLibrary() {
  return h("div", {},
    h("div", { class: "section-title" }, "History"),
    h("div", { class: "list" }, ...sampleVideos.slice(0, 6).map(v => h("div", { class: "list-item", onclick: () => navigate(`/watch/${v.id}`) },
      h("div", { class: "thumb", style: { background: `hsl(${v.thumbHue} 50% 35%)` } }, h("div", { class: "duration" }, v.duration)),
      h("div", {}, h("div", { class: "title" }, v.title), h("div", { class: "subtle" }, `${v.channelName}`), h("div", { class: "subtle" }, `${v.views} • ${v.age}`))
    ))),
    h("div", { class: "section-title" }, "Playlists"),
    h("div", { class: "list" }, ...samplePlaylists.map(p => h("div", { class: "list-item", onclick: () => navigate(`/playlist/${p.id}`) },
      h("div", { class: "thumb", style: { background: "#333" } }),
      h("div", {}, h("div", { class: "title" }, `${p.title} • ${p.count} videos`), h("div", { class: "subtle" }, `${p.owner}`), h("div", { class: "subtle" }, p.description))
    )))
  );
}

function renderHistory() {
  return h("div", {}, h("div", { class: "section-title" }, "Watch history"), h("p", { class: "subtle" }, "History view placeholder."), h("div", { class: "list" }, ...sampleVideos.slice(0, 10).map(v => h("div", { class: "list-item", onclick: () => navigate(`/watch/${v.id}`) }, h("div", { class: "thumb", style: { background: `hsl(${v.thumbHue} 50% 35%)` } }), h("div", {}, h("div", { class: "title" }, v.title), h("div", { class: "subtle" }, `${v.channelName}`))))));
}

function renderPlaylist({ id }) {
  const p = samplePlaylists.find(x => x.id === id) || samplePlaylists[0];
  return h("div", {},
    h("div", { class: "section-title" }, p.title),
    h("div", { class: "subtle" }, `${p.count} videos • by ${p.owner}`),
    h("div", { class: "grid-videos" }, ...sampleVideos.slice(0, 12).map(renderVideoCard))
  );
}

function renderChannel({ id, tab = "home" }) {
  const ch = channelById(id) || sampleChannels[0];
  const tabs = ["home", "videos", "shorts", "live", "playlists", "community", "channels", "about"];
  return h("div", {},
    h("div", { class: "channel-banner" }),
    h("div", { class: "channel-header" },
      h("div", { class: "channel-avatar", style: { background: ch.avatarColor } }),
      h("div", {}, h("h2", {}, ch.name), h("div", { class: "subtle" }, `${ch.handle} • ${ch.subscribers} subscribers`), h("div", { class: "tabs" }, ...tabs.map(t => h("div", { class: `tab ${tab === t ? "active" : ""}`, onclick: () => navigate(`/channel/${ch.id}/${t}`) }, t[0].toUpperCase() + t.slice(1)))))
    ),
    h("div", {}, renderChannelTab(tab))
  );
}

function renderChannelTab(tab) {
  switch (tab) {
    case "home": return h("div", {}, h("div", { class: "section-title" }, "Featured"), h("div", { class: "grid-videos" }, ...sampleVideos.slice(0, 8).map(renderVideoCard)));
    case "videos": return h("div", {}, h("div", { class: "grid-videos" }, ...sampleVideos.map(renderVideoCard)));
    case "shorts": return renderShorts(true);
    case "live": return h("div", {}, h("div", { class: "section-title" }, "Live"), h("p", { class: "subtle" }, "No live streams now."));
    case "playlists": return h("div", {}, h("div", { class: "list" }, ...samplePlaylists.map(p => h("div", { class: "list-item", onclick: () => navigate(`/playlist/${p.id}`) }, h("div", { class: "thumb" }), h("div", {}, h("div", { class: "title" }, p.title), h("div", { class: "subtle" }, `${p.count} videos`))))));
    case "community": return h("div", {}, h("p", { class: "subtle" }, "Community posts placeholder."));
    case "channels": return h("div", {}, h("div", { class: "grid-videos" }, ...sampleChannels.map(c => h("div", { class: "card-video", onclick: () => navigate(`/channel/${c.id}`) }, h("div", { class: "thumb", style: { background: c.avatarColor } }), h("div", { class: "meta" }, h("div", { class: "avatar", style: { background: c.avatarColor } }), h("div", {}, h("div", { class: "title" }, c.name), h("div", { class: "subtle" }, `${c.subscribers} subscribers`)))))));
    case "about": return h("div", {}, h("p", { class: "subtle" }, "About channel placeholder: description, links, stats."));
    default: return h("div", {}, "Unknown tab");
  }
}

function renderExplore({ topic }) {
  const title = topic ? decodeURIComponent(topic) : "Explore";
  const vids = sampleVideos.slice(0, 12);
  return h("div", {}, h("div", { class: "section-title" }, title[0].toUpperCase() + title.slice(1)), h("div", { class: "grid-videos" }, ...vids.map(renderVideoCard)));
}

function renderSettings() {
  const groups = [
    { title: "Account", items: ["Your channel", "Memberships", "Billing & payments"] },
    { title: "General", items: ["Appearance", "Language", "Location", "Restricted mode"] },
    { title: "Playback & performance", items: ["Subtitles and captions", "Video quality preferences"] },
    { title: "Privacy", items: ["Manage your watch history", "Manage your search history"] },
    { title: "Notifications", items: ["Subscriptions", "Recommended videos", "Product updates"] },
  ];
  return h("div", {},
    ...groups.map(g => h("div", {}, h("div", { class: "section-title" }, g.title), h("div", { class: "list" }, ...g.items.map(i => h("div", { class: "list-item" }, h("div", { class: "thumb" }), h("div", {}, h("div", { class: "title" }, i), h("div", { class: "subtle" }, "Placeholder")))))))
  );
}

function renderSimple(title, body = "") {
  return h("div", {}, h("div", { class: "section-title" }, title), body && h("p", { class: "subtle" }, body));
}

// ----- Router -----
const routes = [
  { match: /^\/$/, render: () => renderHome() },
  { match: /^\/watch\/([^\/]+)$/i, render: (m) => renderWatch({ id: m[1] }) },
  { match: /^\/search$/i, render: () => { const q = getQuery().q || ""; return renderSearch({ q }); } },
  { match: /^\/shorts$/i, render: () => renderShorts(true) },
  { match: /^\/shorts\/([^\/]+)$/i, render: () => renderShorts(true) },
  { match: /^\/subscriptions$/i, render: () => renderSubscriptions() },
  { match: /^\/library$/i, render: () => renderLibrary() },
  { match: /^\/history$/i, render: () => renderHistory() },
  { match: /^\/playlists$/i, render: () => renderSimple("Playlists", "Your playlists overview.") },
  { match: /^\/playlist\/([^\/]+)$/i, render: (m) => renderPlaylist({ id: m[1] }) },
  { match: /^\/channel\/([^\/]+)$/i, render: (m) => renderChannel({ id: m[1], tab: "home" }) },
  { match: /^\/channel\/([^\/]+)\/([^\/]+)$/i, render: (m) => renderChannel({ id: m[1], tab: m[2] }) },
  { match: /^\/explore$/i, render: () => renderExplore({}) },
  { match: /^\/explore\/([^\/]+)$/i, render: (m) => renderExplore({ topic: m[1] }) },
  { match: /^\/settings$/i, render: () => renderSettings() },
  { match: /^\/watch-later$/i, render: () => renderSimple("Watch later") },
  { match: /^\/liked$/i, render: () => renderSimple("Liked videos") },
  { match: /^\/downloads$/i, render: () => renderSimple("Downloads") },
  { match: /^\/notifications$/i, render: () => renderSimple("Notifications") },
  { match: /^\/upload$/i, render: () => renderSimple("Create", "Upload videos placeholder.") },
  { match: /^\/report-history$/i, render: () => renderSimple("Report history") },
  { match: /^\/help$/i, render: () => renderSimple("Help") },
  { match: /^\/feedback$/i, render: () => renderSimple("Send feedback") },
];

function getQuery() {
  const [, queryStr = ""] = location.hash.slice(1).split("?");
  return Object.fromEntries(new URLSearchParams(queryStr));
}

function parsePath() {
  const [path] = location.hash.slice(1).split("?");
  return path || "/";
}

function renderRoute() {
  const container = document.getElementById("content");
  if (!container) return;
  const path = parsePath();
  for (const r of routes) {
    const m = path.match(r.match);
    if (m) {
      container.innerHTML = "";
      container.append(r.render(m));
      return;
    }
  }
  container.innerHTML = "";
  container.append(renderSimple("Not found", `No route for ${path}`));
}

window.addEventListener("hashchange", () => {
  renderRoute();
  // update active sidebar state
  const items = document.querySelectorAll(".nav-item");
  items.forEach(i => {
    const label = i.querySelector("span.label");
    const text = label ? label.textContent : "";
    const path = i.onclick?.toString().match(/navigate\(\"([^\"]+)\"\)/)?.[1];
    if (!path) return;
    if (isActive(path)) i.classList.add("active"); else i.classList.remove("active");
  });
});

// ----- Icons (inline SVG) -----
function svg(str) { const tpl = document.createElement("template"); tpl.innerHTML = str.trim(); return tpl.content.firstChild; }
function svgPlayIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`); }
function svgSearchIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>`); }
function svgHomeIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>`); }
function svgShortsIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff"><path d="M10.5 7.5L14 6v5l-3.5 1.5V7.5zm-2-3.5L16 1v6l-7.5 3V4zM7 8l7.5-3v6L7 14V8zm2.5 8.5L17 14v6l-7.5 2.5v-6z"/></svg>`); }
function svgSubsIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff"><path d="M10 8v8l5-4-5-4z"/><path d="M21 3H3c-1.1 0-2 .9-2 2v14l4-4h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/></svg>`); }
function svgLibraryIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff"><path d="M3 6h18v2H3zM3 12h18v2H3zM3 18h12v2H3z"/></svg>`); }
function svgHistoryIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff"><path d="M13 3a9 9 0 100 18 9 9 0 000-18zm1 9h-4V7h2v3h2v2z"/></svg>`); }
function svgPlaylistIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff"><path d="M4 6h12v2H4zM4 10h12v2H4zM4 14h8v2H4zM17 10h3v6h-2v-4h-1z"/></svg>`); }
function svgClockIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 1a11 11 0 1011 11A11.013 11.013 0 0012 1zm1 12h-5V7h2v4h3z"/></svg>`); }
function svgLikeIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff"><path d="M1 21h4V9H1v12zM23 10a2 2 0 00-2-2h-6.31l.95-4.57.03-.32a1 1 0 00-.29-.7L14 1 7.59 7.41A2 2 0 007 8.83V20a2 2 0 002 2h8a2 2 0 001.79-1.1l3.58-7.16A2 2 0 0023 12z"/></svg>`); }
function svgDownloadIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff"><path d="M5 20h14v-2H5m14-9h-4V3H9v6H5l7 7 7-7z"/></svg>`); }
function svgCompassIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm3.94 6.06l-1.4 4.34-4.34 1.4 1.4-4.34 4.34-1.4z"/></svg>`); }
function svgDotIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="12" r="4"/></svg>`); }
function svgBellIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 22a2 2 0 002-2H10a2 2 0 002 2zm6-6v-5a6 6 0 10-12 0v5l-2 2v1h16v-1l-2-2z"/></svg>`); }
function svgSettingsIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 8a4 4 0 104 4 4 4 0 00-4-4zm8.94 4a7.91 7.91 0 00-.15-1.5l2.11-1.65-2-3.46-2.49 1a8 8 0 00-2.6-1.5l-.39-2.65h-4l-.39 2.65a8 8 0 00-2.6 1.5l-2.49-1-2 3.46 2.11 1.65a7.91 7.91 0 00-.15 1.5 7.91 7.91 0 00.15 1.5L2 15.65l2 3.46 2.49-1a8 8 0 002.6 1.5l.39 2.65h4l.39-2.65a8 8 0 002.6-1.5l2.49 1 2-3.46-2.11-1.65a7.91 7.91 0 00.15-1.5z"/></svg>`); }
function svgPlusIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff"><path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>`); }
function svgFlagIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff"><path d="M6 3v18H4V3h2zm2 0h11l-1 4 1 4H8V3z"/></svg>`); }
function svgHelpIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff"><path d="M11 18h2v2h-2zm1-16a9 9 0 109 9 9.01 9.01 0 00-9-9zm1 14h-2v-2h2zm1.07-7.75l-.9.92A3.5 3.5 0 0012 14h-2v-.5a5 5 0 011.36-3.54l1.24-1.26a1.5 1.5 0 10-2.12-2.12 1.49 1.49 0 00-.44 1.06H8a3.5 3.5 0 116.07 2.44z"/></svg>`); }
function svgFeedbackIcon() { return svg(`<svg viewBox="0 0 24 24" fill="#fff"><path d="M20 2H4a2 2 0 00-2 2v18l4-4h14a2 2 0 002-2V4a2 2 0 00-2-2z"/></svg>`); }

// ----- Boot -----
function boot() {
  renderAppShell();
  if (!location.hash) navigate("/");
  renderRoute();
}

document.addEventListener("DOMContentLoaded", boot);