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

// Every technology/practice chip uses automatic lime initials, including new items
// manually added to index.html. No icon-name mapping needs to be maintained.
function enhanceTechChip(chip) {
  if (!(chip instanceof HTMLElement) || chip.dataset.initialsReady === "true") return;

  // Remove any old brand/fallback icon so the label is read cleanly.
  chip.querySelectorAll("img, .fallback-tech-icon").forEach(icon => icon.remove());
  const label = chip.textContent.trim();
  const initials = (label.match(/[a-z0-9]/gi) || []).slice(0, 2).join("").toLowerCase();

  const mark = document.createElement("span");
  mark.className = "fallback-tech-icon";
  mark.setAttribute("aria-hidden", "true");
  mark.textContent = initials || "•";
  chip.prepend(mark);
  chip.dataset.initialsReady = "true";
}

function enhanceTechChips(root = document) {
  if (root.matches?.(".tech-chip, .project-tags span")) enhanceTechChip(root);
  root.querySelectorAll?.(".tech-chip, .project-tags span").forEach(enhanceTechChip);
}

// Enhance existing chips and any new chips added later to the page.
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
