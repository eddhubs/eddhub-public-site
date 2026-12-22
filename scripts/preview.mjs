// Loopback-only review server. No app credentials, external API or production database.
import { createServer } from "node:http";
import { DatabaseSync } from "node:sqlite";
import { readFileSync, mkdirSync, realpathSync, statSync } from "node:fs";
import { extname, resolve, sep } from "node:path";
import { randomBytes } from "node:crypto";
import { retiredDriverLink } from "../src/lib/retired-driver-links.ts";
import { chatService } from "../src/lib/chat-service.ts";

const qa = process.argv.includes("--qa");
const publicPort = qa ? 4339 : 4329;
const privatePort = qa ? 4340 : 4330;
const root = realpathSync("dist/client");
mkdirSync(".wrangler", { recursive: true });
const db = new DatabaseSync(qa ? ":memory:" : ".wrangler/website-preview.sqlite");
db.exec(readFileSync("migrations/0001_website_chat.sql", "utf8"));
const key = randomBytes(40).toString("hex");
const limits = new Map();
const bindings = {
  EDD_REVIEW_TOKEN: key,
  EDD_RATE: {
    async limit({ key }) {
      const min = Math.floor(Date.now() / 60000);
      let count = limits.get(key);
      if (!count || count.min !== min) {
        count = { min, n: 0 };
        limits.set(key, count);
      }
      return { success: ++count.n <= 60 };
    },
  },
  EDD_CHAT_DB: {
    prepare(sql) {
      const stmt = db.prepare(sql);
      return {
        bind: (...values) => ({
          run: async () => stmt.run(...values),
          all: async () => ({ results: stmt.all(...values) }),
        }),
      };
    },
  },
};
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".gz": "application/octet-stream",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".xml": "application/xml",
  ".txt": "text/plain",
};
const previewNote =
  '<p style="margin:12px auto;width:min(92%,1088px);color:#81231a;font-weight:700">Local preview. Enquiries are disabled. Use fictional details only.</p>';
const previewGuard =
  '<script>document.addEventListener("click",e=>{const a=e.target.closest("a");if(a&&a.origin!==location.origin){e.preventDefault();alert("Local preview. This opens "+(a.hostname||"email")+" on the published website. No data has been sent.")}});</script>';
function start(port, owner) {
  const host = "127.0.0.1:" + port,
    origin = "http://" + host;
  const server = createServer(async (req, res) => {
    const end = (code, body = "", type = "text/plain; charset=utf-8") => {
      res.writeHead(code, {
        "Content-Type": type,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "DENY",
        "Referrer-Policy": "no-referrer",
        "Content-Security-Policy":
          "default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'; worker-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; form-action 'none'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'",
      });
      res.end(body);
    };
    try {
      if (req.headers.host !== host) return end(403);
      const url = new URL(req.url, origin);
      if (url.origin !== origin) return end(403);
      const path = decodeURIComponent(url.pathname);
      const isReview = path === "/api/edd-review";
      if (path === "/api/edd" || isReview) {
        if (
          req.method !== "POST" ||
          req.headers.origin !== origin ||
          req.headers["sec-fetch-site"] === "cross-site"
        )
          return end(403);
        if (isReview !== owner) return end(401);
        const parts = [];
        let len = 0;
        for await (const chunk of req) {
          len += chunk.length;
          if (len > 2048) return end(413);
          parts.push(chunk);
        }
        const headers = { "content-type": req.headers["content-type"] || "", origin };
        if (owner) headers.Authorization = "Bearer " + key;
        const r = await chatService(
          new Request(url, { method: "POST", headers, body: Buffer.concat(parts) }),
          bindings,
          owner,
        );
        return end(r.status, await r.text(), "application/json");
      }
      if (path === "/api/website-enquiry")
        return end(
          503,
          JSON.stringify({ ok: false, message: "Local preview only. No enquiry was sent." }),
          "application/json",
        );
      if (!["GET", "HEAD"].includes(req.method)) return end(405);
      if (path.includes("\\") || path.includes(":") || path.includes("\0")) return end(400);
      const retired = !owner && retiredDriverLink(url, req.method);
      if (retired) {
        res.writeHead(retired.status, Object.fromEntries(retired.headers));
        return res.end(await retired.text());
      }
      let file = realpathSync(resolve(root, "." + (owner && path === "/" ? "/edd-inbox/" : path)));
      if (statSync(file).isDirectory()) file = realpathSync(resolve(file, "index.html"));
      if (!file.startsWith(root + sep)) return end(403);
      const ext = extname(file);
      if (!types[ext]) return end(404);
      if (ext === ".html") {
        const inbox = file.endsWith(sep + "edd-inbox" + sep + "index.html");
        if (inbox !== owner) return end(404);
        let page = readFileSync(file, "utf8");
        if (path.startsWith("/contact")) page = page.replace("<main>", "<main>" + previewNote);
        if (!owner) page = page.replace("</body>", previewGuard + "</body>");
        if (owner) page = page.replace("<html ", "<html data-local-inbox ");
        return end(200, page, types[ext]);
      }
      const asset = readFileSync(file);

      return end(200, asset, types[ext]);
    } catch {
      return end(404, "Page unavailable in this preview.");
    }
  });
  server.listen(port, "127.0.0.1", () => console.log((owner ? "Owner" : "Website") + " · " + origin + "/"));
}
start(publicPort, false);
start(privatePort, true);
