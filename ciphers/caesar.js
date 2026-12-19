const Caesar = {
  shift(text, k) {
    return text.split('').map(ch => {
      if (ch >= 'A' && ch <= 'Z')
        return String.fromCharCode((ch.charCodeAt(0) - 65 + k + 26) % 26 + 65);
      if (ch >= 'a' && ch <= 'z')
        return String.fromCharCode((ch.charCodeAt(0) - 97 + k + 26) % 26 + 97);
      return ch; // spaces, numbers, symbols stay same
    }).join('');
  },

  encrypt(text, key) {
    return this.shift(text, key % 26);
  },

  decrypt(text, key) {
    return this.shift(text, -(key % 26));
  },

  // Attack demo: try all 25 keys
  bruteForce(cipherText) {
    const results = [];
    for (let k = 1; k <= 25; k++) {
      results.push({ key: k, text: this.decrypt(cipherText, k) });
    }
    return results;
  }
};