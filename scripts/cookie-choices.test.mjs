// Test the real banner's HTML/CSS and inline script without calling an external site.
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE||"playwright");
const component=readFileSync("src/components/CookieChoices.astro","utf8");
const layout=readFileSync("src/layouts/BaseLayout.astro","utf8");
assert(!/fonts\.(googleapis|gstatic)\.com/.test(layout));
assert(layout.includes("<CookieChoices />"));
assert(readFileSync("src/components/Footer.astro","utf8").includes("data-cookie-settings"));
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN});
try{
 for(const width of [320,1024]){
   const ctx=await browser.newContext({viewport:{width,height:680}});
   let fonts=0;
   await ctx.route("**/*",route=>{
     const url=new URL(route.request().url());
     if(url.host==="fonts.googleapis.com"){fonts++;return route.fulfill({contentType:"text/css",body:""});}
     assert.equal(url.host,"example.invalid");
     return route.fulfill({contentType:"text/html",body:'<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box}body{background:#fbf7f1}</style><button hidden data-cookie-settings>Cookie settings</button>'+component});
   });
   const page=await ctx.newPage();
   await page.goto("https://example.invalid/");
   const panel=page.locator("#site-choices"),button=name=>page.getByRole("button",{name,exact:true});
   assert(await panel.isVisible());
   assert.equal(fonts,0);
   assert.equal(await page.evaluate(()=>localStorage.length),0);
   await button("Options").click();
   assert(!await page.getByRole("checkbox").isChecked());
   assert(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth&&el.scrollHeight<=el.clientHeight));
   if(process.env.CHOICES_OUT)await page.screenshot({path:process.env.CHOICES_OUT+"/choices-"+width+".png"});
   await button("Reject optional").click();
   await page.reload();
   assert(await panel.isHidden());assert.equal(fonts,0);
   await button("Cookie settings").click();
   await page.getByRole("checkbox").check();assert.equal(fonts,0);
   await button("Save choices").click();
   await page.waitForLoadState("networkidle");assert.equal(fonts,1);
   await page.reload();assert.equal(fonts,2);
   await button("Cookie settings").click();await button("Reject optional").click();
   assert.equal(await page.locator("#site-manrope").count(),0);
   await page.reload();assert.equal(fonts,2);
   await page.evaluate(()=>localStorage.setItem("eddhub.site.choices.v1",JSON.stringify({fonts:true,until:Date.now()-2})));
   await page.reload();assert(await panel.isVisible());assert.equal(fonts,2);
   await button("Accept optional").click();await page.waitForLoadState("networkidle");assert.equal(fonts,3);
   await page.evaluate(()=>localStorage.setItem("eddhub.site.choices.v1","bad data"));
   await page.reload();assert(await panel.isVisible());assert.equal(fonts,3);
   await page.addInitScript(()=>Object.defineProperty(window,"localStorage",{get(){throw new Error("disabled")}}));
   await page.reload();await button("Reject optional").click();assert(await panel.isHidden());
   await page.reload();assert(await panel.isVisible());assert.equal(fonts,3);
   await ctx.close();
 }
 console.log("Consent, rejection, expiry, withdrawal, storage blocked and narrow viewport passed.");
}finally{await browser.close();}
