# Sasi Vardhan — Futuristic AI Developer Portfolio

A responsive, futuristic personal portfolio built with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **Three.js** (with a lightweight Canvas 2D fallback for mobile and low-power devices).

## Project Structure

```text
sasiportfolio/
├── index.html                  # Semantic HTML5 layout & SEO metadata
├── style.css                   # Futuristic obsidian/navy glassmorphic design system
├── script.js                   # Centralized config, Three.js 3D orb, modals & validation
├── .nojekyll                   # Clean GitHub Pages static serving
├── .gitignore
├── README.md
└── assets/
    ├── images/
    │   ├── profile.jpg         # Portrait photo in About Me
    │   ├── project-research.jpg
    │   ├── project-financial.jpg
    │   └── project-portfolio.jpg
    ├── certificates/           # Drop your certificate PDFs/images here
    └── resume/
        └── Sasi_Vardhan_Resume.pdf
```

## Run Locally

Because this is a static website, you can open `index.html` directly or serve it with any local server:

- **VS Code / Antigravity IDE:** Use the **Live Server** extension on `index.html`.
- **Node.js:** `npx --yes serve .` (then open the printed localhost URL).

## Customize Your Content

1. **Personal details & text:** Edit `index.html` directly.
2. **Project GitHub / Live Demo URLs:** Open `script.js` and update `PROJECTS_DATA` (`githubUrl` and `demoUrl`). Empty strings safely display a placeholder notice instead of a broken link.
3. **Internship & Certificate dates:** Replace the `[Editable Placeholder]` markers inside `index.html` and `script.js`.
4. **Add your real certificates:**
   - Place certificate files (`.pdf`, `.jpg`, or `.png`) in `assets/certificates/`.
   - Update `CERTIFICATES_DATA[id].filePath` in `script.js` (e.g., `'assets/certificates/nptel-genai.pdf'`).
5. **Replace your resume PDF:**
   - Overwrite `assets/resume/Sasi_Vardhan_Resume.pdf` with your final resume using the **exact same filename**.
   - Both the Hero **Download My Resume** button and the Resume section **View/Download** actions update automatically.
6. **Connect the Contact Form to a real backend:**
   - Sign up for a free static form service such as [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/).
   - Paste your endpoint URL into `CONTACT_CONFIG.formEndpoint` inside `script.js`.
   - Until then, the form validates input honestly and provides a pre-filled `mailto:` email launcher — it never fakes a submission.

## GitHub Setup & GitHub Pages Deployment

1. Create a new public repository named **`sasi-vardhan-portfolio`** on GitHub (`https://github.com/new`) under your account `sasivardhan1103-oss`. Do **not** initialize it with a README or license.
2. In your project terminal, connect and push:

   ```bash
   git remote add origin https://github.com/sasivardhan1103-oss/sasi-vardhan-portfolio.git
   git branch -M main
   git push -u origin main
   ```

3. Enable GitHub Pages:
   - Open your repository on GitHub → **Settings** → **Pages**.
   - Under **Build and deployment**, set **Source** to **Deploy from a branch**.
   - Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. After 1–2 minutes, your live portfolio will be available at:
   `https://sasivardhan1103-oss.github.io/sasi-vardhan-portfolio/`

## Updating Your Portfolio in the Future

After editing any file:

```bash
git add .
git commit -m "Update portfolio content"
git push
```

GitHub Pages automatically rebuilds and publishes the updated site.
