import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {mkdir,readFile} from "node:fs/promises";
import {isolatedPage,url} from "./rc2-browser.mjs";
import {APP_VERSION} from "../src/version.js";
import {ownerFixture} from "./owner-fixture.mjs";

const engines=createRequire(import.meta.url)(process.env.XPENG_PLAYWRIGHT||"playwright");
const dir="../tmp/story31/gallery";
await mkdir(dir,{recursive:true});
const file=process.env.MOTION_SYNTHETIC || {name:"synthetic.xpeng",mimeType:"application/octet-stream",buffer:Buffer.from(await (await ownerFixture(5)).history.arrayBuffer())};
for (const name of (process.env.MOTION_BROWSERS||"chromium,firefox,webkit").split(",")) {
  const browser=await engines[name].launch();
  try {
    for(const mobile of [true,false]){
      const mode=mobile?"simple":"advanced";
      const page=await isolatedPage(browser,{viewport:mobile?{width:360,height:800}:{width:1366,height:900},reducedMotion:mobile?"reduce":"no-preference"});
      const errors=[];
      page.on("pageerror",err=>{errors.push(err.message);console.log(err.message);});
      page.setDefaultTimeout(15000);
      await page.addInitScript(({mode,mobile})=>{
        for(const [key,value] of Object.entries({"tutorial-v1":"complete","view-mode":mode,theme:mobile?"light":"dark",locale:mobile?"pt-PT":"en",units:mobile?"metric":"imperial"}))
          localStorage.setItem("staging.xpeng-analytics-"+key,value);
        localStorage.setItem("xpeng-analytics-view-mode","protected");
      },{mode,mobile});
      await page.goto(url);
      const load=async()=>{
        await page.waitForFunction(()=>document.querySelector("#xpeng-files")?.disabled===false);
        await page.locator("#xpeng-files").setInputFiles(file);
        await page.locator(".motion-strip").waitFor();
      };
      const shot=async label=>{
        if(name==="chromium")await page.screenshot({path:dir+"/"+mode+"-"+label+".png",animations:"disabled"});
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1 && [...document.querySelectorAll("dialog[open]")].every(el=>el.scrollWidth<=el.clientWidth+1)),label+" overflow");
      };
      await load();
      const dlg=page.locator("#motion[open]");
      await dlg.waitFor();
      await shot("news");
      assert.ok((await dlg.innerText()).includes(APP_VERSION));
      await dlg.locator(".pd-dialog-close").click();
      const strip=page.locator(".motion-strip");
      await strip.scrollIntoViewIfNeeded();
      await shot("overview");
      await strip.locator("button").last().click();
      await dlg.locator(".motion-scene").waitFor();
      await shot("year");
      if(name==="chromium" && mobile){
        await dlg.locator(".motion-controls button").nth(1).click();
        await page.waitForFunction(()=>document.querySelector(".motion-kicker span")?.textContent.startsWith("2 /"));
        await dlg.locator(".motion-controls button").first().click();
      }
      const buttons=dlg.locator(".motion-controls button");
      await buttons.nth(1).click();
      await buttons.nth(1).click();
      await buttons.nth(2).click();
      await buttons.nth(2).press("ArrowLeft");
      assert.match(await dlg.locator(".motion-kicker span").innerText(),/^1 /);
      if(mobile)assert.equal(await dlg.locator(".motion-scene").evaluate(el=>getComputedStyle(el).animationName),"none");
      const select=dlg.locator(".motion-select select").first();
      await select.selectOption("month");
      if(await dlg.locator(".motion-select select").last().locator("option").count()>1)
        await dlg.locator(".motion-select select").last().selectOption({index:1});
      await buttons.last().click();
      await shot("month");
      const [download]=await Promise.all([page.waitForEvent("download"),dlg.locator(".motion-actions button").click()]);
      const png=await readFile(await download.path());
      assert.equal(png.readUInt32BE(16),1080);assert.equal(png.readUInt32BE(20),1350);
      if (name==="chromium" && mobile) {
        for(const h of [1080,1920]){
          await dlg.locator(".motion-actions select").selectOption(String(h));
          const [image]=await Promise.all([page.waitForEvent("download"),dlg.locator(".motion-actions button").click()]);
          const bytes=await readFile(await image.path());
          assert.equal(bytes.readUInt32BE(20),h);
          await image.saveAs(dir+"/summary-"+h+".png");
        }
      }
      await select.selectOption("quality");
      await shot("quality");
      await select.selectOption("records");
      await shot("records");
      await dlg.locator("button.motion-record").first().click();
      await dlg.waitFor({state:"detached"});
      assert.equal(await page.evaluate(()=>localStorage.getItem("xpeng-analytics-view-mode")),"protected");
      await page.reload();
      await load();
      assert.equal(await dlg.count(),0);
      if (await strip.locator("button").count()===3) {
        await strip.locator("button").nth(1).click();
        assert.equal(await strip.locator("button").count(),1);
      }
      await page.locator(".settings-trigger:visible").first().click();
      await page.locator("#dashboard-settings .motion-actions button").first().click();
      await dlg.waitFor();
      await page.keyboard.press("Escape");
      await dlg.waitFor({state:"detached"});
      assert.deepEqual(errors,[]);
      console.log(name,mode,"ok");
      await page.context().close();
    }
  }finally{await browser.close();}
}
