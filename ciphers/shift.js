const Shift = {
  norm(k) { return ((parseInt(k) || 0) % 26 + 26) % 26; },

  encrypt(text, key) { return Caesar.shift(text, this.norm(key)); },
  decrypt(text, key) { return Caesar.shift(text, -this.norm(key)); }
};