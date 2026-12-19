const Vigenere = {
  process(text, key, dir) {
    key = key.toUpperCase().replace(/[^A-Z]/g, '');
    if (!key) return "Enter a key (letters only).";
    let j = 0;
    return text.split('').map(ch => {
      const up = ch >= 'A' && ch <= 'Z';
      const low = ch >= 'a' && ch <= 'z';
      if (!up && !low) return ch;
      const base = up ? 65 : 97;
      const k = key.charCodeAt(j % key.length) - 65;
      j++;
      return String.fromCharCode((ch.charCodeAt(0) - base + dir * k + 26) % 26 + base);
    }).join('');
  },
  encrypt(text, key) { return this.process(text, key, 1); },
  decrypt(text, key) { return this.process(text, key, -1); }
};