type Game = {
  title: string;
  id: string;
  icon: string;
  url: string;
};

const games: Game[] = [
  {title:"2048",id:"2048",icon:"🔢",url:"https://play2048.co/"},
  {title:"Slope",id:"slope",icon:"🟢",url:"https://www.hoodamath.com/games/slope.html"},
  {title:"Run 3",id:"run-3",icon:"🏃",url:"https://www.coolmathgames.com/0-run-3"},
  {title:"World's Hardest Game",id:"worlds-hardest-game",icon:"🔴",url:"https://www.coolmathgames.com/0-worlds-hardest-game"},
  {title:"Moto X3M",id:"moto-x3m",icon:"🏍️",url:"https://www.coolmathgames.com/0-moto-x3m"},
  {title:"Basketball Stars",id:"basketball-stars",icon:"🏀",url:"https://www.crazygames.com/game/basketball-stars"},
  {title:"Retro Bowl",id:"retro-bowl",icon:"🏈",url:"https://www.retrobowl.com/"},
  {title:"Drift Boss",id:"drift-boss",icon:"🚗",url:"https://www.crazygames.com/game/drift-boss"},
  {title:"Tunnel Rush",id:"tunnel-rush",icon:"🌈",url:"https://tunnelrush.com/"},
  {title:"Cookie Clicker",id:"cookie-clicker",icon:"🍪",url:"https://orteil.dashnet.org/cookieclicker/"},
  {title:"Fireboy and Watergirl",id:"fireboy-watergirl",icon:"🔥",url:"https://www.coolmathgames.com/0-fireboy-and-water-girl-in-the-forest-temple"},
  {title:"Eggy Car",id:"eggy-car",icon:"🥚",url:"https://www.crazygames.com/game/eggy-car"},
  {title:"Geometry Dash",id:"geometry-dash",icon:"🟪",url:"https://www.crazygames.com/game/geometry-dash-online"},
  {title:"Paper.io 2",id:"paper-io-2",icon:"📝",url:"https://paper-io.com/"},
  {title:"Little Alchemy 2",id:"little-alchemy-2",icon:"🧪",url:"https://littlealchemy2.com/"},
  {title:"Snow Rider 3D",id:"snow-rider-3d",icon:"❄️",url:"https://www.snowrider3d.com/"},
  {title:"Snow Rider 3D Hooda",id:"snow-rider-hooda",icon:"⛷️",url:"https://www.hoodamath.com/games/snowrider3d.html"},
  {title:"Stack",id:"stack",icon:"🟦",url:"https://www.coolmathgames.com/0-stack"},
  {title:"Bob the Robber",id:"bob-the-robber",icon:"🕵️",url:"https://www.coolmathgames.com/0-bob-the-robber"},
  {title:"Vex 7",id:"vex-7",icon:"🤸",url:"https://www.crazygames.com/game/vex-7"},
  {title:"World's Biggest Pac-Man",id:"pacman",icon:"👾",url:"https://worldsbiggestpacman.com/"}
];

function escapeHTML(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char] as string);
}

function safeURL(value: string): string {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "#";
  } catch {
    return "#";
  }
}

export function renderVapor(root: HTMLElement) {
  const params = new URLSearchParams(location.search);
  const page = params.get("page") || "home";
  const gameId = params.get("game");
  const selectedGame = games.find(game => game.id === gameId);

  root.innerHTML = `
    <style>
      .vapor-app{min-height:100vh;background:#101522;color:#eef2ff;font-family:Arial,sans-serif;display:flex}
      .vapor-sidebar{width:215px;flex-shrink:0;background:#171f30;padding:25px 14px;box-sizing:border-box;min-height:100vh}
      .vapor-brand{font-size:27px;font-weight:800;padding:5px 12px 30px}
      .vapor-nav{display:flex;flex-direction:column;gap:9px}
      .vapor-nav button{border:0;border-radius:10px;background:transparent;color:#c5cee0;text-align:left;padding:14px;font-size:15px;cursor:pointer}
      .vapor-nav button:hover,.vapor-nav button.active{background:#293750;color:white}
      .vapor-main{flex:1;min-width:0;padding:30px;box-sizing:border-box}
      .vapor-top{display:flex;justify-content:space-between;align-items:center;gap:15px}
      .vapor-search{display:flex;gap:8px;max-width:760px;width:100%;margin:35px auto 15px}
      .vapor-search input{flex:1;min-width:0;padding:17px 20px;border-radius:30px;border:1px solid #39465e;background:#1b2639;color:white;font-size:16px;outline:none}
      .vapor-search button,.vapor-action{border:0;border-radius:25px;padding:0 23px;background:#527be8;color:white;cursor:pointer;font-size:15px}
      .vapor-center{text-align:center;padding:65px 15px 25px}
      .vapor-center h1{font-size:54px;margin:0 0 12px;letter-spacing:-2px}
      .vapor-muted{color:#9ba9c0}
      .vapor-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(125px,1fr));gap:22px;margin-top:30px}
      .vapor-game{border:0;background:transparent;color:white;cursor:pointer;text-align:center;opacity:0;transform:translateY(18px) scale(.85);animation:vaporPop .45s ease forwards}
      .vapor-game-icon{width:100px;height:100px;margin:0 auto 10px;border-radius:22px;background:#26334b;display:grid;place-items:center;font-size:48px;transition:transform .2s,background .2s}
      .vapor-game:hover .vapor-game-icon{transform:translateY(-7px) scale(1.08);background:#35496a}
      @keyframes vaporPop{to{opacity:1;transform:translateY(0) scale(1)}}
      .vapor-player{width:100%;height:calc(100vh - 190px);min-height:450px;border:1px solid #39465e;border-radius:12px;background:white}
      .vapor-toolbar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:20px 0}
      .vapor-toolbar button{padding:10px 15px;border:0;border-radius:8px;background:#293750;color:white;cursor:pointer}
      .vapor-settings{background:#1b2639;padding:22px;border-radius:12px;max-width:600px}
      .nova-result{background:#1b2639;border:1px solid #34435e;border-radius:13px;padding:20px;margin:15px 0;max-width:850px}
      .nova-result h3{margin:0 0 10px;font-size:19px}
      .nova-result a{color:#8fb5ff;text-decoration:none}
      .nova-result a:hover{text-decoration:underline}
      .nova-result p{color:#c0cadb;line-height:1.6}
      .nova-source{font-size:12px;color:#91a1bb;overflow-wrap:anywhere}
      .nova-status{padding:18px;color:#b9c7dc}
      .nova-searchbox{max-width:850px;margin:25px 0}
      .nova-searchbox input{width:100%;box-sizing:border-box;padding:15px 18px;border-radius:12px;border:1px solid #39465e;background:#1b2639;color:white;font-size:16px}
      @media(max-width:650px){.vapor-sidebar{width:75px;padding:15px 7px}.vapor-brand{font-size:18px;padding:8px 5px 25px}.vapor-nav button{font-size:0;text-align:center;padding:14px 4px}.vapor-main{padding:18px}.vapor-game-icon{width:75px;height:75px;font-size:38px}.vapor-center h1{font-size:38px}}
    </style>

    <div class="vapor-app">
      <aside class="vapor-sidebar">
        <div class="vapor-brand">Vapor</div>
        <nav class="vapor-nav">
          <button data-page="home" class="${page==="home"?"active":""}">⌂ &nbsp; Home</button>
          <button data-page="games" class="${page==="games"?"active":""}">🎮 &nbsp; Games</button>
          <button data-page="settings" class="${page==="settings"?"active":""}">⚙ &nbsp; Settings</button>
        </nav>
      </aside>
      <main class="vapor-main" id="vapor-content"></main>
    </div>
  `;

  const content = root.querySelector("#vapor-content") as HTMLElement;

  function navigate(query: string) {
    history.pushState({}, "", query);
    renderVapor(root);
  }

  root.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", () => {
      navigate("?page=" + (button as HTMLElement).dataset.page);
    });
  });

  if (selectedGame) {
    content.innerHTML = `
      <div class="vapor-top">
        <h2>${escapeHTML(selectedGame.icon)} ${escapeHTML(selectedGame.title)}</h2>
        <button class="vapor-action" id="back-games">← Back to Games</button>
      </div>
      <div class="vapor-toolbar">
        <button id="reload-game">↻ Reload Game</button>
        <button id="external-game">Open in Browser</button>
        <span class="vapor-muted">Playing inside Vapor when supported</span>
      </div>
      <iframe class="vapor-player" id="game-frame"
        title="${escapeHTML(selectedGame.title)}"
        src="${safeURL(selectedGame.url)}"
        allow="fullscreen; autoplay; gamepad" allowfullscreen></iframe>
      <p class="vapor-muted">Some game websites block embedded players.</p>
    `;

    content.querySelector("#back-games")?.addEventListener("click", () => navigate("?page=games"));
    content.querySelector("#reload-game")?.addEventListener("click", () => {
      (content.querySelector("#game-frame") as HTMLIFrameElement).src = selectedGame.url;
    });
    content.querySelector("#external-game")?.addEventListener("click", () => {
      window.open(selectedGame.url, "_blank", "noopener");
    });

  } else if (page === "games") {
    content.innerHTML = `
      <h1>🎮 Games Library</h1>
      <p class="vapor-muted">Choose a game to play inside Vapor.</p>
      <div class="vapor-grid">
        ${games.map((game,i) => `
          <button class="vapor-game" data-game="${escapeHTML(game.id)}" style="animation-delay:${i*45}ms">
            <span class="vapor-game-icon">${escapeHTML(game.icon)}</span>
            <span>${escapeHTML(game.title)}</span>
          </button>
        `).join("")}
      </div>
    `;

    content.querySelectorAll("[data-game]").forEach(button => {
      button.addEventListener("click", () => {
        navigate("?game=" + (button as HTMLElement).dataset.game);
      });
    });

  } else if (page === "settings") {
    content.innerHTML = `
      <h1>⚙ Settings</h1>
      <div class="vapor-settings">
        <h3>Vapor Settings</h3>
        <p class="vapor-muted">Vapor is running locally on your computer.</p>
        <p>Version: Local Development</p>
        <p>Games installed: ${games.length}</p>
        <p>Search: Nova Web Overlook</p>
      </div>
    `;

  } else if (page === "search") {
    const query = params.get("q") || "";

    content.innerHTML = `
      <div class="vapor-top">
        <h1>Nova Web Overlook</h1>
        <button class="vapor-action" id="search-home">← Home</button>
      </div>
      <form class="vapor-searchbox vapor-search" id="nova-form">
        <input id="nova-input" value="${escapeHTML(query)}" placeholder="Search the real internet..." autocomplete="off">
        <button type="submit">Search</button>
      </form>
      <p class="vapor-muted">Search currently under maintenance.</p>
      <div id="nova-status" class="nova-status">Searching the web...</div>
      <div id="nova-results"></div>
    `;

    content.querySelector("#search-home")?.addEventListener("click", () => navigate("?page=home"));

    content.querySelector("#nova-form")?.addEventListener("submit", event => {
      event.preventDefault();
      const value = (content.querySelector("#nova-input") as HTMLInputElement).value.trim();
      if (value) navigate("?page=search&q=" + encodeURIComponent(value));
    });

    const status = content.querySelector("#nova-status") as HTMLElement;
    status.textContent = "Search currently under maintenance. Please check back later.";

  } else {
    content.innerHTML = `
      <div class="vapor-top">
        <span class="vapor-muted">Your local search and gaming homepage</span>
        <span class="vapor-muted">${new Date().toLocaleTimeString([], {hour:"numeric",minute:"2-digit"})}</span>
      </div>
      <section class="vapor-center">
        <h1>Nova Web Overlook</h1>
        <p class="vapor-muted">Explore the real internet.</p>
        <form class="vapor-search" id="search-form">
          <input id="search-input" placeholder="Search the web..." autocomplete="off">
          <button type="submit">Search</button>
        </form>
        <p class="vapor-muted">Search currently under maintenance.</p>
      </section>
      <h2>Quick access</h2>
      <div class="vapor-grid">
        <button class="vapor-game" id="quick-games">
          <span class="vapor-game-icon">🎮</span><span>Games Library</span>
        </button>
      </div>
    `;

    content.querySelector("#search-form")?.addEventListener("submit", event => {
      event.preventDefault();
      const value = (content.querySelector("#search-input") as HTMLInputElement).value.trim();
      if (value) navigate("?page=search&q=" + encodeURIComponent(value));
    });

    content.querySelector("#quick-games")?.addEventListener("click", () => navigate("?page=games"));
  }
}
