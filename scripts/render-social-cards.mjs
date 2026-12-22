// Regenerate the local interest card from the website components.
// Run against a freshly built site with npm run review running on loopback.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const browser = await chromium.launch(process.env.EDD_BROWSER_PATH
  ? { executablePath: process.env.EDD_BROWSER_PATH }
  : { channel: process.env.EDD_BROWSER || "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
  await page.goto("http://127.0.0.1:4329/locations/");
  assert.equal((await page.locator(".pitch h1").innerText()).replace(/\s+/g, " ").trim(), "Make more. Keep more.");
  await page.evaluate(async () => {
    const logo = document.querySelector(".wordmark img");
    const headline = document.querySelector(".pitch h1");
    const map = document.querySelector(".town-map");
    const checkers = document.querySelector(".checkers");
    const card = document.createElement("main");
    card.id = "invite";
    const line = document.createElement("p");
    line.textContent = "Bring EDD Hub to your town.";
    const url = document.createElement("b");
    url.textContent = "eddhub.co.uk/locations";
    card.append(logo, headline, line, map, url, checkers);
    document.body.replaceChildren(card);
    await Promise.all(Array.from(document.images, (img) => img.decode()));
  });
  await page.addStyleTag({ content: `
    #invite {
      position: relative; width: 1200px; height: 630px; overflow: hidden;
      background: linear-gradient(158deg,#fff8e9 30%, #ffe39a);
    }
    #invite > * { position:absolute; left:60px; }
    #invite > img { width:175px; height:auto; top:40px; }
    #invite h1 { font-size:102px; line-height:.94; top:167px; margin:0; letter-spacing:-.055em; }
    #invite .town-map { width:535px; left:auto; right:21px; top:157px; transform:rotate(3deg); }
    #invite p { font-size:36px; letter-spacing:-.025em; font-weight:780; top:390px; }
    #invite b {
      font-size:26px; font-weight:820; letter-spacing:-.01em; top:485px; padding:11px 26px;
      background:var(--red); color:white; border-radius:60px;
    }
    #invite .checkers { bottom:0; width:100%; left:0; }
  ` });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "public/images/brand/edd-your-town.png", animations: "disabled" });
} finally {
  await browser.close();
}
