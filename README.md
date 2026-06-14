# 🎂 "A Journey Through Time" Birthday Website

A beautiful, full-featured birthday website with timeline, masonry gallery, flip cards, countdown timer, and confetti celebration.

---

## 📁 Project Structure

```
birthday-website/
├── index.html          ← Main website file
├── style.css           ← All styles
├── script.js           ← Animations, countdown, confetti
├── README.md           ← This file
└── images/
    ├── hero/
    │   └── hero.jpg            ← Full-screen landing photo
    ├── childhood/
    │   ├── child1.jpg          ← Age 1–2
    │   ├── child2.jpg          ← Age 3
    │   ├── child3.jpg          ← Age 4
    │   ├── child4.jpg          ← Age 5
    │   └── child5.jpg          ← Age 5+
    ├── growing-up/
    │   ├── grow1.jpg           ← School days
    │   ├── grow2.jpg           ← Family moments
    │   ├── grow3.jpg           ← Funny memories
    │   └── grow4.jpg           ← Best times
    └── present/
        ├── present1.jpg        ← Recent photo 1
        ├── present2.jpg        ← Recent photo 2
        ├── present3.jpg        ← Recent photo 3
        ├── present4.jpg        ← Recent photo 4
        ├── present5.jpg        ← Recent photo 5
        └── present6.jpg        ← Recent photo 6
```

---

## 🖼️ How to Replace Images

Just **drop your photos** into the correct folders with the exact same filenames:

| Slot | File | Recommended Size |
|------|------|-----------------|
| Hero background | `images/hero/hero.jpg` | 1920×1080 px (landscape) |
| Childhood 1–5 | `images/childhood/child1.jpg` … `child5.jpg` | 600×500 px |
| Growing up 1–4 | `images/growing-up/grow1.jpg` … `grow4.jpg` | 600×450 px |
| Present gallery 1–6 | `images/present/present1.jpg` … `present6.jpg` | Any size (masonry adapts) |

**Tips:**
- Use `.jpg` or `.jpeg` files for best performance
- For the masonry grid, mix portrait and landscape photos for a nice varied layout
- The hero image works best with the subject **slightly left of center** so the text overlay doesn't cover her face

---

## ✏️ Customising Text

Open `index.html` and search for these placeholders:

| Find | Replace with |
|------|-------------|
| `[Her Name]` | Her actual name (appears in 2 places) |
| `[Your Name]` | Your name (in the letter) |
| `June 14, 2025` | The actual date of writing |

All memory jar messages, captions, and letter text can be freely edited in `index.html`.

---

## 📅 Setting the Birthday Date

Open `script.js` and find line 7:

```js
const BIRTHDAY = new Date(new Date().getFullYear(), 5, 15); // June 15
```

Change the month and day:
- Month is **0-indexed**: January=0, February=1, … December=11
- Example for March 22: `new Date(new Date().getFullYear(), 2, 22)`

**When the countdown reaches zero (or today is her birthday):**
- The countdown is replaced by a celebration message
- 🎊 Confetti rains for 12 seconds

---

## 🌐 How to Open

Simply **double-click `index.html`** — it opens in your browser with no server needed.

To share it online, upload the entire `birthday-website/` folder to any free host:
- **Netlify Drop** → netlify.com/drop (drag & drop the folder)
- **GitHub Pages** → free hosting with a GitHub account
- **Vercel** → vercel.com

---

## 🎨 Colour Palette

| Name | Hex | Used for |
|------|-----|---------|
| Rose | `#E8556A` | Buttons, accents, card backs |
| Blush | `#F4A7B2` | Hero text, countdown numbers |
| Champagne | `#F9E8D0` | Letter background |
| Plum | `#3D1C2E` | Section backgrounds, headings |
| Gold | `#C9994A` | Letter date |

To change the colour scheme, edit the `:root` variables at the top of `style.css`.

---

Made with ❤️ — Happy Birthday! 🎂
