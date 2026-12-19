const theory = {
  caesar: {
    name: "Caesar Cipher", level: "Very Low",
    how: "Every letter is replaced by the letter 3 places after it in the alphabet (A→D, B→E). Decryption moves each letter 3 places back.",
    example: "HELLO → KHOOR",
    limits: ["Only 25 possible keys, and here the key is fixed at 3", "Letter frequencies stay the same, so patterns are visible", "No protection at all against a determined attacker"],
    attacks: ["Brute force: just try all 25 shifts", "Frequency analysis: the most common letter is probably E"],
    counter: ["Do not use it for real security", "Use modern ciphers such as AES instead"],
    uses: ["Named after Julius Caesar, who used it for military messages", "Today: teaching, puzzles and games"]
  },
  shift: {
    name: "Shift Cipher", level: "Very Low",
    how: "The general version of Caesar. You choose a key k from 0 to 25 and move every letter k places forward. Formula: E(x) = (x + k) mod 26, D(y) = (y − k) mod 26.",
    example: "HELLO with key 5 → MJQQT",
    limits: ["Only 26 keys (key 0 changes nothing)", "One letter always maps to the same letter (monoalphabetic)", "Keeps the language's letter frequencies"],
    attacks: ["Brute force over all keys", "Frequency analysis", "Known-plaintext: one letter pair reveals the key"],
    counter: ["Use polyalphabetic or modern ciphers", "Use much larger key spaces"],
    uses: ["Teaching modular arithmetic and cryptography basics", "Simple puzzles and obfuscation"]
  },
  rot13: {
    name: "ROT13", level: "None (obfuscation only)",
    how: "A shift cipher with a fixed shift of 13. Because the alphabet has 26 letters, applying ROT13 twice gives back the original text, so encryption and decryption are the same operation.",
    example: "HELLO → URYYB",
    limits: ["No key at all", "Anyone can reverse it instantly", "Provides no confidentiality"],
    attacks: ["Simply apply ROT13 again"],
    counter: ["Never use it to protect secrets", "Use real encryption such as AES"],
    uses: ["Hiding spoilers, jokes and puzzle answers on forums", "Light text obfuscation"]
  },
  vigenere: {
    name: "Vigenère Cipher", level: "Low",
    how: "Uses a keyword. Each letter of the message is shifted by the matching letter of the repeated keyword (A=0, B=1...). This is polyalphabetic, so the same plaintext letter can become different cipher letters.",
    example: "HELLO with key KEY → RIJVS",
    limits: ["The repeating key leaks its length", "A short key gives a short repeating pattern", "Each key position is just a Caesar shift"],
    attacks: ["Kasiski examination: repeated cipher fragments reveal the key length", "Index of coincidence to find the key length", "Then frequency analysis on each key position"],
    counter: ["Use a key as long as the message", "Use a random key that is never repeated", "Use modern ciphers"],
    uses: ["Considered unbreakable for about 300 years (\"le chiffre indéchiffrable\")", "Today: teaching polyalphabetic ciphers"]
  },
  playfair: {
    name: "Playfair Cipher", level: "Low",
    how: "Builds a 5×5 letter square from a keyword (I and J share a cell). The message is split into pairs of letters (digraphs). Same row: take the letter to the right. Same column: take the letter below. Otherwise: swap to the rectangle's corners. Repeated letters in a pair get an X between them.",
    example: "HELLO with key MONARCHY → CFSUPM",
    limits: ["Only 600 or so possible digraphs, which is still a small space", "Leaks digraph (pair) frequencies", "Needs padding letters like X, which can reveal structure"],
    attacks: ["Digraph frequency analysis", "Known-plaintext attacks", "Computer search methods such as hill climbing"],
    counter: ["Use longer, unique keywords", "Use modern ciphers instead of manual ones"],
    uses: ["Used by the British Army in World War I and for tactical messages in World War II", "Today: teaching digraph ciphers"]
  },
  railfence: {
    name: "Rail Fence Cipher", level: "Very Low",
    how: "A transposition cipher. The message is written in a zigzag across a number of rails (rows), and the ciphertext is read off rail by rail. Letters are not changed, only rearranged.",
    example: "HELLOWORLD with 3 rails → HOLELWRDLO",
    limits: ["Very few keys (only the number of rails)", "The letters stay the same, so frequency analysis shows normal English letter counts", "Easy pattern to recognise"],
    attacks: ["Brute force over the number of rails", "Anagramming: rearranging letters to form words"],
    counter: ["Combine transposition with substitution", "Use double transposition or modern ciphers"],
    uses: ["Historically linked to the American Civil War", "Today: teaching transposition and puzzles"]
  },
  hill: {
    name: "Hill Cipher", level: "Low",
    how: "Uses matrix multiplication. Letters become numbers (A=0...Z=25) and are taken in pairs. Each pair is multiplied by a 2×2 key matrix modulo 26. To decrypt, you multiply by the inverse of the matrix mod 26. The matrix is valid only if its determinant is coprime with 26.",
    example: "HELP with key [3 3; 2 5] → HIAT",
    limits: ["It is completely linear", "A small 2×2 matrix gives a tiny key space", "Needs an invertible key matrix"],
    attacks: ["Known-plaintext attack: with enough pairs of plaintext and ciphertext, the key matrix can be solved", "Brute force on small matrices"],
    counter: ["Use larger matrices", "Add a non-linear step", "Use modern ciphers like AES"],
    uses: ["First cipher to use algebra on groups of letters (Lester Hill, 1929)", "Its ideas of diffusion appear in modern block ciphers", "Today: teaching linear algebra in cryptography"]
  },
  xor: {
    name: "XOR Cipher", level: "Low to Medium (depends on the key)",
    how: "Each byte of the message is combined with a byte of the key using the XOR operation. XOR is its own inverse: (P XOR K) XOR K = P. A short key is repeated over the message, and the result is shown as hex.",
    example: "HELLO with key K → 03 2e 27 27 24",
    limits: ["A short repeating key is weak", "Reusing a key is dangerous", "If the plaintext is known, the key is exposed"],
    attacks: ["Known-plaintext: key = plaintext XOR ciphertext", "Key length detection, then frequency analysis", "Crib dragging when the same key is used twice"],
    counter: ["Use a random key as long as the message, used only once", "Use secure stream ciphers or AES"],
    uses: ["XOR is a building block inside AES and stream ciphers", "Used in RAID parity and error checking", "Often used by malware to hide strings (not secure)"]
  },
  vernam: {
    name: "Vernam Cipher (One-Time Pad)", level: "Perfect (if used correctly)",
    how: "The key is a truly random string as long as the message. Each plaintext letter is added to the matching key letter mod 26 (letters here, bits in the original). The key must be used only once and then destroyed.",
    example: "HELLO with key XMCKL → EQNVZ",
    limits: ["The key must be as long as the message", "Sharing and storing keys securely is very hard", "Any key reuse destroys security"],
    attacks: ["If a key is reused, two ciphertexts can be combined to cancel the key", "Weak or predictable random number generators", "Stealing the key"],
    counter: ["Use truly random keys", "Use each key once only", "Destroy keys after use", "Share keys over a secure channel"],
    uses: ["Diplomatic and spy communications in the 20th century", "Cold War secure lines", "Ideas used in quantum key distribution"]
  },
  runningkey: {
    name: "Running Key (Book) Cipher", level: "Low to Medium",
    how: "Like Vigenère, but the key is a long passage of text (for example from a book) that is as long as the message, so it never repeats. Sender and receiver agree on the book, page and line.",
    example: "HELLO with key text THEQUICKBROWN → AMPBI",
    limits: ["The key is normal language, so it has patterns", "Both sides must agree on and protect the book and position", "If the book is guessed, the cipher breaks"],
    attacks: ["Probable-word guessing (crib dragging)", "Statistical analysis of two overlapping texts", "Trying passages from known books"],
    counter: ["Keep the book and position secret", "Use random keys instead of book text", "Use modern ciphers"],
    uses: ["Used historically in espionage", "Popular in puzzles and cryptography challenges", "Teaching why key randomness matters"]
  }
};

function renderTheory(name) {
  const el = document.getElementById("theory");
  const t = theory[name];
  if (!t) { el.innerHTML = ""; return; }

  const list = arr => "<ul>" + arr.map(x => `<li>${x}</li>`).join("") + "</ul>";

  el.innerHTML = `
    <h2>📚 About the ${t.name}</h2>
    <span class="badge">Security level: ${t.level}</span>
    <h3>⚙️ How it works</h3>
    <p>${t.how}</p>
    <div class="example">Example: ${t.example}</div>
    <h3>⚠️ Limitations</h3>${list(t.limits)}
    <h3>🔓 Attacks</h3>${list(t.attacks)}
    <h3>🛡️ Countermeasures</h3>${list(t.counter)}
    <h3>🌍 Real-life uses</h3>${list(t.uses)}
  `;

  el.classList.remove("swap");
  void el.offsetWidth;
  el.classList.add("swap");
}