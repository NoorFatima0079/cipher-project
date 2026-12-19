const Vernam = {
  clean(s) { return s.toUpperCase().replace(/[^A-Z]/g, ''); },

  randomKey(text) {
    const n = this.clean(text).length;
    const nums = new Uint32Array(n);
    crypto.getRandomValues(nums);
    return Array.from(nums).map(v => String.fromCharCode(65 + v % 26)).join('');
  },

  process(text, key, dir) {
    const t = this.clean(text), k = this.clean(key);
    if (!t) return "Enter a message (letters only).";
    if (k.length !== t.length)
      return `Key must be exactly ${t.length} letters (yours: ${k.length}). Click "Generate random key".`;
    return t.split('').map((c, i) =>
      String.fromCharCode((c.charCodeAt(0) - 65 + dir * (k.charCodeAt(i) - 65) + 26) % 26 + 65)
    ).join('');
  },

  encrypt(text, key) { return this.process(text, key, 1); },
  decrypt(text, key) { return this.process(text, key, -1); }
};