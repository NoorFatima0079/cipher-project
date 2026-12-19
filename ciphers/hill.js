const Hill = {
  mod(n) { return ((n % 26) + 26) % 26; },

  gcd(a, b) { return b === 0 ? a : this.gcd(b, a % b); },

  parseKey(str) {
    const n = str.trim().split(/[\s,]+/).map(Number);
    if (n.length !== 4 || n.some(isNaN)) return null;
    return n.map(x => this.mod(x));
  },

  inverse(m) {
    const [a, b, c, d] = m;
    const det = this.mod(a * d - b * c);
    if (this.gcd(det, 26) !== 1) return null;
    let inv = 1;
    for (let i = 1; i < 26; i++) if ((det * i) % 26 === 1) { inv = i; break; }
    return [this.mod(inv * d), this.mod(-inv * b), this.mod(-inv * c), this.mod(inv * a)];
  },

  run(text, m) {
    let t = text.toUpperCase().replace(/[^A-Z]/g, '');
    if (t.length % 2) t += 'X';
    let out = '';
    for (let i = 0; i < t.length; i += 2) {
      const p1 = t.charCodeAt(i) - 65, p2 = t.charCodeAt(i + 1) - 65;
      out += String.fromCharCode(this.mod(m[0] * p1 + m[1] * p2) + 65);
      out += String.fromCharCode(this.mod(m[2] * p1 + m[3] * p2) + 65);
    }
    return out;
  },

  encrypt(text, keyStr) {
    const m = this.parseKey(keyStr);
    if (!m) return "Enter 4 numbers, e.g. 3 3 2 5";
    if (!this.inverse(m)) return "Invalid key (not invertible mod 26). Try 3 3 2 5";
    return this.run(text, m);
  },

  decrypt(text, keyStr) {
    const m = this.parseKey(keyStr);
    if (!m) return "Enter 4 numbers, e.g. 3 3 2 5";
    const inv = this.inverse(m);
    if (!inv) return "Invalid key (not invertible mod 26). Try 3 3 2 5";
    return this.run(text, inv);
  }
};