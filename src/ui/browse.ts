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

export async function render(root: HTMLElement) {
    root.innerHTML = `
      <style>
        .vapor-games { padding: 30px; }
        .vapor-game-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill,minmax(125px,1fr));
          gap: 24px;
          margin-top: 30px;
        }
        .vapor-game {
          border: 0;
          background: transparent;
          color: inherit;
          cursor: pointer;
          text-align: center;
          opacity: 0;
          transform: translateY(20px) scale(.8);
          animation: vaporPop .5s ease forwards;
        }
        .vapor-game-icon {
          width: 105px;
          height: 105px;
          margin: auto auto 10px;
          display: grid;
          place-items: center;
          border-radius: 22px;
          background: var(--ctp-surface0, #313244);
          font-size: 52px;
          box-shadow: 0 5px 15px #0002;
          transition: transform .2s ease, box-shadow .2s ease;
        }
        .vapor-game:hover .vapor-game-icon {
          transform: translateY(-7px) scale(1.08);
          box-shadow: 0 12px 24px #0004;
        }
        .vapor-game:active .vapor-game-icon {
          transform: scale(.93);
        }
        @keyframes vaporPop {
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @media(max-width:500px) {
          .vapor-game-grid { grid-template-columns: repeat(3,1fr); gap: 14px; }
          .vapor-game-icon { width: 76px; height: 76px; font-size: 38px; }
        }
      </style>
      <section class="browse vapor-games">
        <h1>🎮 Vapor Games</h1>
        <p>Choose a game to play.</p>
        <div class="vapor-game-grid">
          ${games.map((game, i) => `
            <button class="vapor-game" data-game="${game.id}"
              style="animation-delay:${i * 45}ms">
              <span class="vapor-game-icon">${game.icon}</span>
              <span>${game.title}</span>
            </button>
          `).join('')}
        </div>
        <div class="site-footer">Vapor · Localhost Games</div>
      </section>
    `;

    root.querySelectorAll('.vapor-game').forEach(button => {
        button.addEventListener('click', () => {
            const game = games.find(g => g.id ===
                (button as HTMLElement).dataset.game);
            if (game) window.open(game.url, '_blank', 'noopener');
        });
    });
}
