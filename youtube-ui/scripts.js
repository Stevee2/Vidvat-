// Basic client-side hash router and screen renderers
(function () {
  const routes = [
    '/home', '/explore', '/shorts', '/subscriptions', '/library', '/history',
    '/watch', '/channel', '/search', '/playlist', '/notifications', '/settings',
    '/upload', '/help', '/feedback', '/watch-later', '/liked'
  ];

  const el = (sel) => document.querySelector(sel);
  const els = (sel) => Array.from(document.querySelectorAll(sel));

  function navigate(path) {
    if (!path.startsWith('#')) path = `#${path}`;
    if (location.hash !== path) location.hash = path;
    render();
  }

  function getRoute() {
    const hash = location.hash.replace(/^#/, '') || '/home';
    const [path, queryString] = hash.split('?');
    const searchParams = new URLSearchParams(queryString || '');
    return { path, searchParams };
  }

  function setActivePage(path) {
    els('.page').forEach((p) => {
      const route = p.getAttribute('data-route');
      p.style.display = route === path ? 'block' : 'none';
    });
  }

  // Fake data
  function randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function generateVideo(id) {
    const minutes = randomInt(1, 59);
    const seconds = randomInt(0, 59).toString().padStart(2, '0');
    return {
      id: id ?? crypto.randomUUID(),
      title: `Amazing video ${randomInt(1, 9999)}`,
      duration: `${minutes}:${seconds}`,
      channel: `Channel ${randomInt(1, 120)}`,
      views: `${randomInt(1, 2000)}K views`,
      age: `${randomInt(1, 24)} hours ago`,
    };
  }
  function generateVideos(count) { return Array.from({ length: count }, (_, i) => generateVideo(i)); }

  // Components
  function videoCard(v) {
    return `
      <article class="card" data-id="${v.id}" onclick="app.openWatch('${v.id}')">
        <div class="thumb"><span class="duration">${v.duration}</span></div>
        <div class="card-body">
          <div class="avatar">A</div>
          <div>
            <div class="title">${v.title}</div>
            <div class="subtitle">${v.channel} • ${v.views} • ${v.age}</div>
          </div>
        </div>
      </article>
    `;
  }
  function upnextItem(v) {
    return `
      <div class="upnext-item" onclick="app.openWatch('${v.id}')">
        <div class="thumb"></div>
        <div>
          <div class="title">${v.title}</div>
          <div class="subtitle">${v.channel} • ${v.views}</div>
        </div>
      </div>
    `;
  }
  function shortItem(v) {
    return `<div class="short-item">${v.title}</div>`;
  }
  function playlistItem(v, index) {
    return `
      <div class="playlist-item">
        <div class="thumb"><span class="duration">${v.duration}</span></div>
        <div>
          <div class="title">${index + 1}. ${v.title}</div>
          <div class="subtitle">${v.channel}</div>
        </div>
        <button class="chip" onclick="app.openWatch('${v.id}')">Play</button>
      </div>
    `;
  }
  function commentItem(i) {
    return `
      <div class="comment">
        <div class="avatar">U</div>
        <div>
          <div class="title">User ${randomInt(1, 500)}</div>
          <div class="subtitle">This is a sample comment number ${i + 1}.</div>
        </div>
      </div>
    `;
  }

  // Renderers per route
  function renderChips() {
    const chips = ['All', 'Music', 'Gaming', 'News', 'Live', 'Podcasts', 'AI', 'Recently uploaded'];
    el('#chipsRow').innerHTML = chips.map((c) => `<button class="chip">${c}</button>`).join('');
  }

  function renderHome() {
    renderChips();
    el('#homeGrid').innerHTML = generateVideos(24).map(videoCard).join('');
  }

  function renderExplore() {
    el('#exploreTrending').innerHTML = generateVideos(12).map(videoCard).join('');
    const cats = ['Music', 'Gaming', 'Movies', 'Live', 'Sports', 'Learning', 'Fashion', 'Beauty', 'News', 'Travel', 'Comedy', 'Tech'];
    el('#exploreCategories').innerHTML = cats.map((c) => `<div class="category-card">${c}</div>`).join('');
  }

  function renderShorts() {
    el('#shortsFeed').innerHTML = generateVideos(12).map(shortItem).join('');
  }

  function renderSubscriptions() {
    el('#subsGrid').innerHTML = generateVideos(16).map(videoCard).join('');
  }

  function renderLibrary() {
    el('#libraryRecent').innerHTML = generateVideos(12).map(videoCard).join('');
    el('#libraryPlaylists').innerHTML = generateVideos(6).map((v) => `
      <div class="card">
        <div class="thumb"><span class="duration">${v.duration}</span></div>
        <div class="title">${v.title}</div>
        <div class="subtitle">${randomInt(3, 60)} videos</div>
      </div>`).join('');
  }

  function renderHistory() {
    el('#historyList').innerHTML = generateVideos(20).map((v) => `
      <div class="list-item" onclick="app.openWatch('${v.id}')">
        <div>
          <div class="title">${v.title}</div>
          <div class="subtitle">Watched ${v.age}</div>
        </div>
        <button class="chip">More</button>
      </div>
    `).join('');
  }

  function renderWatch(searchParams) {
    const videoId = searchParams.get('v') || generateVideo().id;
    const v = generateVideo(videoId);
    el('#watchTitle').textContent = v.title;
    el('#watchDescription').textContent = `Description for ${v.title}. ${randomInt(1, 20)},${randomInt(0, 999)} views.`;
    el('#commentsList').innerHTML = Array.from({ length: 10 }, (_, i) => commentItem(i)).join('');
    el('#upNextList').innerHTML = generateVideos(12).map(upnextItem).join('');
  }

  function renderChannel() {
    const tabContent = el('#channelTabContent');
    const active = el('#channelTabs .tab.active')?.getAttribute('data-tab') || 'home';
    if (active === 'home') {
      tabContent.innerHTML = `
        <h3>Featured</h3>
        <div class="video-grid">${generateVideos(8).map(videoCard).join('')}</div>
        <h3>Uploads</h3>
        <div class="video-grid">${generateVideos(12).map(videoCard).join('')}</div>
      `;
    } else if (active === 'videos') {
      tabContent.innerHTML = `<div class="video-grid">${generateVideos(24).map(videoCard).join('')}</div>`;
    } else if (active === 'shorts') {
      tabContent.innerHTML = `<div class="shorts-feed">${generateVideos(12).map(shortItem).join('')}</div>`;
    } else if (active === 'live') {
      tabContent.innerHTML = `<div class="list">${generateVideos(6).map((v) => `<div class='list-item'><div><div class='title'>${v.title}</div><div class='subtitle'>Scheduled today</div></div><button class='chip'>Notify me</button></div>`).join('')}</div>`;
    } else if (active === 'playlists') {
      tabContent.innerHTML = `<div class="playlist-grid">${generateVideos(9).map((v)=>`<div class='card'><div class='thumb'></div><div class='title'>${v.title}</div><div class='subtitle'>${randomInt(5,50)} videos</div></div>`).join('')}</div>`;
    } else if (active === 'community') {
      tabContent.innerHTML = `<div class="list">${Array.from({length:5},(_,i)=>`<div class='list-item'><div><div class='title'>Community post ${i+1}</div><div class='subtitle'>${randomInt(1,48)} hours ago</div></div><button class='chip'>Like</button></div>`).join('')}</div>`;
    } else if (active === 'channels') {
      tabContent.innerHTML = `<div class="list">${Array.from({length:8},()=>`<div class='list-item'><div class='avatar'>C</div><div><div class='title'>Featured Channel</div><div class='subtitle'>${randomInt(10,900)}K subscribers</div></div><button class='chip'>Subscribe</button></div>`).join('')}</div>`;
    } else if (active === 'about') {
      tabContent.innerHTML = `<div class="description">This is a channel description. Business inquiries: email@example.com</div>`;
    }
  }

  function renderSearch(searchParams) {
    const q = searchParams.get('q') || '';
    el('#searchFilters').innerHTML = `<button class="chip">Filters</button><div class="subtitle">Results for "${q}"</div>`;
    el('#searchResults').innerHTML = generateVideos(18).map((v) => `
      <div class="search-item" onclick="app.openWatch('${v.id}')">
        <div class="thumb"><span class="duration">${v.duration}</span></div>
        <div>
          <div class="title">${v.title}</div>
          <div class="subtitle">${v.channel} • ${v.views} • ${v.age}</div>
          <div class="description">${v.title} — Lorem ipsum dolor sit amet, consectetur adipiscing elit.</div>
        </div>
      </div>
    `).join('');
  }

  function renderPlaylist() {
    el('#playlistItems').innerHTML = generateVideos(30).map(playlistItem).join('');
  }

  function renderNotifications() {
    el('#notificationsList').innerHTML = Array.from({ length: 12 }, () => `
      <div class="list-item">
        <div>
          <div class="title">New video from ${randomInt(1, 200)} channels</div>
          <div class="subtitle">${randomInt(1, 59)} minutes ago</div>
        </div>
        <button class="chip">View</button>
      </div>
    `).join('');
  }

  function renderSettings() {}
  function renderUpload() {}
  function renderHelp() {}
  function renderFeedback() {}
  function renderWatchLater() {
    el('#watchLaterItems').innerHTML = generateVideos(20).map(playlistItem).join('');
  }
  function renderLiked() {
    el('#likedItems').innerHTML = generateVideos(16).map(videoCard).join('');
  }

  function render() {
    const { path, searchParams } = getRoute();
    const match = routes.includes(path) ? path : '/home';
    setActivePage(match);

    // Show chips only on certain pages
    el('#chipsRow').style.display = (match === '/home' || match === '/explore') ? 'flex' : 'none';

    if (match === '/home') renderHome();
    else if (match === '/explore') renderExplore();
    else if (match === '/shorts') renderShorts();
    else if (match === '/subscriptions') renderSubscriptions();
    else if (match === '/library') renderLibrary();
    else if (match === '/history') renderHistory();
    else if (match === '/watch') renderWatch(searchParams);
    else if (match === '/channel') renderChannel();
    else if (match === '/search') renderSearch(searchParams);
    else if (match === '/playlist') renderPlaylist();
    else if (match === '/notifications') renderNotifications();
    else if (match === '/settings') renderSettings();
    else if (match === '/upload') renderUpload();
    else if (match === '/help') renderHelp();
    else if (match === '/feedback') renderFeedback();
    else if (match === '/watch-later') renderWatchLater();
    else if (match === '/liked') renderLiked();
  }

  // Global actions
  const app = {
    openWatch(id) { navigate(`#/watch?v=${id}`); },
  };
  window.app = app;

  // Events
  window.addEventListener('hashchange', render);
  document.addEventListener('DOMContentLoaded', () => {
    const searchForm = el('#searchForm');
    searchForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const term = el('#searchInput').value.trim();
      navigate(`#/search?q=${encodeURIComponent(term)}`);
    });

    // Channel tabs
    el('#channelTabs')?.addEventListener('click', (e) => {
      const btn = e.target.closest('button.tab');
      if (!btn) return;
      els('#channelTabs .tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderChannel();
    });

    render();
  });
})();