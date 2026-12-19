const XOR = {
  encrypt(text, key) {
    if (!key) return "Enter a key.";
    const enc = new TextEncoder();
    const t = enc.encode(text), k = enc.encode(key);
    return Array.from(t)
      .map((b, i) => (b ^ k[i % k.length]).toString(16).padStart(2, '0'))
      .join(' ');
  },
  decrypt(hex, key) {
    if (!key) return "Enter a key.";
    const parts = hex.trim().split(/\s+/).filter(Boolean);
    if (!parts.length || parts.some(p => !/^[0-9a-fA-F]{2}$/.test(p)))
      return "Paste the hex output here (like: 03 2e 27 27 24).";
    const k = new TextEncoder().encode(key);
    const bytes = new Uint8Array(parts.map((p, i) => parseInt(p, 16) ^ k[i % k.length]));
    return new TextDecoder().decode(bytes);
  }
};