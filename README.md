# prak310 — Personal Portfolio

A responsive personal portfolio for Prakalya Madupu, built with HTML, CSS and vanilla JavaScript. The visual theme is **Graphite + Lime**.

## Files
- `index.html` — page content and structure
- `styles.css` — responsive styling, palette and animations
- `script.js` — automatic public GitHub repository feed
- `profile-README.md` — content for the GitHub profile README repository

## Publish with GitHub Pages
1. Create a public repository named `portfolio` under `prak310`.
2. Upload `index.html`, `styles.css`, `script.js` and this `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/(root)`, then Save.
5. After deployment, the site will be available at `https://prak310.github.io/portfolio/`.

## Automatic repository feed
The Projects section calls the GitHub public REST API on page load:
`https://api.github.com/users/prak310/repos?sort=updated&per_page=100&type=owner`

It omits forks, archived repositories and the `portfolio` repository itself. New public repositories appear automatically on the next page load. GitHub's unauthenticated API rate limits apply.

## Updating
Edit the files in GitHub and commit changes. GitHub Pages will redeploy automatically.
