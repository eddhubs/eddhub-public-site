// Regenerate both social cards from the website components.
// Run against a freshly built site with npm run review running on loopback.
import { chromium } from "playwright-core";
const browser = await chromium.launch(process.env.EDD_BROWSER_PATH
  ? { executablePath: process.env.EDD_BROWSER_PATH }
  : { channel: process.env.EDD_BROWSER || "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
  await page.goto("http://127.0.0.1:4329/locations/");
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

  // The bonus is shared independently of the local interest invitation.
  await page.goto("http://127.0.0.1:4329/driver-launch-bonus/");
  await page.evaluate(async () => {
    const logo = document.querySelector(".wordmark img");
    const headline = document.querySelector("main h1");
    const rider = document.querySelector(".mini-scene img");
    const checkers = document.querySelector(".checkers");
    const card = document.createElement("main");
    card.id = "offer";
    const line = document.createElement("p");
    line.textContent = "First 20 to qualify in each city.";
    const detail = document.createElement("b");
    detail.textContent = "10 eligible runs in one city. One bonus per driver.";
    const url = document.createElement("span");
    url.textContent = "Terms at eddhub.co.uk/driver-launch-bonus";
    card.append(logo, headline, line, rider, detail, url, checkers);
    document.body.replaceChildren(card);
    await Promise.all(Array.from(document.images, (img) => img.decode()));
  });
  await page.addStyleTag({ content: `
    #offer {
      position: relative; width: 1200px; height: 630px; overflow: hidden;
      background: linear-gradient(144deg,#fff8e9 40%, #ffdc77 100%);
    }
    #offer > * { position:absolute; left:60px; }
    #offer > img:first-child { width:175px; height:auto; top:37px; }
    #offer h1 { font-size:116px; line-height:.92; top:148px; margin:0; letter-spacing:-.055em; }
    #offer img:nth-of-type(2) { width:500px; left:auto; right:16px; top:48px; }
    #offer p { font-size:41px; letter-spacing:-.034em; font-weight:830; top:393px; }
    #offer b { font-size:25px; font-weight:660; letter-spacing:-.015em; top:458px; }
    #offer span { color:var(--red); font-size:23px; font-weight:800; top:527px; }
    #offer .checkers { bottom:0; width:100%; left:0; }
  ` });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "public/media/campaigns/driver-launch-bonus.jpg", quality: 92, animations: "disabled" });
} finally {
  await browser.close();
}
