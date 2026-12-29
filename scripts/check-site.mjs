import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { readFileSync, readdirSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const base = "http://127.0.0.1:4339",
  inbox = "http://127.0.0.1:4340";
const report = {
  pages: 0,
  links: 0,
  widths: [320, 390, 768, 1024, 1440],
  checks: [],
  errors: [],
  axe: [],
};
const files = readdirSync("dist/client", { recursive: true }).map((path) => path.replaceAll("\\", "/"));
const paths = files
  .filter((f) => f.endsWith("index.html") && !/^(?:legal-editions|legal-updates|edd-inbox)\//.test(f))
  .map((f) => "/" + f.replace(/index.html$/, ""));
// Ensure links, metadata, help prompts and prerendered pages all retire together.
const oldOffer = /driver-launch-bonus|bonus-bar|driver (?:launch )?bonus|£50\b|10 eligible runs|first 20 (?:per city|drivers)/i;
assert.ok(!files.some((path) => /driver-launch-bonus/i.test(path)), "Stale campaign file in build");
for (const file of ["sitemap.xml", ...paths.map((path) => path.slice(1) + "index.html")])
  assert.doesNotMatch(readFileSync("dist/client/" + file, "utf8"), oldOffer, file);
const signup = 'a[href="https://eddhub.app/driver/register"]';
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
  browser = await chromium.launch(process.env.EDD_BROWSER_PATH
    ? { executablePath: process.env.EDD_BROWSER_PATH }
    : { channel: process.env.EDD_BROWSER || "chrome" });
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
    if (![base, inbox].includes(new URL(r.url()).origin))
      report.errors.push("External request " + r.url());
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
  await click('[data-story="driver"] .step:nth-of-type(2)');
  assert.equal(await page.locator('[data-story="driver"] .example').getAttribute("data-frame"), "1");
  await page.locator('[name="orders"]').fill("120");
  assert.equal(await page.evaluate(() => localStorage.getItem("eddhub.figures.v1")), null);
  await click("[data-cookie-settings]");
  const check = page.locator("#site-choices input[name=figures]");
  assert.equal(await check.isChecked(), false);
  const initialURL = page.url();
  await check.check();
  await click("[data-answer=save]");
  assert.equal(page.url(), initialURL);
  assert.equal(
    await page.evaluate(() => JSON.parse(localStorage.getItem("eddhub.figures.v1")).orders),
    "120",
  );
  await click("[data-cookie-settings]");
  assert.equal(await check.isChecked(), true);
  await check.uncheck();
  await click("[data-answer=save]");
  assert.equal(await page.evaluate(() => localStorage.getItem("eddhub.figures.v1")), null);
  await click("[data-cookie-settings]");
  await check.check();
  await click("[data-answer=save]");
  await page.locator('[name="orders"]').fill("100");
  await page.locator('[name="basket"]').fill("25");
  await contains("[data-other]", /£375\.00/);
  await contains("[data-base-sub]", /£187\.01 less/);
  await contains("[data-base-none]", /£110\.00 less/);
  await contains("[data-sub-plus]", /£289\.99/);
  await contains("[data-none-plus]", /£367\.00/);
  await contains("[data-service]", /£13\.00/);
  await contains("[data-standard-service]", /£15\.00/);
  assert.deepEqual(await page.locator(".ledger input").evaluateAll(nodes => nodes.map(el => el.name)), ["orders", "basket", "rate"]);
  await page.evaluate(() => {
    localStorage.setItem("eddhub.figures.v1", JSON.stringify({orders:"100",basket:"25",rate:"15",driver:"2"}));
  });
  await goto("/");
  await contains("[data-service]", /£13\.00/);
  await contains("[data-takeaway-heading]", /Snap and Send/);
  await click('[data-role="driver"]');
  assert.ok(await page.locator("[data-takeaway-heading]").isHidden());
  await click('[data-role="takeaway"]');
  assert.ok(await page.locator("[data-takeaway-heading]").isVisible());
  await page.locator('[name="orders"]').fill("50");
  assert.ok(await page.evaluate(() => !("driver" in JSON.parse(localStorage.getItem("eddhub.figures.v1")))));
  await goto("/pricing/#compare");
  assert.equal(await page.locator('[name="orders"]').inputValue(), "50");
  await contains("[data-sub-diff]", /£30\.01 less/);
  await page.locator('[name="basket"]').fill("10");
  await contains("[data-none-diff]", /£108\.50 more/);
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
  assert.equal(await page.locator('a[href*="/login"]').count(), 0);
  const counter = page.locator(".counter");
  const shop = counter.locator("summary");
  assert.ok(!(await counter.evaluate((node) => node.open)));
  assert.ok(await page.locator("[data-practice-trigger]").isVisible());
  await shop.focus();
  await page.keyboard.press("Enter");
  await page.locator("[data-notice]").waitFor({ timeout: 28000 });
  await contains("[data-notice]", /Scan complete/);
  assert.match(await page.locator("[data-address]").inputValue(), /14 Sample Street, Scone/i);
  assert.equal(await page.locator("[data-pay]").inputValue(), "5.00");
  await audit(page, "scan review");
  await shot("slip-review");
  await page.locator("[data-address]").fill("36 Sample Street, Bridge of Earn");
  assert.equal(await page.locator("[data-pay]").inputValue(), "6.00");
  await page.locator("[data-pay]").fill("6.25");
  await page.locator("[data-address]").fill("18 Sample Street, Scone");
  assert.equal(await page.locator("[data-pay]").inputValue(), "6.25");
  await click("[data-send]");
  await contains('[data-slip="2"] p[role=status]', /£6.25/);
  await click("[data-again]");
  const sample = await page.evaluate(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1100;
    canvas.height = 420;
    const pen = canvas.getContext("2d");
    pen.fillStyle = "white";
    pen.fillRect(0, 0, 1100, 420);
    pen.font = "bold 48px Arial";
    pen.fillStyle = "black";
    [
      "PRACTICE KITCHEN",
      "Order ref: 784",
      "Delivery address:",
      "31 Demo Road, Bridge of Earn",
      "PH2 6AB",
    ].forEach((row, i) => pen.fillText(row, 30, 80 + i * 67));
    return canvas.toDataURL("image/png").split(",")[1];
  });
  const requests = [];
  const record = (r) => requests.push(r.method());
  page.on("request", record);
  await page
    .locator('input[type="file"]')
    .last()
    .setInputFiles({
      name: "fictional.png",
      mimeType: "image/png",
      buffer: Buffer.from(sample, "base64"),
    });
  await page.locator("[data-notice]").waitFor({ timeout: 28000 });
  assert.equal(await page.locator("[data-pay]").inputValue(), "6.00");
  assert.equal(await page.locator("[data-reference]").inputValue(), "784");
  assert.match(await page.locator("[data-address]").inputValue(), /Demo Road/i);
  await shop.click();
  assert.ok(await page.locator("[data-practice-trigger]").isVisible());
  await page.waitForFunction(() => !document.querySelector("[data-address]").value);
  assert.ok(!(await page.locator(".slip-demo").isVisible()));
  await click("[data-practice-trigger]");
  await page.locator("[data-notice]").waitFor({ timeout: 28000 });
  await click("[data-reset]");
  assert.equal(await page.locator("[data-address]").inputValue(), "");
  assert.ok(requests.every((m) => m === "GET"));
  page.off("request", record);
  await goto("/how-it-works/");
  for (const role of ["takeaway", "driver"])
    assert.equal(await page.locator('[data-story="' + role + '"] .step').count(), 2);
  await page.locator("[data-sample]").evaluate((button) => {
    window.scrollBy(0, button.getBoundingClientRect().bottom - innerHeight + 20);
  });
  await page.locator(".ask-edd").waitFor({ state: "hidden" });
  await page.locator("#how-it-works").screenshot({ path: out + "/practice-phone.png" });
  // The compact Snap and Send demo may already occupy the corner on the first screen.
  await page.locator("#join").evaluate((el) => el.scrollIntoView());
  await page.locator(".ask-edd").waitFor({ state: "visible" });
  await page.locator("[data-story=takeaway] .step").last().click();
  assert.ok(await page.locator("[data-send]").isVisible());
  await goto("/legal/account-deletion/");
  await contains("main", /Request account deletion/);
  await contains("main", /Save private request reference/);
  await goto("/legal/payment-billing/");
  await contains("main aside a[href='#scope']", /Scope and priority/);
  await contains("main #calculation", /2% once/);
  await contains("main #collection", /separately authorise Stripe/);
  await contains("main #collection", /suspend further requests while the outcome is uncertain/);
  await contains("main #shortfall", /never recover the shortfall from the driver or collect it twice/);
  await contains("main #payouts", /without deducting our fees/);
  await contains("main #authority", /Do not pay the same item by card/);
  await contains('main a[href="/legal-editions/3.0/payment-billing.pdf"]', /Download PDF/);
  await contains("footer .imprint", /Registered in Scotland.*SC891642/);
  assert.equal(await page.locator('main a[href="https://stripe.com/legal/bacs-direct-debit-guarantee"]').count(), 1);
  await goto("/legal/");
  await click("main details summary");
  await contains("main details", /Edition 2[.]2.*2[.]1.*2[.]0/s);
  await goto("/legal/privacy-notice/#website-chat");
  await contains("#website-enquiries", /Ask EDD/);
  await contains("#delivery-customers h2", /takeaway arranges your delivery/);
  await contains("#work-location h2", /Offers and active deliveries/);
  await contains("#document-reading h2", /AI assistance and human decisions/);
  await contains("#cookies h2", /Cookies and device storage/);
  await goto("/for-drivers/");
  const hook = await page.locator(".pitch .lead").innerText();
  assert.equal(hook.replace(/\s+/g, " ").trim(), "Make more. 6 is too little? Ask for more.");
  assert.deepEqual(await page.locator(".offer-picture .offer text, .offer-picture .answer text").allTextContents(), ["6", "7?"]);
  await contains(".offer-picture .scene-sign", /Try a bid/);
  await contains(".scene-hero .note", /Only bid when safely parked.*you miss the run/);
  assert.ok(await page.locator(".offer-demo .practice").isHidden());
  await click(".offer-demo .scene-sign");
  await audit(page, "driver offer from the shop");
  await contains(".offer-head b", /£6\.00/);
  await click('[data-arrival="10"]');
  await contains("[data-stage=posted]", /pickup in 10 min/);
  await click("[data-stage=posted] [data-next=back]");
  await click("[data-stage=start] [data-next=bid]");
  await contains(".sum", /£6[.]00/);
  await click("[data-eta='5']");
  await contains("[data-stage=same]", /immediately/);
  await click("[data-stage=same] [data-next=bid]");
  await click("[data-extra='25']");
  await contains(".sum", /£6[.]25/);
  await click("[data-round]");
  await contains(".sum", /£7[.]00/);
  assert.ok(await page.locator("[data-round]").isDisabled());
  await click("[data-extra=custom]");
  await page.locator(".test-bid input").fill("5.99");
  assert.ok(await page.locator("[data-eta='10']").isDisabled());
  await page.locator(".test-bid input").fill("7.25");
  await click("[data-eta='10']");
  await contains("[data-stage=sent]", /£7[.]25/);
  await contains("[data-stage=sent]", /10 minutes/);
  await click("[data-next=start]");
  for (const steps of [
    ["posted", "accept"],
    ["pass"],
    ["bid", "sent", "miss"],
    ["bid", "sent", "picked", "expire"],
    ["bid", "sent", "picked", "win"],
  ]) {
    for (const next of steps) {
      if (next === "sent") {
        await click("[data-extra='100']");
        await click("[data-eta='5']");
      } else {
        await page.locator('[data-next="' + next + '"]:visible').first().click();
      }
    }
    const outcome = steps.at(-1);
    const stage = page.locator('[data-stage="' + outcome + '"]');
    assert.ok(await stage.isVisible());
    if (outcome === "accept") assert.match(await stage.innerText(), /£6[.]00/);
    if (outcome === "miss") assert.match(await stage.innerText(), /missed this run/);
    if (outcome === "win") assert.match(await stage.innerText(), /£7[.]00/);
    await click('[data-next="start"]');
  }
  await click("[data-stage=start] [data-next=bid]");
  await click(".close-offer");
  await page.locator(".offer-demo .scene-sign").waitFor();
  // Let the native toggle handler finish resetting the closed demo before reopening.
  await page.locator(".offer-demo:not([open]) [data-stage=start]:not([hidden])").waitFor({state: "attached"});
  await page.locator(".offer-demo > summary").press("Enter");
  await page.locator("[data-stage=start]").waitFor();
  await goto("/how-it-works/");
  await click('[data-try-role="driver"]');
  await page.locator('[data-story="driver"]').waitFor();
  await page.locator('[data-try-role="takeaway"]').click();
  await page.locator('[data-story="takeaway"]').waitFor();
  await goto("/about/");
  await click(".chips");
  await contains(".till [role=status]", /same/);
  assert.equal(await page.locator(".till .extra").first().evaluate(el => getComputedStyle(el).opacity), "1");
  await click(".chips");
  await contains(".till [role=status]", /One burger/);
  await goto("/faqs/");
  await click("[data-open-edd]");
  await page.locator("#ask-panel[open]").waitFor();
  await page.keyboard.press("Escape");
  await page.locator("[data-open-edd]:focus").waitFor();
  const faq = page.locator("#faq-search");
  const allAnswers = await page.locator(".answer-list details").count();
  await faq.fill("slip");
  const photo = page.locator(".answer-list details:visible").first();
  assert.match(await photo.locator("summary").innerText(), /create a run from a photo/i);
  assert.match(await photo.textContent(), /slip/i);
  await faq.fill("driver bonus");
  assert.equal(await page.locator(".answer-list details:visible").count(), 0);
  await faq.fill("no_matching_question");
  assert.equal(await page.locator(".answer-list details:visible").count(), 0);
  assert.ok(await page.locator(".lookup .empty a").isVisible());
  await click(".lookup button");
  assert.equal(await page.locator(".answer-list details:visible").count(), allAnswers);
  await page.locator(".answer-list summary").first().click();
  await audit(page, "FAQ search and accordion");
  await goto("/");
  await page.locator("#join").evaluate(el => el.scrollIntoView());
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
  await ask("What is your motto?", /Make more\. Keep more\. Drivers can bid.*Takeaways set the price/);
  await ask("Can I bid on jobs?", /miss the job/);
  await ask("Can I have a carbonara recipe?", /only answer questions about EDD Hub/);
  await shot("chat-phone");
  await ask("Does EDD supply uniforms?", /confirmed answer/);
  await page.locator(".edd a").last().click();
  await page.locator("#general-enquiry").waitFor({ state: "visible" });
  await audit(page, "enquiry selected");
  assert.equal(await page.locator("#general-enquiry textarea").inputValue(), "");
  // A shared link must expose its topic, including the selector above the form.
  const belowHeader = async (selector) => {
    await page.waitForFunction((selector) => {
      const bar = document.querySelector(".site-head").getBoundingClientRect();
      const target = document.querySelector(selector)?.getBoundingClientRect();
      return bar.top === 0 && target && target.top >= bar.bottom - 1 && target.top < innerHeight;
    }, selector);
  };
  await belowHeader("#topic-title");
  await goto("/contact/");
  assert.equal(await page.locator("[data-contact-form]:visible").count(), 1);
  assert.ok(await page.locator("#general-enquiry").isVisible());
  await shot("contact-phone");
  await click(".site-head .ask-edd");
  await page.locator("#ask-panel").waitFor();
  await page.keyboard.press("Escape");
  await page.locator("#ask-panel").waitFor({state:"hidden"});
  const topic = (type) => '[data-enquiry-trigger][aria-controls="' + type + '-enquiry"]';
  await page.locator("#general-enquiry textarea").fill("Fictional draft for the team");
  await click(topic("driver"));
  assert.equal(await page.locator("#driver-enquiry textarea").inputValue(), "");
  await click(topic("general"));
  assert.equal(await page.locator("#general-enquiry textarea").inputValue(), "Fictional draft for the team");
  await page.goBack();
  await page.locator("#driver-enquiry").waitFor();
  await page.goForward();
  await page.locator("#general-enquiry").waitFor();
  await belowHeader("#topic-title");

  // Intercept all sends locally. The first attempt checks preservation of a failed draft.
  const submitted = [];
  await page.route(base + "/api/website-enquiry", async (route) => {
    submitted.push(route.request().postDataJSON());
    await route.fulfill({ json: { ok: submitted.length > 1 } });
  });
  for (const [type, extra] of Object.entries({
    takeaway: "businessName", driver: "vehicleType", partnership: "organisationName", general: "subject",
  })) {
    await goto("/contact/#" + type + "-enquiry");
    const form = page.locator("#" + type + "-enquiry");
    await form.waitFor();
    await belowHeader("#topic-title");
    assert.equal(await page.locator(topic(type)).getAttribute("aria-pressed"), "true");
    assert.equal(await page.locator("[data-contact-form]:visible").count(), 1);
    assert.equal(await form.locator("[required]").count(), 3);
    const send = form.locator("button[type=submit]");
    const before = submitted.length;
    await send.click();
    assert.equal(submitted.length, before);
    await form.locator("[name=name]").fill("Website Example");
    await form.locator("[name=email]").fill("fiction@example.test");
    await form.locator("textarea").fill("Example question about " + type);
    await form.locator("summary").click();
    await form.locator("[name=" + extra + "]").fill("Example");
    await page.waitForFunction(() => {
      const field = document.activeElement.getBoundingClientRect();
      const header = document.querySelector(".site-head").getBoundingClientRect();
      return field.top >= header.bottom + 6 && field.bottom <= innerHeight - 6;
    });
    await audit(page, "contact " + type + " optional fields");
    await send.click();
    if (!before) {
      await form.locator('[data-tone="error"]').waitFor();
      assert.equal(await form.locator("textarea").inputValue(), "Example question about " + type);
      assert.ok(await form.locator("[data-fallback] a").isVisible());
      await send.click();
    }
    await form.locator('[data-tone="success"]').waitFor();
    const post = submitted.at(-1);
    assert.equal(post.enquiryType, type);
    assert.equal(post[extra], "Example");
    assert.equal(post.website, "");
    assert.ok(Number(post.startedAt) > 0);
    assert.equal(post.message, "Example question about " + type);
    await form.locator(".again").click();
    assert.equal(await form.locator("textarea").inputValue(), "");
    assert.equal(await form.locator("[name=email]").inputValue(), "");
  }
  assert.equal(submitted.length, 5);
  await page.unroute(base + "/api/website-enquiry");

  // Both generations of printed links resolve to the current Drivers page.
  for (const slug of ["perth-driver-launch-bonus", "driver-launch-bonus"]) {
    for (const path of ["/" + slug, "/" + slug + "/", "/" + slug + "/terms/", "/media/campaigns/" + slug + ".jpg"]) {
      const retired = await fetch(base + path + "?source=flyer", { redirect: "manual" });
      if (!path.startsWith("/media/")) {
        assert.equal(retired.status, 301);
        assert.equal(retired.headers.get("location"), "https://eddhub.co.uk/for-drivers/");
        continue;
      }
      assert.equal(retired.status, 410);
      assert.equal(retired.headers.get("location"), null);
      assert.equal(await retired.text(), "Gone");
    }
  }
  await goto("/locations/");
  await click(".site-head .ask-edd");
  await ask("Can I register in Manchester as a driver?", /register your interest in Manchester/i);
  await page.locator(".edd a").last().click();
  await page.waitForURL(url => url.pathname === "/locations/" && url.searchParams.get("town") === "Manchester");
  await page.locator("[data-town]").waitFor();
  assert.equal(await page.locator("[data-town]").inputValue(), "Manchester");
  assert.ok(await page.locator('[name="enquiryType"][value="driver"]').isChecked());
  assert.ok(await page.locator("[data-pilot]").isHidden());
  await goto("/locations/perth/");
  assert.ok(await page.locator(signup).isVisible());
  await click(".perth .scene-sign");
  await page.waitForURL(base + "/for-drivers/");
  assert.equal(await page.locator(signup).count(), 2);
  assert.ok(await page.locator(".pitch " + signup).isVisible());
  await shot("driver-phone");
  await click('a[href="#driver-pay"]');
  await belowHeader("#driver-pay");
  await contains("#driver-pay", /never deduct a service fee or a payout fee/);

  // Exercise both sides of a local invitation. No contact, clipboard or share leaves this fixture.
  const interestPosts = [];
  await page.route(base + "/api/website-enquiry", async route => {
    interestPosts.push(route.request().postDataJSON());
    await route.fulfill({ json: { ok: interestPosts.length > 1 } });
  });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "share", { value: async (draft) => { window.testShare = draft; } });
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (value) => { window.testCopy = value; } },
    });
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await goto("/for-drivers/");
  await contains("h1", /Don’t just reject\.\s*Have a say!/);
  await click(".area-link");
  await page.waitForLoadState();
  const townField = page.locator("[data-town]");
  const interest = page.locator("[data-interest]");
  const register = interest.locator("button[type=submit]");
  const localEmail = interest.locator("[name=email]");
  assert.ok(await interest.locator("[value=driver]").isChecked());
  await townField.fill("Perth");
  assert.ok(await interest.locator("[data-pilot]").isVisible());
  assert.ok(await register.isHidden());
  await click("[data-pilot] a");
  await page.waitForLoadState();
  assert.equal(new URL(page.url()).pathname, "/locations/perth/");
  for (const role of ["driver", "takeaway"]) {
    assert.ok(await page.locator('main a[href="https://eddhub.app/' + role + '/register"]').isVisible());
  }
  await goto("/for-takeaways/");
  await shot("takeaway-phone");
  await contains(".hook", /You set the £/);
  assert.equal(await page.locator(".pound[aria-hidden=true]").innerText(), "£");
  assert.equal(await page.locator(".hook .sr-only").innerText(), "price");
  await contains(".butter h2", /Backup drivers for\s+Perth takeaways/);
  await click(".area-link");
  await page.waitForLoadState();
  assert.ok(await interest.locator("[value=takeaway]").isChecked());
  await townField.fill("user@example.test");
  await localEmail.fill("demo@example.test");
  await register.click();
  assert.equal(interestPosts.length, 0);
  await townField.fill("St. Andrews");
  await contains("[data-map-label]", /St\. Andrews/);
  await audit(page, "town interest selected");
  await register.click();
  await interest.locator(".problem").waitFor();
  assert.equal(await localEmail.inputValue(), "demo@example.test");
  await register.click();
  await interest.locator("[data-success]").waitFor();
  await contains("[data-success]", /St\. Andrews/);
  assert.equal(await localEmail.inputValue(), "");
  assert.equal(interestPosts.length, 2);
  assert.equal(interestPosts[1].enquiryType, "takeaway");
  assert.equal(interestPosts[1].campaign, "make-more-keep-more");
  assert.equal(interestPosts[1].city, "St. Andrews");
  await click("[data-share]");
  await click("[data-copy]");
  const [draft, copy] = await page.evaluate(() => [window.testShare, window.testCopy]);
  const whatsApp = new URL(await page.locator("[data-whatsapp]").getAttribute("href"));
  assert.equal(whatsApp.origin, "https://wa.me");
  assert.equal(whatsApp.searchParams.get("text"), copy);
  assert.equal(draft.title, "Make more. Keep more. | EDD Hub");
  assert.ok(copy.startsWith("Make more. Keep more.\n"));
  assert.equal(copy, draft.text + "\n" + draft.url);
  assert.doesNotMatch(copy, /demo|example\.test|as=/);
  assert.equal(draft.url, "https://eddhub.co.uk/locations/?town=St.+Andrews");
  await audit(page, "local invitation shared");
  const received = new URL(draft.url);
  await goto(received.pathname + received.search);
  assert.equal(await townField.inputValue(), "St. Andrews");
  assert.equal(await interest.locator("input:checked").count(), 0);
  assert.equal(await localEmail.inputValue(), "");
  await page.evaluate(() => { navigator.clipboard.writeText = async () => { throw new Error("Denied"); }; });
  await click("[data-copy]");
  assert.equal(await interest.locator("textarea").inputValue(), copy);
  await townField.fill("Stirling");
  assert.ok(await interest.locator("textarea").isHidden());
  await interest.locator("[value=driver]").check();
  await localEmail.fill("fictional@example.test");
  await register.click();
  await interest.locator("[data-success]").waitFor();
  assert.equal(interestPosts[2].enquiryType, "driver");
  assert.equal(interestPosts[2].city, "Stirling");
  for (const city of ["Dundee", "Fife"]) {
    await goto("/locations/" + city.toLowerCase() + "/");
    assert.equal(await townField.inputValue(), city);
    await click("[data-copy]");
    assert.ok((await page.evaluate(() => window.testCopy)).endsWith("?town=" + city));
  }
  await goto("/locations/?town=Stirling");
  await shot("invite-phone");
  await page.unroute(base + "/api/website-enquiry");

  for (const [width, height] of [[320, 640], [736, 375], [1440, 900]]) {
    await page.setViewportSize({width, height});
    await goto("/legal/privacy-notice/#website-enquiries");
    await belowHeader("#website-enquiries");
    assert.equal(await page.locator(".site-head").evaluate((el) => el.getBoundingClientRect().top), 0);
    assert.ok(await page.evaluate(() => scrollY > 0));
    if (width < 980) {
      await click("#menu-btn");
      await page.locator("#menu-chat").scrollIntoViewIfNeeded();
      await belowHeader("#menu-chat");
      await page.keyboard.press("Escape");
      assert.ok(await page.locator("#menu").isHidden());
    }
  }
  await page.setViewportSize({width: 390, height: 844});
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
  assert.match(await owner.locator("#counts").innerText(), /2 chats · 5 questions · 1 unanswered/);
  assert.equal(await owner.locator("#threads summary").count(), 2);
  await owner.locator("#threads summary").filter({ hasText: "Manchester" }).click();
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
    const line = "Make more. Keep more.";
    const campaigns = ["/locations/", "/locations/dundee/", "/locations/fife/"];
    const banner = page.locator(".area-banner h2");
    if (await banner.count()) {
      assert.equal((await banner.innerText()).replace(/\s+/g, " "), line, path);
    }
    if (path === "/" || campaigns.includes(path)) {
      assert.equal(await page.getByRole("heading", { level: 1, name: line, exact: true }).count(), 1, path);
    }
    if (campaigns.includes(path)) {
      assert.equal(await page.locator(".promise strong").first().innerText(), "Drivers");
      for (const attr of ['property="og:image:alt"', 'name="twitter:image:alt"'])
        assert.ok((await page.locator("meta[" + attr + "]").getAttribute("content")).startsWith(line));
    }
    if (path === "/" || path === "/locations/") assert.match(await page.title(), /Scotland/);
    if (path === "/for-drivers/" || path === "/for-takeaways/") {
      const phrase = path === "/for-drivers/" ? "Make more." : "Keep more.";
      assert.match(await page.title(), /delivery .*Perth.*EDD Hub/i);
      assert.match(await page.locator(".detail.butter .summary").innerText(), /delivery driver/i);
      assert.equal(await page.locator(".pitch .role-motto").innerText(), path === "/for-drivers/" ? phrase : "keep more.");
      assert.ok(await page.locator(".pitch .role-motto").isVisible());
      const hookText = (await page.locator(".pitch .hook").innerText()).replace(/\s+/g, " ").trim();
      if (path === "/for-drivers/") assert.equal(hookText, "Make more. 6 is too little? Ask for more.");
      else assert.match(hookText, /^You set the £\s*(?:price)?\s*, you get to keep more\.$/);
    }
    assert.doesNotMatch(await page.locator("body").innerText(), /Keep more\.\s*Make more\./i, path);
    if (!path.startsWith("/legal/")) {
      assert.doesNotMatch(await page.content(), /(?:where|when|if) (?:bidding|counter-offer) is (?:enabled|open|available)|on eligible runs/i, path);
    }
    const notes = page.locator(".scene-hero .note, .slip-note, .story-note, .compare .fine");
    assert.ok(await notes.evaluateAll(els => els.every(el => {
      const size = parseFloat(getComputedStyle(el).fontSize);
      return size >= 12 && size <= 12.5;
    })), path);
    const details = await page.evaluate(() => ({
      ids: Array.from(document.querySelectorAll("[id]"), (e) => e.id),
      links: Array.from(document.querySelectorAll("a[href]"), (e) => e.href),
    }));
    if (["/", "/pricing/", "/for-takeaways/"].includes(path)) {
      assert.equal(await page.locator(".ledger input").count(), 3);
      assert.doesNotMatch(await page.locator(".compare").innerText(), /base driver pay/i);
      await contains(".compare", /£5 delivery charge/);
      await contains(".compare .bundle-note", /£2[.]50.*£5[.]50/s);
    }
    if (["/", "/how-it-works/", "/for-takeaways/"].includes(path)) {
      const title = path === "/for-takeaways/" ? "main h1" : "[data-takeaway-heading]";
      await contains(title, /Snap and Send/);
      assert.ok(await page.locator(".slip-note").evaluate(el => parseFloat(getComputedStyle(el).fontSize) < 15));
    }
    ids.set(path, new Set(details.ids));
    for (const link of details.links) links.push([path, link]);
    for (const width of report.widths) {
      await page.setViewportSize({ width, height: width > 760 ? 920 : 844 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (overflow > 1) report.errors.push(path + " " + width + " overflow by " + overflow);
      if (path === "/for-drivers/" || path === "/for-takeaways/") {
        const hookElements = path === "/for-drivers/" ? ".punchline svg, .punchline > span" : ".price-line, .payoff, .payoff .role-motto";
        const fits = await page.locator(hookElements).evaluateAll(elements => elements.length === 3 && elements.every(el => {
          const rect = el.getBoundingClientRect();
          return rect.left >= 0 && rect.right <= innerWidth;
        }));
        assert.ok(fits, path + " " + width + " hook clipped");
      }
    }
    if (
      ["/", "/contact/", "/locations/", "/for-drivers/", "/for-takeaways/", "/pricing/", "/locations/perth/"].includes(path)
    )
      await shot(path === "/" ? "home-desktop" : path.split("/")[1] + "-desktop");
    if (path === "/")
      await page.locator("#how-it-works").screenshot({ path: out + "/practice-desktop.png" });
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
  await noStorage.locator("[name=figures]").check();
  await noStorage.locator("[data-answer=save]").click();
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
