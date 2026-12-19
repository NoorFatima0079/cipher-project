# 🔐 CipherLab

> An interactive website to **learn, encrypt and decrypt** with 10 classic ciphers, built for the Information Security course.

🌐 **Live Demo:** [https://noorfatima0079.github.io/cipher-project/](https://noorfatima0079.github.io/cipher-project/)

---

## 📑 Table of Contents

1. [About the Project](#-about-the-project)
2. [Features](#-features)
3. [Ciphers Included](#-ciphers-included)
4. [Technologies Used](#️-technologies-used)
5. [Project Structure](#-project-structure)
6. [How to Run Locally](#-how-to-run-locally)
7. [Quick Test Examples](#-quick-test-examples)
8. [Disclaimer](#️-disclaimer)
9. [Author](#-author)

---

## 📖 About the Project

CipherLab is a colourful, animated web app where you can type a message, choose a cipher, enter a key, and instantly **encrypt or decrypt** it. Under every cipher there is a theory section that explains how it works, its limitations, the attacks on it, how to defend against them, and where it is used in real life.

---

## ✨ Features

- 🔒 Encrypt and 🔓 decrypt with **10 ciphers**
- 📚 Built-in theory for each cipher: how it works, limitations, attacks, countermeasures and real-life uses
- 🎲 Random key generator for the Vernam cipher
- 📋 One-click copy of results
- 🎨 Light pastel design with smooth animations
- 📱 Responsive layout for phone and laptop

---

## 🧩 Ciphers Included

| # | Cipher | Type | Key |
|---|--------|------|-----|
| 1 | Caesar | Substitution | Fixed shift of 3 |
| 2 | Shift | Substitution | Number from 0 to 25 |
| 3 | ROT13 | Substitution | Fixed shift of 13 |
| 4 | Vigenère | Polyalphabetic | Keyword |
| 5 | Playfair | Digraph substitution | Keyword |
| 6 | Rail Fence | Transposition | Number of rails |
| 7 | Hill | Matrix (linear algebra) | 2×2 matrix |
| 8 | XOR | Bitwise | Text key |
| 9 | Vernam (One-Time Pad) | Stream | Random key, same length as message |
| 10 | Running Key (Book) | Polyalphabetic | Long passage of text |

---

## 🛠️ Technologies Used

- 🟧 **HTML5** for structure
- 🟦 **CSS3** for styling and animations
- 🟨 **JavaScript** for all cipher logic

---

## 📂 Project Structure

```
cipher-project/
├── index.html
├── style.css
├── script.js
├── theory.js
└── ciphers/
    ├── caesar.js
    ├── shift.js
    ├── rot13.js
    ├── vigenere.js
    ├── playfair.js
    ├── railfence.js
    ├── hill.js
    ├── xor.js
    ├── vernam.js
    └── runningkey.js
```

---

## 🚀 How to Run Locally

1. Clone the repo
   ```bash
   git clone https://github.com/NoorFatima0079/cipher-project.git
   ```
2. Open the folder in VS Code
3. Right-click `index.html` and choose **Open with Live Server**

Or just open `index.html` in any browser.

---

## 🧪 Quick Test Examples

| Cipher | Message | Key | Output |
|--------|---------|-----|--------|
| Caesar | Hello | none | Khoor |
| Shift | Hello | 5 | Mjqqt |
| ROT13 | Hello | none | Uryyb |
| Vigenère | Hello | KEY | Rijvs |
| Playfair | Hello | MONARCHY | CFSUPM |
| Rail Fence | HELLOWORLD | 3 | HOLELWRDLO |
| Hill | HELP | 3 3 2 5 | HIAT |
| XOR | Hello | K | 03 2e 27 27 24 |
| Vernam | HELLO | XMCKL | EQNVZ |
| Running Key | HELLO | THEQUICKBROWN | AMPBI |

---

## ⚠️ Disclaimer

This project is for **educational purposes only**. Classical ciphers are not secure for protecting real data. Use modern standards such as AES for real-world security.

---

## 👩🏻‍💻 Author

**Noor Fatima Asghar**
🔗 GitHub: [@NoorFatima0079](https://github.com/NoorFatima0079)

Made with 💜 for the **Information Security** course.
