import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { readdirSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const base = "http://127.0.0.1:4339",
  inbox = "http://127.0.0.1:4340";
const report = { pages: 0, links: 0, widths: [320, 390, 768, 1024, 1440], checks: [], errors: [], axe: [] };
const files = readdirSync("dist/client", { recursive: true }).map((path) => path.replaceAll("\\", "/"));
const paths = files
  .filter((f) => f.endsWith("index.html") && !/^(?:legal-editions|legal-updates|edd-inbox)\//.test(f))
  .map((f) => "/" + f.replace(/index.html$/, ""));
const out = ".wrangler/review";
mkdirSync(out, { recursive: true });
const server = spawn(process.execPath, ["scripts/preview.mjs", "--qa"], {
  windowsHide: true,
  stdio: ["ignore", "pipe", "inherit"],
});
let browser;
try {
  await Promise.race([
    once(server.stdout, "data"),
    once(server, "exit").then(() => {
      throw Error("QA server failed");
    }),
  ]);
  browser = await chromium.launch({ channel: process.env.EDD_BROWSER || "chrome" });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
    hasTouch: true,
  });
  context.setDefaultTimeout(5500);
  context.on("page", (p) => p.on("pageerror", (e) => report.errors.push(p.url() + " " + e.message)));
  context.on("response", (r) => {
    if (r.status() >= 400) report.errors.push(r.status() + " " + r.url());
  });
  context.on("request", (r) => {
    if (![base, inbox].includes(new URL(r.url()).origin)) report.errors.push("External request " + r.url());
  });
  const page = await context.newPage();
  const shot = async (name, p = page) =>
    p.screenshot({ path: out + "/" + name + ".png", animations: "disabled" });
  const click = async (sel) => page.locator(sel).click();
  const contains = async (sel, text) => assert.match(await page.locator(sel).innerText(), text, sel);
  const goto = async (path) => {
    await page.goto(base + path);
    await page.evaluate(() => document.fonts.ready);
  };
  async function audit(p, name) {
    const { violations } = await new AxeBuilder({ page: p })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    for (const v of violations)
      report.axe.push([name, v.id, v.nodes.slice(0, 4).map((n) => [n.target, n.failureSummary])]);
    report.checks.push(name);
  }
  await goto("/");
  assert.ok(await page.locator("#site-choices").isVisible());
  await shot("cookie-phone");
  await audit(page, "cookie banner");
  await click("[data-answer=no]");
  await shot("home-phone");
  await click("#menu-btn");
  assert.ok(await page.locator("#menu").isVisible());
  await page.keyboard.press("Escape");
  assert.ok(await page.locator("#menu").isHidden());
  await click('[data-role="driver"]');
  await click('[data-story="driver"] .step:nth-child(2)');
  assert.equal(await page.locator('[data-story="driver"] .example').getAttribute("data-frame"), "1");
  await page.locator('[name="orders"]').fill("120");
  assert.equal(await page.evaluate(() => localStorage.getItem("eddhub.figures.v1")), null);
  await click("[data-cookie-settings]");
  await click("[data-answer=yes]");
  await page.locator('[name="orders"]').fill("100");
  await page.locator('[name="basket"]').fill("25");
  await contains("[data-other]", /£375\.00/);
  await contains("[data-sub-plus]", /£274\.99/);
  await contains("[data-none-plus]", /£350\.00/);
  await page.locator('[name="orders"]').fill("50");
  await goto("/pricing/#compare");
  assert.equal(await page.locator('[name="orders"]').inputValue(), "50");
  await contains("[data-sub-diff]", /£37\.51 less/);
  await page.locator('[name="basket"]').fill("10");
  await contains("[data-none-diff]", /£100\.00 more/);
  await page.locator('[name="orders"]').fill("0");
  assert.ok(await page.locator(".cost").isHidden());
  await click('form.ledger button[type="reset"]');
  await page.locator(".cost").waitFor({ state: "visible" });
  await page.locator('[name="rate"]').fill("18");
  await contains("[data-other]", /£450\.00/);
  await click("[data-cookie-settings]");
  await click("[data-answer=no]");
  assert.equal(await page.evaluate(() => localStorage.getItem("eddhub.figures.v1")), null);
  await goto("/for-takeaways/");
  await click('[data-slip="0"] button');
  await page.locator('[data-slip="1"] input').fill("36");
  await page.locator('[data-slip="1"] select').selectOption({ label: "£6.00" });
  await click('[data-slip="1"] button');
  await contains('[data-slip="2"] p', /36 Sample Street · £6\.00/);
  await click('[data-slip="2"] button');
  await goto("/for-drivers/");
  for (const steps of [
    ["accept"],
    ["pass"],
    ["bid", "sent", "miss"],
    ["bid", "sent", "picked", "expire"],
    ["bid", "sent", "picked", "win"],
  ]) {
    for (const next of steps) await click('[data-next="' + next + '"]');
    assert.ok(await page.locator('[data-stage="' + steps.at(-1) + '"]').isVisible());
    await click('[data-next="start"]');
  }
  await goto("/");
  await click(".ask-edd");
  await audit(page, "open chat");
  const ask = async (q, rx) => {
    const pending = page.waitForResponse((r) => r.url().endsWith("/api/edd"));
    await page.locator("#ask-question").fill(q);
    await page.locator("#ask-question").press("Enter");
    const r = await pending;
    assert.equal(r.status(), 200);
    assert.equal((await r.json()).recorded, true);
    await page.locator(".edd").last().filter({ hasText: rx }).waitFor();
  };
  await ask("Can I bid on jobs?", /miss the job/);
  await ask("Can I have a carbonara recipe?", /only answer questions about EDD Hub/);
  await shot("chat-phone");
  await ask("Does EDD supply uniforms?", /confirmed answer/);
  await page.locator(".edd a").last().click();
  await page.locator("#general-enquiry").waitFor({ state: "visible" });
  await audit(page, "enquiry selected");
  assert.equal(await page.locator("#general-enquiry textarea").inputValue(), "");
  const denied = await fetch(base + "/api/edd-review", {
    method: "POST",
    headers: { origin: base, "Content-Type": "application/json" },
    body: "{}",
  });
  assert.equal(denied.status, 401);
  const owner = await context.newPage();
  await owner.setViewportSize({ width: 1240, height: 920 });
  await owner.goto(inbox);
  await owner.locator("#review").waitFor({ state: "visible" });
  assert.match(await owner.locator("#counts").innerText(), /1 chat · 3 questions · 1 unanswered/);
  await owner.locator("#threads summary").click();
  await shot("inbox", owner);
  await audit(owner, "private review");
  await owner.locator("#filter").selectOption("enquiry");
  assert.match(await owner.locator("#threads summary").textContent(), /uniforms/);
  await owner.locator("#search").fill("absent");
  assert.equal(await owner.locator("#threads details").count(), 0);
  await owner.close();
  const ids = new Map(),
    links = [];
  for (const path of paths) {
    await goto(path);
    report.pages++;
    const details = await page.evaluate(() => ({
      ids: Array.from(document.querySelectorAll("[id]"), (e) => e.id),
      links: Array.from(document.querySelectorAll("a[href]"), (e) => e.href),
    }));
    ids.set(path, new Set(details.ids));
    for (const link of details.links) links.push([path, link]);
    for (const width of report.widths) {
      await page.setViewportSize({ width, height: width > 760 ? 920 : 844 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (overflow > 1) report.errors.push(path + " " + width + " overflow by " + overflow);
    }
    if (["/", "/for-drivers/", "/for-takeaways/", "/pricing/", "/perth-driver-launch-bonus/"].includes(path))
      await shot(path === "/" ? "home-desktop" : path.split("/")[1] + "-desktop");
    if (path === "/pricing/") {
      await page.locator("#compare").evaluate((e) => e.scrollIntoView());
      await shot("calculator");
    }
    await audit(page, path);
  }
  for (const [from, href] of links) {
    const u = new URL(href);
    if (u.origin !== base) continue;
    report.links++;
    const path = decodeURI(u.pathname).replace(/\/?$/, "/");
    if (ids.has(path)) {
      if (u.hash && !ids.get(path).has(decodeURIComponent(u.hash.slice(1))))
        report.errors.push(from + " missing target " + href);
    } else if (!existsSync("dist/client" + decodeURI(u.pathname)))
      report.errors.push(from + " missing " + href);
  }
  const blocked = await browser.newContext({ viewport: { width: 320, height: 640 } });
  await blocked.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Blocked", "SecurityError");
      },
    }),
  );
  const noStorage = await blocked.newPage();
  await noStorage.goto(base);
  await noStorage.locator("[data-answer=yes]").click();
  assert.ok(await noStorage.locator("#site-choices").isHidden());
  await noStorage.locator('[name="orders"]').fill("100");
  assert.match(await noStorage.locator("[data-other]").innerText(), /£375/);
  await noStorage.reload();
  await noStorage.locator("#site-choices").waitFor();
  await blocked.close();
  assert.equal(
    report.errors.length + report.axe.length,
    0,
    "Review browser errors and Axe results in .wrangler/review/report.json",
  );
} finally {
  writeFileSync(out + "/report.json", JSON.stringify(report, null, 2));
  console.log(
    report.pages +
      " pages, " +
      report.links +
      " internal links, " +
      report.checks.length +
      " accessibility states.",
  );
  console.log(
    JSON.stringify(
      { errors: [...new Set(report.errors)].slice(0, 20), axe: report.axe.slice(0, 6) },
      null,
      2,
    ),
  );
  await browser?.close();
  server.kill();
}
