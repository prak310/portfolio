const username = "prak310";
const excludedRepoNames = new Set(["portfolio"]);
const repoStatus = document.getElementById("repo-status");
const repoGrid = document.getElementById("repo-grid");

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

async function loadRepositories() {
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100&type=owner`);
    if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
    const repos = await response.json();
    const visibleRepos = repos
      .filter(repo => !repo.fork && !repo.archived && !excludedRepoNames.has(repo.name.toLowerCase()))
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

    if (!visibleRepos.length) {
      repoStatus.textContent = "No public repositories to show yet. New public projects will appear here automatically.";
      return;
    }

    repoStatus.textContent = `Showing ${visibleRepos.length} public ${visibleRepos.length === 1 ? "repository" : "repositories"} · refreshed when this page loads`;
    repoGrid.innerHTML = visibleRepos.map(repo => `
      <article class="repo-card">
        <h4>${escapeHTML(repo.name)}</h4>
        <p>${escapeHTML(repo.description || "No description added yet.")}</p>
        <div class="repo-meta">
          <span>${escapeHTML(repo.language || "Code")}</span>
          <span>★ ${repo.stargazers_count}</span>
          <span>⑂ ${repo.forks_count}</span>
        </div>
        <p><a href="${escapeHTML(repo.html_url)}" target="_blank" rel="noopener noreferrer">View repository ↗</a></p>
      </article>`).join("");
  } catch (error) {
    repoStatus.textContent = "Couldn't load repositories right now. You can still browse them directly on github.com/prak310.";
    console.error("Repository loading error:", error);
  }
}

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
document.getElementById("year").textContent = new Date().getFullYear();
loadRepositories();
