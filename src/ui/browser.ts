type BrowserTab = {
  id: number;
  title: string;
  url: string;
};

export function renderBrowser(root: HTMLElement) {
  let nextId = 2;
  let activeId = 1;
  const tabs: BrowserTab[] = [
    { id: 1, title: "New Tab", url: "about:blank" }
  ];

  root.innerHTML = `
    <div style="min-height:100vh;background:#f1f3f6;color:#202124;font-family:Arial,sans-serif">
      <header style="background:#202a3a;color:white;padding:12px 18px;display:flex;justify-content:space-between;align-items:center">
        <strong style="font-size:23px">Vapor</strong>
        <div id="vapor-clock" style="font-size:15px"></div>
      </header>

      <nav style="display:flex;gap:8px;padding:12px;flex-wrap:wrap;background:#fff">
        <button id="games">Games</button>
        <button id="updates">Update Logs</button>
        <button id="browser-home">Web Browser</button>
      </nav>

      <section style="padding:10px;background:#dce2eb">
        <div id="tab-list" style="display:flex;gap:6px;overflow-x:auto"></div>
        <div style="display:flex;gap:6px;align-items:center;margin-top:10px;flex-wrap:wrap">
          <button id="back" title="Back">←</button>
          <button id="forward" title="Forward">→</button>
          <button id="refresh" title="Refresh">↻</button>
          <input id="address" placeholder="Search Google or enter a website address"
            style="flex:1;min-width:180px;padding:12px;border:1px solid #bbb;border-radius:22px;font-size:14px">
          <button id="go">Go</button>
          <button id="new-tab">+</button>
        </div>
      </section>

      <main id="browser-content" style="padding:18px;min-height:65vh">
        <div style="max-width:650px;margin:70px auto;text-align:center">
          <div style="font-size:54px;font-weight:bold;color:#344b70">Vapor Search</div>
          <p style="color:#667085">Search the web or enter a website address.</p>
          <input id="home-search" placeholder="Search Google..."
            style="box-sizing:border-box;width:100%;padding:16px;border:1px solid #bbb;border-radius:28px;font-size:16px">
          <p style="color:#778;font-size:12px">Your web browser is ready.</p>
        </div>
      </main>
    </div>
  `;

  const content = root.querySelector("#browser-content") as HTMLElement;
  const address = root.querySelector("#address") as HTMLInputElement;
  const tabList = root.querySelector("#tab-list") as HTMLElement;
  const clock = root.querySelector("#vapor-clock") as HTMLElement;

  const current = () => tabs.find(t => t.id === activeId)!;

  function updateClock() {
    clock.textContent = new Date().toLocaleTimeString([], {
      hour: "numeric", minute: "2-digit", second: "2-digit"
    });
  }
  updateClock();
  const clockTimer = window.setInterval(updateClock, 1000);

  function drawTabs() {
    tabList.innerHTML = tabs.map(t => `
      <div style="display:flex;align-items:center;background:${t.id === activeId ? "#fff" : "#cbd3df"};border-radius:8px;padding:8px;gap:8px">
        <button data-tab="${t.id}" style="border:0;background:transparent;cursor:pointer">${t.title}</button>
        <button data-close="${t.id}" aria-label="Close tab" style="border:0;background:transparent;cursor:pointer">×</button>
      </div>
    `).join("");

    tabList.querySelectorAll("[data-tab]").forEach(el => {
      el.addEventListener("click", () => {
        activeId = Number((el as HTMLElement).dataset.tab);
        showCurrent();
      });
    });

    tabList.querySelectorAll("[data-close]").forEach(el => {
      el.addEventListener("click", () => {
        const id = Number((el as HTMLElement).dataset.close);
        const index = tabs.findIndex(t => t.id === id);
        if (index < 0) return;
        tabs.splice(index, 1);
        if (!tabs.length) addTab();
        else if (activeId === id) activeId = tabs[Math.max(0, index - 1)].id;
        showCurrent();
      });
    });
  }

  function addTab() {
    const tab = { id: nextId++, title: "New Tab", url: "about:blank" };
    tabs.push(tab);
    activeId = tab.id;
    showCurrent();
  }

  function showCurrent() {
    drawTabs();
    address.value = current().url === "about:blank" ? "" : current().url;
    if (current().url === "about:blank") {
      showHome();
    } else {
      loadFrame(current().url);
    }
  }

  function showHome() {
    content.innerHTML = `
      <div style="max-width:650px;margin:70px auto;text-align:center">
        <div style="font-size:54px;font-weight:bold;color:#344b70">Vapor Search</div>
        <p style="color:#667085">Search the web or enter a website address.</p>
        <input id="home-search" placeholder="Search Google..."
          style="box-sizing:border-box;width:100%;padding:16px;border:1px solid #bbb;border-radius:28px;font-size:16px">
      </div>`;
    const input = content.querySelector("#home-search") as HTMLInputElement;
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") navigate(input.value);
    });
    input.focus();
  }

  function loadFrame(url: string) {
    content.innerHTML = `
      <div style="padding:12px;background:#fff;border-radius:10px;margin-bottom:10px">
        <strong>Website:</strong> ${url.replace(/</g, "&lt;")}
        <p style="font-size:13px;color:#667085">
          If this website does not load, it may block embedded browsers.
        </p>
        <button id="open-external">Open in your browser instead</button>
      </div>
      <iframe title="Website view" src="${url.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"
        style="width:100%;height:65vh;border:1px solid #ccd;border-radius:8px;background:white"
        referrerpolicy="no-referrer"></iframe>
    `;
    content.querySelector("#open-external")?.addEventListener("click", () => {
      window.open(url, "_blank", "noopener");
    });
  }

  function navigate(raw: string) {
    const value = raw.trim();
    if (!value) return;

    let url: string;
    if (/^https?:\/\//i.test(value)) {
      url = value;
    } else if (/^[\w-]+\.[a-z]{2,}([/:?#]|$)/i.test(value)) {
      url = "https://" + value;
    } else {
      url = "https://www.google.com/search?igu=1&q=" + encodeURIComponent(value);
    }

    current().url = url;
    current().title = url.replace(/^https?:\/\//, "").split("/")[0].slice(0, 22);
    showCurrent();
  }

  address.addEventListener("keydown", e => {
    if (e.key === "Enter") navigate(address.value);
  });
  root.querySelector("#go")?.addEventListener("click", () => navigate(address.value));
  root.querySelector("#new-tab")?.addEventListener("click", addTab);
  root.querySelector("#refresh")?.addEventListener("click", () => {
    if (current().url !== "about:blank") loadFrame(current().url);
  });
  root.querySelector("#back")?.addEventListener("click", () => history.back());
  root.querySelector("#forward")?.addEventListener("click", () => history.forward());

  root.querySelector("#games")?.addEventListener("click", () => {
    window.location.href = "?page=browse";
  });
  root.querySelector("#browser-home")?.addEventListener("click", () => {
    current().url = "about:blank";
    current().title = "New Tab";
    showCurrent();
  });
  root.querySelector("#updates")?.addEventListener("click", () => {
    content.innerHTML = `
      <h1>Vapor Update Logs</h1>
      <article style="background:white;padding:18px;border-radius:10px;margin:12px 0">
        <h3>Vapor Browser — First Release</h3>
        <p>Added website tabs, web search, address bar, and live clock.</p>
        <small>December 16, 2026</small>
      </article>
      <article style="background:white;padding:18px;border-radius:10px">
        <h3>Games Library</h3>
        <p>2048 added to the games library.</p>
        <small>December 16, 2026</small>
      </article>`;
  });

  drawTabs();
  void clockTimer;
}
