"use strict";

const picker = document.getElementById("file");
const message = document.getElementById("message");
const preview = document.getElementById("preview");
let selection = 0;

picker.onchange = async () => {
  const current = ++selection;
  const file = picker.files[0];
  preview.textContent = "";
  message.textContent = "";
  // Erlaubt auch eine erneute Auswahl derselben Datei.
  picker.value = "";
  if (!file) return;
  if (file.size > 1024 * 1024) {
    message.textContent = "Die Datei ist zu groß. Wähle eine CSV-Datei mit höchstens 1 MiB.";
    return;
  }

  message.textContent = "Datei wird gelesen …";
  try {
    const text = await file.text();
    if (current !== selection) return;
    const line = text.replace(/^\uFEFF/, "").split(/\r\n?|\n/).find(row => row.trim());
    if (line === undefined) {
      message.textContent = "Die CSV-Datei ist leer. Wähle eine andere Datei.";
      return;
    }
    message.textContent = "Erste Zeile der CSV-Datei";
    preview.textContent = line;
  } catch {
    if (current === selection) {
      message.textContent = "Die Datei konnte nicht gelesen werden. Wähle eine andere Datei.";
    }
  }
};
