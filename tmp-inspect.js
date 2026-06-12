import { chromium } from "@playwright/test";
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("https://www.testmuai.com/selenium-playground/drag-drop-range-sliders-demo/", { waitUntil: "load" });
  const out = await page.evaluate(() => ({
    rangeSuccess: Array.from(document.querySelectorAll('#rangeSuccess')).map(e => e.textContent.trim()),
    allIds: Array.from(document.querySelectorAll('*[id]')).map(e => e.id).slice(0,50),
    rangeValues: Array.from(document.querySelectorAll('input[type="range"]')).map((el,idx)=>({idx,value:el.value,min:el.min,max:el.max,outer:el.outerHTML.slice(0,120)})),
    spans: Array.from(document.querySelectorAll('span')).map(e=>e.textContent.trim()).filter(t=>t).slice(0,50),
  }));
  console.log(JSON.stringify(out,null,2));
  await browser.close();
})();
