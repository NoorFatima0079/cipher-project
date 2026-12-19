const ROT13 = {
  encrypt(text) { return Caesar.shift(text, 13); },
  decrypt(text) { return Caesar.shift(text, 13); } // same operation both ways
};