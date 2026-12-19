const RailFence = {
  pattern(len, rails) {
    const p = [];
    let r = 0, d = 1;
    for (let i = 0; i < len; i++) {
      p.push(r);
      if (r === 0) d = 1;
      else if (r === rails - 1) d = -1;
      r += d;
    }
    return p;
  },

  encrypt(text, rails) {
    rails = parseInt(rails);
    if (!rails || rails < 2) return "Rails must be 2 or more.";
    const p = this.pattern(text.length, rails);
    let out = '';
    for (let r = 0; r < rails; r++)
      for (let i = 0; i < text.length; i++)
        if (p[i] === r) out += text[i];
    return out;
  },

  decrypt(text, rails) {
    rails = parseInt(rails);
    if (!rails || rails < 2) return "Rails must be 2 or more.";
    const p = this.pattern(text.length, rails);
    const order = [];
    for (let r = 0; r < rails; r++)
      for (let i = 0; i < text.length; i++)
        if (p[i] === r) order.push(i);
    const res = new Array(text.length);
    order.forEach((pos, idx) => res[pos] = text[idx]);
    return res.join('');
  }
};