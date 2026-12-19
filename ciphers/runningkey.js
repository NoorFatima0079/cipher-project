const RunningKey = {
  check(text, key) {
    const t = text.replace(/[^A-Za-z]/g, '').length;
    const k = key.replace(/[^A-Za-z]/g, '').length;
    if (k < t) return `Key text is too short. Need at least ${t} letters (you have ${k}).`;
    return null;
  },
  encrypt(text, key) { return this.check(text, key) || Vigenere.process(text, key, 1); },
  decrypt(text, key) { return this.check(text, key) || Vigenere.process(text, key, -1); }
};