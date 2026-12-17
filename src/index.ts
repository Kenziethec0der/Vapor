import { FileSystem, dlGame } from "./fs";
import { obfuscator } from "./obfuscate";
import { renderVapor } from "./ui/vapor";

declare global {
  interface Window {
    $fs: FileSystem;
    $dl: typeof dlGame;
  }
}

async function setup() {
  try {
    await navigator.serviceWorker.register("/sw.js");
  } catch {}

  const fs = new FileSystem();
  await fs.init();
  window.$fs = fs;
  window.$dl = dlGame;

  const app = document.getElementById("app")!;
  try {
    obfuscator(document);
  } catch {}

  renderVapor(app);

  window.addEventListener("popstate", () => renderVapor(app));
}

setup();
