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
     Competências Técnicas Interativas (Hover/Click Desktop + Toque Mobile)
     ------------------------------------------------------------------------ */
  function initInteractiveSkills() {
    const container = document.getElementById("skills-interactive");
    const popover = document.getElementById("skill-popover");
    const backdrop = document.getElementById("skill-popover-backdrop");
    const closeBtn = document.getElementById("skill-popover-close");
    const titleEl = document.getElementById("skill-popover-title");
    const whatEl = document.getElementById("skill-popover-what");
    const practiceEl = document.getElementById("skill-popover-practice");

    if (!container || !popover || !titleEl || !whatEl || !practiceEl) return;

    const chips = Array.prototype.slice.call(container.querySelectorAll(".skill-chip"));
    if (chips.length === 0) return;

    const hoverMedia = window.matchMedia
      ? window.matchMedia("(hover: hover) and (pointer: fine)")
      : { matches: false };

    let activeChip = null;
    let isPinned = false;
    let closeTimer = null;

    function clearCloseTimer() {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
    }

    function isMobileView() {
      return window.innerWidth <= 640;
    }

    function positionPopover(chip) {
      if (isMobileView()) {
        popover.style.top = "";
        popover.style.left = "";
        return;
      }

      const containerRect = container.getBoundingClientRect();
      const chipRect = chip.getBoundingClientRect();
      const popWidth = Math.min(440, containerRect.width);
      const top = chipRect.bottom - containerRect.top + 10;
      let left = chipRect.left - containerRect.left;

      if (left + popWidth > containerRect.width) {
        left = Math.max(0, containerRect.width - popWidth);
      }

      popover.style.top = top + "px";
      popover.style.left = left + "px";
    }

    function openPopover(chip, pin) {
      clearCloseTimer();
      chips.forEach(function (c) {
        c.setAttribute("aria-expanded", String(c === chip));
      });

      activeChip = chip;
      isPinned = Boolean(pin);

      titleEl.textContent = chip.dataset.skillTitle || "";
      whatEl.textContent = chip.dataset.skillWhat || "";
      practiceEl.textContent = chip.dataset.skillPractice || "";

      popover.hidden = false;
      if (backdrop) {
        backdrop.hidden = !isMobileView();
      }

      positionPopover(chip);

      requestAnimationFrame(function () {
        popover.classList.add("is-open");
      });
    }

    function closePopover() {
      clearCloseTimer();
      if (!activeChip && popover.hidden) return;

      chips.forEach(function (c) {
        c.setAttribute("aria-expanded", "false");
      });

      popover.classList.remove("is-open");
      popover.hidden = true;
      if (backdrop) backdrop.hidden = true;
      activeChip = null;
      isPinned = false;
    }

    function scheduleHoverClose() {
      if (isPinned) return;
      clearCloseTimer();
      closeTimer = setTimeout(function () {
        if (!isPinned) closePopover();
      }, 180);
    }

    chips.forEach(function (chip) {
      chip.addEventListener("mouseenter", function () {
        if (!hoverMedia.matches || isMobileView()) return;
        openPopover(chip, false);
      });

      chip.addEventListener("mouseleave", function () {
        if (!hoverMedia.matches || isMobileView()) return;
        scheduleHoverClose();
      });

      chip.addEventListener("click", function (event) {
        event.stopPropagation();
        if (activeChip === chip && isPinned) {
          closePopover();
        } else {
          openPopover(chip, true);
        }
      });

      chip.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          if (activeChip === chip && isPinned) {
            closePopover();
          } else {
            openPopover(chip, true);
          }
        }
      });
    });

    popover.addEventListener("mouseenter", clearCloseTimer);
    popover.addEventListener("mouseleave", function () {
      if (!hoverMedia.matches || isMobileView()) return;
      scheduleHoverClose();
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        const prevChip = activeChip;
        closePopover();
        if (prevChip) prevChip.focus();
      });
    }

    if (backdrop) {
      backdrop.addEventListener("click", closePopover);
    }

    document.addEventListener("click", function (event) {
      if (!activeChip) return;
      if (!popover.contains(event.target) && !container.contains(event.target)) {
        closePopover();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && activeChip) {
        const prevChip = activeChip;
        closePopover();
        if (prevChip) prevChip.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (activeChip && !popover.hidden) {
        if (backdrop) backdrop.hidden = !isMobileView();
        positionPopover(activeChip);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Integração com API Pública do GitHub (Sincronização Automática)
     ------------------------------------------------------------------------ */
  function normalizeSlug(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  }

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
    desc.textContent = repo.description || "Repositório público disponível no GitHub.";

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
    link.href = "https://github.com/" + encodeURIComponent(username) + "?tab=repositories";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Ver repositórios no GitHub →";

    box.appendChild(text);
    box.appendChild(link);
    container.appendChild(box);
  }

  async function initGitHubRepos() {
    const section = document.getElementById("github-section");
    const container = document.getElementById("github-repos");
    if (!section || !container) return;

    const username = (section.dataset.githubUser || "Eduuuoo").trim();
    const featuredRaw = (section.dataset.featuredRepos || "").split(",");
    const excluded = new Set([normalizeSlug(username)]);
    featuredRaw.forEach(function (slug) {
      const norm = normalizeSlug(slug);
      if (norm) excluded.add(norm);
    });

    const endpoint =
      "https://api.github.com/users/" +
      encodeURIComponent(username) +
      "/repos?sort=updated&per_page=100";

    try {
      const response = await fetch(endpoint, {
        headers: { Accept: "application/vnd.github+json" },
      });

      if (response.status === 403 || response.status === 429) {
        renderFallback(
          container,
          username,
          "Limite temporário da API pública do GitHub atingido. Você pode conferir os repositórios diretamente no perfil."
        );
        return;
      }

      if (!response.ok) {
        throw new Error("GitHub API status " + response.status);
      }

      const repos = await response.json();
      if (!Array.isArray(repos)) {
        throw new Error("Formato de resposta inesperado");
      }

      const filtered = repos.filter(function (repo) {
        if (!repo || typeof repo.name !== "string") return false;
        if (repo.fork || repo.archived || repo.disabled) return false;
        if (typeof repo.size === "number" && repo.size === 0) return false;

        const normName = normalizeSlug(repo.name);
        if (!normName || excluded.has(normName)) return false;

        return true;
      });

      if (filtered.length === 0) {
        renderFallback(
          container,
          username,
          "Os projetos públicos principais já estão listados nos destaques acima."
        );
        return;
      }

      container.textContent = "";
      const fragment = document.createDocumentFragment();
      filtered.slice(0, 6).forEach(function (repo) {
        fragment.appendChild(buildRepoCard(repo));
      });
      container.appendChild(fragment);
    } catch (_) {
      renderFallback(
        container,
        username,
        "Não foi possível sincronizar os repositórios automaticamente agora."
      );
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initAvatarFallback();
    initThemeToggle();
    initPrintButton();
    initInteractiveSkills();
    initGitHubRepos();
  });
})();
