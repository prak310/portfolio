// Portfolio interactions + live public GitHub repository feed.
// Featured project and Learning by Building cards remain manually edited in index.html.
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Map common tool names to Simple Icons slugs. Icons are monochrome lime to match the theme.
const toolIcons = {
  "python": "python", "java": "openjdk", "c++": "cplusplus", "r": "r",
  "sql": "mysql", "mysql": "mysql", "scikit-learn": "scikitlearn",
  "tensorflow": "tensorflow", "pytorch": "pytorch", "numpy": "numpy",
  "pandas": "pandas", "hugging face": "huggingface", "transformers": "huggingface",
  "jupyter": "jupyter", "google colab": "googlecolab", "colab": "googlecolab",
  "vs code": "visualstudiocode", "visual studio code": "visualstudiocode",
  "git": "git", "github": "github", "rest apis": null, "model evaluation": null,
  "svd": null, "ml": null, "feature engineering": null
};
document.querySelectorAll(".project-tags span, .chips .tech-chip").forEach(chip => {
  if (chip.querySelector("img")) return;
  const label = chip.textContent.trim();
  const slug = Object.prototype.hasOwnProperty.call(toolIcons, label.toLowerCase())
    ? toolIcons[label.toLowerCase()] : null;
  if (slug) {
    const img = document.createElement("img");
    img.src = `https://cdn.simpleicons.org/${slug}/A3E635`;
    img.alt = "";
    img.loading = "lazy";
    img.className = "tag-tool-icon";
    img.onerror = () => img.replaceWith(makeFallbackIcon(label));
    chip.prepend(img);
  } else {
    chip.prepend(makeFallbackIcon(label));
  }
});
function makeFallbackIcon(label) {
  const icon = document.createElement("span");
  icon.className = "fallback-tech-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = (label.match(/[A-Za-z0-9]/)?.[0] || "✳").toUpperCase();
  return icon;
}

// Automatically list public, non-fork, non-archived repositories from the GitHub account.
// This is independent of the manually curated Projects with Purpose cards above.
async function loadGitHubRepositories() {
  const grid = document.getElementById("repo-grid");
  const status = document.getElementById("repo-status");
  if (!grid || !status) return;

  try {
    const response = await fetch(
      "https://api.github.com/users/prak310/repos?sort=updated&per_page=100&type=owner",
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
    const repositories = await response.json();
    const visible = repositories
      .filter(repo => !repo.fork && !repo.archived && repo.name.toLowerCase() !== "portfolio")
      .slice(0, 9);

    grid.replaceChildren();
    if (!visible.length) {
      status.textContent = "No public repositories to show yet. New public repositories will appear here automatically.";
      return;
    }

    visible.forEach(repo => {
      const card = document.createElement("article");
      card.className = "repo-card";
      const title = document.createElement("h4");
      title.textContent = repo.name;
      const description = document.createElement("p");
      description.textContent = repo.description || "Public repository";
      const meta = document.createElement("div");
      meta.className = "repo-meta";
      if (repo.language) {
        const language = document.createElement("span");
        language.textContent = `⌘ ${repo.language}`;
        meta.append(language);
      }
      const stars = document.createElement("span");
      stars.textContent = `✳ ${repo.stargazers_count}`;
      meta.append(stars);
      const link = document.createElement("a");
      link.href = repo.html_url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "View repository ↗";
      card.append(title, description, meta, link);
      grid.append(card);
    });
    status.textContent = `Showing ${visible.length} recently updated public ${visible.length === 1 ? "repository" : "repositories"}. Refresh the page to check for updates.`;
  } catch (error) {
    status.textContent = "The live repository list is temporarily unavailable. You can still browse all repositories on GitHub.";
    console.warn("Could not load GitHub repositories:", error);
  }
}
loadGitHubRepositories();
