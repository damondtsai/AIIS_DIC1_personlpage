(() => {
  "use strict";

  const TIMEZONE = "Asia/Taipei";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Live Real-Time Clock (Intl.DateTimeFormat, Asia/Taipei, 24-hour)
     ------------------------------------------------------------------------ */
  const clockTimeEl = document.getElementById("clock-time");
  const clockDateEl = document.getElementById("clock-date");
  const clockLocationEl = document.getElementById("clock-location");
  const clockProgressEl = document.getElementById("clock-progress-bar");
  const footerYearEl = document.getElementById("footer-year");
  const clockCardEl = document.getElementById("live-clock");

  const datePartsFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  });

  const tzLabelFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    timeZoneName: "shortOffset"
  });

  function getPartsMap(date) {
    const map = {};
    for (const part of datePartsFormatter.formatToParts(date)) {
      if (part.type !== "literal") {
        map[part.type] = part.value;
      }
    }
    return map;
  }

  function formatOffsetLabel(date) {
    const tzPart = tzLabelFormatter
      .formatToParts(date)
      .find((part) => part.type === "timeZoneName");
    if (!tzPart) return "UTC+8";
    return tzPart.value.replace("GMT", "UTC");
  }

  function toIsoOffset(offsetLabel) {
    const match = offsetLabel.match(/([+-])(\d{1,2})(?::?(\d{2}))?/);
    if (!match) return "";
    const [, sign, rawHours, rawMinutes = "00"] = match;
    return `${sign}${rawHours.padStart(2, "0")}:${rawMinutes}`;
  }

  function updateClock() {
    if (!clockTimeEl || !clockDateEl) return;

    const now = new Date();
    const parts = getPartsMap(now);

    const year = parts.year;
    const month = parts.month;
    const day = parts.day;
    const weekday = parts.weekday;
    const hour = parts.hour === "24" ? "00" : parts.hour;
    const minute = parts.minute;
    const second = parts.second;

    const timeString = `${hour}:${minute}:${second}`;
    const dateString = `${year}/${month}/${day} ${weekday}`;
    const offsetString = formatOffsetLabel(now);
    const isoOffset = toIsoOffset(offsetString);

    clockTimeEl.textContent = timeString;
    clockTimeEl.setAttribute("datetime", `${year}-${month}-${day}T${timeString}${isoOffset}`);
    clockDateEl.textContent = dateString;

    if (clockLocationEl) {
      clockLocationEl.textContent = `Taipei, Taiwan (${offsetString})`;
    }

    if (clockProgressEl) {
      const secondsNum = Number.parseInt(second, 10);
      const pct = Number.isFinite(secondsNum) ? ((secondsNum + 1) / 60) * 100 : 0;
      clockProgressEl.style.width = `${pct.toFixed(2)}%`;
    }

    if (footerYearEl && footerYearEl.textContent !== year) {
      footerYearEl.textContent = year;
    }
  }

  updateClock();
  window.setInterval(updateClock, 1000);

  /* ------------------------------------------------------------------------
     2. Header Scroll State & Mobile Navigation
     ------------------------------------------------------------------------ */
  const headerEl = document.getElementById("site-header");
  const navToggleEl = document.getElementById("nav-toggle");
  const primaryNavEl = document.getElementById("primary-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function updateHeaderScroll() {
    if (!headerEl) return;
    headerEl.classList.toggle("scrolled", window.scrollY > 24);
  }

  updateHeaderScroll();
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });

  function setMenuOpen(isOpen) {
    if (!navToggleEl || !primaryNavEl) return;
    navToggleEl.setAttribute("aria-expanded", String(isOpen));
    primaryNavEl.classList.toggle("open", isOpen);
  }

  if (navToggleEl && primaryNavEl) {
    navToggleEl.addEventListener("click", () => {
      const expanded = navToggleEl.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        setMenuOpen(false);
        const href = link.getAttribute("href");
        if (href === "#live-clock" && clockCardEl) {
          clockCardEl.classList.remove("pulse-highlight");
          // Force reflow to restart highlight cleanly
          void clockCardEl.offsetWidth;
          clockCardEl.classList.add("pulse-highlight");
          window.setTimeout(() => {
            clockCardEl.classList.remove("pulse-highlight");
          }, 1800);
        }
      });
    });

    document.addEventListener("click", (event) => {
      if (
        primaryNavEl.classList.contains("open") &&
        !primaryNavEl.contains(event.target) &&
        !navToggleEl.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Section Highlighting in Navigation
     ------------------------------------------------------------------------ */
  const observedSections = ["home", "about", "skills", "projects", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && observedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length === 0) return;
        const activeId = visible[0].target.id;

        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === `#${activeId}`;
          link.classList.toggle("active", isMatch);
        });
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.15, 0.35, 0.6]
      }
    );

    observedSections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll(".reveal"));

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* ------------------------------------------------------------------------
     5. Featured Project Media Switcher (Exhibition Photo / Research Poster)
     ------------------------------------------------------------------------ */
  const previewImg = document.getElementById("project-preview-img");
  const previewBadge = document.getElementById("project-image-badge");
  const mediaTabs = Array.from(document.querySelectorAll(".media-tab"));

  mediaTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const nextSrc = tab.dataset.src;
      const nextAlt = tab.dataset.alt || "";
      const nextBadge = tab.dataset.badge || "";

      if (!previewImg || !nextSrc || previewImg.getAttribute("src") === nextSrc) {
        return;
      }

      mediaTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      previewImg.style.opacity = "0.25";
      window.setTimeout(() => {
        previewImg.setAttribute("src", nextSrc);
        previewImg.setAttribute("alt", nextAlt);
        previewImg.classList.toggle("is-poster", nextSrc.includes("poster-"));
        if (previewBadge) {
          previewBadge.textContent = nextBadge;
        }
        previewImg.style.opacity = "1";
      }, 150);
    });
  });

  /* ------------------------------------------------------------------------
     6. Project Details Modal (Accessible Dialog)
     ------------------------------------------------------------------------ */
  const modalOverlay = document.getElementById("project-modal");
  const openModalBtn = document.getElementById("open-project-modal");
  const closeModalBtn = document.getElementById("close-project-modal");
  const doneModalBtn = document.getElementById("modal-done-btn");
  let lastFocusedElement = null;

  function getFocusableElements(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function openModal() {
    if (!modalOverlay) return;
    lastFocusedElement = document.activeElement;
    modalOverlay.hidden = false;
    modalOverlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    window.requestAnimationFrame(() => {
      modalOverlay.classList.add("open");
      if (closeModalBtn) closeModalBtn.focus();
    });
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove("open");
    modalOverlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    const delay = prefersReducedMotion ? 0 : 250;
    window.setTimeout(() => {
      modalOverlay.hidden = true;
      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
    }, delay);
  }

  if (openModalBtn && modalOverlay) {
    openModalBtn.addEventListener("click", openModal);
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
  }

  if (doneModalBtn) {
    doneModalBtn.addEventListener("click", closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", (event) => {
      if (event.target === modalOverlay) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (modalOverlay.hidden) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === "Tab") {
        const focusable = getFocusableElements(modalOverlay);
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Subtle Animated Medical Technology Network Background (Hero Canvas)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("hero-canvas");

  if (canvas && canvas.getContext && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    const nodes = [];
    const NODE_COUNT = 34;
    const LINK_DISTANCE = 150;
    let width = 0;
    let height = 0;
    let animationId = null;

    function resizeCanvas() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function initNodes() {
      nodes.length = 0;
      for (let i = 0; i < NODE_COUNT; i += 1) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.34,
          vy: (Math.random() - 0.5) * 0.34,
          radius: 1.5 + Math.random() * 1.8
        });
      }
    }

    function renderFrame() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < LINK_DISTANCE) {
            const alpha = (1 - dist / LINK_DISTANCE) * 0.18;
            ctx.strokeStyle = `rgba(54, 194, 200, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = "rgba(180, 236, 240, 0.42)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(renderFrame);
    }

    resizeCanvas();
    initNodes();
    renderFrame();

    window.addEventListener("resize", () => {
      resizeCanvas();
      initNodes();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && animationId !== null) {
        window.cancelAnimationFrame(animationId);
        animationId = null;
      } else if (!document.hidden && animationId === null) {
        renderFrame();
      }
    });
  }
})();
