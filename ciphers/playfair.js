const Playfair = {
  square(key) {
    const seen = new Set();
    const sq = [];
    (key.toUpperCase().replace(/J/g, 'I') + "ABCDEFGHIKLMNOPQRSTUVWXYZ")
      .split('').forEach(c => {
        if (/[A-Z]/.test(c) && !seen.has(c)) { seen.add(c); sq.push(c); }
      });
    return sq;
  },

  prepare(text) {
    const t = text.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
    let out = '', i = 0;
    while (i < t.length) {
      const a = t[i], b = t[i + 1];
      if (b === undefined) { out += a + 'X'; i++; }
      else if (a === b) { out += a + 'X'; i++; }
      else { out += a + b; i += 2; }
    }
    return out;
  },

  process(text, key, dir) {
    if (!/[A-Za-z]/.test(key)) return "Enter a keyword (letters only).";
    const sq = this.square(key);
    let out = '';
    for (let i = 0; i < text.length; i += 2) {
      const p1 = sq.indexOf(text[i]), p2 = sq.indexOf(text[i + 1]);
      let r1 = Math.floor(p1 / 5), c1 = p1 % 5;
      let r2 = Math.floor(p2 / 5), c2 = p2 % 5;
      if (r1 === r2) {
        c1 = (c1 + dir + 5) % 5; c2 = (c2 + dir + 5) % 5;
      } else if (c1 === c2) {
        r1 = (r1 + dir + 5) % 5; r2 = (r2 + dir + 5) % 5;
      } else {
        [c1, c2] = [c2, c1];
      }
      out += sq[r1 * 5 + c1] + sq[r2 * 5 + c2];
    }
    return out;
  },

  encrypt(text, key) { return this.process(this.prepare(text), key, 1); },

  decrypt(text, key) {
    const t = text.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
    if (t.length % 2) return "Ciphertext length must be even.";
    return this.process(t, key, -1);
  }
};