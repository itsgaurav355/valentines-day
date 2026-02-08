# Will You Be My Valentine? 💕

A fun, interactive Valentine's Day proposal page with a "Yes" / "No" button (the No button runs away!), celebration animations, Lottie effects, and confetti.

---

## What’s in this project

- **Static website** – HTML, CSS, and JavaScript only (no build step).
- **Assets** – GIFs in `assets/gifs/`, Lottie JSONs in `assets/lotties/`.
- **Lottie** – Loaded from CDN; works offline only if you’ve visited the page once.

---

## Run it locally (before sending)

1. **Option A – Double‑click (simplest)**  
   Open `index.html` in your browser.  
   Some features (e.g. Lottie from CDN) need the page to be loaded over HTTP/HTTPS, so if something doesn’t work, use Option B.

2. **Option B – Local server (recommended)**  
   From the project folder run:

   ```bash
   # Python 3
   python -m http.server 8080

   # Or Node (if you have npx)
   npx serve .
   ```

   Then open: **http://localhost:8080** (or the URL shown in the terminal).

---

## Deploy it (so you can send a link)

Deploy the **whole project folder** (including `index.html`, `style.css`, `script.js`, and the `assets` folder). Root of the site must be the folder that contains `index.html`.

### 1. GitHub Pages (free)

1. Create a new repo on GitHub (e.g. `valentines-day`).
2. Push this project into that repo (all files + `assets/`).
3. **Settings → Pages** → Source: **Deploy from branch** → Branch: `main` (or `master`) → folder: **/ (root)** → Save.
4. After a minute or two, your site will be at:  
   `https://<username>.github.io/<repo-name>/`

### 2. Netlify (free)

1. Go to [netlify.com](https://www.netlify.com) and sign in.
2. **Add new site → Deploy manually** (or drag the project folder into the deploy area).
3. Upload the folder that contains `index.html` and `assets/`.
4. Netlify gives you a link like `https://random-name-123.netlify.app`. You can change the name in **Site settings → Domain management**.

### 3. Vercel (free)

1. Go to [vercel.com](https://vercel.com) and sign in.
2. **Add New → Project** and import your repo, or use **Upload** and select the project folder.
3. Leave build settings as default (no build command). Deploy.
4. Use the generated link (e.g. `https://your-project.vercel.app`).

---

## Sending it to someone

### Option A – Send a link (best)

1. Deploy the project using one of the methods above.
2. Copy the live URL (e.g. `https://username.github.io/valentines-day/` or your Netlify/Vercel link).
3. Send that link by message, email, or card.  
   They open it in any phone or computer browser—no install needed.

### Option B – Send the folder (no deploy)

1. **Zip the whole project**  
   Include: `index.html`, `style.css`, `script.js`, and the entire `assets` folder (with `gifs` and `lotties` inside it).

2. **Send the zip** (email, WhatsApp, Google Drive, etc.).

3. **Tell them:**
   - Unzip the folder.
   - Open `index.html` in a browser (double‑click or right‑click → Open with → browser).
   - If something doesn’t load (e.g. animations), they can try:  
     [Netlify Drop](https://app.netlify.com/drop) → drag the unzipped folder → use the link Netlify gives them.

---

## Folder structure (keep this when deploying or zipping)

```
Valentine's Day/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── gifs/
    │   ├── request.gif
    │   ├── love.gif
    │   └── ...
    └── lotties/
        ├── love.json
        ├── CAT KISS.json
        ├── Couple sharing and caring love.json
        └── ...
```

Do **not** deploy or zip only `index.html`; the CSS, JS, and `assets` folder must be in the same place relative to `index.html`, or the page will break.

---

## Quick checklist before sending

- [ ] Test the site (click "Yes" and "No", check animations and messages).
- [ ] If deploying: use HTTPS and test the live URL on your phone.
- [ ] If sending a zip: confirm the zip includes `assets/gifs` and `assets/lotties` with all files inside.

Have a great Valentine’s Day! 💖
