# Matrix Computer Education — Premium Static Website

A modern, premium, fully responsive educational institute website built with
**HTML5, CSS3, Bootstrap 5 and Vanilla JavaScript**.

## ✨ Features

- Hero carousel (6 banners, fade + zoom + 3s auto-slide)
- 23 dynamic course cards across 3 sections:
  - 11 Job Oriented Courses
  - 8 Programming Courses
  - 4 Modular Courses
- "Why Choose Us" — Learn. Grow. Succeed. (animated counters + glass cards)
- Premium glassmorphism enquiry form modal → opens course-specific brochure
  popup only after form submission
- Dynamic per-course brochure with Duration, Fees, Key Topics, Career
  Opportunities, Placement support
- Course-specific **PDF brochure download** (generated client-side with jsPDF —
  no server required, fully branded in navy + orange)
- Floating Call (left) + WhatsApp (right) buttons with pulse-ring & bounce
- 4-column dark premium footer with hover underline animation
- Smooth scrolling, scroll reveal (AOS), sticky scroll-aware navbar, fully
  responsive (desktop / tablet / mobile)

## 🎨 Color Palette
- Deep Navy `#0a1f44`
- Vibrant Orange `#ff7a18` / `#ffa844`
- White & soft paper `#f4f7fb`

## 📁 Folder Structure

```
Matrix-Computer-Education/
├── index.html          # Main page
├── css/
│   └── style.css       # All styles (glassmorphism, animations, responsive)
├── js/
│   └── script.js       # All JS (course data, modal flow, PDF generator)
└── images/             # 30 PNG assets (banners, course icons, logo)
```

## 🚀 How To Run

This is a **pure static site** — no build step, no server required.

### Option 1 — Just open the file
1. Unzip the folder.
2. Double-click `index.html`. Done.

> **Note:** Some browsers restrict `file://` security for fonts/CDNs. If a CDN
> resource fails to load, use Option 2.

### Option 2 — Run a tiny local server (recommended)
From inside the unzipped folder:

```bash
# Python 3
python -m http.server 5500
```

Then open <http://localhost:5500> in your browser.

Or with Node:

```bash
npx serve .
```

Or use the **Live Server** extension in VS Code.

## 🌐 Deploy Anywhere

This site can be hosted **for free** on any of:

- **Netlify** — drag-drop the folder at <https://app.netlify.com/drop>
- **Vercel** — `vercel` CLI inside the folder
- **GitHub Pages** — push the folder to a repo and enable Pages
- **Cloudflare Pages**, **Render Static Site**, **Firebase Hosting**, etc.

No backend / database / API keys needed.

## 📦 CDN Dependencies

All loaded from CDN (no local install needed):

| Library      | Purpose                          |
| ------------ | -------------------------------- |
| Bootstrap 5  | Grid, navbar, carousel, modals   |
| Font Awesome | Icons                            |
| Google Fonts | Poppins typeface                 |
| AOS          | Scroll-reveal animations         |
| jsPDF        | Client-side PDF brochure download|

## ✏️ How To Customize

### Change contact details
Open `index.html` and search for:
- `9987949800` → replace with your phone
- `7666358789` → replace with your WhatsApp number
- The address block in the footer

Also update the same numbers in `js/script.js` (WhatsApp pre-fill and PDF
footer).

### Change / add a course
Open `js/script.js`. The big `courses = { ... }` object at the top defines
every course (title, fees, duration, key topics, careers, image). Just edit
the values or add a new entry, then add its key to one of the three arrays
`jobIds`, `progIds` or `modIds`.

### Change colors
Open `css/style.css`. The top `:root { ... }` block has all CSS variables
(`--navy-700`, `--orange`, etc.). Change them once — they propagate everywhere.

---

Made with care for **Matrix Computer Education**, Dahisar East, Mumbai.
