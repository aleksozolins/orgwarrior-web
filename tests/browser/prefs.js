// Preferences kept per device: the rows' IDs shown or hidden; and the state
// drawn as a pill.
import {run, base, WIDE} from "./lib.js";

await run(async t => {
  const {page, check, idOf} = t;
  const ids = () => page.$$eval("#list .task .id", els => els.filter(e => e.offsetParent !== null).length);
  await page.setViewport(WIDE);
  await page.goto(`${base}/#/v/all`);
  await page.waitForSelector(".task[data-id]");
  await check("rows show their IDs", await ids() > 0);
  await page.click("#gear");
  await page.waitForSelector("#sheet #ids");
  await page.click("#ids [data-ids=hide]");
  await check("Hide: gone at once", await ids() === 0);
  await check("Hide is the one checked", await page.$$eval("#ids [aria-checked=true]", bs => bs.map(b => b.dataset.ids).join()) === "hide");
  await page.reload();
  await page.waitForSelector(".task[data-id]");
  await check("kept over a reload", await ids() === 0);
  const juggle = await idOf("juggle");
  await page.click(`#list .task[data-id="${juggle}"]`);
  await page.waitForSelector("#detail .where .id");
  await check("a task's page still shows its ID", await page.$eval("#detail .where .id", e => e.offsetParent !== null));
  const closedAt = await page.evaluate(() => loadedAt);
  await page.keyboard.press("Escape");
  await page.waitForFunction(t => loadedAt !== t, {}, closedAt);  // the list refreshed underneath: its rows redrawn
  await page.click("#gear");
  await page.waitForSelector("#sheet #ids");
  await page.click("#ids [data-ids=show]");
  await check("Show: back", await ids() > 0);
  await page.keyboard.press("Escape");
  const pill = await page.$eval("#list .task .kw", k => {
    const s = getComputedStyle(k);
    return {radius: parseFloat(s.borderRadius), background: s.backgroundColor, text: k.textContent};
  });
  await check("a state is a pill with its word", pill.radius > 100 && !/, 0\)|\/ 0\)/.test(pill.background) && /^[A-Z]+$/.test(pill.text));
});
