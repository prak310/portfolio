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


## Automatic and manual content

The **Recent public repositories** area is fetched automatically from the GitHub public REST API when the page loads. It is separate from the **Projects with Purpose** cards and the **Learning by Building** cards.

The featured project cards and learning cards are manually curated by the owner in `index.html`. Visitors cannot submit or edit content. To update either manual section, edit its relevant card in `index.html`, save, then commit and push the changes using GitHub Desktop. New public repositories appear in the automatic feed on a later page load; the manually curated cards remain unchanged unless the owner edits them.

For each project, update its title, purpose description, metrics (if verified), and Tools Used tags. For each learning card, update its status, topic, description, and tools. Keep claims and metrics accurate.
