# Saraswathi Nerella — Portfolio

A premium emerald-glass, champagne-gold, CSS-only 3D animated portfolio built with HTML5, CSS3, and vanilla JavaScript.

## Features

- Cinematic hero section with floating 3D profile frame
- Interactive glassmorphism cards with mouse-controlled tilt and gold reflections
- Animated emerald background, particles, rings, and electronic accents
- About, education timeline, skills, IoT project showcase, certifications, activities, and contact sections
- Responsive navigation with mobile menu and active section tracking
- Scroll reveal animations and back-to-top button
- Resume download via `assets/resume.pdf`
- Contact form validation with configurable email endpoint or `mailto:` fallback
- Reduced-motion accessibility support

## Project Structure

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── photo2.jpeg
├── assets/
│   ├── resume.pdf
│   └── images/
└── README.md
```

## Required Assets

- `photo2.jpeg` — Saraswathi's profile photo, referenced directly from the portfolio root.
- `assets/resume.pdf` — downloadable resume PDF. A starter PDF generated from the provided resume details is included; replace it with the final polished resume when available.

If `photo2.jpeg` is missing or cannot be loaded, the site displays an elegant `SN` placeholder instead of a stock image.

## Configuration

Open `script.js` and update the `CONFIG` object when needed:

```js
const CONFIG = {
  linkedinUrl: "",
  projectGithubUrl: "",
  contactEmail: "nerellasaraswathi3@gmail.com",
  contactEndpoint: ""
};
```

- `linkedinUrl`: add the real LinkedIn profile URL.
- `projectGithubUrl`: add the real GitHub repository URL to show the project repository button.
- `contactEndpoint`: optional Formspree or custom endpoint. Leave empty to use the email app fallback.

## Run Locally

Because the site uses ES module-free vanilla JavaScript, you can open `index.html` directly in a browser. For best results, serve the folder locally:

### Python

```bash
cd portfolio
python -m http.server 8000
```

Then open `http://localhost:8000`.

### Node.js

```bash
cd portfolio
npx serve .
```

## Deploy to GitHub Pages

1. Create a GitHub repository.
2. Upload the contents of the `portfolio/` folder to the repository root, or place them inside a folder such as `portfolio/`.
3. In GitHub, open **Settings → Pages**.
4. Choose the deployment branch and folder.
5. Save and wait for the site URL.

If the files are inside a `portfolio/` folder, the site will be available at a path like:

```text
https://<username>.github.io/<repository>/portfolio/
```

To publish at the repository root, move `index.html`, `style.css`, `script.js`, `assets/`, and `README.md` directly into the repository root.

## Deploy to Netlify

1. Drag the `portfolio/` folder into [app.netlify.com/drop](https://app.netlify.com/drop).
2. Netlify will detect the static site and provide a live URL immediately.
3. For continuous deployment, connect the Git repository and set the publish directory to `portfolio` if the files remain inside that folder.

## Notes

- Do not invent certificate dates, GPA, live demo links, GitHub links, or LinkedIn URLs.
- The contact form only claims successful delivery when `contactEndpoint` is configured and the request succeeds.
- Keep `profile.png` and `resume.pdf` private-safe and appropriate for public portfolio use.
