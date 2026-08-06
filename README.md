# Human Slop - Satirical Comic Strips Website

A modern, responsive, high-aesthetic comic strip web application built for GitHub Pages.

## 🚀 Live Preview / Local Development

To view the website locally in your browser, you can serve it with any simple HTTP server, e.g.:

```bash
# Using Python 3
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your web browser.

---

## 📦 How to Publish on GitHub Pages

1. **Initialize Git & Commit Files**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit for Human Slop comic site"
   ```

2. **Push to GitHub**:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/human-slop.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Go to your repository settings on GitHub (`Settings` -> `Pages`).
   - Under **Source**, select **Deploy from a branch**.
   - Set Branch to `main` and Folder to `/ (root)`.
   - Click **Save**.

Your site will be published at `https://YOUR_USERNAME.github.io/human-slop/`!

---

## 🎨 Features Included

- **Home Page (`index.html`)**: Interactive grid showing all comic strips with issue badges, title, dates, commentary snippets, search filtering, and random strip selector.
- **Individual Strip Pages (`strips/*.html`)**:
  - Full-resolution comic strip viewer with click-to-zoom / lightbox.
  - Formatted author commentary section.
  - Previous / Next strip navigation buttons.
  - Keyboard arrow key navigation (`←` Left / `→` Right).
- **Dark & Light Mode**: Toggle switch in header with automatic local storage preference saving.
- **Pure Static Stack**: Pure HTML5, CSS3, and modern Vanilla JavaScript — zero build step required.

---

## ➕ How to Add New Comic Strips

0. Write the manuscript first. See [`manuscripts/PROMPT-GUIDE.md`](manuscripts/PROMPT-GUIDE.md) for the house style canon, the 4-panel format rules, and the script → image-prompt pipeline. Manuscripts live in `manuscripts/` as `NN-slug.md`.
1. Place your new comic strip image inside the `comic-strips/` folder (e.g. `comic-strips/my-new-strip.png`).
2. Add an entry to `js/data.js` for the new comic strip.
3. Duplicate one of the strip HTML files inside `strips/` (e.g., `strips/attention-void.html` -> `strips/my-new-strip.html`) and update:
   - Page title & meta description
   - Image path (`../comic-strips/my-new-strip.png`)
   - Previous / Next navigation links
   - Commentary text
4. Add a card link to `index.html`.
5. **Run the consistency check before committing:**
   ```bash
   node scripts/validate-strips.mjs
   ```
   `js/data.js` is the single source of truth. The check fails if any strip page badge,
   `<title>`, `h1`, canonical/OG URL, footer issue link, prev/next link, or index card
   disagrees with it — which is what catches a strip being numbered wrong.
