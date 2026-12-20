import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

function start() {
  const elements = { file: {}, message: {}, preview: {} };
  const document = { getElementById: id => elements[id] };
  runInNewContext(readFileSync(new URL("./preview.js", import.meta.url), "utf8"), { document });
  return {
    ...elements,
    select(file) {
      elements.file.files = file ? [file] : [];
      return elements.file.onchange();
    }
  };
}

const empty = "Die CSV-Datei ist leer. Wähle eine andere Datei.";
const csv = text => new Blob([text]);

test("Leere Datei", async () => {
  const page = start();
  await page.select(csv(""));
  assert.equal(page.message.textContent, empty);
  assert.equal(page.preview.textContent, "");
  assert.ok(!page.file.disabled);
});

test("Unsichtbarer Inhalt", async () => {
  const page = start();
  for (const text of [" \n\t\r", "\uFEFF", "\uFEFF \r\n "]) {
    await page.select(csv(text));
    assert.equal(page.message.textContent, empty);
    assert.equal(page.preview.textContent, "");
  }
});

test("Erneute Auswahl", async () => {
  const page = start();
  await page.select(csv(""));
  await page.select(csv("\uFEFF\r\n  \nName,<b>Ort</b>\r\nAlice,Bonn"));
  assert.equal(page.preview.textContent, "Name,<b>Ort</b>");
  assert.equal(page.message.textContent, "Erste Zeile der CSV-Datei");
  await page.select(csv(""));
  assert.equal(page.preview.textContent, "");
});

test("Verzögerte Antwort", async () => {
  for (const fail of [false, true]) {
    const page = start();
    const delayed = Promise.withResolvers();
    const old = page.select({ size: 12, text: () => delayed.promise });
    await page.select(csv("neu"));
    if (fail) delayed.reject(new Error("alte Datei"));
    else delayed.resolve("alt");
    await old;
    assert.equal(page.preview.textContent, "neu");
    assert.equal(page.message.textContent, "Erste Zeile der CSV-Datei");
  }
});

test("Lesefehler", async () => {
  const page = start();
  await page.select(csv("alt"));
  await page.select({ size: 5, text: async () => { throw new Error("vertraulich"); } });
  assert.equal(page.preview.textContent, "");
  assert.equal(page.message.textContent, "Die Datei konnte nicht gelesen werden. Wähle eine andere Datei.");
  await page.select(csv("0"));
  assert.equal(page.preview.textContent, "0");
});

test("Größenlimit vor dem Lesen und leere Auswahl", async () => {
  const page = start();
  let called = false;
  await page.select({ size: 1048577, text() { called = true; } });
  assert.equal(called, false);
  assert.match(page.message.textContent, /1 MiB/);
  await page.select(null);
  assert.equal(page.message.textContent, "");
  assert.equal(page.preview.textContent, "");
});
