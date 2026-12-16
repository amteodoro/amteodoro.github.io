// Shell controller — chat side panel, theme.
// The initial sidebar / palette are applied by the inline script at the
// top of <body>, before first paint; this file reads them from body[data-*].
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const body = document.body;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };
  // The open chat panel lasts for this visit only; a new visit starts on the profile.
  const session = {
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
  };

  /* ============ THEME ============ */
  const PALETTES = ["bone", "carbon"];
  const PALETTE_NAMES = { bone: "light", carbon: "dark" };
  const themeBtn = $("#theme-btn");
  function applyPalette(p, { persist = true } = {}) {
    if (!PALETTES.includes(p)) p = "bone";
    body.dataset.palette = p;
    if (persist) store.set("amt-palette", p);
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", `Theme: ${PALETTE_NAMES[p]}. Change theme`);
      const label = themeBtn.querySelector(".theme-name");
      if (label) label.textContent = PALETTE_NAMES[p].toUpperCase();
    }
  }
  // An explicit choice is saved; a system dark-mode default is not, so it keeps
  // following the OS until the visitor picks a theme.
  applyPalette(body.dataset.palette, { persist: false });
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const i = PALETTES.indexOf(body.dataset.palette);
      applyPalette(PALETTES[(i + 1) % PALETTES.length]);
    });
  }

  /* ============ PANELS ============ */
  // The profile is the only page; the chat lives in the side panel opened by
  // the "Ask my AI" button (or #ask / #chat links).
  const views = {
    terminal: $("#view-terminal"),
    dossier:  $("#view-dossier"),
  };
  const phone = window.matchMedia("(max-width: 720px)");

  function syncPanelAccessibility() {
    const dossierActive = true;
    const sidebarOpen = body.dataset.sidebar === "open";
    const terminalVisible = !dossierActive || sidebarOpen;
    // On phones the open chat covers the whole screen, so the page behind it
    // must leave the tab order and the accessibility tree too.
    const dossierVisible = dossierActive && !(sidebarOpen && phone.matches);

    [
      [views.terminal, terminalVisible],
      [views.dossier, dossierVisible],
    ].forEach(([panel, visible]) => {
      panel.setAttribute("aria-hidden", visible ? "false" : "true");
      panel.inert = !visible;
    });

    // On phones the open panel is a full-screen overlay: announce it as a dialog.
    const overlay = dossierActive && sidebarOpen && phone.matches;
    if (overlay) {
      // Not aria-modal: the top bar (email, theme) stays visible and usable above it.
      views.terminal.setAttribute("role", "dialog");
      views.terminal.setAttribute("aria-label", "Chat with Afonso's AI assistant");
    } else {
      views.terminal.setAttribute("role", "complementary");
      views.terminal.removeAttribute("aria-modal");
      views.terminal.setAttribute("aria-label", "Chat with Afonso's AI assistant");
    }
  }
  phone.addEventListener("change", syncPanelAccessibility);

  /* ============ CHAT SIDEBAR ============ */
  /* data-sidebar ("open"|"closed") lasts for the visit (sessionStorage);
     data-side ("left"|"right") persists. Side swap: slide out → flip → slide in. */
  const sidebarToggle = $("#sidebar-toggle");
  function setSidebar(open, opts = {}) {
    const hadTerminalFocus = !!document.activeElement && views.terminal.contains(document.activeElement);
    body.dataset.sidebar = open ? "open" : "closed";
    if (sidebarToggle) sidebarToggle.setAttribute("aria-expanded", open ? "true" : "false");
    syncPanelAccessibility();
    if (!open && hadTerminalFocus && sidebarToggle) sidebarToggle.focus();
    if (!opts.silent) session.set("amt-sidebar", open ? "open" : "closed");
    // A closed panel shouldn't come back on reload just because #ask is still in the URL.
    if (!open && ["#ask", "#chat", "#terminal"].includes(location.hash.toLowerCase())) {
      history.replaceState(null, "", location.pathname + location.search);
    }
    // Focus the input only when the visitor opened the panel (not on page load),
    // so phones don't raise the keyboard uninvited.
    if (open && !opts.silent && window.AMT_terminal) {
      setTimeout(() => window.AMT_terminal.focus(), 320);
    }
  }
  function setSide(side, opts = {}) {
    if (side !== "left" && side !== "right") side = "right";
    body.dataset.side = side;
    if (!opts.silent) store.set("amt-side", side);
  }

  const sidebarSwap  = $("#sidebar-swap");
  const sidebarClose = $("#sidebar-close");
  if (sidebarToggle) sidebarToggle.addEventListener("click", () => setSidebar(true));
  if (sidebarClose)  sidebarClose.addEventListener("click", () => setSidebar(false));
  if (sidebarSwap)   sidebarSwap.addEventListener("click", swapSide);

  let swapping = false;
  function swapSide() {
    if (swapping) return;
    swapping = true;
    body.dataset.swapping = "true";
    const cur = body.dataset.side || "right";
    if (body.dataset.sidebar === "open") {
      setSidebar(false, { silent: true });
      setTimeout(() => {
        setSide(cur === "right" ? "left" : "right");
        // Let CSS pick up the new anchor before sliding back in.
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setSidebar(true, { silent: true });
            session.set("amt-sidebar", "open");
            setTimeout(() => {
              body.removeAttribute("data-swapping");
              swapping = false;
            }, 450);
          });
        });
      }, 430);
    } else {
      setSide(cur === "right" ? "left" : "right");
      body.removeAttribute("data-swapping");
      swapping = false;
    }
  }

  /* ============ Keyboard: Esc closes the chat panel, T opens it ============ */
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && body.dataset.sidebar === "open") {
      e.preventDefault();
      setSidebar(false);
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return; // leave Cmd+D, Ctrl+T… to the browser
    const t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
    if (e.key.toLowerCase() === "t" && body.dataset.sidebar !== "open") setSidebar(true);
  });

  /* ============ Phones: floating Ask button only after the hero ============ */
  // The hero already has Email / CV / LinkedIn; the floating button joins once
  // the visitor scrolls past them, instead of covering the first screen.
  const heroCtas = $(".hero-ctas");
  if (heroCtas && "IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      body.classList.toggle("past-hero", !entry.isIntersecting && entry.boundingClientRect.top < 0);
    }).observe(heroCtas);
  } else {
    body.classList.add("past-hero");
  }

  /* ============ Deep links: #ask (and the old #chat) open the chat panel ============ */
  window.addEventListener("hashchange", () => {
    const h = location.hash.slice(1).toLowerCase();
    if (h === "ask" || h === "chat" || h === "terminal") setSidebar(true);
  });

  // Sync ARIA / focusability with the state the inline script restored.
  setSide(body.dataset.side, { silent: true });
  setSidebar(body.dataset.sidebar === "open", { silent: true });
  body.dataset.view = "dossier";
})();
