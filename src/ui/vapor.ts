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
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char] as string);
}

function safeURL(value: string): string {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "about:blank";
  } catch {
    return "about:blank";
  }
}

function addressToURL(raw: string): string {
  const value = raw.trim();
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return safeURL(value);
  if (/^[\w-]+(\.[\w-]+)+([/:?#].*)?$/i.test(value)) {
    return safeURL("https://" + value);
  }
  return "https://www.google.com/search?igu=1&q=" + encodeURIComponent(value);
}

export function renderVapor(root: HTMLElement) {
  const params = new URLSearchParams(location.search);
  const page = params.get("page") || "home";
  const gameId = params.get("game");
  const selectedGame = games.find(game => game.id === gameId);
  const currentURL = page === "browser" ? safeURL(params.get("url") || "") : "";

  root.innerHTML = `
    <style>
      .vapor-app {
        min-height:100vh; color:#f7f2ff; font-family:Arial,sans-serif;
        background:radial-gradient(ellipse at 50% 0%,#55318d 0%,#291747 42%,#100b1c 100%);
      }
      .vapor-header {
        display:flex; align-items:center; gap:12px; padding:17px 24px;
        border-bottom:1px solid rgba(255,255,255,.10);
        background:rgba(14,8,27,.38); backdrop-filter:blur(14px);
        position:sticky; top:0; z-index:5;
      }
      .vapor-home-button,.vapor-games-button,.vapor-go {
        border:1px solid rgba(210,180,255,.25); color:#fff;
        background:rgba(255,255,255,.09); border-radius:12px;
        padding:11px 15px; cursor:pointer; font-size:14px;
      }
      .vapor-home-button:hover,.vapor-games-button:hover,.vapor-go:hover {
        background:rgba(190,140,255,.25);
      }
      .vapor-address-form {display:flex; flex:1; gap:8px; min-width:0}
      .vapor-address {
        flex:1; min-width:0; border:1px solid rgba(220,195,255,.25);
        border-radius:24px; padding:12px 18px; outline:none;
        background:rgba(12,8,23,.65); color:white; font-size:14px;
      }
      .vapor-address:focus,.vapor-search-input:focus {
        border-color:#c69aff; box-shadow:0 0 0 3px rgba(180,125,255,.15);
      }
      .vapor-proxy {
        white-space:nowrap; color:#e3d4f7; font-size:12px;
        padding:9px 12px; border-radius:20px;
        background:rgba(255,255,255,.08);
      }
      .vapor-proxy-dot {
        display:inline-block; width:7px; height:7px; border-radius:50%;
        background:#e6b36b; margin-right:6px;
      }
      .vapor-main {max-width:1180px; margin:0 auto; padding:28px 24px 60px}
      .vapor-home {min-height:calc(100vh - 110px); display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:20px 0 70px}
      .vapor-logo {
        margin:0; font-size:clamp(76px,12vw,130px); line-height:1;
        font-weight:800; font-style:italic; letter-spacing:-7px;
        color:#c99aff; text-shadow:0 0 38px rgba(183,125,255,.34);
      }
      .vapor-subtitle {margin:12px 0 0; color:#d6c3ef; font-size:15px; letter-spacing:3px}
      .vapor-search-form {display:flex; gap:10px; width:min(720px,100%); margin:55px auto 0}
      .vapor-search-input {
        flex:1; min-width:0; padding:18px 23px; border-radius:30px;
        border:1px solid rgba(220,195,255,.3); outline:none;
        background:rgba(13,8,25,.68); color:white; font-size:16px;
      }
      .vapor-search-button {
        padding:0 26px; border:0; border-radius:28px; cursor:pointer;
        color:white; font-size:15px; font-weight:700;
        background:linear-gradient(135deg,#a66bea,#7544bd);
      }
      .vapor-search-button:hover {filter:brightness(1.12)}
      .vapor-clock {margin-top:48px; color:#c99aff; font-size:clamp(42px,8vw,76px); font-weight:700; letter-spacing:2px; text-shadow:0 0 30px rgba(183,125,255,.25)}
      .vapor-clock-label {margin-top:8px; color:#b9a5d1; font-size:12px; letter-spacing:4px}
      .vapor-powered {margin-top:28px; color:#a995c2; font-size:12px}
      .vapor-page-title {font-size:32px; margin:8px 0}
      .vapor-muted {color:#b9a9ce; line-height:1.6}
      .vapor-grid {display:grid; grid-template-columns:repeat(auto-fill,minmax(135px,1fr)); gap:20px; margin-top:28px}
      .vapor-game {border:1px solid rgba(210,180,255,.13); border-radius:17px; padding:18px 10px; background:rgba(255,255,255,.055); color:white; cursor:pointer; transition:transform .2s,background .2s}
      .vapor-game:hover {transform:translateY(-5px); background:rgba(180,125,255,.17)}
      .vapor-game-icon {display:grid; place-items:center; font-size:43px; height:65px; margin-bottom:9px}
      .vapor-browser-frame {width:100%; height:calc(100vh - 145px); min-height:480px; border:1px solid rgba(220,195,255,.2); border-radius:14px; background:white}
      .vapor-toolbar {display:flex; gap:10px; align-items:center; flex-wrap:wrap; margin:8px 0 18px}
      .vapor-toolbar button {border:1px solid rgba(210,180,255,.2); border-radius:10px; padding:10px 14px; color:white; background:rgba(255,255,255,.09); cursor:pointer}
      .vapor-settings {max-width:650px; padding:22px; border:1px solid rgba(210,180,255,.16); border-radius:16px; background:rgba(255,255,255,.06)}
      @media(max-width:650px) {
        .vapor-header {padding:12px; gap:7px; flex-wrap:wrap}
        .vapor-address-form {order:3; flex-basis:100%}
        .vapor-proxy {margin-left:auto}
        .vapor-main {padding:20px 14px}
        .vapor-search-form {flex-direction:column}
        .vapor-search-button {padding:16px}
        .vapor-logo {letter-spacing:-4px}
      }
    </style>

    <div class="vapor-app">
      <header class="vapor-header">
        <button class="vapor-home-button" id="vapor-home" aria-label="Home">⌂ Home</button>
        <button class="vapor-games-button" id="vapor-games">🎮 Games</button>
        <button class="vapor-games-button" id="vapor-settings">⚙️ Settings</button>
        <form class="vapor-address-form" id="vapor-address-form">
          <input class="vapor-address" id="vapor-address" value="${escapeHTML(currentURL)}"
            placeholder="Search Google or enter a website address..." autocomplete="url">
          <button class="vapor-go" type="submit">Go</button>
        </form>
        <div class="vapor-proxy"><span class="vapor-proxy-dot"></span>Proxy: Not connected</div>
      </header>
      <main class="vapor-main" id="vapor-content"></main>
    </div>
  `;

  const content = root.querySelector("#vapor-content") as HTMLElement;

  function navigate(query: string) {
    history.pushState({}, "", query);
    renderVapor(root);
  }

  function openAddress(raw: string) {
    const url = addressToURL(raw);
    if (url) navigate("?page=browser&url=" + encodeURIComponent(url));
  }

  root.querySelector("#vapor-home")?.addEventListener("click", () => navigate("?page=home"));
  root.querySelector("#vapor-games")?.addEventListener("click", () => navigate("?page=games"));
  root.querySelector("#vapor-settings")?.addEventListener("click", () => navigate("?page=settings"));

  root.querySelector("#vapor-address-form")?.addEventListener("submit", event => {
    event.preventDefault();
    const input = root.querySelector("#vapor-address") as HTMLInputElement;
    openAddress(input.value);
  });

  if (selectedGame) {
    content.innerHTML = `
      <div class="vapor-toolbar">
        <button id="back-games">← Back to Games</button>
        <button id="reload-game">↻ Reload</button>
        <span class="vapor-muted">${escapeHTML(selectedGame.title)}</span>
      </div>
      <iframe class="vapor-browser-frame" id="game-frame" title="${escapeHTML(selectedGame.title)}"
        src="${safeURL(selectedGame.url)}" allow="fullscreen; autoplay; gamepad" allowfullscreen></iframe>
      <p class="vapor-muted">Some game websites block embedded players.</p>
    `;
    content.querySelector("#back-games")?.addEventListener("click", () => navigate("?page=games"));
    content.querySelector("#reload-game")?.addEventListener("click", () => {
      (content.querySelector("#game-frame") as HTMLIFrameElement).src = safeURL(selectedGame.url);
    });
  } else if (page === "games") {
    content.innerHTML = `
      <h1 class="vapor-page-title">🎮 Games Library</h1>
      <p class="vapor-muted">Choose a game to play inside Vapor.</p>
      <div class="vapor-grid">
        ${games.map(game => `
          <button class="vapor-game" data-game="${escapeHTML(game.id)}">
            <span class="vapor-game-icon">${escapeHTML(game.icon)}</span>
            <span>${escapeHTML(game.title)}</span>
          </button>
        `).join("")}
      </div>
    `;
    content.querySelectorAll("[data-game]").forEach(button => {
      button.addEventListener("click", () => {
        navigate("?game=" + encodeURIComponent((button as HTMLElement).dataset.game || ""));
      });
    });
  } else if (page === "settings") {
    content.innerHTML = `
      <h1 class="vapor-page-title">⚙ Settings</h1>
      <div class="vapor-settings">
        <h3>Vapor Settings</h3>
        <p class="vapor-muted">Vapor is running locally on your computer.</p>
        <p>Games installed: ${games.length}</p>
        <p>Search provider: Google</p>
        <p>Proxy status: Not connected</p>
        <button id="open-vapor-proxy" type="button">
          Open Vapor Proxy ↗
        </button>
      </div>
    `;

    content.querySelector("#open-vapor-proxy")?.addEventListener("click", () => {
      window.open("/proxy/", "_blank", "noopener,noreferrer");
    });
  } else if (page === "browser" && currentURL) {
    content.innerHTML = `
      <div class="vapor-toolbar">
        <button id="browser-home">⌂ Home</button>
        <button id="browser-reload">↻ Reload</button>
        <span class="vapor-muted">Browsing: ${escapeHTML(new URL(currentURL).hostname)}</span>
      </div>
      <iframe class="vapor-browser-frame" id="browser-frame" title="Vapor embedded browser"
        src="${escapeHTML(currentURL)}" allow="fullscreen; autoplay; clipboard-read; clipboard-write"
        referrerpolicy="strict-origin-when-cross-origin"></iframe>
      <p class="vapor-muted">If a website refuses to display here, it may block embedded browsers.</p>
    `;
    content.querySelector("#browser-home")?.addEventListener("click", () => navigate("?page=home"));
    content.querySelector("#browser-reload")?.addEventListener("click", () => {
      (content.querySelector("#browser-frame") as HTMLIFrameElement).src = currentURL;
    });
  } else {
    content.innerHTML = `
      <section class="vapor-home">
        <h1 class="vapor-logo">Vapor</h1>
        <p class="vapor-subtitle">FORMALLY NOVA</p>
        <form class="vapor-search-form" id="google-search-form">
          <input class="vapor-search-input" id="google-search-input"
            placeholder="Search Google..." autocomplete="off">
          <button class="vapor-search-button" type="submit">Search</button>
        </form>
        <div class="vapor-clock" id="vapor-clock"></div>
        <div class="vapor-clock-label">LOCAL TIME</div>
        <p class="vapor-powered">Search powered by Google</p>
      </section>
    `;

    const clock = content.querySelector("#vapor-clock") as HTMLElement;
    const updateClock = () => {
      clock.textContent = new Date().toLocaleTimeString([], {
        hour:"numeric", minute:"2-digit", second:"2-digit"
      });
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    window.addEventListener("pagehide", () => window.clearInterval(timer), { once:true });

    content.querySelector("#google-search-form")?.addEventListener("submit", event => {
      event.preventDefault();
      const input = content.querySelector("#google-search-input") as HTMLInputElement;
      const query = input.value.trim();
      if (query) openAddress(query);
    });
  }
}
