const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const sourceSelect = document.getElementById("source");
const targetSelect = document.getElementById("target");
const translateBtn = document.getElementById("translateBtn");
const swapBtn = document.getElementById("swapBtn");
const copyBtn = document.getElementById("copyBtn");
const speakInputBtn = document.getElementById("speakInput");
const speakOutputBtn = document.getElementById("speakOutput");
const errorMsg = document.getElementById("errorMsg");
const charCount = document.getElementById("charCount");

inputText.addEventListener("input", () => {
  charCount.textContent = `${inputText.value.length} / 4000`;
});

async function translateText() {
  const text = inputText.value.trim();
  errorMsg.textContent = "";

  if (!text) {
    errorMsg.textContent = "Please enter some text to translate.";
    return;
  }

  translateBtn.disabled = true;
  translateBtn.textContent = "Translating...";
  outputText.value = "";

  try {
    const res = await fetch("/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        source: sourceSelect.value,
        target: targetSelect.value,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      errorMsg.textContent = data.error || "Something went wrong.";
    } else {
      outputText.value = data.translated_text;
    }
  } catch (err) {
    errorMsg.textContent = "Could not reach the server. Is the Flask app running?";
  } finally {
    translateBtn.disabled = false;
    translateBtn.textContent = "Translate";
  }
}

translateBtn.addEventListener("click", translateText);

inputText.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
    translateText();
  }
});

swapBtn.addEventListener("click", () => {
  if (sourceSelect.value === "auto") return; // can't swap from auto-detect
  const tmp = sourceSelect.value;
  sourceSelect.value = targetSelect.value;
  targetSelect.value = tmp;

  const tmpText = inputText.value;
  inputText.value = outputText.value;
  outputText.value = tmpText;
});

copyBtn.addEventListener("click", () => {
  if (!outputText.value) return;
  navigator.clipboard.writeText(outputText.value);
  copyBtn.textContent = "✅";
  setTimeout(() => (copyBtn.textContent = "📋"), 1200);
});

function speak(text, lang) {
  if (!text) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang || "en-US";
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

speakInputBtn.addEventListener("click", () => speak(inputText.value, sourceSelect.value));
speakOutputBtn.addEventListener("click", () => speak(outputText.value, targetSelect.value));