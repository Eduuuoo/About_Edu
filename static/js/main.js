(function () {
  "use strict";

  const THEME_STORAGE_KEY = "theme";

  const SVG_NS = "http://www.w3.org/2000/svg";

  // Linguagens do GitHub -> ícone monocromático do sprite (templates/partials/icons.html)
  const LANG_ICONS = {
    Python: "python",
    JavaScript: "javascript",
    HTML: "html5",
    CSS: "css3",
    Shell: "terminal",
    Dockerfile: "terminal",
  };

  function spriteIcon(name, className) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", className || "icon");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const use = document.createElementNS(SVG_NS, "use");
    use.setAttribute("href", "#i-" + name);
    svg.appendChild(use);
    return svg;
  }

  /* ------------------------------------------------------------------------
     Retrato: fallback tipográfico (iniciais) se a imagem não carregar
     ------------------------------------------------------------------------ */
  function initAvatarFallback() {
    const img = document.getElementById("avatar-img");
    if (!img) return;
    const figure = img.closest(".portrait");
    const markFailed = function () {
      if (figure) figure.classList.add("portrait--fallback");
    };
    if (img.complete && img.naturalWidth === 0) {
      markFailed();
    } else {
      img.addEventListener("error", markFailed, { once: true });
    }
  }

  /* ------------------------------------------------------------------------
     Alternância de Tema (Dark / Light) com persistência em localStorage
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    function getCurrentTheme() {
      return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    }

    function updateToggleA11y(theme) {
      const isDark = theme === "dark";
      toggleBtn.setAttribute("aria-pressed", String(isDark));
      toggleBtn.setAttribute(
        "aria-label",
        isDark ? "Mudar para modo claro" : "Mudar para modo escuro"
      );
      toggleBtn.setAttribute(
        "title",
        isDark ? "Mudar para modo claro" : "Mudar para modo escuro"
      );
    }

    updateToggleA11y(getCurrentTheme());

    toggleBtn.addEventListener("click", function () {
      const nextTheme = getCurrentTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", nextTheme);
      updateToggleA11y(nextTheme);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch (_) {
        // Ignora erro caso armazenamento local esteja bloqueado
      }
    });
  }

  /* ------------------------------------------------------------------------
     Botão Imprimir / Salvar PDF
     ------------------------------------------------------------------------ */
  function initPrintButton() {
    const printBtn = document.getElementById("print-btn");
    if (!printBtn) return;

    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  /* ------------------------------------------------------------------------
     Integração com API Pública do GitHub (Repositórios Recentes)
     ------------------------------------------------------------------------ */
  function formatUpdatedDate(isoDate) {
    if (!isoDate) return "";
    try {
      const date = new Date(isoDate);
      return new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(date);
    } catch (_) {
      return "";
    }
  }

  function createArrowIcon() {
    return spriteIcon("arrow", "repo-arrow");
  }

  function buildRepoCard(repo) {
    const link = document.createElement("a");
    link.className = "repo-card";
    link.href = repo.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const top = document.createElement("div");
    top.className = "repo-top";

    const name = document.createElement("h3");
    name.className = "repo-name";
    name.textContent = repo.name;

    top.appendChild(name);
    top.appendChild(createArrowIcon());

    const desc = document.createElement("p");
    desc.className = "repo-desc";
    desc.textContent = repo.description || "Repositório público no GitHub.";

    const meta = document.createElement("div");
    meta.className = "repo-meta";

    if (repo.language) {
      const langSpan = document.createElement("span");
      langSpan.className = "repo-meta-item";

      const iconName = LANG_ICONS[repo.language];
      if (iconName) {
        langSpan.appendChild(spriteIcon(iconName));
      } else {
        const dot = document.createElement("span");
        dot.className = "repo-lang-dot";
        langSpan.appendChild(dot);
      }

      const langText = document.createElement("span");
      langText.textContent = repo.language;
      langSpan.appendChild(langText);
      meta.appendChild(langSpan);
    }

    if (typeof repo.stargazers_count === "number" && repo.stargazers_count > 0) {
      const stars = document.createElement("span");
      stars.className = "repo-meta-item";
      stars.appendChild(spriteIcon("star"));
      const starsText = document.createElement("span");
      starsText.textContent = String(repo.stargazers_count);
      stars.appendChild(starsText);
      meta.appendChild(stars);
    }

    const updatedStr = formatUpdatedDate(repo.updated_at);
    if (updatedStr) {
      const updated = document.createElement("span");
      updated.textContent = "Atualizado em " + updatedStr;
      meta.appendChild(updated);
    }

    link.appendChild(top);
    link.appendChild(desc);
    link.appendChild(meta);
    return link;
  }

  function renderFallback(container, username, message) {
    container.textContent = "";

    const box = document.createElement("div");
    box.className = "repo-status";

    const text = document.createElement("span");
    text.textContent = message;

    const link = document.createElement("a");
    link.href = "https://github.com/" + encodeURIComponent(username);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Abrir perfil no GitHub →";

    box.appendChild(text);
    box.appendChild(link);
    container.appendChild(box);
  }

  async function initGitHubRepos() {
    const section = document.getElementById("github-section");
    const container = document.getElementById("github-repos");
    if (!section || !container) return;

    const username = (section.dataset.githubUser || "Eduuuoo").trim();
    const endpoint =
      "https://api.github.com/users/" +
      encodeURIComponent(username) +
      "/repos?sort=updated&per_page=6";

    try {
      const response = await fetch(endpoint, {
        headers: { Accept: "application/vnd.github+json" },
      });

      if (!response.ok) {
        throw new Error("GitHub API status " + response.status);
      }

      const repos = await response.json();
      if (!Array.isArray(repos)) {
        throw new Error("Formato de resposta inesperado");
      }

      const filtered = repos.filter(function (repo) {
        return (
          repo &&
          !repo.fork &&
          typeof repo.name === "string" &&
          repo.name.toLowerCase() !== username.toLowerCase()
        );
      });

      if (filtered.length === 0) {
        renderFallback(
          container,
          username,
          "Nenhum repositório público adicional encontrado no momento."
        );
        return;
      }

      container.textContent = "";
      const fragment = document.createDocumentFragment();
      filtered.forEach(function (repo) {
        fragment.appendChild(buildRepoCard(repo));
      });
      container.appendChild(fragment);
    } catch (_) {
      renderFallback(
        container,
        username,
        "Não foi possível carregar os repositórios recentes agora."
      );
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initAvatarFallback();
    initThemeToggle();
    initPrintButton();
    initGitHubRepos();
  });
})();
