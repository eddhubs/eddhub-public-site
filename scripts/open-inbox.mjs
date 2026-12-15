// Optional private browser for the Windows reviewer. The key stays off the
// command line, clipboard and URL. No request bodies or error details are logged.
import { execFileSync } from "node:child_process";
import { join } from "node:path";

const origin = "https://eddhub.co.uk";
const inbox = origin + "/edd-inbox/";
const check = process.argv.includes("--check");
const failure = "Unable to open the inbox. Check Chrome and your authorised Windows account.";
for (const name of ["DEBUG", "PWDEBUG", "NODE_DEBUG", "PLAYWRIGHT_DEBUG"]) delete process.env[name];
process.on("unhandledRejection", () => {
  console.error(failure);
  process.exit(1);
});
process.on("uncaughtException", () => {
  console.error(failure);
  process.exit(1);
});

function readCredential() {
  if (process.platform !== "win32") throw new Error();
  const systemShell = join(process.env.SystemRoot, "System32", "WindowsPowerShell", "v1.0", "powershell.exe");
  const token = execFileSync(systemShell, [
    "-NoProfile", "-NonInteractive", "-Command",
    "$ErrorActionPreference='Stop'; $file=Join-Path $env:LOCALAPPDATA 'EDD Hub\\Website\\review-key-v2.dpapi'; $s=Get-Content -LiteralPath $file | ConvertTo-SecureString; [System.Net.NetworkCredential]::new('', $s).Password",
  ], {
    windowsHide: true,
    env: { ...process.env, PSModulePath: join(systemShell, "..", "Modules") },
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim();
  if (!/^[A-F0-9]{64}$/.test(token)) throw new Error();
  return token;
}

let browser;
let stage = "start";
try {
  const { chromium } = await import("playwright-core");
  browser = await chromium.launch({ channel: "chrome", headless: check });
  const context = await browser.newContext({
    serviceWorkers: "block",
    viewport: check ? { width: 1200, height: 850 } : null,
  });
  await context.route("**/*", async (route) => {
    try {
      const request = route.request();
      if (new URL(request.url()).origin !== origin || request.redirectedFrom()) {
        return await route.abort();
      }
      await route.continue();
    } catch {
      await route.abort().catch(() => {});
    }
  });
  stage = "page";
  const page = await context.newPage();
  const response = await page.goto(inbox, { timeout: 20000 });
  if (!response?.ok() || page.url() !== inbox) throw new Error();
  stage = "sign-in";
  await page.locator("#unlock input[type=password]").fill(readCredential());
  await page.locator("#unlock button").click();
  await page.locator("#review").waitFor({ state: "visible", timeout: 12000 });
  stage = "refresh";
  await page.locator("#refresh").click();
  await page.waitForFunction(() => !document.getElementById("refresh").disabled);
  if (!(await page.locator("#review").isVisible())) throw new Error();
  if (check) {
    stage = "lock";
    await page.locator("#lock").click();
    await page.locator("#unlock").waitFor({ state: "visible" });
    if (await page.locator("#threads > *").count()) throw new Error();
    console.log("Verified sign-in, refresh and lock.");
  } else {
    console.log("The live EDD Hub inbox is open. Close the window to sign out.");
    await page.waitForEvent("close", { timeout: 0 });
  }
} catch {
  if (check) console.error(stage);
  console.error(failure);
  process.exitCode = 1;
} finally {
  await browser?.close().catch(() => {});
}
