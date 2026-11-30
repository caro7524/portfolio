# Angelie Rose K. Caro: Personal Web Portfolio

**CIT 240: Open Source Programming | Final Capstone (Option 1: Vanilla Web Stack)**

🔗 **Live site:** https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPO-NAME/
📦 **Repository:** https://github.com/YOUR-GITHUB-USERNAME/YOUR-REPO-NAME

## About
A responsive personal portfolio for a fourth-year BSIT student at West Visayas State University – Lambunao Campus. It showcases my technical skills, featured projects (TrendLot, AquaServe, InkBloom), capstone highlights and contact details. Built with no frameworks to demonstrate core client-side skills.

## Features
- **Semantic HTML5**: `header`, `nav`, `main`, `section`, `article`, `address`, `footer`, with ARIA labels and a skip link
- **Responsive CSS3**: mobile-first layout using Flexbox and Grid, with tablet (640px) and desktop (900px) media queries
- **Vanilla JavaScript**
  - Mobile hamburger menu (keyboard accessible, closes with `Esc`)
  - Smooth scrolling and active-section highlighting
  - Light/Dark theme toggle (remembers your choice)
  - Project category filter (All / Thesis / Academic / Personal)
  - Scroll reveal animations, progress bar, back-to-top button, typing effect
- Respects `prefers-reduced-motion` and `prefers-color-scheme`

## Project Structure
```
portfolio/
├── index.html      # Main page & section anchors
├── style.css       # CSS variables, layout, media queries
├── script.js       # Menu, theme, filter, scroll effects
├── README.md
└── assets/         # profile.jpg, project1.jpg, project2.jpg, project3.jpg
```

## Run Locally
```bash
git clone https://github.com/YOUR-GITHUB-USERNAME/YOUR-REPO-NAME.git
cd YOUR-REPO-NAME
# open index.html in your browser, or serve it:
python -m http.server 8000     # then visit http://localhost:8000
```

## Deployment (GitHub Pages)
1. Push the code to the `main` branch of a public repository.
2. Go to **Settings → Pages**.
3. Under *Build and deployment*, set **Source: Deploy from a branch**, **Branch: main**, **Folder: / (root)**, then **Save**.
4. Wait 1–2 minutes, then visit the live URL above.

## Technologies
HTML5 · CSS3 (Flexbox, Grid, custom properties) · JavaScript (ES6) · Git & GitHub Pages

## Author
**Angelie Rose K. Caro**: angelierosecaro20@gmail.com
Lambunao, Iloilo, Philippines

## License
© 2026 Angelie Rose K. Caro. For academic purposes.
