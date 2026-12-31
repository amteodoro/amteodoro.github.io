// Browser checks for the static site: npm test.
// Serves public/ itself and answers the chat API from here, so nothing leaves the machine.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const ROOT = fileURLToPath(new URL("../public", import.meta.url));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".jpeg": "image/jpeg", ".pdf": "application/pdf" };
const API = "https://api.test";

let server, browser, origin;

before(async () => {
  server = createServer((req, res) => {
    const path = normalize(new URL(req.url, "http://x").pathname);
    if (path === "/_config.js") return res.setHeader("Content-Type", "text/javascript").end(`window.AMT_API_URL = "${API}";`);
    const file = join(ROOT, path === "/" ? "index.html" : path);
    if (!file.startsWith(ROOT) || !existsSync(file)) return res.writeHead(404).end();
    res.setHeader("Content-Type", TYPES[extname(file)] ?? "application/octet-stream").end(readFileSync(file));
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  server?.close();
});

/** A fresh visitor. `errors` collects uncaught errors, console errors and missing files. */
async function visit(t, { width = 1280, height = 900, path = "/", answer = "", online = true, health = null } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
  t.after(() => context.close());
  const page = await context.newPage();
  const errors = [];
  const asked = [];
  page.on("pageerror", (e) => errors.push(`uncaught: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && errors.push(`console: ${m.text()}`));
  page.on("response", (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  await context.route(
    (url) => url.origin !== origin,
    async (route) => {
      const url = new URL(route.request().url());
      if (url.origin !== API) return route.fulfill({ status: 200, contentType: "text/css", body: "" }); // web fonts
      const headers = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*" };
      if (url.pathname === "/health") await health;
      if (url.pathname === "/health") return online ? route.fulfill({ status: 200, headers, contentType: "application/json", body: JSON.stringify({ ok: online !== "no key" }) }) : route.abort();
      if (route.request().method() === "OPTIONS") return route.fulfill({ status: 204, headers });
      asked.push(route.request().postDataJSON());
      const events = [{ stage: "embed", ms: 3 }, { stage: "retrieve", ms: 1 }, { stage: "generate", ms: 900 }, { answer: typeof answer === "function" ? answer(asked.length) : answer }];
      return route.fulfill({ status: 200, headers, contentType: "application/x-ndjson", body: events.map((e) => JSON.stringify(e)).join("\n") });
    },
  );
  await page.goto(origin + path);
  await page.locator("#proj-grid > *").first().waitFor();
  return { page, errors, asked };
}

/** Visible elements that stick out of the screen sideways. The body hides overflow, so its scroll width alone would miss them. */
const stickingOut = (page) =>
  page.evaluate(() => {
    const wide = document.documentElement.clientWidth;
    const open = document.body.dataset.sidebar === "open";
    return [...document.querySelectorAll("body *")]
      .filter((el) => {
        if (el.closest(".skip-link, .sr-only, svg") || (!open && el.closest("#view-terminal"))) return false;
        if (!el.checkVisibility({ visibilityProperty: true, opacityProperty: true })) return false;
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && (r.right > wide + 1 || r.left < -1);
      })
      .map((el) => `${el.tagName.toLowerCase()}.${el.className} "${el.textContent.trim().slice(0, 30)}"`);
  });

for (const width of [320, 390, 1280]) {
  test(`${width}px: loads cleanly and nothing sticks out sideways`, async (t) => {
    const { page, errors } = await visit(t, { width });
    for (const id of ["#exp-axis", "#proj-grid", "#pubs-list"]) assert.ok(await page.locator(`${id} > *`).count(), `${id} is empty`);
    // Scroll through, so sections that appear on scroll are drawn too.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 30));
      }
    });
    assert.deepEqual(await stickingOut(page), []);
    assert.deepEqual(errors, []);
  });

  test(`${width}px: the chat opens, answers and closes`, async (t) => {
    const { page, errors, asked } = await visit(t, { width, path: "/#ask", answer: "He works on **vision**.\n- See https://nomly.xyz." });
    await page.locator(".sug").first().waitFor();
    assert.deepEqual(await stickingOut(page), []);
    const note = page.locator("#term-note");
    assert.match(await note.textContent(), /AI service.*personal details/);
    assert.ok(await note.isVisible());
    assert.equal(await page.locator("#term-input").getAttribute("aria-describedby"), "term-note");
    await page.fill("#term-input", "What does he do?");
    await page.click("#term-send");
    const link = page.locator(".msg.assist a", { hasText: "nomly.xyz" });
    await link.waitFor();
    assert.equal(await link.getAttribute("href"), "https://nomly.xyz");
    assert.equal(asked[0].question, "What does he do?");
    await page.click("#sidebar-close");
    assert.equal(await page.locator("#view-terminal").getAttribute("aria-hidden"), "true");
    assert.equal(await page.locator("#view-dossier").getAttribute("aria-hidden"), "false");
    assert.deepEqual(errors, []);
  });
}

test("T opens the chat and Escape closes it", async (t) => {
  const { page } = await visit(t);
  const side = () => page.evaluate(() => document.body.dataset.sidebar);
  await page.keyboard.press("t");
  assert.equal(await side(), "open");
  await page.keyboard.press("Escape");
  assert.equal(await side(), "closed");
});

test("the theme choice survives a reload", async (t) => {
  const { page } = await visit(t);
  await page.click("#theme-btn");
  await page.reload();
  assert.equal(await page.evaluate(() => document.body.dataset.palette), "carbon");
});

test("HTML in an answer is shown as text", async (t) => {
  const { page } = await visit(t, { path: "/#ask", answer: '<img src=x onerror="window.hacked=1"> done' });
  await page.locator(".sug").first().waitFor();
  await page.fill("#term-input", "hi");
  await page.click("#term-send");
  await page.locator(".msg.assist", { hasText: "done" }).waitFor();
  assert.equal(await page.locator(".msg.assist img").count(), 0);
  assert.equal(await page.evaluate(() => window.hacked), undefined);
});

test("a failed question is not sent along as conversation, and long answers are cut", async (t) => {
  const { page, asked } = await visit(t, { path: "/#ask", answer: (n) => (n === 1 ? "" : `Answer ${n} ` + "x".repeat(5000)) });
  await page.locator(".sug").first().waitFor();
  const ask = async (q, reply) => {
    await page.fill("#term-input", q);
    await page.click("#term-send");
    await page.locator(".msg.assist", { hasText: reply }).waitFor();
  };
  await ask("one", "couldn't reach the assistant");
  await ask("two", "Answer 2");
  await ask("three", "Answer 3");
  assert.deepEqual(asked[1].history, []);
  assert.deepEqual(asked[2].history.map((m) => [m.role, m.content.length]), [["user", 3], ["assistant", 2000]]);
});

test("a question asked while the connection check is still running gets its answer", async (t) => {
  let release;
  const { page, errors, asked } = await visit(t, { path: "/#ask", answer: "Yes.", health: new Promise((done) => (release = done)) });
  await page.fill("#term-input", "Is he available?");
  await page.press("#term-input", "Enter");
  await page.locator(".msg.assist .body", { hasText: "Yes." }).waitFor();
  const checked = page.waitForEvent("requestfinished", (r) => r.url().endsWith("/health"));
  release();
  await checked;
  assert.equal(await page.locator(".msg.system").count(), 1);
  assert.equal(asked.length, 1);
  assert.deepEqual(errors, []);
});

test("a question that failed is back in the box, and still suggested", async (t) => {
  const { page } = await visit(t, { path: "/#ask", answer: (n) => (n === 1 ? "" : "Now it works.") });
  const first = page.locator(".sug").first();
  const question = await first.innerText();
  await first.click();
  await page.locator(".msg.assist .body", { hasText: "couldn't reach" }).waitFor();
  assert.equal(await page.inputValue("#term-input"), question);
  assert.equal(await page.locator(".sug", { hasText: question }).count(), 1);
  await page.press("#term-input", "Enter");
  await page.locator(".msg.assist .body", { hasText: "Now it works." }).waitFor();
  assert.equal(await page.inputValue("#term-input"), "");
});

test("the page still works when the chat API is down", async (t) => {
  const { page } = await visit(t, { path: "/#ask", online: false });
  await page.locator(".boot-line", { hasText: "OFFLINE" }).waitFor();
  assert.ok(await page.locator("#exp-axis > *").count());
});

test("the chat says OFFLINE when the API is up but has no key to answer with", async (t) => {
  const { page } = await visit(t, { path: "/#ask", online: "no key" });
  await page.locator(".boot-line", { hasText: "OFFLINE" }).waitFor();
});

test("links go somewhere", async (t) => {
  const { page } = await visit(t);
  const links = await page.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => [a.getAttribute("href"), a.target, a.rel]));
  assert.ok(links.length > 10);
  for (const [href, target, rel] of links) {
    if (href.startsWith("#")) {
      assert.ok(await page.locator(`[id="${href.slice(1)}"]`).count(), `${href} has no target on the page`);
    } else if (href.startsWith("mailto:")) {
      assert.match(href, /^mailto:[^@\s]+@[^@\s]+\.\w+/);
    } else if (/^https?:/.test(href)) {
      new URL(href);
      assert.ok(href.startsWith("https:"), `${href} is not https`);
      if (target === "_blank") assert.match(rel, /noopener/, `${href} opens a tab without noopener`);
    } else {
      assert.equal((await page.request.get(new URL(href, origin + "/").href)).status(), 200, `${href} is missing`);
    }
  }
});

test("the page for wrong addresses fits a phone and leads home", async (t) => {
  const page = await browser.newPage({ viewport: { width: 320, height: 640 } });
  t.after(() => page.close());
  await page.route((url) => url.origin !== origin, (route) => route.fulfill({ status: 200, contentType: "text/css", body: "" })); // web fonts
  await page.goto(`${origin}/404.html`);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
  await page.getByRole("link", { name: "Go to the home page" }).click();
  assert.equal(new URL(page.url()).pathname, "/");
});
