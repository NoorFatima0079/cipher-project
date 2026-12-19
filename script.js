const config = {
  caesar: {
    tab: "Caesar",
    title: "Caesar Cipher",
    keyHTML: `<p class="hint">The Caesar cipher has no key. It always shifts every letter by 3 (A→D, B→E, C→F...).</p>`,
    encrypt: t => Caesar.encrypt(t, 3),
    decrypt: t => Caesar.decrypt(t, 3)
  },
  shift: {
    tab: "Shift",
    title: "Shift Cipher",
    keyHTML: `<label for="key">Shift key (0-25)</label>
              <input type="number" id="key" value="5" min="0" max="25">
              <p class="hint">You choose how many places each letter moves.</p>`,
    encrypt: (t, k) => Shift.encrypt(t, k),
    decrypt: (t, k) => Shift.decrypt(t, k)
  },
  rot13: {
    tab: "ROT13",
    title: "ROT13 Cipher",
    keyHTML: `<p class="hint">ROT13 has no key. It always shifts by 13, so encrypting twice gives the original text.</p>`,
    encrypt: t => ROT13.encrypt(t),
    decrypt: t => ROT13.decrypt(t)
  },
  vigenere: {
    tab: "Vigenère",
    title: "Vigenère Cipher",
    keyHTML: `<label for="key">Keyword (letters only)</label>
              <input type="text" id="key" value="KEY">`,
    encrypt: (t, k) => Vigenere.encrypt(t, k),
    decrypt: (t, k) => Vigenere.decrypt(t, k)
  },
  playfair: {
    tab: "Playfair",
    title: "Playfair Cipher",
    keyHTML: `<label for="key">Keyword (letters only)</label>
              <input type="text" id="key" value="MONARCHY">`,
    encrypt: (t, k) => Playfair.encrypt(t, k),
    decrypt: (t, k) => Playfair.decrypt(t, k)
  },
  railfence: {
    tab: "Rail Fence",
    title: "Rail Fence Cipher",
    keyHTML: `<label for="key">Number of rails (2 or more)</label>
              <input type="number" id="key" value="3" min="2">`,
    encrypt: (t, k) => RailFence.encrypt(t, k),
    decrypt: (t, k) => RailFence.decrypt(t, k)
  },
  hill: {
    tab: "Hill",
    title: "Hill Cipher",
    keyHTML: `<label for="key">2x2 key matrix (4 numbers: a b c d)</label>
              <input type="text" id="key" value="3 3 2 5">`,
    encrypt: (t, k) => Hill.encrypt(t, k),
    decrypt: (t, k) => Hill.decrypt(t, k)
  },
  xor: {
    tab: "XOR",
    title: "XOR Cipher",
    keyHTML: `<label for="key">Secret key (any text)</label>
              <input type="text" id="key" value="K">
              <p class="hint">Encrypt gives hex bytes. Paste that hex into the message box to decrypt.</p>`,
    encrypt: (t, k) => XOR.encrypt(t, k),
    decrypt: (t, k) => XOR.decrypt(t, k)
  },
  vernam: {
    tab: "Vernam",
    title: "Vernam Cipher (One-Time Pad)",
    keyHTML: `<label for="key">Key (same length as message)</label>
              <input type="text" id="key" placeholder="Click generate...">
              <button type="button" class="ghost small"
                onclick="document.getElementById('key').value = Vernam.randomKey(document.getElementById('input').value)">
                🎲 Generate random key</button>`,
    encrypt: (t, k) => Vernam.encrypt(t, k),
    decrypt: (t, k) => Vernam.decrypt(t, k)
  },
  runningkey: {
    tab: "Running Key",
    title: "Running Key (Book) Cipher",
    keyHTML: `<label for="key">Key text (a passage from a book, at least as long as the message)</label>
              <textarea id="key" rows="3">THEQUICKBROWNFOXJUMPSOVERTHELAZYDOG</textarea>`,
    encrypt: (t, k) => RunningKey.encrypt(t, k),
    decrypt: (t, k) => RunningKey.decrypt(t, k)
  }
};

let current = "caesar";

const input = document.getElementById("input");
const output = document.getElementById("output");
const keyArea = document.getElementById("key-area");
const title = document.getElementById("cipher-title");
const tabs = document.getElementById("tabs");
const tool = document.getElementById("tool");

// Build the tab buttons from config
Object.keys(config).forEach(name => {
  const b = document.createElement("button");
  b.textContent = config[name].tab;
  b.dataset.cipher = name;
  b.addEventListener("click", () => loadCipher(name));
  tabs.appendChild(b);
});

function loadCipher(name) {
  current = name;
  title.textContent = config[name].title;
  keyArea.innerHTML = config[name].keyHTML;
  output.value = "";
  tabs.querySelectorAll("button").forEach(b => {
    b.classList.toggle("active", b.dataset.cipher === name);
  });
  // replay the fade-in animation
  tool.classList.remove("swap");
  void tool.offsetWidth;
  tool.classList.add("swap");
    renderTheory(name);
}

function run(mode) {
  const keyEl = document.getElementById("key");
  const key = keyEl ? keyEl.value : "";
  output.value = config[current][mode](input.value.trim(), key);
  output.classList.remove("pop");
  void output.offsetWidth;
  output.classList.add("pop");
}

document.getElementById("encrypt-btn").addEventListener("click", () => run("encrypt"));
document.getElementById("decrypt-btn").addEventListener("click", () => run("decrypt"));

document.getElementById("clear-btn").addEventListener("click", () => {
  input.value = "";
  output.value = "";
});

document.getElementById("copy-btn").addEventListener("click", e => {
  navigator.clipboard.writeText(output.value);
  const btn = e.target;
  btn.textContent = "✅ Copied!";
  setTimeout(() => btn.textContent = "📋 Copy result", 1500);
});

loadCipher("caesar");