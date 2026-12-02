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

// Tool chips: keep recognizable lime logos when available; otherwise create
// a two-letter lime fallback automatically (e.g. "Elastic" -> "el").
function getChipLabel(chip) {
  const clone = chip.cloneNode(true);
  clone.querySelectorAll("img, .fallback-tech-icon").forEach(el => el.remove());
  return clone.textContent.trim();
}

function makeFallbackIcon(chip) {
  chip.querySelectorAll(".fallback-tech-icon").forEach(el => el.remove());
  const label = getChipLabel(chip);
  const words = label.match(/[A-Za-z0-9]+/g) || [];
  const initials = (words.length > 1
    ? words.slice(0, 2).map(word => word[0]).join("")
    : (words[0] || "").slice(0, 2)).toLowerCase();
  const mark = document.createElement("span");
  mark.className = "fallback-tech-icon";
  mark.setAttribute("aria-hidden", "true");
  mark.textContent = initials || "•";
  chip.prepend(mark);
}

function enhanceTechChip(chip) {
  if (!(chip instanceof HTMLElement)) return;
  const image = chip.querySelector("img");
  if (image) {
    image.alt = "";
    image.addEventListener("error", () => {
      image.remove();
      makeFallbackIcon(chip);
    }, { once: true });
    if (image.complete && image.naturalWidth === 0) {
      image.remove();
      makeFallbackIcon(chip);
    }
  } else {
    makeFallbackIcon(chip);
  }
}

function enhanceTechChips(root = document) {
  const selector = ".tech-chip, .chips > span, .project-tags span";
  if (root.matches?.(selector)) enhanceTechChip(root);
  root.querySelectorAll?.(selector).forEach(enhanceTechChip);
}

enhanceTechChips();
const techChipObserver = new MutationObserver(mutations => {
  mutations.forEach(mutation => mutation.addedNodes.forEach(node => {
    if (node.nodeType === Node.ELEMENT_NODE) enhanceTechChips(node);
  }));
});
techChipObserver.observe(document.body, { childList: true, subtree: true });

// Automatically list public, non-fork, non-archived repositories from the GitHub account.
// This is independent of the manually curated Projects with Purpose cards above.
async function loadGitHubRepositories() {
  const grid = document.getElementById("repo-grid");
  const status = document.getElementById("repo-status");
  if (!grid || !status) return;

  const endpoint = "https://api.github.com/users/prak310/repos?sort=updated&direction=desc&per_page=100&type=owner";
  status.textContent = "Connecting to GitHub…";
  grid.replaceChildren();

  try {
    const response = await fetch(endpoint, {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28"
      },
      cache: "no-store"
    });
    if (!response.ok) {
      let reason = `GitHub returned HTTP ${response.status}`;
      if (response.status === 403) reason += " (rate limit or access restriction)";
      if (response.status === 404) reason += " (check the GitHub username)";
      throw new Error(reason);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) throw new Error("Unexpected response from GitHub");
    const visible = repositories
      .filter(repo => !repo.fork && !repo.archived && !repo.disabled)
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
      .slice(0, 9);

    if (!visible.length) {
      status.textContent = "No public repositories were found for @prak310 yet.";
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
      stars.textContent = `✳ ${repo.stargazers_count || 0}`;
      meta.append(stars);
      const link = document.createElement("a");
      link.href = repo.html_url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "View repository ↗";
      card.append(title, description, meta, link);
      grid.append(card);
    });
    status.textContent = `Showing ${visible.length} recently updated public ${visible.length === 1 ? "repository" : "repositories"} from @prak310.`;
  } catch (error) {
    console.warn("Could not load GitHub repositories:", error);
    status.textContent = `${error.message}. Try refreshing, or visit github.com/prak310?tab=repositories.`;
    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "repo-retry";
    retry.textContent = "Try again";
    retry.addEventListener("click", loadGitHubRepositories);
    status.append(" ", retry);
  }
}

loadGitHubRepositories();
